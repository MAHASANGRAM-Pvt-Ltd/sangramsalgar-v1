import { useCallback, useEffect, useState } from "react";

export type ThemeId = "midnight" | "azure" | "forest" | "violet" | "crimson" | "sunset" | "teal" | "ivory";

export const THEMES: readonly { id: ThemeId; label: string; hint: string; swatch: string }[] = [
  { id: "midnight", label: "Midnight Gold", hint: "Charcoal + warm gold", swatch: "oklch(0.82 0.135 85)" },
  { id: "azure", label: "Deep Azure", hint: "Ink blue + cyan", swatch: "oklch(0.78 0.13 220)" },
  { id: "forest", label: "Forest Signal", hint: "Deep green + lime", swatch: "oklch(0.8 0.16 145)" },
  { id: "violet", label: "Violet Lab", hint: "Near-black + violet", swatch: "oklch(0.72 0.16 300)" },
  { id: "crimson", label: "Crimson Edge", hint: "Deep maroon + red", swatch: "oklch(0.68 0.19 22)" },
  { id: "sunset", label: "Sunset Amber", hint: "Warm brown + amber", swatch: "oklch(0.79 0.16 55)" },
  { id: "teal", label: "Teal Circuit", hint: "Slate teal + aqua", swatch: "oklch(0.8 0.13 190)" },
  { id: "ivory", label: "Ivory Light", hint: "Paper white + ink", swatch: "oklch(0.55 0.14 45)" },
];


const KEY = "portfolio-theme";

export function applyTheme(id: ThemeId) {
  document.documentElement.dataset["theme"] = id;
  try {
    localStorage.setItem(KEY, id);
  } catch {
    /* ignore */
  }
}

/** Reads/writes the active palette. Persisted in localStorage, applied on <html data-theme>. */
export function useTheme() {
  const [theme, setTheme] = useState<ThemeId>("midnight");

  useEffect(() => {
    const stored = (document.documentElement.dataset["theme"] ?? "") as ThemeId;
    if (THEMES.some((t) => t.id === stored)) setTheme(stored);
  }, []);

  const select = useCallback((id: ThemeId) => {
    setTheme(id);
    applyTheme(id);
  }, []);

  return { theme, setTheme: select, themes: THEMES };
}

/** Inline snippet that applies the saved palette before hydration to avoid a flash. */
export const THEME_INIT_SCRIPT = `try{var t=localStorage.getItem(${JSON.stringify(KEY)});if(t){document.documentElement.dataset.theme=t}else{document.documentElement.dataset.theme="midnight"}}catch(e){}`;
