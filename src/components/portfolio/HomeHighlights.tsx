import { Link } from "@tanstack/react-router";
import { FOCUS_AREAS, PROJECTS } from "@/lib/portfolio-data";
import { TiltCard } from "./motion";
import { Chip, Reveal, Section, SectionHeading } from "./primitives";

const PAGES = [
  {
    to: "/about",
    eyebrow: "01",
    title: "About & Journey",
    body: "Background, milestones from 2019 onward, education and the values behind the work.",
  },
  {
    to: "/projects",
    eyebrow: "02",
    title: "Projects & Ventures",
    body: "Eleven initiatives across AI, agriculture, climate, IoT and civic technology — filterable.",
  },
  {
    to: "/experience",
    eyebrow: "03",
    title: "Experience & Research",
    body: "Roles with national institutions, publications, awards and competitions — documented.",
  },
  {
    to: "/contact",
    eyebrow: "04",
    title: "Collaborate",
    body: "Research partnerships, pilots, mentorship, speaking and media — plus FAQ.",
  },
] as const;

const FEATURED = ["AgriSmart", "FoodBank", "KLIMET"];

export function HomeHighlights() {
  const featured = FEATURED.map((n) => PROJECTS.find((p) => p.name === n)).filter(Boolean);

  return (
    <>
      <Section id="explore">
        <SectionHeading
          eyebrow="Explore"
          title="Four Ways In."
          lead="The full story lives on dedicated pages — pick the one that matters to you."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {PAGES.map((p, i) => (
            <Reveal key={p.to} delay={i * 70}>
              <TiltCard className="h-full">
                <Link
                  to={p.to}
                  className="panel lift group block h-full p-6 md:p-7"
                >
                  <p className="eyebrow">{p.eyebrow}</p>
                  <h3 className="mt-3 flex items-center gap-2 text-xl font-semibold">
                    {p.title}
                    <span aria-hidden className="text-accent transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="featured" className="hairline">
        <SectionHeading
          eyebrow="Selected work"
          title="Three Initiatives, Briefly."
          lead="A short look at the flagship projects. Full detail — problem, stack, status — on the projects page."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p!.name} delay={i * 90}>
              <TiltCard className="h-full">
                <article className="panel lift flex h-full flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold">{p!.name}</h3>
                    <Chip>{p!.status}</Chip>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p!.solution}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {p!.tags.map((t) => (
                      <li key={t}>
                        <Chip active>{t}</Chip>
                      </li>
                    ))}
                  </ul>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <Link
            to="/projects"
            className="underline-grow mt-10 inline-flex items-center gap-2 text-sm font-semibold text-accent"
          >
            See all projects <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </Section>

      <Section id="focus" tone="light">
        <SectionHeading eyebrow="Focus areas" title="Where the Work Is Concentrated." light />
        <ul className="mt-10 flex flex-wrap gap-2.5">
          {FOCUS_AREAS.map((f, i) => (
            <Reveal as="li" key={f} delay={i * 40}>
              <span className="inline-flex rounded-full border border-current/20 px-3.5 py-1.5 text-xs font-medium">
                {f}
              </span>
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}
