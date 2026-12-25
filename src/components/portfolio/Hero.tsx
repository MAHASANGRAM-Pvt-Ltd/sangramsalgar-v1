import { PROFILE } from "@/lib/portfolio-data";
import { ParticleField, Typewriter } from "./motion";
import { ActionLink, Reveal } from "./primitives";
import { OrbitVisual } from "./OrbitVisual";

const ORBIT = ["AI", "Agriculture", "Climate", "Governance"];
const PHRASES = [
  "AI for Agriculture.",
  "Climate Resilience.",
  "Digital Governance.",
  "Technology for Social Impact.",
];

export function Hero({ cvHref }: { cvHref: string }) {
  return (
    <div id="top" className="relative isolate overflow-hidden pt-24 pb-12 md:pt-28 md:pb-16">
      <div aria-hidden className="absolute inset-0 -z-30 opacity-25">
        <ParticleField />
      </div>
      <div aria-hidden className="grid-lines absolute inset-0 -z-20 opacity-60" />
      <div aria-hidden className="accent-glow absolute inset-x-0 top-0 -z-10 h-[34rem] opacity-80" />

      <div className="shell relative z-10 grid items-center gap-2 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="relative z-10 max-w-3xl">
          <Reveal>
            <p className="eyebrow text-accent-soft-glow">
              {PROFILE.company} · Est. {PROFILE.founded}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="text-prism mt-6 max-w-4xl text-4xl leading-[1.06] font-semibold sm:text-5xl md:text-6xl xl:text-[4.25rem]">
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
                  className="rounded-full border border-border bg-background/45 px-3 py-1 text-[0.7rem] text-muted-foreground backdrop-blur-sm transition-colors hover:border-border-strong hover:text-foreground"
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

        <div className="-mt-5 min-w-0 lg:mt-0">
          <OrbitVisual />
        </div>
      </div>
    </div>
  );
}
