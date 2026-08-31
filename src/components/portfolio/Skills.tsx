import { TECH_STACK } from "@/lib/portfolio-data";
import { Reveal, Section, SectionHeading } from "./primitives";

export function Skills() {
  return (
    <Section id="skills" tone="light">
      <SectionHeading
        light
        eyebrow="Technology"
        title="The stack behind the work."
        lead="Tools grouped by how they are actually used — no proficiency percentages, because they measure nothing."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {TECH_STACK.map((group, i) => (
          <Reveal
            key={group.group}
            delay={i * 60}
            className="lift rounded-xl border border-inverse-foreground/12 bg-inverse-foreground/[0.03] p-6"
          >
            <p className="font-display text-[0.7rem] tracking-[0.2em] uppercase opacity-60">{group.group}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="group inline-flex items-center gap-2 rounded-full border border-inverse-foreground/15 px-3 py-1.5 text-xs font-medium transition-colors hover:border-inverse-foreground/40"
                >
                  <span
                    aria-hidden
                    className="size-1.5 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
