import { Link } from "@tanstack/react-router";
import { SPEAKING_ENGAGEMENTS, SPEAKING_SEO, SPEAKING_TOPICS, SPEAKING_WRITING } from "@/lib/portfolio-data";
import { Chip, Reveal, Section, SectionHeading } from "./primitives";

export function SpeakingOverview() {
  return (
    <Section>
      <Reveal className="panel p-6 md:p-10">
        <p className="eyebrow">Overview</p>
        <h2 className="text-prism mt-3 max-w-3xl font-display text-2xl font-semibold sm:text-3xl">
          {SPEAKING_SEO.heading}
        </h2>
        <div className="mt-6 space-y-5">
          {SPEAKING_SEO.paragraphs.map((para, i) => (
            <p key={i} className="max-w-4xl text-sm leading-relaxed text-muted-foreground md:text-[0.95rem]">
              {para}
            </p>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}


export function SpeakingTopics() {
  return (
    <Section id="speaking-topics">
      <SectionHeading
        eyebrow="Topics"
        title="What I Speak About."
        lead="Talks and workshops drawn from work actually built and deployed — not slideware."
      />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SPEAKING_TOPICS.map((topic, i) => (
          <Reveal as="li" key={topic.title} delay={i * 60}>
            <div className="panel lift glow-hover h-full p-6">
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-base font-semibold">{topic.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{topic.detail}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

export function SpeakingEngagements() {
  return (
    <Section id="engagements">
      <SectionHeading
        eyebrow="Engagements"
        title="Forums, Events & Platforms."
        lead="Documented appearances and roles, listed exactly as verified."
      />
      <ul className="mt-12 space-y-4">
        {SPEAKING_ENGAGEMENTS.map((item, i) => (
          <Reveal as="li" key={item.event} delay={i * 60}>
            <article className="panel lift glow-hover p-6 md:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold">{item.event}</h3>
                <span className="font-mono text-xs text-accent">{item.year}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{item.org}</p>
              <div className="mt-3">
                <Chip>{item.format}</Chip>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

export function SpeakingWriting() {
  return (
    <Section id="articles">
      <SectionHeading
        eyebrow="Articles & Writing"
        title="Published Work."
        lead="Research, publications and ongoing contributions to technical communities."
      />
      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {SPEAKING_WRITING.map((item, i) => (
          <Reveal as="li" key={item.title} delay={i * 60}>
            <article className="panel lift glow-hover h-full p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-base font-semibold">{item.title}</h3>
                <span className="shrink-0 font-mono text-xs text-accent">{item.year}</span>
              </div>
              <p className="mt-1 text-sm text-accent/80">{item.outlet}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
            </article>
          </Reveal>
        ))}
      </ul>
      <Reveal delay={140} className="mt-8">
        <Link to="/blog" className="underline-grow inline-flex items-center gap-2 text-sm font-semibold text-accent">
          Read the articles and speaking notes <span aria-hidden>→</span>
        </Link>
      </Reveal>
    </Section>
  );
}
