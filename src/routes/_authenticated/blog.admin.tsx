import { useCallback, useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Link, createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import {
  POST_CATEGORIES,
  deletePost,
  listAllPosts,
  savePost,
  type PostFull,
  type PostInput,
} from "@/lib/blog.functions";
import { ThemeSwitcher } from "@/components/portfolio/ThemeSwitcher";

const TITLE = "Blog Admin | Sangram Salgar";
const DESCRIPTION = "Private workspace for Sangram Salgar to draft, edit, and publish portfolio articles and speaking updates.";

export const Route = createFileRoute("/_authenticated/blog/admin")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: BlogAdmin,
});

type Draft = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content_md: string;
  category: (typeof POST_CATEGORIES)[number];
  tags: string;
  reading_minutes: number;
  status: "draft" | "published";
  published_at: string | null;
};

const emptyDraft: Draft = {
  title: "",
  slug: "",
  excerpt: "",
  content_md: "",
  category: "article",
  tags: "",
  reading_minutes: 4,
  status: "draft",
  published_at: null,
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);

function BlogAdmin() {
  const fetchPosts = useServerFn(listAllPosts);
  const saveBlogPost = useServerFn(savePost);
  const deleteBlogPost = useServerFn(deletePost);
  const [posts, setPosts] = useState<PostFull[]>([]);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setForbidden(false);
    try {
      const res = await fetchPosts();
      setPosts(res.posts);
    } catch {
      setForbidden(true);
    } finally {
      setLoading(false);
    }
  }, [fetchPosts]);

  useEffect(() => {
    void load();
  }, [load]);

  const startEdit = (p: PostFull) => {
    setEditing(true);
    setNotice(null);
    setDraft({
      id: p.id,
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt,
      content_md: p.content_md,
      category: (POST_CATEGORIES as readonly string[]).includes(p.category)
        ? (p.category as Draft["category"])
        : "article",
      tags: p.tags.join(", "),
      reading_minutes: p.reading_minutes,
      status: p.status === "published" ? "published" : "draft",
      published_at: p.published_at,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setNotice(null);
    const payload: PostInput = {
      id: draft.id,
      title: draft.title,
      slug: draft.slug || slugify(draft.title),
      excerpt: draft.excerpt,
      content_md: draft.content_md,
      category: draft.category,
      tags: draft.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      status: draft.status,
      reading_minutes: draft.reading_minutes,
      published_at: draft.published_at,
    };
    try {
      const res = await saveBlogPost({ data: payload });
      if (res.ok) {
        setNotice({ ok: true, text: `Saved “${draft.title}” as ${draft.status}.` });
        setEditing(false);
        setDraft(emptyDraft);
        await load();
      } else {
        setNotice({ ok: false, text: res.message });
      }
    } catch {
      setNotice({ ok: false, text: "Could not save — are you signed in as the blog owner?" });
    } finally {
      setBusy(false);
    }
  };

  const remove = async (p: PostFull) => {
    if (!window.confirm(`Delete “${p.title}”? This cannot be undone.`)) return;
    const res = await deleteBlogPost({ data: { id: p.id } });
    if (res.ok) {
      setNotice({ ok: true, text: "Post deleted." });
      await load();
    } else {
      setNotice({ ok: false, text: res.message });
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  const field =
    "mt-2 w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent/60";

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="hairline sticky top-0 z-40 bg-background/90 backdrop-blur-xl">
        <div className="shell flex h-16 items-center justify-between gap-4">
          <Link to="/" className="font-display text-[0.72rem] font-bold tracking-[0.24em] hover:text-accent">
            SANGRAM SALGAR
          </Link>
          <div className="flex items-center gap-2">
            <ThemeSwitcher />
            <Link
              to="/blog"
              className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground hover:border-accent/50 hover:text-accent"
            >
              View blog
            </Link>
            <button
              type="button"
              onClick={signOut}
              className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground hover:border-destructive/60 hover:text-destructive"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="shell max-w-5xl pt-10">
        <p className="eyebrow text-accent-soft-glow">Blog admin</p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-semibold">Manage posts</h1>
          <button
            type="button"
            onClick={() => {
              setEditing(false);
              setDraft(emptyDraft);
              setNotice(null);
            }}
            className="rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground transition-all hover:brightness-110"
          >
            + New post
          </button>
        </div>

        {notice ? (
          <p
            className={`page-enter mt-4 rounded-lg border px-4 py-3 text-sm ${
              notice.ok ? "border-accent/40 bg-accent-soft text-accent" : "border-destructive/40 text-destructive"
            }`}
          >
            {notice.text}
          </p>
        ) : null}

        {forbidden ? (
          <div className="panel mt-8 p-6 text-sm text-muted-foreground">
            This account doesn't have the blog owner role. Only the site owner can publish posts.
          </div>
        ) : loading ? (
          <p className="mt-8 text-sm text-muted-foreground">Loading posts…</p>
        ) : (
          <>
            {editing || draft.title || draft.content_md ? (
              <form onSubmit={submit} className="panel mt-8 space-y-4 p-6 md:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm">
                    <span className="text-muted-foreground">Title</span>
                    <input
                      required
                      value={draft.title}
                      onChange={(e) => {
                        const title = e.target.value;
                        setDraft((d) => ({ ...d, title, slug: d.id ? d.slug : slugify(title) }));
                      }}
                      className={field}
                      placeholder="Post title"
                    />
                  </label>
                  <label className="block text-sm">
                    <span className="text-muted-foreground">URL slug</span>
                    <input
                      required
                      value={draft.slug}
                      onChange={(e) => setDraft((d) => ({ ...d, slug: slugify(e.target.value) }))}
                      className={field}
                      placeholder="url-friendly-slug"
                    />
                  </label>
                </div>

                <label className="block text-sm">
                  <span className="text-muted-foreground">Excerpt (shown on cards and in search results)</span>
                  <input
                    value={draft.excerpt}
                    onChange={(e) => setDraft((d) => ({ ...d, excerpt: e.target.value }))}
                    className={field}
                    placeholder="One or two sentences summarizing the post"
                  />
                </label>

                <div className="grid gap-4 sm:grid-cols-4">
                  <label className="block text-sm">
                    <span className="text-muted-foreground">Category</span>
                    <select
                      value={draft.category}
                      onChange={(e) => setDraft((d) => ({ ...d, category: e.target.value as Draft["category"] }))}
                      className={field}
                    >
                      {POST_CATEGORIES.map((c) => (
                        <option key={c} value={c} className="capitalize">
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-sm">
                    <span className="text-muted-foreground">Status</span>
                    <select
                      value={draft.status}
                      onChange={(e) => setDraft((d) => ({ ...d, status: e.target.value as Draft["status"] }))}
                      className={field}
                    >
                      <option value="draft">draft</option>
                      <option value="published">published</option>
                    </select>
                  </label>
                  <label className="block text-sm">
                    <span className="text-muted-foreground">Reading minutes</span>
                    <input
                      type="number"
                      min={1}
                      max={120}
                      value={draft.reading_minutes}
                      onChange={(e) => setDraft((d) => ({ ...d, reading_minutes: Number(e.target.value) || 1 }))}
                      className={field}
                    />
                  </label>
                  <label className="block text-sm">
                    <span className="text-muted-foreground">Tags (comma-separated)</span>
                    <input
                      value={draft.tags}
                      onChange={(e) => setDraft((d) => ({ ...d, tags: e.target.value }))}
                      className={field}
                      placeholder="agritech, AI"
                    />
                  </label>
                </div>

                <label className="block text-sm">
                  <span className="text-muted-foreground">Content (Markdown)</span>
                  <textarea
                    required
                    rows={14}
                    value={draft.content_md}
                    onChange={(e) => setDraft((d) => ({ ...d, content_md: e.target.value }))}
                    className={`${field} font-mono leading-relaxed`}
                    placeholder={"## Heading\n\nWrite in Markdown…"}
                  />
                </label>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={busy}
                    className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110 disabled:opacity-60"
                  >
                    {busy ? "Saving…" : draft.id ? "Save changes" : "Create post"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDraft(emptyDraft);
                      setEditing(false);
                    }}
                    className="rounded-full border border-border px-6 py-2.5 text-sm text-muted-foreground hover:border-accent/50 hover:text-accent"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : null}

            <ul className="mt-8 space-y-3">
              {posts.map((p) => (
                <li key={p.id} className="panel flex flex-wrap items-center gap-x-4 gap-y-2 p-4 md:p-5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider ${
                      p.status === "published"
                        ? "bg-accent-soft text-accent"
                        : "border border-border text-muted-foreground"
                    }`}
                  >
                    {p.status}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{p.title}</p>
                    <p className="truncate font-mono text-xs text-muted-foreground">
                      /blog/{p.slug} · {p.category} · {p.reading_minutes} min
                    </p>
                  </div>
                  {p.status === "published" ? (
                    <Link
                      to="/blog/$slug"
                      params={{ slug: p.slug }}
                      className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground hover:border-accent/50 hover:text-accent"
                    >
                      View
                    </Link>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => startEdit(p)}
                    className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground hover:border-accent/50 hover:text-accent"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => void remove(p)}
                    className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground hover:border-destructive/60 hover:text-destructive"
                  >
                    Delete
                  </button>
                </li>
              ))}
              {posts.length === 0 ? <li className="text-sm text-muted-foreground">No posts yet — create the first one.</li> : null}
            </ul>
          </>
        )}
      </main>
    </div>
  );
}
