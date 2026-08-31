import { COURSEWORK, LEADERSHIP } from "@/lib/portfolio-data";
import { Reveal, Section, SectionHeading } from "./primitives";

export function Education() {
  return (
    <Section tone="light">
      <SectionHeading
        light
        eyebrow="Education & leadership"
        title="Engineering foundation, community leadership."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal className="rounded-xl border border-inverse-foreground/12 bg-inverse-foreground/[0.03] p-7">
          <h3 className="font-display text-xl font-semibold">B.E. Computer Engineering</h3>
          <p className="mt-2 text-sm opacity-75">
            Smt. Kashibai Navale College of Engineering · Savitribai Phule Pune University · 2022–2026
          </p>

          <dl className="mt-6 grid gap-4 border-y border-inverse-foreground/12 py-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs opacity-60">Overall CGPA</dt>
              <dd className="font-display mt-1 text-2xl font-semibold">8.46 / 10</dd>
            </div>
            <div>
              <dt className="text-xs opacity-60">Fourth year SGPA</dt>
              <dd className="font-display mt-1 text-2xl font-semibold">9.60</dd>
            </div>
            <div>
              <dt className="text-xs opacity-60">Result</dt>
              <dd className="mt-2 text-sm font-medium">First Class with Distinction</dd>
            </div>
          </dl>

          <p className="mt-6 text-[0.7rem] tracking-[0.2em] uppercase opacity-60">Coursework</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {COURSEWORK.map((c) => (
              <li key={c} className="rounded-full border border-inverse-foreground/15 px-3 py-1.5 text-xs">
                {c}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="rounded-xl border border-inverse-foreground/12 p-7">
          <p className="text-[0.7rem] tracking-[0.2em] uppercase opacity-60">Programmes & communities</p>
          <ul className="mt-5 space-y-3">
            {LEADERSHIP.map((l) => (
              <li key={l} className="flex items-start gap-3 text-sm">
                <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                {l}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs leading-relaxed opacity-60">
            These are community and programme participations, not claims of employment or endorsement.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
