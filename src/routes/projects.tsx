import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/portfolio/PageShell";
import { Projects } from "@/components/portfolio/Projects";
import { Company } from "@/components/portfolio/Company";

const TITLE = "Projects & Ventures | Sangram Santosh Salgar";
const DESCRIPTION =
  "AI, AgriTech, climate and civic-tech projects by Sangram Santosh Salgar — AgriSmart, FoodBank, VetoAI, KLIMET, ASGT, SmartVillages and more.";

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
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <PageShell
      eyebrow="Projects"
      title="Initiatives Built for Impact."
      lead="Eleven ventures and research initiatives across AI, agriculture, climate, IoT and civic technology — each solving a real, documented problem."
    >
      <Projects />
      <Company />
    </PageShell>
  );
}
