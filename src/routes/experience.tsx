import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/portfolio/PageShell";
import { Experience } from "@/components/portfolio/Experience";
import { Research } from "@/components/portfolio/Research";
import { Achievements } from "@/components/portfolio/Achievements";

const TITLE = "Experience & Research | Sangram Santosh Salgar";
const DESCRIPTION =
  "Professional experience of Sangram Santosh Salgar — MAHASANGRAM, National Human Rights Commission, Pune Municipal Corporation, UN Volunteers, fellowships and published research.";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://sangramsalgar.lovable.app/experience" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://sangramsalgar.lovable.app/experience" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://sangramsalgar.lovable.app/"}, {"@type": "ListItem", "position": 2, "name": "Experience", "item": "https://sangramsalgar.lovable.app/experience"}]}),
      },
    ],
  }),
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <PageShell
      eyebrow="Experience"
      title="Work, Research & Civic Service."
      lead="From founding a company at 2019 to research with national institutions — every role documented as it happened."
    >
      <Experience />
      <Research />
      <Achievements />
    </PageShell>
  );
}
