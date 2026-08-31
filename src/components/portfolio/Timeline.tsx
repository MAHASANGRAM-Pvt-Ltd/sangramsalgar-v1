import { useState } from "react";
import { TIMELINE } from "@/lib/portfolio-data";
import { Reveal, Section, SectionHeading } from "./primitives";

export function Timeline() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="journey">
      <SectionHeading
        eyebrow="Journey"
        title="A timeline of building, learning and public work."
        lead="Each entry reflects documented work — a company, an internship, a selection, a publication or an academic result."
      />

      <ol className="relative mt-14 border-l border-border pl-6 sm:pl-10">
        {TIMELINE.map((item, i) => {
          const isOpen = open === i;
          return (
            <Reveal as="li" key={`${item.year}-${item.title}`} delay={i * 40} className="relative pb-8 last:pb-0">
              <span
                aria-hidden
                className={`absolute top-2.5 -left-[1.7rem] size-2.5 rounded-full border transition-colors sm:-left-[2.7rem] ${
                  isOpen ? "border-accent bg-accent" : "border-border-strong bg-background"
                }`}
              />
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group w-full text-left"
              >
                <span className="font-display text-xs tracking-[0.18em] text-accent">{item.year}</span>
                <span className="mt-1.5 block text-base font-semibold transition-colors group-hover:text-accent sm:text-lg">
                  {item.title}
                </span>
              </button>
              <div
                className="grid transition-all duration-400 ease-out"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <p className="overflow-hidden text-sm leading-relaxed text-muted-foreground">
                  <span className="block pt-2">{item.detail}</span>
                </p>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
