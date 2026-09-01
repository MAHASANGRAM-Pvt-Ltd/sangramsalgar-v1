import { useState } from "react";
import { FAQ } from "@/lib/portfolio-data";
import { Reveal, Section, SectionHeading } from "./primitives";

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <Section id="faq">
      <SectionHeading
        eyebrow="FAQ"
        title="Common Questions."
        lead="Quick, honest answers about my work, ventures and how to collaborate."
      />
      <div className="mt-12 mx-auto max-w-3xl divide-y divide-border border-y border-border">
        {FAQ.map((item, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={item.q} delay={i * 40}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                className="flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span className={`text-sm font-medium md:text-base ${isOpen ? "text-accent" : ""}`}>{item.q}</span>
                <span
                  aria-hidden
                  className={`text-accent transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </button>
              <div id={`faq-${i}`} hidden={!isOpen} className="pb-6 pr-10">
                <p className="text-sm leading-relaxed text-muted-foreground">{item.a}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
