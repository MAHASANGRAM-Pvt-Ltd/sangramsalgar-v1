import { useEffect, useRef, useState, type ReactNode } from "react";

/** Scroll-reveal wrapper. Respects prefers-reduced-motion by revealing immediately. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: As = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <As
      // @ts-expect-error polymorphic ref
      ref={ref}
      data-visible={visible}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${className}`}
    >
      {children}
    </As>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  light = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="max-w-3xl">
      <p className={light ? "eyebrow opacity-70" : "eyebrow text-accent-soft-glow"}>{eyebrow}</p>
      <h2
        className={`mt-3 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl md:text-[2.5rem] ${light ? "" : "text-prism"}`}
      >
        {title}
      </h2>
      <span aria-hidden className="mt-5 block h-px w-10 bg-accent/70" />
      {lead ? (
        <p className={`mt-4 text-base leading-relaxed ${light ? "opacity-80" : "text-muted-foreground"}`}>{lead}</p>
      ) : null}
    </Reveal>

  );
}

export function Section({
  id,
  children,
  className = "",
  tone = "dark",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <section
      id={id}
      className={`${tone === "light" ? "bg-inverse text-inverse-foreground" : ""} py-16 md:py-20 ${className}`}
    >
      <div className="shell">{children}</div>
    </section>
  );
}

export function Chip({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wide transition-colors duration-200 hover:border-accent/50 hover:text-accent ${
        active ? "border-accent/50 bg-accent-soft text-accent" : "border-border text-muted-foreground"
      }`}
    >
      {children}
    </span>
  );
}

/** Counts up when scrolled into view. */
export function Counter({
  value,
  decimals = 0,
  suffix = "",
  plain = false,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  plain?: boolean;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(plain ? value : 0);

  useEffect(() => {
    if (plain) return;
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1100;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(value * eased);
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, plain]);

  return (
    <span ref={ref}>
      {plain ? value : display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-2";

export function ActionLink({
  href,
  children,
  variant = "primary",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "quiet";
  external?: boolean;
}) {
  const styles = {
    primary: "action-primary bg-accent text-accent-foreground hover:brightness-105",
    ghost: "border border-border-strong text-foreground hover:border-accent/60 hover:bg-surface",
    quiet: "text-muted-foreground hover:text-accent",
  }[variant];

  return (
    <a
      href={href}
      className={`${base} ${styles}`}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
    >
      {children}
      <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
        →
      </span>
    </a>
  );
}
