import { PROFILE } from "@/lib/portfolio-data";
import { PORTRAIT_ALT, PORTRAIT_URL } from "@/lib/portrait";
import { ActionLink, Reveal } from "./primitives";

const ORBIT = ["AI", "Agriculture", "Climate", "Governance"];

function PortraitCard() {
  return (
    <div className="relative isolate mx-auto w-full max-w-sm">
      <div aria-hidden className="accent-glow glow-pulse absolute -inset-16 -z-10 opacity-80" />
      <div
        aria-hidden
        className="spin-slow absolute -inset-6 -z-10 rounded-[2.5rem] border border-dashed border-border-strong opacity-60"
      />

      <div className="panel float-soft relative overflow-hidden rounded-[2rem] p-3">
        <div className="relative aspect-4/5 overflow-hidden rounded-[1.5rem] bg-surface-2">
          {PORTRAIT_URL ? (
            <img
              src={PORTRAIT_URL}
              alt={PORTRAIT_ALT}
              width={640}
              height={800}
              loading="eager"
              className="size-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-3">
              <span className="font-display text-5xl font-bold tracking-tight text-accent">SS</span>
              <span className="eyebrow text-center">Portrait pending</span>
            </div>
          )}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 rotate-12 bg-linear-to-r from-transparent via-foreground/10 to-transparent sheen"
          />
        </div>

        <div className="flex items-center justify-between gap-3 px-3 py-3.5">
          <div className="min-w-0">
            <p className="font-display truncate text-sm font-semibold">{PROFILE.name}</p>
            <p className="truncate text-[0.7rem] text-muted-foreground">{PROFILE.company}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft px-2.5 py-1 text-[0.65rem] font-semibold text-accent">
            <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-accent" />
            Open to collaborate
          </span>
        </div>
      </div>

      <ul className="mt-4 flex flex-wrap justify-center gap-2">
        {ORBIT.map((tag, i) => (
          <li
            key={tag}
            className="rounded-full border border-border px-2.5 py-1 text-[0.68rem] text-muted-foreground"
            style={{ animation: `float-soft ${6 + i}s ease-in-out infinite` }}
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Hero({ cvHref }: { cvHref: string }) {
  return (
    <div id="top" className="relative isolate overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div aria-hidden className="grid-lines grid-drift absolute inset-0 -z-20" />
      <div aria-hidden className="accent-glow glow-pulse absolute inset-x-0 top-0 -z-10 h-[36rem]" />

      <div className="shell grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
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

        <Reveal delay={200}>
          <PortraitCard />
        </Reveal>
      </div>
    </div>
  );
}
