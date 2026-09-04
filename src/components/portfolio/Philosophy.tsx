import { VISION } from "@/lib/portfolio-data";
import { Reveal, Section, SectionHeading } from "./primitives";

export function Philosophy() {
  return (
    <Section className="relative isolate overflow-hidden">
      <div aria-hidden className="grid-lines grid-drift absolute inset-0 -z-20 opacity-70" />
      <Reveal className="mx-auto max-w-3xl text-center">
        <p className="eyebrow text-accent-soft-glow breathe">Philosophy</p>
        <blockquote className="text-prism mt-6 font-display text-3xl leading-tight font-semibold sm:text-4xl md:text-5xl">
          “Build technology that creates meaningful impact.”

        </blockquote>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
          Technology is most valuable when it improves access, creates opportunity and solves real-world problems.
        </p>
      </Reveal>
    </Section>
  );
}

export function FutureVision() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Future vision"
        title="What I Want to Build"
        lead="Work at the intersection of AI × Agriculture × Climate × Governance × Public Service — with systems that hold up outside a demo."
      />
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {VISION.map((v, i) => (
          <Reveal key={v.title} delay={i * 60} className="panel lift p-6">
            <p className="font-display text-xs tracking-[0.18em] text-accent">0{i + 1}</p>
            <h3 className="mt-3 text-base font-semibold">{v.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.detail}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
