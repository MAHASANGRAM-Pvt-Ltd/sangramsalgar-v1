import { createFileRoute } from '@tanstack/react-router'
import { createFileRoute } from "@tanstack/react-start";

import cvAsset from "@/assets/cv.asset.json";
import { PROFILE } from "@/lib/portfolio-data";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { ImpactMetrics } from "@/components/portfolio/Metrics";
import { HomeHighlights } from "@/components/portfolio/HomeHighlights";
import { CursorGlow } from "@/components/portfolio/motion";
import { BackToTop, Contact, Footer } from "@/components/portfolio/Contact";


const TITLE = "Sangram Santosh Salgar | Founder, Computer Engineer & AI Innovator";
const DESCRIPTION =
  "Official portfolio of Sangram Santosh Salgar — Computer Engineer, Founder & CEO of MAHASANGRAM, AI innovator and social-impact technology entrepreneur.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "Sangram Santosh Salgar, Sangram Salgar, MAHASANGRAM, AgriSmart, AI entrepreneur, Computer Engineer, AI innovator, technology entrepreneur, social impact",
      },
      { name: "author", content: PROFILE.name },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://sangramsalgar.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://sangramsalgar.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: PROFILE.name,
          alternateName: "Sangram Salgar",
          jobTitle: "Founder & CEO, Computer Engineer",
          email: `mailto:${PROFILE.email}`,
          address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
          worksFor: {
            "@type": "Organization",
            name: PROFILE.company,
            foundingDate: PROFILE.founded,
          },
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "Smt. Kashibai Navale College of Engineering, Savitribai Phule Pune University",
          },
          knowsAbout: [
            "Artificial Intelligence",
            "AgriTech",
            "Climate Resilience",
            "Digital Governance",
            "Geospatial Technology",
            "IoT",
          ],
          sameAs: [PROFILE.linkedin],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <CursorGlow />
      <Navbar />
      <main className="page-enter">
        <Hero cvHref={cvAsset.url} />
        <ImpactMetrics />
        <HomeHighlights />
        <Contact cvHref={cvAsset.url} />
      </main>
      <Footer cvHref={cvAsset.url} />
      <BackToTop />
    </>
  );
}

