import { CIVIC_ORGS } from "@/lib/portfolio-data";
import { Reveal, Section, SectionHeading } from "./primitives";

export function Research() {
  return (
    <Section id="research">
      <SectionHeading
        eyebrow="Research & publications"
        title="Writing, research and public-platform publication."
        lead="Publication links are listed only where a verified source is available."
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        <Reveal className="panel p-6 md:p-8">
          <p className="eyebrow">IndiaAI publication · 2024</p>
          <h3 className="mt-4 font-display text-xl leading-snug font-semibold">
            AI-powered Content Moderation for Responsible Digital Ecosystems
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Research published on IndiaAI, the Government of India's national AI platform, examining machine learning
            and NLP approaches to detecting harmful content across multilingual digital ecosystems.
          </p>
        </Reveal>

        <Reveal delay={100} className="panel p-6 md:p-8">
          <p className="eyebrow">Authorship</p>
          <h3 className="mt-4 font-display text-xl leading-snug font-semibold">30+ books co-authored</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Collaborative works spanning technology, youth leadership, women's rights and space exploration, alongside
            regular long-form writing on smart agriculture, the SDGs and entrepreneurship.
          </p>
        </Reveal>
      </div>

      <div className="mt-16">
        <Reveal>
          <p className="eyebrow">Government & civic exposure</p>
        </Reveal>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CIVIC_ORGS.map((org, i) => (
            <Reveal as="li" key={org.name} delay={i * 50} className="panel lift p-5">
              <p className="text-sm font-semibold">{org.name}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{org.note}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={200}>
          <p className="mt-6 text-xs text-muted-foreground">
            Listed engagements reflect internships, volunteering, selections and publications. They do not imply
            endorsement by any organisation.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
