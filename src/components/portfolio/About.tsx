import { FOCUS_AREAS, PROFILE } from "@/lib/portfolio-data";
import { Reveal, Section, SectionHeading } from "./primitives";

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About"
        title="A computer engineer building for people, not just for technology."
        lead="Sangram Santosh Salgar is a Computer Engineer, entrepreneur and public-service-oriented innovator working at the intersection of technology, entrepreneurship and social impact."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="space-y-5 text-[0.98rem] leading-relaxed text-muted-foreground">
          <p>
            He founded <span className="text-foreground">{PROFILE.company}</span> in {PROFILE.founded} and has since led
            technology initiatives across agriculture, food security, climate resilience, civic technology and
            responsible AI — building systems that are meant to reach farmers, communities and public institutions,
            not only demo stages.
          </p>
          <p>
            His work spans applied machine learning, IoT sensing, geospatial analysis and multilingual natural language
            processing, alongside research and policy exposure with the National Human Rights Commission of India, Pune
            Municipal Corporation, UN Volunteers / UNDP and IndiaAI.
          </p>
          <blockquote className="border-l-2 border-accent/60 pl-5 text-foreground">
            Technology should not exist only for technological advancement; it should solve meaningful problems for
            people and communities.
          </blockquote>
        </Reveal>

        <Reveal delay={120} className="panel p-6 md:p-8">
          <p className="eyebrow">Focus areas</p>
          <ul className="mt-5 grid gap-x-4 gap-y-3 sm:grid-cols-2">
            {FOCUS_AREAS.map((area) => (
              <li key={area} className="flex items-start gap-2.5 text-sm">
                <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                <span>{area}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-8 grid gap-4 border-t border-border pt-6 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted-foreground">Based in</dt>
              <dd className="mt-1">{PROFILE.location}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Education</dt>
              <dd className="mt-1">B.E. Computer Engineering, SPPU</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
