import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";

export const POST_CATEGORIES = ["article", "agriculture", "research", "speaking", "announcement"] as const;

export type PostSummary = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  published_at: string | null;
  reading_minutes: number;
};

export type PostFull = PostSummary & {
  content_md: string;
  status: string;
  created_at: string;
  updated_at: string;
};

/** Publishable-key client for public reads (anon RLS only). Create per call, inside handlers. */
function createPublicClient() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Missing Supabase environment variables");
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        // Opaque sb_ keys are not JWTs: send apikey only, never a bearer of the key itself.
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

async function requireAdmin(context: { supabase: ReturnType<typeof createClient<Database>>; userId: string }) {
  const { data, error } = await context.supabase.rpc("has_role", {
    _user_id: context.userId,
    _role: "admin",
  });
  if (error || data !== true) throw new Error("Forbidden");
}

const publishedSelect = "id, slug, title, excerpt, category, tags, published_at, reading_minutes";

export const listPublishedPosts = createServerFn({ method: "GET" }).handler(async () => {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select(publishedSelect)
    .eq("status", "published")
    .order("published_at", { ascending: false, nullsFirst: false })
    .limit(100);
  if (error) {
    console.error("listPublishedPosts failed:", error.message);
    return [] as PostSummary[];
  }
  return (data ?? []) as PostSummary[];
});

export const getPublishedPost = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) => input)
  .handler(async ({ data }) => {
    const supabase = createPublicClient();
    const { data: post, error } = await supabase
      .from("blog_posts")
      .select(`${publishedSelect}, content_md, status, created_at, updated_at`)
      .eq("slug", data.slug)
      .eq("status", "published")
      .maybeSingle();
    if (error) {
      console.error("getPublishedPost failed:", error.message);
      return null;
    }
    return (post as PostFull | null) ?? null;
  });

const postInputSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(3, "Title must be at least 3 characters.").max(180),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug may only contain lowercase letters, numbers and hyphens.")
    .min(3)
    .max(120),
  excerpt: z.string().trim().max(400).default(""),
  content_md: z.string().trim().min(20, "Write at least 20 characters of content.").max(50000),
  category: z.enum(POST_CATEGORIES).default("article"),
  tags: z.array(z.string().trim().min(1).max(40)).max(10).default([]),
  status: z.enum(["draft", "published"]).default("draft"),
  published_at: z.string().datetime({ offset: true }).nullable().optional(),
  reading_minutes: z.number().int().min(1).max(120).default(4),
});

export type PostInput = z.input<typeof postInputSchema>;

export const savePost = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => input)
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    const parsed = postInputSchema.safeParse(data);
    if (!parsed.success) {
      return { ok: false as const, message: parsed.error.issues[0]?.message ?? "Invalid post data." };
    }
    const values = parsed.data;
    const published_at =
      values.status === "published" ? (values.published_at ?? new Date().toISOString()) : values.published_at ?? null;

    if (values.id) {
      const { error } = await context.supabase
        .from("blog_posts")
        .update({
          title: values.title,
          slug: values.slug,
          excerpt: values.excerpt,
          content_md: values.content_md,
          category: values.category,
          tags: values.tags,
          status: values.status,
          published_at,
          reading_minutes: values.reading_minutes,
        })
        .eq("id", values.id);
      if (error) {
        console.error("savePost update failed:", error.message);
        return { ok: false as const, message: error.message.includes("duplicate key")
          ? "That URL slug is already used by another post."
          : "Could not save the post. Please try again." };
      }
      return { ok: true as const, id: values.id, slug: values.slug };
    }

    const { data: inserted, error } = await context.supabase
      .from("blog_posts")
      .insert({
        title: values.title,
        slug: values.slug,
        excerpt: values.excerpt,
        content_md: values.content_md,
        category: values.category,
        tags: values.tags,
        status: values.status,
        published_at,
        reading_minutes: values.reading_minutes,
      })
      .select("id, slug")
      .single();
    if (error || !inserted) {
      console.error("savePost insert failed:", error?.message);
      return { ok: false as const, message: error?.message.includes("duplicate key")
        ? "That URL slug is already used by another post."
        : "Could not create the post. Please try again." };
    }
    return { ok: true as const, id: inserted.id, slug: inserted.slug };
  });

export const deletePost = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { id: string }) => input)
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    const { error } = await context.supabase.from("blog_posts").delete().eq("id", data.id);
    if (error) {
      console.error("deletePost failed:", error.message);
      return { ok: false as const, message: "Could not delete the post. Please try again." };
    }
    return { ok: true as const };
  });

export const listAllPosts = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireAdmin(context);
    const { data, error } = await context.supabase
      .from("blog_posts")
      .select("id, slug, title, excerpt, category, tags, status, published_at, reading_minutes, content_md, created_at, updated_at")
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) {
      console.error("listAllPosts failed:", error.message);
      throw new Error("Could not load posts");
    }
    return { ok: true as const, isAdmin: true, posts: (data ?? []) as PostFull[] };
  });
