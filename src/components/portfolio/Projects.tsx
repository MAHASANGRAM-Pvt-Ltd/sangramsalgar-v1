import { useMemo, useState } from "react";
import { PROJECTS, PROJECT_FILTERS, type Project } from "@/lib/portfolio-data";
import { Reveal, Section, SectionHeading } from "./primitives";

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="panel lift flex flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-semibold">{project.name}</h3>
        <span className="rounded-full border border-accent/40 bg-accent-soft px-2.5 py-1 text-[0.65rem] font-medium tracking-wide text-accent">
          {project.status}
        </span>
      </div>

      <ul className="mt-3 flex flex-wrap gap-1.5">
        {project.tags.map((t) => (
          <li key={t} className="rounded-full border border-border px-2 py-0.5 text-[0.65rem] text-muted-foreground">
            {t}
          </li>
        ))}
      </ul>

      <dl className="mt-5 space-y-3 text-sm">
        <div>
          <dt className="text-[0.7rem] tracking-[0.16em] uppercase text-muted-foreground">Problem</dt>
          <dd className="mt-1 leading-relaxed text-muted-foreground">{project.problem}</dd>
        </div>
        <div>
          <dt className="text-[0.7rem] tracking-[0.16em] uppercase text-muted-foreground">Solution</dt>
          <dd className="mt-1 leading-relaxed">{project.solution}</dd>
        </div>
      </dl>

      <div className="grid transition-all duration-400 ease-out" style={{ gridTemplateRows: open ? "1fr" : "0fr" }}>
        <div className="overflow-hidden">
          <div className="space-y-3 pt-4 text-sm">
            <div>
              <p className="text-[0.7rem] tracking-[0.16em] uppercase text-muted-foreground">Key innovation</p>
              <p className="mt-1 leading-relaxed text-muted-foreground">{project.innovation}</p>
            </div>
            <div>
              <p className="text-[0.7rem] tracking-[0.16em] uppercase text-muted-foreground">Technology</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <li key={t} className="rounded-md bg-surface-2 px-2 py-1 text-[0.7rem] text-muted-foreground">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            {project.note ? <p className="text-[0.8rem] leading-relaxed text-accent/90">{project.note}</p> : null}
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="mt-5 self-start text-xs font-semibold text-accent transition-opacity hover:opacity-80"
      >
        {open ? "Show less" : "View details"}
      </button>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<string>("All");
  const visible = useMemo(
    () => (filter === "All" ? PROJECTS : PROJECTS.filter((p) => (p.tags as readonly string[]).includes(filter))),
    [filter],
  );

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Featured projects"
        title="Products, prototypes and research systems."
        lead="Each project lists the problem it addresses, the approach, the technology and its current honest status."
      />

      <Reveal delay={80} className="mt-10 flex flex-wrap gap-2">
        {PROJECT_FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
              filter === f
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground"
            }`}
          >
            {f}
          </button>
        ))}
      </Reveal>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((p, i) => (
          <Reveal key={p.name} delay={Math.min(i, 5) * 60}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
