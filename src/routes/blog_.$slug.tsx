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
  head: ({ match }: { match: { loaderData?: PostFull | null } }) => {
    const post = match.loaderData;
    if (!post) return { meta: [{ title: "Post not found | Sangram Salgar" }] };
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

function BlogPostPage() {
  const post = Route.useLoaderData() as PostFull;

  return (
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
          <article className="blog-prose text-sm leading-relaxed text-foreground/90 md:text-[0.95rem]">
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
  );
}
