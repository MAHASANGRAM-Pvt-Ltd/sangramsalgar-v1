import { useEffect, useState } from "react";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { Streamdown } from "streamdown";
import { getPublishedPost, type PostFull } from "@/lib/blog.functions";
import { PageShell } from "@/components/portfolio/PageShell";
import { Chip, Reveal, Section } from "@/components/portfolio/primitives";

const SITE = "https://sangramsalgar.lovable.app";

const postQuery = (slug: string) =>
  queryOptions({
    queryKey: ["blog", "post", slug],
    queryFn: () => getPublishedPost({ data: { slug } }),
  });

export const Route = createFileRoute("/blog_/$slug")({
  loader: async ({ params, context }) => {
    const post = await context.queryClient.ensureQueryData(postQuery(params.slug));
    if (!post) throw notFound();
    return post;
  },
  head: (ctx) => {
    const post = ctx.match.loaderData as PostFull | undefined;
    if (!post) {
      const title = `Article not found: ${ctx.params.slug} | Sangram Salgar`;
      const description = "This article is not available. Visit the Sangram Salgar blog to browse published articles and speaking updates.";
      const url = `${SITE}/blog/${ctx.params.slug}`;
      return {
        meta: [
          { title },
          { name: "description", content: description },
          { property: "og:title", content: title },
          { property: "og:description", content: description },
          { property: "og:type", content: "website" },
          { property: "og:url", content: url },
          { name: "twitter:card", content: "summary" },
          { name: "twitter:title", content: title },
          { name: "twitter:description", content: description },
          { name: "robots", content: "noindex, nofollow" },
        ],
      };
    }
    const title = `${post.title} | Sangram Salgar`;
    const description = post.excerpt || post.content_md.slice(0, 155);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `${SITE}/blog/${post.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "robots", content: "index, follow" },
      ],
      links: [{ rel: "canonical", href: `${SITE}/blog/${post.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: description,
            datePublished: post.published_at ?? post.created_at,
            dateModified: post.updated_at,
            author: { "@type": "Person", name: "Sangram Santosh Salgar" },
            publisher: { "@type": "Organization", name: "MAHASANGRAM PRIVATE LIMITED" },
            mainEntityOfPage: `${SITE}/blog/${post.slug}`,
            keywords: post.tags.join(", "),
          }),
        },
      ],
    };
  },
  component: BlogPostPage,
});

function formatDate(iso: string | null, fallback?: string) {
  const source = iso ?? fallback;
  if (!source) return "";
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(source),
  );
}

function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const article = document.getElementById("blog-post-content");
      if (!article) return;
      const articleTop = article.getBoundingClientRect().top + window.scrollY;
      const distance = Math.max(1, article.scrollHeight - window.innerHeight);
      const next = Math.min(100, Math.max(0, ((window.scrollY - articleTop) / distance) * 100));
      setProgress(Math.round(next));
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div
      role="progressbar"
      aria-label="Article reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      className="fixed inset-x-0 top-16 z-40 h-1 bg-muted/40"
    >
      <span
        aria-hidden
        className="block h-full origin-left bg-accent transition-transform duration-100"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </div>
  );
}

function BlogPostPage() {
  const post = Route.useLoaderData() as PostFull;

  return (
    <>
      <ReadingProgress />
      <PageShell eyebrow={`${post.category} · ${post.reading_minutes} min read`} title={post.title} lead={post.excerpt}>
        <Section className="pt-2">
          <Reveal className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-muted-foreground">
              {formatDate(post.published_at, post.created_at)}
            </span>
            {post.tags.map((t) => (
              <Chip key={t} active>
                {t}
              </Chip>
            ))}
          </Reveal>

          <Reveal delay={80} className="panel mt-8 p-6 md:p-10">
            <article id="blog-post-content" className="blog-prose text-sm leading-relaxed text-foreground/90 md:text-[0.95rem]">
              <Streamdown parseIncompleteMarkdown={false}>{post.content_md}</Streamdown>
            </article>
          </Reveal>

          <Reveal delay={140} className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <Link to="/blog" className="underline-grow text-sm font-semibold text-accent">
              ← All posts
            </Link>
            <Link to="/contact" className="underline-grow text-sm font-semibold text-muted-foreground hover:text-accent">
              Discuss this with me →
            </Link>
          </Reveal>
        </Section>
      </PageShell>
    </>
  );
}
