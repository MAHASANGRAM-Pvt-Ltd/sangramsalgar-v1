import { useState } from "react";
import { AWARDS, CERTIFICATIONS, COMPETITIONS } from "@/lib/portfolio-data";
import { Reveal, Section, SectionHeading } from "./primitives";

function Marquee() {
  const row = [...COMPETITIONS, ...COMPETITIONS];
  return (
    <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <ul className="marquee-track gap-4">
        {row.map((c, i) => (
          <li
            key={`${c.name}-${i}`}
            className="flex w-72 shrink-0 items-start justify-between gap-4 rounded-xl border border-border bg-surface px-5 py-4"
          >
            <span className="text-sm leading-snug">{c.name}</span>
            <span className="shrink-0 text-[0.65rem] tracking-wide text-accent">
              {c.status} · {c.year}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Achievements() {
  const [showAllCerts, setShowAllCerts] = useState(false);
  const certs = showAllCerts ? CERTIFICATIONS : CERTIFICATIONS.slice(0, 4);

  return (
    <Section id="achievements">
      <SectionHeading
        eyebrow="Awards & recognition"
        title="Recognition, competitions and certifications."
        lead="Wording follows the official record: participated, selected, qualified or recognised."
      />

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {AWARDS.map((a, i) => (
          <Reveal key={a.title} delay={i * 60} className="panel lift p-6">
            <p className="font-display text-xs tracking-[0.18em] text-accent">{a.year}</p>
            <h3 className="mt-3 text-base leading-snug font-semibold">{a.title}</h3>
            <p className="mt-2 text-xs text-muted-foreground">{a.org}</p>
          </Reveal>
        ))}
      </div>

      <div className="mt-16">
        <Reveal>
          <p className="eyebrow">Competitions & hackathons</p>
        </Reveal>
        <Marquee />
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="panel flex flex-col justify-center p-7">
          <p className="font-display text-4xl font-semibold">500+</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Certifications earned across AI, cloud, cybersecurity and geospatial technology. A selected set is listed
            here.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border">
            {certs.map((c) => (
              <li key={c.name} className="flex flex-wrap items-baseline justify-between gap-2 bg-surface px-5 py-4">
                <span className="text-sm">{c.name}</span>
                <span className="text-xs text-muted-foreground">{c.org}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            aria-expanded={showAllCerts}
            onClick={() => setShowAllCerts((v) => !v)}
            className="mt-4 text-xs font-semibold text-accent hover:opacity-80"
          >
            {showAllCerts ? "Show fewer certifications" : "Explore selected certifications"}
          </button>
        </Reveal>
      </div>
    </Section>
  );
}
