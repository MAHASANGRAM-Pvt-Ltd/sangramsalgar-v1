import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/lib/theme";

export function ThemeSwitcher() {
  const { theme, setTheme, themes } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = themes.find((t) => t.id === theme) ?? themes[0]!;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Change theme — current: ${current.label}`}
        onClick={() => setOpen((v) => !v)}
        className="flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:border-accent/60"
      >
        <span
          aria-hidden
          className="size-4 rounded-full ring-2 ring-border-strong"
          style={{ background: current.swatch }}
        />
      </button>

      {open ? (
        <div
          role="menu"
          className="panel absolute right-0 z-50 mt-2 w-60 origin-top-right overflow-hidden p-1.5 shadow-[var(--shadow-elegant)]"
          style={{ animation: "pop-in 0.22s cubic-bezier(0.2,0.8,0.2,1)" }}
        >
          <p className="eyebrow px-2.5 pt-1.5 pb-2">Theme</p>
          {themes.map((t) => (
            <button
              key={t.id}
              role="menuitemradio"
              aria-checked={t.id === theme}
              type="button"
              onClick={() => {
                setTheme(t.id);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors ${
                t.id === theme ? "bg-accent-soft text-accent" : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"
              }`}
            >
              <span aria-hidden className="size-3.5 shrink-0 rounded-full" style={{ background: t.swatch }} />
              <span className="min-w-0">
                <span className="block text-xs font-semibold">{t.label}</span>
                <span className="block truncate text-[0.68rem] text-muted-foreground">{t.hint}</span>
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
