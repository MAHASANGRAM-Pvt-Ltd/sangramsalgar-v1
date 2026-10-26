import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/portfolio/PageShell";
import { Contact, ContactChannels } from "@/components/portfolio/Contact";
import { EnquiryForm } from "@/components/portfolio/EnquiryForm";
import { Collaborate } from "@/components/portfolio/Collaborate";
import { Faq } from "@/components/portfolio/Faq";
import cvAsset from "@/assets/cv.asset.json";

const TITLE = "Contact Sangram Santosh Salgar | MAHASANGRAM";
const DESCRIPTION =
  "Contact Sangram Santosh Salgar — collaborations, research partnerships, pilots, mentorship and media. Email and LinkedIn for MAHASANGRAM's Founder & CEO.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://sangramsalgar.lovable.app/contact" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://sangramsalgar.lovable.app/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://sangramsalgar.lovable.app/"}, {"@type": "ListItem", "position": 2, "name": "Contact", "item": "https://sangramsalgar.lovable.app/contact"}]}),
      },
      {
        type: "application/ld+json",
          children: JSON.stringify({"@context": "https://schema.org", "@type": "ContactPage", "name": "Contact Sangram Santosh Salgar", "url": "https://sangramsalgar.lovable.app/contact", "about": {"@type": "Person", "name": "Sangram Santosh Salgar", "email": "mailto:sangramsalgar1409@gmail.com", "telephone": "+91 77568 44169", "sameAs": ["https://www.linkedin.com/in/sangramsalgar"]}}),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Let's Start a Conversation."
      lead="Open to research, pilots, mentorship, speaking and media. Email is the fastest channel."
    >
      <ContactChannels />
      <EnquiryForm />
      <Collaborate />
      <Faq />
      <div className="-mt-20 md:-mt-28">
        <Contact cvHref={cvAsset.url} />
      </div>
    </PageShell>
  );
}
