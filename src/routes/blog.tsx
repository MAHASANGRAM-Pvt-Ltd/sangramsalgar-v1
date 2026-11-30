import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { listPublishedPosts } from "@/lib/blog.functions";
import { PageShell } from "@/components/portfolio/PageShell";
import { Chip, Reveal, Section, SectionHeading } from "@/components/portfolio/primitives";
import { TiltCard } from "@/components/portfolio/motion";
import { Button } from "@/components/ui/button";

const TITLE = "Blog & Insights | Sangram Salgar — Articles on AI, Agriculture & Civic Tech";
const DESCRIPTION =
  "Articles and notes by Sangram Santosh Salgar on AI for agriculture, climate resilience, digital governance and youth-led innovation. Read the latest posts and speaking reflections.";

const postsQuery = queryOptions({
  queryKey: ["blog", "published"],
  queryFn: () => listPublishedPosts(),
});

export const Route = createFileRoute("/blog")({
  loader: ({ context }) => context.queryClient.ensureQueryData(postsQuery),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://sangramsalgar.lovable.app/blog" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://sangramsalgar.lovable.app/blog" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Sangram Salgar — Blog & Insights",
          url: "https://sangramsalgar.lovable.app/blog",
          author: { "@type": "Person", name: "Sangram Santosh Salgar" },
          publisher: { "@type": "Organization", name: "MAHASANGRAM PRIVATE LIMITED" },
        }),
      },
    ],
  }),
  component: BlogPage,
});

function formatDate(iso: string | null) {
  if (!iso) return "Draft";
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));
}

function BlogPage() {
  const { data: posts } = useSuspenseQuery(postsQuery);
  const [filter, setFilter] = useState("all");
  const categories = ["all", ...new Set(posts.map((post) => post.category))];

  const visible = posts.filter((p) => filter === "all" || p.category === filter);

  return (
    <PageShell
      eyebrow="Blog & Insights"
      title="Ideas From the Field."
      lead="Long-form notes on building AI for agriculture, climate resilience and digital governance in India — plus reflections from talks and pilots."
    >
      <Section id="posts" className="pt-6">
        <Reveal className="flex flex-wrap items-center gap-2">
          {categories.map((c) => (
            <Button
              key={c}
              type="button"
              variant="ghost"
              size="sm"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-4 text-xs font-medium capitalize transition-all duration-300 hover:-translate-y-0.5 ${
                filter === c
                  ? "border-accent/60 bg-accent-soft text-accent"
                  : "border-border text-muted-foreground hover:border-accent/40 hover:text-accent"
              }`}
            >
              {c === "all" ? "All topics" : c}
            </Button>
          ))}
          <span aria-live="polite" aria-atomic="true" className="ml-auto font-mono text-xs text-muted-foreground">
            {visible.length} {visible.length === 1 ? "post" : "posts"}
          </span>
        </Reveal>

        {visible.length === 0 ? (
          <Reveal className="panel mt-10 p-10 text-center">
            <p className="text-sm text-muted-foreground">No posts in this category yet — new writing is on the way.</p>
          </Reveal>
        ) : (
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((p, i) => (
              <Reveal key={p.id} delay={i * 60} className="blog-card-enter h-full">
                <TiltCard className="group h-full">
                  <Link
                    to="/blog/$slug"
                    params={{ slug: p.slug }}
                    className="panel lift flex h-full flex-col p-6"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <Chip active>{p.category}</Chip>
                      <span className="font-mono text-xs text-muted-foreground">{formatDate(p.published_at)}</span>
                    </div>
                    <h2 className="mt-4 text-lg leading-snug font-semibold transition-colors group-hover:text-accent">
                      {p.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{p.excerpt}</p>
                    <div className="mt-auto flex items-center justify-between pt-5">
                      <span className="font-mono text-xs text-accent">{p.reading_minutes} min read</span>
                      <span aria-hidden className="text-accent transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      <Section id="why" tone="light" className="pt-0 pb-2">
        <SectionHeading
          eyebrow="Why writing"
          title="Building in Public."
          lead="Every article documents work actually shipped — pilots, field visits, research and lessons from running MAHASANGRAM PRIVATE LIMITED."
          light
        />
      </Section>
    </PageShell>
  );
}
