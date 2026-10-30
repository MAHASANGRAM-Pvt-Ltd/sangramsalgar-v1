import { PROFILE } from "@/lib/portfolio-data";
import { ParticleField, Typewriter } from "./motion";
import { ActionLink, Reveal } from "./primitives";

const ORBIT = ["AI", "Agriculture", "Climate", "Governance"];
const PHRASES = [
  "AI for Agriculture.",
  "Climate Resilience.",
  "Digital Governance.",
  "Technology for Social Impact.",
];

export function Hero({ cvHref }: { cvHref: string }) {
  return (
    <div id="top" className="relative isolate overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div aria-hidden className="absolute inset-0 -z-30 opacity-35">
        <ParticleField />
      </div>
      <div aria-hidden className="grid-lines grid-drift absolute inset-0 -z-20" />
      <div aria-hidden className="accent-glow glow-pulse absolute inset-x-0 top-0 -z-10 h-[36rem]" />

      <div className="shell max-w-4xl">
        <Reveal>
          <p className="eyebrow text-accent-soft-glow breathe">
            {PROFILE.company} · Est. {PROFILE.founded}
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="text-prism mt-6 text-4xl leading-[1.05] font-semibold sm:text-5xl md:text-6xl lg:text-[4.1rem]">
            Building Technology That Works for People.
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{PROFILE.sub}</p>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-4 font-mono text-sm text-accent sm:text-base">
            <Typewriter phrases={PHRASES} />
          </p>
        </Reveal>

        <Reveal delay={220}>
          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="text-shimmer font-display text-sm font-semibold tracking-[0.16em] uppercase">
              {PROFILE.name}
            </span>
            <span aria-hidden className="h-4 w-px bg-border-strong" />
            <span className="text-xs text-muted-foreground">{PROFILE.roles.join(" • ")}</span>
          </div>
        </Reveal>

        <Reveal delay={280}>
          <ul className="mt-6 flex flex-wrap gap-2">
            {ORBIT.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-border px-3 py-1 text-[0.7rem] text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={340}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ActionLink href="/projects">Explore My Work</ActionLink>
            <ActionLink href="/contact" variant="ghost">
              Let's Collaborate
            </ActionLink>
            <ActionLink href={cvHref} variant="quiet" external>
              Download CV
            </ActionLink>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
