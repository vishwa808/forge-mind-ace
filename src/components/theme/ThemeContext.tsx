import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";

export type LuxuryTheme = "emerald" | "sapphire" | "plum";
export type ColorMode = "light" | "dark";

type Vars = Record<string, string>;
type ThemeTokens = {
  hue: number;
  dark: Vars;
  light: Vars;
};

export const THEMES: Record<LuxuryTheme, { label: string; swatch: string; tokens: ThemeTokens }> = {
  emerald: {
    label: "Midnight Emerald",
    swatch: "158 60% 42%",
    tokens: {
      hue: 158,
      dark: {
        "--background": "158 38% 6%",
        "--foreground": "40 30% 94%",
        "--surface": "158 32% 9%",
        "--surface-elevated": "158 28% 13%",
        "--card": "158 32% 9%",
        "--card-foreground": "40 30% 94%",
        "--popover": "158 32% 9%",
        "--popover-foreground": "40 30% 94%",
        "--primary": "158 60% 42%",
        "--primary-foreground": "158 40% 8%",
        "--primary-glow": "158 70% 58%",
        "--secondary": "158 22% 16%",
        "--secondary-foreground": "40 30% 94%",
        "--muted": "158 12% 20%",
        "--muted-foreground": "150 10% 72%",
        "--accent": "38 55% 70%",
        "--accent-foreground": "158 40% 10%",
        "--border": "158 20% 18%",
        "--input": "158 22% 16%",
        "--ring": "158 60% 42%",
        "--gradient-hero":
          "radial-gradient(ellipse at top, hsl(158 60% 42% / 0.20), transparent 55%), radial-gradient(ellipse at bottom right, hsl(38 55% 70% / 0.14), transparent 60%), linear-gradient(180deg, hsl(158 38% 6%), hsl(158 40% 4%))",
        "--shadow-glow": "0 0 40px hsl(158 70% 50% / 0.3)",
        "--shadow-elegant": "0 20px 60px -20px hsl(38 55% 70% / 0.25)",
        "--sidebar-background": "158 38% 6%",
        "--sidebar-accent": "158 28% 14%",
        "--sidebar-border": "158 20% 18%",
      },
      light: {
        "--background": "150 30% 97%",
        "--foreground": "158 40% 10%",
        "--surface": "150 25% 94%",
        "--surface-elevated": "0 0% 100%",
        "--card": "0 0% 100%",
        "--card-foreground": "158 40% 10%",
        "--popover": "0 0% 100%",
        "--popover-foreground": "158 40% 10%",
        "--primary": "158 60% 32%",
        "--primary-foreground": "0 0% 100%",
        "--primary-glow": "158 65% 48%",
        "--secondary": "150 25% 92%",
        "--secondary-foreground": "158 40% 12%",
        "--muted": "150 20% 90%",
        "--muted-foreground": "158 12% 38%",
        "--accent": "38 70% 50%",
        "--accent-foreground": "0 0% 100%",
        "--border": "150 18% 84%",
        "--input": "150 18% 88%",
        "--ring": "158 60% 32%",
        "--gradient-hero":
          "radial-gradient(ellipse at top, hsl(158 60% 32% / 0.18), transparent 55%), radial-gradient(ellipse at bottom right, hsl(38 70% 55% / 0.18), transparent 60%), linear-gradient(180deg, hsl(150 30% 97%), hsl(150 30% 94%))",
        "--shadow-glow": "0 0 40px hsl(158 65% 45% / 0.25)",
        "--shadow-elegant": "0 20px 60px -20px hsl(38 70% 50% / 0.25)",
        "--sidebar-background": "150 30% 97%",
        "--sidebar-accent": "150 25% 92%",
        "--sidebar-border": "150 18% 84%",
      },
    },
  },
  sapphire: {
    label: "Royal Sapphire",
    swatch: "218 70% 52%",
    tokens: {
      hue: 218,
      dark: {
        "--background": "222 45% 7%",
        "--foreground": "210 30% 95%",
        "--surface": "222 38% 10%",
        "--surface-elevated": "222 32% 14%",
        "--card": "222 38% 10%",
        "--card-foreground": "210 30% 95%",
        "--popover": "222 38% 10%",
        "--popover-foreground": "210 30% 95%",
        "--primary": "218 70% 52%",
        "--primary-foreground": "222 50% 8%",
        "--primary-glow": "210 90% 65%",
        "--secondary": "222 26% 17%",
        "--secondary-foreground": "210 30% 95%",
        "--muted": "222 14% 22%",
        "--muted-foreground": "215 14% 72%",
        "--accent": "192 80% 65%",
        "--accent-foreground": "222 50% 10%",
        "--border": "222 24% 20%",
        "--input": "222 26% 17%",
        "--ring": "218 70% 52%",
        "--gradient-hero":
          "radial-gradient(ellipse at top, hsl(218 70% 52% / 0.22), transparent 55%), radial-gradient(ellipse at bottom right, hsl(192 80% 65% / 0.16), transparent 60%), linear-gradient(180deg, hsl(222 45% 7%), hsl(222 50% 5%))",
        "--shadow-glow": "0 0 40px hsl(210 90% 60% / 0.35)",
        "--shadow-elegant": "0 20px 60px -20px hsl(218 70% 52% / 0.3)",
        "--sidebar-background": "222 45% 7%",
        "--sidebar-accent": "222 32% 15%",
        "--sidebar-border": "222 24% 20%",
      },
      light: {
        "--background": "210 35% 98%",
        "--foreground": "222 50% 10%",
        "--surface": "210 30% 95%",
        "--surface-elevated": "0 0% 100%",
        "--card": "0 0% 100%",
        "--card-foreground": "222 50% 10%",
        "--popover": "0 0% 100%",
        "--popover-foreground": "222 50% 10%",
        "--primary": "218 70% 45%",
        "--primary-foreground": "0 0% 100%",
        "--primary-glow": "210 85% 58%",
        "--secondary": "210 30% 93%",
        "--secondary-foreground": "222 50% 12%",
        "--muted": "210 25% 90%",
        "--muted-foreground": "222 14% 38%",
        "--accent": "192 80% 42%",
        "--accent-foreground": "0 0% 100%",
        "--border": "210 22% 84%",
        "--input": "210 22% 88%",
        "--ring": "218 70% 45%",
        "--gradient-hero":
          "radial-gradient(ellipse at top, hsl(218 70% 45% / 0.18), transparent 55%), radial-gradient(ellipse at bottom right, hsl(192 80% 55% / 0.18), transparent 60%), linear-gradient(180deg, hsl(210 35% 98%), hsl(210 30% 94%))",
        "--shadow-glow": "0 0 40px hsl(210 85% 50% / 0.25)",
        "--shadow-elegant": "0 20px 60px -20px hsl(218 70% 45% / 0.25)",
        "--sidebar-background": "210 35% 98%",
        "--sidebar-accent": "210 30% 93%",
        "--sidebar-border": "210 22% 84%",
      },
    },
  },
  plum: {
    label: "Velvet Plum",
    swatch: "290 55% 55%",
    tokens: {
      hue: 290,
      dark: {
        "--background": "285 35% 7%",
        "--foreground": "30 25% 94%",
        "--surface": "285 30% 11%",
        "--surface-elevated": "285 26% 15%",
        "--card": "285 30% 11%",
        "--card-foreground": "30 25% 94%",
        "--popover": "285 30% 11%",
        "--popover-foreground": "30 25% 94%",
        "--primary": "290 55% 55%",
        "--primary-foreground": "285 40% 10%",
        "--primary-glow": "300 75% 70%",
        "--secondary": "285 22% 18%",
        "--secondary-foreground": "30 25% 94%",
        "--muted": "285 12% 22%",
        "--muted-foreground": "295 10% 74%",
        "--accent": "32 75% 68%",
        "--accent-foreground": "285 40% 10%",
        "--border": "285 20% 20%",
        "--input": "285 22% 18%",
        "--ring": "290 55% 55%",
        "--gradient-hero":
          "radial-gradient(ellipse at top, hsl(290 55% 55% / 0.22), transparent 55%), radial-gradient(ellipse at bottom right, hsl(32 75% 68% / 0.16), transparent 60%), linear-gradient(180deg, hsl(285 35% 7%), hsl(285 40% 5%))",
        "--shadow-glow": "0 0 40px hsl(300 75% 65% / 0.35)",
        "--shadow-elegant": "0 20px 60px -20px hsl(32 75% 68% / 0.28)",
        "--sidebar-background": "285 35% 7%",
        "--sidebar-accent": "285 26% 15%",
        "--sidebar-border": "285 20% 20%",
      },
      light: {
        "--background": "300 30% 98%",
        "--foreground": "285 40% 12%",
        "--surface": "300 25% 95%",
        "--surface-elevated": "0 0% 100%",
        "--card": "0 0% 100%",
        "--card-foreground": "285 40% 12%",
        "--popover": "0 0% 100%",
        "--popover-foreground": "285 40% 12%",
        "--primary": "290 55% 45%",
        "--primary-foreground": "0 0% 100%",
        "--primary-glow": "300 70% 60%",
        "--secondary": "300 25% 93%",
        "--secondary-foreground": "285 40% 14%",
        "--muted": "300 20% 90%",
        "--muted-foreground": "285 12% 40%",
        "--accent": "32 80% 50%",
        "--accent-foreground": "0 0% 100%",
        "--border": "300 18% 85%",
        "--input": "300 18% 88%",
        "--ring": "290 55% 45%",
        "--gradient-hero":
          "radial-gradient(ellipse at top, hsl(290 55% 45% / 0.18), transparent 55%), radial-gradient(ellipse at bottom right, hsl(32 80% 60% / 0.18), transparent 60%), linear-gradient(180deg, hsl(300 30% 98%), hsl(300 25% 94%))",
        "--shadow-glow": "0 0 40px hsl(300 70% 55% / 0.25)",
        "--shadow-elegant": "0 20px 60px -20px hsl(32 80% 50% / 0.25)",
        "--sidebar-background": "300 30% 98%",
        "--sidebar-accent": "300 25% 93%",
        "--sidebar-border": "300 18% 85%",
      },
    },
  },
};

const STORAGE_KEY = "luxury-theme-v1";
const MODE_KEY = "color-mode-v1";

type Ctx = {
  theme: LuxuryTheme;
  setTheme: (t: LuxuryTheme) => void;
  mode: ColorMode;
  setMode: (m: ColorMode) => void;
  toggleMode: () => void;
  hue: number;
};

const ThemeContext = createContext<Ctx | null>(null);

const getInitialMode = (): ColorMode => {
  try {
    const v = localStorage.getItem(MODE_KEY) as ColorMode | null;
    if (v === "light" || v === "dark") return v;
  } catch { /* noop */ }
  if (typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: light)").matches) {
    return "light";
  }
  return "dark";
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<LuxuryTheme>(() => {
    try {
      const v = localStorage.getItem(STORAGE_KEY) as LuxuryTheme | null;
      if (v && THEMES[v]) return v;
    } catch { /* noop */ }
    return "emerald";
  });
  const [mode, setModeState] = useState<ColorMode>(getInitialMode);
  const [userSetMode, setUserSetMode] = useState<boolean>(() => {
    try { return !!localStorage.getItem(MODE_KEY); } catch { return false; }
  });

  // Apply tokens whenever theme or mode changes
  useEffect(() => {
    const root = document.documentElement;
    const tokens = THEMES[theme].tokens;
    const vars = mode === "light" ? tokens.light : tokens.dark;
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
    root.style.setProperty("--fx-hue", String(tokens.hue));
    root.dataset.luxuryTheme = theme;
    root.dataset.mode = mode;
    root.classList.toggle("dark", mode === "dark");
    root.classList.toggle("light", mode === "light");
    try { localStorage.setItem(STORAGE_KEY, theme); } catch { /* noop */ }
  }, [theme, mode]);

  // Follow OS preference until user explicitly overrides
  useEffect(() => {
    if (userSetMode) return;
    const mql = window.matchMedia("(prefers-color-scheme: light)");
    const handler = (e: MediaQueryListEvent) => setModeState(e.matches ? "light" : "dark");
    mql.addEventListener?.("change", handler);
    return () => mql.removeEventListener?.("change", handler);
  }, [userSetMode]);

  const setMode = (m: ColorMode) => {
    setModeState(m);
    setUserSetMode(true);
    try { localStorage.setItem(MODE_KEY, m); } catch { /* noop */ }
  };

  const toggleMode = () => setMode(mode === "dark" ? "light" : "dark");

  const value = useMemo<Ctx>(() => ({
    theme,
    setTheme: setThemeState,
    mode,
    setMode,
    toggleMode,
    hue: THEMES[theme].tokens.hue,
  }), [theme, mode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useLuxuryTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useLuxuryTheme must be used within ThemeProvider");
  return ctx;
};
