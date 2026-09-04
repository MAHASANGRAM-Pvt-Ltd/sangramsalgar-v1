import { METRICS } from "@/lib/portfolio-data";
import { Counter, Reveal } from "./primitives";

export function ImpactMetrics() {
  return (
    <section aria-label="Impact metrics" className="hairline">
      <div className="shell grid grid-cols-2 gap-px sm:grid-cols-3 lg:grid-cols-6">
        {METRICS.map((m, i) => (
          <Reveal
            key={m.label}
            delay={i * 60}
            className="glow-hover relative border-b border-border px-2 py-8 sm:px-4 lg:border-b-0"
          >
            <p className="text-prism font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              <Counter
                value={m.value}
                suffix={"suffix" in m ? m.suffix : ""}
                decimals={"decimals" in m ? (m.decimals as number) : 0}
                plain={"plain" in m ? Boolean(m.plain) : false}
              />
            </p>
            <p className="mt-2 text-xs leading-snug text-muted-foreground">{m.label}</p>
          </Reveal>

        ))}
      </div>
    </section>
  );
}
