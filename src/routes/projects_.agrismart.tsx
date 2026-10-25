import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/portfolio/PageShell";
import { AgriSmart } from "@/components/portfolio/AgriSmart";

const TITLE = "AgriSmart — AI-Powered Crop Advisory | Sangram Santosh Salgar";
const DESCRIPTION =
  "AgriSmart is an AI-powered crop advisory ecosystem for smallholder farmers in India — soil health analysis, weather intelligence, IoT field monitoring, crop disease detection and multilingual farmer support, built by MAHASANGRAM PRIVATE LIMITED and selected for BIRAC's National Bio-Entrepreneurship Programme.";


export const Route = createFileRoute("/projects_/agrismart")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://sangramsalgar.lovable.app/projects/agrismart" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://sangramsalgar.lovable.app/projects/agrismart" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://sangramsalgar.lovable.app/"}, {"@type": "ListItem", "position": 2, "name": "Projects", "item": "https://sangramsalgar.lovable.app/projects"}, {"@type": "ListItem", "position": 3, "name": "AgriSmart", "item": "https://sangramsalgar.lovable.app/projects/agrismart"}]}),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "AgriSmart \u2014 AI-Powered Crop Advisory", "author": {"@type": "Person", "name": "Sangram Santosh Salgar"}, "publisher": {"@type": "Organization", "name": "MAHASANGRAM PRIVATE LIMITED"}, "mainEntityOfPage": "https://sangramsalgar.lovable.app/projects/agrismart"}),
      },
    ],
  }),
  component: AgriSmartPage,
});

function AgriSmartPage() {
  return (
    <PageShell
      eyebrow="Flagship Venture"
      title="AgriSmart: AI for Every Farmer."
      lead="Selected for BIRAC's National Bio-Entrepreneurship Programme; onboarded to IBM Cloud Startup Programme and Google Cloud for Startups."
    >
      <AgriSmart />
    </PageShell>
  );
}
