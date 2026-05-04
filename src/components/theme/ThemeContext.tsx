import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";

export type LuxuryTheme = "emerald";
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
};

const MODE_KEY = "color-mode-v1";

type Ctx = {
  theme: LuxuryTheme;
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
  const theme: LuxuryTheme = "emerald";
  const [mode, setModeState] = useState<ColorMode>(getInitialMode);
  const [userSetMode, setUserSetMode] = useState<boolean>(() => {
    try { return !!localStorage.getItem(MODE_KEY); } catch { return false; }
  });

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
  }, [theme, mode]);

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
    mode,
    setMode,
    toggleMode,
    hue: THEMES[theme].tokens.hue,
  }), [mode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useLuxuryTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useLuxuryTheme must be used within ThemeProvider");
  return ctx;
};
