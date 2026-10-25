import { CIVIC_SEO, CIVIC_WORK } from "@/lib/portfolio-data";
import { Reveal, Section, SectionHeading } from "./primitives";

export function CivicWork() {
  return (
    <Section id="civic-work">
      <SectionHeading
        eyebrow="Civic work"
        title={CIVIC_SEO.heading}
        lead={CIVIC_SEO.lead}
      />

      {CIVIC_SEO.paragraphs.map((para, i) => (
        <Reveal key={i} delay={i * 60}>
          <p className="mx-auto mt-5 max-w-3xl text-[0.95rem] leading-relaxed text-muted-foreground">{para}</p>
        </Reveal>
      ))}

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {CIVIC_WORK.map((item, i) => (
          <Reveal key={item.area} delay={Math.min(i, 5) * 60}>
            <article className="panel lift glow-hover h-full p-6">
              <h3 className="font-display text-base font-semibold">{item.area}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
