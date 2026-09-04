import { Link } from "@tanstack/react-router";
import { PROFILE } from "@/lib/portfolio-data";
import { ActionLink, Reveal, Section } from "./primitives";

export function Contact({ cvHref }: { cvHref: string }) {
  return (
    <Section id="contact" className="relative isolate overflow-hidden">
      <div aria-hidden className="accent-glow glow-pulse absolute inset-x-0 bottom-0 -z-10 h-96 rotate-180 opacity-70" />
      <Reveal className="mx-auto max-w-3xl text-center">
        <p className="eyebrow">Contact</p>
        <h2 className="mt-5 text-3xl leading-tight font-semibold sm:text-4xl md:text-5xl">
          Let's Build Something Meaningful.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
          Whether you are a founder, researcher, organization, government institution, investor, recruiter or
          collaborator, I am open to meaningful conversations around technology, innovation and social impact.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <ActionLink href={`mailto:${PROFILE.email}`}>Email Me</ActionLink>
          <ActionLink href={PROFILE.linkedin} variant="ghost" external>
            LinkedIn
          </ActionLink>
          <ActionLink href={cvHref} variant="quiet" external>
            Download CV
          </ActionLink>
        </div>
        <p className="mt-8 text-xs text-muted-foreground">
          {PROFILE.email} · {PROFILE.location}
        </p>
      </Reveal>
    </Section>
  );
}

export function Footer({ cvHref }: { cvHref: string }) {
  return (
    <footer className="hairline py-12">
      <div className="shell grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="font-display text-base font-semibold tracking-tight">{PROFILE.name}</p>
          <p className="mt-2 text-xs text-muted-foreground">{PROFILE.roles.join(" • ")}</p>
          <p className="mt-1 text-xs text-muted-foreground">{PROFILE.company}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-start gap-x-6 gap-y-2 text-xs md:justify-end">
          <Link to="/about" className="hover:text-accent">
            About
          </Link>
          <Link to="/projects" className="hover:text-accent">
            Projects
          </Link>
          <Link to="/experience" className="hover:text-accent">
            Experience
          </Link>
          <Link to="/contact" className="hover:text-accent">
            Contact
          </Link>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer noopener" className="hover:text-accent">
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hover:text-accent">
            Email
          </a>
          <a href={cvHref} target="_blank" rel="noreferrer noopener" className="hover:text-accent">
            CV
          </a>
          <a href="#top" className="hover:text-accent">
            Back to top ↑
          </a>
        </nav>
      </div>
      <div className="shell mt-10 border-t border-border pt-6 text-xs text-muted-foreground">
        © 2026 {PROFILE.name}. All rights reserved.
      </div>
    </footer>
  );
}

export function BackToTop() {
  return (
    <a
      href="#top"
      aria-label="Back to top"
      className="fixed right-5 bottom-5 z-40 grid size-11 place-items-center rounded-full border border-border bg-background/80 text-sm backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
    >
      ↑
    </a>
  );
}
