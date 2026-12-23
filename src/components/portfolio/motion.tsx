import { useEffect, useRef, useState, type ReactNode } from "react";

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Pointer-following ambient glow. Desktop (fine pointer) only, disabled for
 * reduced-motion users. Purely decorative — pointer-events: none.
 */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reduced()) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;

    el.style.opacity = "0";
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 3;
    let x = tx;
    let y = ty;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      el.style.opacity = "1";
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };
    const tick = () => {
      x += (tx - x) * 0.09;
      y += (ty - y) * 0.09;
      el.style.transform = `translate3d(${x - 260}px, ${y - 260}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-30 size-[520px] rounded-full opacity-0 transition-opacity duration-500 max-lg:hidden"
      style={{
        background:
          "radial-gradient(circle, color-mix(in oklab, var(--accent) 8%, transparent) 0%, transparent 60%)",
        mixBlendMode: "screen",
        willChange: "transform",
      }}
    />
  );
}

/** Drifting constellation canvas — accent-colored nodes with live connection lines. */
export function ParticleField({ className = "", density = 26000 }: { className?: string; density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const style = getComputedStyle(document.documentElement);
    const accent = style.getPropertyValue("--accent").trim() || "oklch(0.82 0.135 85)";
    let w = 0;
    let h = 0;
    let dpr = 1;
    let particles: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    let raf = 0;
    let running = true;

    const seed = () => {
      const count = Math.min(90, Math.max(24, Math.round((w * h) / density)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 0.8 + Math.random() * 1.4,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.55;
        ctx.fill();
      }
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]!;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]!;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 130 * 130) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.globalAlpha = 0.14 * (1 - d2 / (130 * 130));
            ctx.strokeStyle = accent;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      draw();
      if (running) raf = requestAnimationFrame(loop);
    };

    resize();
    if (reduced()) {
      draw(); // one calm static frame
    } else {
      raf = requestAnimationFrame(loop);
      const io = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((e) => e.isIntersecting);
          if (visible && !running) {
            running = true;
            raf = requestAnimationFrame(loop);
          } else if (!visible && running) {
            running = false;
            cancelAnimationFrame(raf);
          }
        },
        { threshold: 0 },
      );
      io.observe(canvas);
      const ro = new ResizeObserver(resize);
      ro.observe(canvas);
      return () => {
        running = false;
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
      };
    }
    return () => {
      running = false;
      cancelAnimationFrame(raf);
    };
  }, [density]);

  return <canvas ref={canvasRef} aria-hidden className={`h-full w-full ${className}`} />;
}

/** 3D tilt + tracking spotlight for cards. Falls back to a static card on touch / reduced motion. */
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
      el.style.setProperty("--rx", `${(0.5 - py) * 1.5}deg`);
      el.style.setProperty("--ry", `${(px - 0.5) * 2}deg`);
      el.dataset["tilt"] = "on";
    };
    const onLeave = () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.dataset["tilt"] = "off";
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-tilt="off"
      className={`tilt-card relative ${className}`}
      style={{ transform: "perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))" }}
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100 data-[tilt=on]:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklab, var(--accent) 9%, transparent), transparent 65%)",
        }}
      />
    </div>
  );
}

/** Types and deletes a rotating list of phrases. Reduced motion shows the first phrase. */
export function Typewriter({ phrases, className = "" }: { phrases: string[]; className?: string }) {
  const [text, setText] = useState(phrases[0] ?? "");
  const [phIndex, setPhIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "holding" | "deleting">("holding");

  useEffect(() => {
    if (reduced()) return;
    const current = phrases[phIndex % phrases.length] ?? text;
    let timer: ReturnType<typeof setTimeout>;

    if (phase === "holding") {
      timer = setTimeout(() => setPhase("deleting"), 1900);
    } else if (phase === "deleting") {
      if (text.length > 0) {
        timer = setTimeout(() => setText(text.slice(0, -1)), 28);
      } else {
        setPhIndex((i) => (i + 1) % phrases.length);
        setPhase("typing");
      }
    } else if (text.length < current.length) {
      timer = setTimeout(() => setText(current.slice(0, text.length + 1)), 52);
    } else {
      setPhase("holding");
    }
    return () => clearTimeout(timer);
  }, [text, phase, phIndex, phrases]);

  return (
    <span className={className}>
      {text}
      <span aria-hidden className={`ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.12em] bg-accent ${reduced() ? "hidden" : "blink"}`} />
    </span>
  );
}

/** Live India Standard Time clock — a small "the site is alive" touch for the footer. */
export function LiveClock({ label = "Pune · IST" }: { label?: string }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    if (reduced()) {
      setTime(
        new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(
          new Date(),
        ),
      );
      return;
    }
    const fmt = new Intl.DateTimeFormat("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
      <span aria-hidden className="size-1.5 rounded-full bg-accent breathe" />
      {label} {time}
    </span>
  );
}
