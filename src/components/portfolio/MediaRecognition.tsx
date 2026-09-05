import { Link } from "@tanstack/react-router";
import { MEDIA_MENTIONS } from "@/lib/portfolio-data";
import { Reveal, Section, SectionHeading } from "./primitives";

export function MediaRecognition() {
  return (
    <Section id="media">
      <SectionHeading
        eyebrow="Media & Recognition"
        title="Publications & Public Recognition."
        lead="Verified appearances, publications and recognitions — listed exactly as documented."
      />
      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {MEDIA_MENTIONS.map((item, i) => (
          <Reveal as="li" key={item.outlet} delay={i * 60}>
            <article className="panel lift h-full p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-base font-semibold">{item.outlet}</h3>
                <span className="shrink-0 font-mono text-xs text-accent">{item.year}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
            </article>
          </Reveal>
        ))}
      </ul>
      <Reveal delay={120}>
        <p className="mt-8 text-sm text-muted-foreground">
          Full list of engagements, articles and appearances on the{" "}
          <Link to="/speaking" className="underline-grow font-medium text-accent">
            speaking &amp; media page
          </Link>
          .
        </p>
      </Reveal>
    </Section>
  );
}
