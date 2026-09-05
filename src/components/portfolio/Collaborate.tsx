import { Link } from "@tanstack/react-router";
import { COLLABORATE_AREAS } from "@/lib/portfolio-data";
import { Reveal, Section, SectionHeading } from "./primitives";

export function Collaborate() {
  return (
    <Section id="collaborate">
      <SectionHeading
        eyebrow="Collaborate"
        title="Ways We Can Work Together."
        lead="I work with researchers, institutions, governments, founders and communities on technology that serves people. These are the most natural entry points."
      />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {COLLABORATE_AREAS.map((area, i) => (
          <Reveal as="li" key={area.title} delay={i * 60}>
            <div className="panel lift h-full p-6">
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-base font-semibold">{area.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{area.detail}</p>
            </div>
          </Reveal>
        ))}
      </ul>
      <Reveal delay={120}>
        <p className="mt-8 text-sm text-muted-foreground">
          For talks, workshops and media appearances, see the{" "}
          <Link to="/speaking" className="underline-grow font-medium text-accent">
            speaking &amp; media page
          </Link>
          .
        </p>
      </Reveal>
    </Section>
  );
}
