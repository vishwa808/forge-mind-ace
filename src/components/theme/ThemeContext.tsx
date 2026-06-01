import { createContext, useContext, useEffect, ReactNode } from "react";

/**
 * Single-theme provider — Obsidian & Gold (midnight) only.
 * Light mode and theme switching have been removed; all tokens live in index.css.
 */
export type ColorMode = "dark";

type Ctx = { mode: ColorMode; hue: number };
const ThemeContext = createContext<Ctx>({ mode: "dark", hue: 46 });

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("dark");
    root.classList.remove("light");
    root.dataset.mode = "dark";
    root.style.setProperty("--fx-hue", "46");
  }, []);

  return <ThemeContext.Provider value={{ mode: "dark", hue: 46 }}>{children}</ThemeContext.Provider>;
};

export const useLuxuryTheme = () => useContext(ThemeContext);
