import { EXPERIENCE } from "@/lib/portfolio-data";
import { Reveal, Section, SectionHeading } from "./primitives";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="Company, government and multilateral work."
        lead="Roles are described exactly as they occurred, including selections that were not attended."
      />

      <div className="mt-14 space-y-4">
        {EXPERIENCE.map((job, i) => (
          <Reveal as="article" key={`${job.org}-${job.period}`} delay={i * 50} className="panel lift p-6 md:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <div>
                <h3 className="font-display text-lg font-semibold">{job.role}</h3>
                <p className="mt-1 text-sm text-accent">{job.org}</p>
              </div>
              <p className="text-xs text-muted-foreground">
                {job.period} · {job.place}
              </p>
            </div>
            <ul className="mt-4 space-y-2">
              {job.points.map((p) => (
                <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-border-strong" />
                  {p}
                </li>
              ))}
            </ul>
            {"flag" in job && job.flag ? (
              <p className="mt-4 rounded-lg border border-accent/30 bg-accent-soft px-4 py-2.5 text-xs text-accent">
                Note: {job.flag}
              </p>
            ) : null}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
