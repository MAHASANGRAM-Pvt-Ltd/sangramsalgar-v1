import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/portfolio/PageShell";
import { Projects } from "@/components/portfolio/Projects";
import { Company } from "@/components/portfolio/Company";
import { CivicWork } from "@/components/portfolio/CivicWork";

const TITLE = "Projects & Ventures | AI, AgriTech & Civic Technology — Sangram Santosh Salgar";
const DESCRIPTION =
  "AI, AgriTech, climate and civic technology projects from India by Sangram Santosh Salgar and MAHASANGRAM PRIVATE LIMITED — AgriSmart AI crop advisory, FoodBank food redistribution, ASGT smart traffic management, DRISHTI AI computer vision, civic work in digital governance and more.";


export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://sangramsalgar.lovable.app/projects" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://sangramsalgar.lovable.app/projects" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://sangramsalgar.lovable.app/"}, {"@type": "ListItem", "position": 2, "name": "Projects", "item": "https://sangramsalgar.lovable.app/projects"}]}),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({"@context": "https://schema.org", "@type": "CollectionPage", "name": "Projects & Ventures", "url": "https://sangramsalgar.lovable.app/projects"}),
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <PageShell
      eyebrow="Projects"
      title="Initiatives Built for Impact."
      lead="Eleven ventures and research initiatives across AI, agriculture, climate, IoT and civic technology — each solving a real, documented problem in India's farms, cities and public systems."
    >
      <Projects />
      <Company />
      <CivicWork />
    </PageShell>

  );
}
