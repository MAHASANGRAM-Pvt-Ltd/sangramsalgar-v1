import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/portfolio/PageShell";
import { About } from "@/components/portfolio/About";
import { Timeline } from "@/components/portfolio/Timeline";
import { Education } from "@/components/portfolio/Education";
import { Philosophy } from "@/components/portfolio/Philosophy";
import { Gallery } from "@/components/portfolio/Gallery";

const TITLE = "About Sangram Santosh Salgar | Computer Engineer & AI Innovator";
const DESCRIPTION =
  "About Sangram Santosh Salgar — Founder & CEO of MAHASANGRAM, Computer Engineer and social-impact entrepreneur: background, journey, education and values.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://sangramsalgar.lovable.app/about" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://sangramsalgar.lovable.app/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://sangramsalgar.lovable.app/"}, {"@type": "ListItem", "position": 2, "name": "About", "item": "https://sangramsalgar.lovable.app/about"}]}),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({"@context": "https://schema.org", "@type": "ProfilePage", "name": "About Sangram Santosh Salgar", "url": "https://sangramsalgar.lovable.app/about", "mainEntity": {"@type": "Person", "name": "Sangram Santosh Salgar", "jobTitle": "Founder & CEO, Computer Engineer", "url": "https://sangramsalgar.lovable.app/"}}),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell
      eyebrow="About"
      title="The Person Behind the Work."
      lead="Computer Engineer, founder and social-impact entrepreneur from Pune, India — building technology that works for people."
    >
      <About />
      <Timeline />
      <Gallery />
      <Education />
      <Philosophy />
    </PageShell>
  );
}
