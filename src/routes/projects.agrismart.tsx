import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/portfolio/PageShell";
import { AgriSmart } from "@/components/portfolio/AgriSmart";

const TITLE = "AgriSmart — AI-Powered Crop Advisory | Sangram Santosh Salgar";
const DESCRIPTION =
  "AgriSmart: an AI-powered crop advisory ecosystem by MAHASANGRAM — soil analysis, weather intelligence, IoT monitoring and multilingual farmer support.";

export const Route = createFileRoute("/projects/agrismart")({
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
