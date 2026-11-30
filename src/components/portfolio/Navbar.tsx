import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { PROFILE } from "@/lib/portfolio-data";
import { ThemeSwitcher } from "./ThemeSwitcher";

const PAGES = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/speaking", label: "Speaking" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-border bg-background/85 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Primary" className="shell flex h-16 items-center justify-between gap-4 md:h-18">
        <Link
          to="/"
          className="font-display underline-grow flex items-center gap-2 text-[0.72rem] font-bold tracking-[0.24em] whitespace-nowrap transition-colors hover:text-accent sm:text-sm sm:tracking-[0.28em]"
        >
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-accent breathe" />
          SANGRAM SALGAR
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {PAGES.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="relative rounded-full px-3 py-2 text-[0.8rem] font-medium text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface hover:text-foreground [&.active]:text-accent"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <Link
            to="/contact"
            className="hidden rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground transition-all hover:brightness-110 sm:inline-flex"
          >
            Let's Connect
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 flex-col items-center justify-center gap-[5px] rounded-full border border-border lg:hidden"
          >
            <span
              aria-hidden
              className={`h-px w-4 bg-foreground transition-transform duration-300 ${open ? "translate-y-[3px] rotate-45" : ""}`}
            />
            <span
              aria-hidden
              className={`h-px w-4 bg-foreground transition-transform duration-300 ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      <div aria-hidden className="h-px w-full bg-transparent">
        <div
          className="h-px origin-left bg-accent transition-transform duration-150"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div id="mobile-nav" hidden={!open} className="border-t border-border bg-background/95 backdrop-blur-xl lg:hidden">
        <ul className="shell grid gap-1 py-4">
          {PAGES.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-surface hover:text-foreground [&.active]:text-accent"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-2 block rounded-lg bg-accent px-3 py-2.5 text-center text-sm font-semibold text-accent-foreground"
            >
              Email Sangram
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
