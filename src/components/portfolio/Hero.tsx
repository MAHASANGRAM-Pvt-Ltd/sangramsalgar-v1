import { PROFILE } from "@/lib/portfolio-data";
import { ActionLink, Reveal } from "./primitives";

const NODES = ["AI", "Agriculture", "Climate", "Governance", "Society"];

function NetworkVisual() {
  return (
    <div className="relative isolate mx-auto w-full max-w-md">
      <div aria-hidden className="accent-glow absolute -inset-16 -z-10 opacity-70" />
      <div className="panel float-soft relative overflow-hidden p-6">
        <p className="eyebrow">Working system</p>
        <svg viewBox="0 0 320 260" className="mt-4 w-full" role="img" aria-label="Network connecting AI, agriculture, climate, governance and society">
          <defs>
            <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(0.82 0.135 85)" stopOpacity="0.7" />
              <stop offset="100%" stopColor="oklch(0.82 0.135 85)" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          {[
            [160, 34, 60, 116],
            [160, 34, 260, 116],
            [60, 116, 160, 200],
            [260, 116, 160, 200],
            [160, 34, 160, 200],
          ].map(([x1, y1, x2, y2], i) => (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="url(#edge)"
              strokeWidth="1.5"
              className="dash-flow"
              style={{ animationDelay: `${i * 0.4}s` }}
            />
          ))}
          {[
            [160, 34, NODES[0]],
            [60, 116, NODES[1]],
            [260, 116, NODES[2]],
            [160, 200, NODES[3]],
          ].map(([cx, cy, label], i) => (
            <g key={label as string}>
              <circle cx={cx as number} cy={cy as number} r="5" fill="oklch(0.82 0.135 85)" />
              <circle
                cx={cx as number}
                cy={cy as number}
                r="13"
                fill="none"
                stroke="oklch(0.82 0.135 85)"
                strokeOpacity="0.25"
                style={{ animation: `float-soft ${5 + i}s ease-in-out infinite` }}
              />
              <text
                x={cx as number}
                y={(cy as number) + 30}
                textAnchor="middle"
                fontSize="11"
                fill="currentColor"
                className="fill-muted-foreground font-medium"
              >
                {label as string}
              </text>
            </g>
          ))}
          <text x="160" y="248" textAnchor="middle" fontSize="11" className="fill-muted-foreground">
            {NODES[4]}
          </text>
        </svg>
      </div>
    </div>
  );
}

export function Hero({ cvHref }: { cvHref: string }) {
  return (
    <div id="top" className="relative isolate overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div aria-hidden className="grid-lines absolute inset-0 -z-20" />
      <div aria-hidden className="accent-glow absolute inset-x-0 top-0 -z-10 h-[36rem]" />

      <div className="shell grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal>
            <p className="eyebrow">
              {PROFILE.company} · Est. {PROFILE.founded}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="text-gradient mt-6 text-4xl leading-[1.05] font-semibold sm:text-5xl md:text-6xl lg:text-[4.1rem]">
              Building Technology That Works for People.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{PROFILE.sub}</p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="font-display text-sm font-semibold tracking-[0.16em] uppercase">{PROFILE.name}</span>
              <span aria-hidden className="h-4 w-px bg-border-strong" />
              <span className="text-xs text-muted-foreground">{PROFILE.roles.join(" • ")}</span>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <ActionLink href="#projects">Explore My Work</ActionLink>
              <ActionLink href="#contact" variant="ghost">
                Let's Collaborate
              </ActionLink>
              <ActionLink href={cvHref} variant="quiet" external>
                Download CV
              </ActionLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <NetworkVisual />
        </Reveal>
      </div>
    </div>
  );
}
