import type { ReactNode } from "react";
import cvAsset from "@/assets/cv.asset.json";
import { Navbar } from "./Navbar";
import { BackToTop, Footer } from "./Contact";
import { CursorGlow } from "./motion";
import { Reveal } from "./primitives";

export function PageShell({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <>
      <CursorGlow />
      <Navbar />
      <main className="page-enter relative isolate overflow-hidden pt-28 md:pt-36">
        <div aria-hidden className="grid-lines grid-drift absolute inset-0 -z-20" />
        <div aria-hidden className="accent-glow glow-pulse absolute inset-x-0 top-0 -z-10 h-96" />

        <header className="shell max-w-3xl pb-4">
          <Reveal>
            <p className="eyebrow text-accent-soft-glow">{eyebrow}</p>
            <h1 className="text-prism mt-4 text-4xl leading-[1.08] font-semibold sm:text-5xl">{title}</h1>
            {lead ? <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">{lead}</p> : null}
          </Reveal>

        </header>
        {children}
      </main>
      <Footer cvHref={cvAsset.url} />
      <BackToTop />
    </>
  );
}
