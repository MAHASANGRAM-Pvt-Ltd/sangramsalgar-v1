import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/portfolio/PageShell";
import {
  SpeakingEngagements,
  SpeakingOverview,
  SpeakingTopics,
  SpeakingWriting,
} from "@/components/portfolio/Speaking";
import { Contact } from "@/components/portfolio/Contact";
import cvAsset from "@/assets/cv.asset.json";

const TITLE = "Speaking & Publications | AI for Agriculture, Climate & Responsible AI — Sangram Salgar";
const DESCRIPTION =
  "Invited talks, workshops and publications by Sangram Santosh Salgar on AI for agriculture, smart farming, climate resilience, responsible AI and digital governance in India — research published on IndiaAI and speaking grounded in deployed systems.";


export const Route = createFileRoute("/speaking")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://sangramsalgar.lovable.app/speaking" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://sangramsalgar.lovable.app/speaking" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://sangramsalgar.lovable.app/" },
            { "@type": "ListItem", position: 2, name: "Speaking", item: "https://sangramsalgar.lovable.app/speaking" },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Speaking, Articles & Media Appearances",
          url: "https://sangramsalgar.lovable.app/speaking",
        }),
      },
    ],
  }),
  component: SpeakingPage,
});

function SpeakingPage() {
  return (
    <PageShell
      eyebrow="Speaking & Media"
      title="Talks, Articles & Appearances."
      lead="Where I speak, what I publish, and where the work has been recognised — every entry documented."
    >
      <SpeakingOverview />
      <SpeakingTopics />
      <SpeakingEngagements />
      <SpeakingWriting />
      <Contact cvHref={cvAsset.url} />

    </PageShell>
  );
}
