import { AGRISMART_FEATURES, AGRISMART_FLOW, AGRISMART_SEO } from "@/lib/portfolio-data";
import { ActionLink, Reveal, Section, SectionHeading } from "./primitives";


export function AgriSmart() {
  return (
    <Section className="relative isolate overflow-hidden">
      <div aria-hidden className="accent-glow glow-pulse absolute inset-x-0 top-0 -z-10 h-96 opacity-60" />

      <SectionHeading
        eyebrow="Case study"
        title="AgriSmart — AI-Powered Digital Agriculture Ecosystem"
        lead="An advisory system built to close the distance between agricultural data and the decision a farmer makes in the field this week."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal className="panel p-6 md:p-8">
          <p className="eyebrow">Architecture</p>
          <ol className="mt-6 space-y-0">
            {AGRISMART_FLOW.map((step, i) => (
              <li key={step.label}>
                <div className="flex items-start gap-4">
                  <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full border border-accent/40 bg-accent-soft font-display text-[0.7rem] text-accent">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold">{step.label}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{step.detail}</p>
                  </div>
                </div>
                {i < AGRISMART_FLOW.length - 1 ? (
                  <span aria-hidden className="ml-[0.85rem] block h-7 w-px bg-gradient-to-b from-accent/50 to-transparent" />
                ) : null}
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={120}>
          <p className="eyebrow">Capabilities</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {AGRISMART_FEATURES.map((f) => (
              <li key={f} className="panel lift flex items-center gap-3 px-4 py-3.5 text-sm">
                <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            AgriSmart was selected for BIRAC's National Bio-Entrepreneurship Programme and onboarded to the IBM Cloud
            Startup Programme and Google Cloud for Startups.
          </p>
          <div className="mt-7">
            <ActionLink href="/projects/agrismart">View AgriSmart</ActionLink>
          </div>
        </Reveal>
      </div>

      <Reveal className="panel mt-14 p-6 md:p-10">
        <p className="eyebrow">About AgriSmart</p>
        <h3 className="text-prism mt-3 max-w-3xl font-display text-2xl font-semibold sm:text-3xl">
          {AGRISMART_SEO.heading}
        </h3>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {AGRISMART_SEO.paragraphs.map((para, i) => (
            <p key={i} className="text-sm leading-relaxed text-muted-foreground md:text-[0.95rem]">
              {para}
            </p>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

