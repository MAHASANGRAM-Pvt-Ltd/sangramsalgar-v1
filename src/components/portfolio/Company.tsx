import { PROFILE, PROJECTS } from "@/lib/portfolio-data";
import { Reveal, Section, SectionHeading } from "./primitives";

const ECOSYSTEM = ["AgriSmart", "FoodBank", "BREATHE / AgriPrint", "SmartVillages", "AI Content Moderation"];

export function Company() {
  const initiatives = PROJECTS.filter((p) => ECOSYSTEM.includes(p.name));

  return (
    <Section id="mahasangram" tone="light">
      <SectionHeading
        light
        eyebrow={`Founded ${PROFILE.founded} · Pune, India`}
        title="MAHASANGRAM PRIVATE LIMITED"
        lead="Technology for People. Innovation for Impact. — the umbrella technology venture founded and led by Sangram, developing initiatives across agriculture, food security, climate and responsible AI."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {initiatives.map((p, i) => (
          <Reveal
            as="article"
            key={p.name}
            delay={i * 70}
            className="lift rounded-xl border border-inverse-foreground/12 bg-inverse-foreground/[0.03] p-6"
          >
            <h3 className="font-display text-lg font-semibold">{p.name}</h3>
            <p className="mt-3 text-sm leading-relaxed opacity-75">{p.solution}</p>
            <p className="mt-5 text-[0.7rem] tracking-[0.16em] uppercase opacity-55">{p.status}</p>
          </Reveal>
        ))}

        <Reveal delay={initiatives.length * 70} className="rounded-xl border border-dashed border-inverse-foreground/20 p-6">
          <h3 className="font-display text-lg font-semibold">One operating thesis</h3>
          <p className="mt-3 text-sm leading-relaxed opacity-75">
            Every initiative starts from a field problem — a farm, a food surplus, a civic dataset — and only then
            chooses the technology that fits it.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
