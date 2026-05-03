import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";

export type LuxuryTheme = "emerald" | "sapphire" | "plum";

type ThemeTokens = {
  hue: number; // base hue used by canvas/FX
  vars: Record<string, string>;
};

export const THEMES: Record<LuxuryTheme, { label: string; swatch: string; tokens: ThemeTokens }> = {
  emerald: {
    label: "Midnight Emerald",
    swatch: "158 60% 42%",
    tokens: {
      hue: 158,
      vars: {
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
    },
  },
  sapphire: {
    label: "Royal Sapphire",
    swatch: "218 70% 52%",
    tokens: {
      hue: 218,
      vars: {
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
    },
  },
  plum: {
    label: "Velvet Plum",
    swatch: "290 55% 55%",
    tokens: {
      hue: 290,
      vars: {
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
    },
  },
};

const STORAGE_KEY = "luxury-theme-v1";

type Ctx = {
  theme: LuxuryTheme;
  setTheme: (t: LuxuryTheme) => void;
  hue: number;
};

const ThemeContext = createContext<Ctx | null>(null);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<LuxuryTheme>(() => {
    try {
      const v = localStorage.getItem(STORAGE_KEY) as LuxuryTheme | null;
      if (v && THEMES[v]) return v;
    } catch { /* noop */ }
    return "emerald";
  });

  useEffect(() => {
    const root = document.documentElement;
    const tokens = THEMES[theme].tokens;
    Object.entries(tokens.vars).forEach(([k, v]) => root.style.setProperty(k, v));
    root.style.setProperty("--fx-hue", String(tokens.hue));
    root.dataset.luxuryTheme = theme;
    try { localStorage.setItem(STORAGE_KEY, theme); } catch { /* noop */ }
  }, [theme]);

  const value = useMemo<Ctx>(() => ({
    theme,
    setTheme: setThemeState,
    hue: THEMES[theme].tokens.hue,
  }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useLuxuryTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useLuxuryTheme must be used within ThemeProvider");
  return ctx;
};
