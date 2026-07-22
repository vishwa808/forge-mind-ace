import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type ColorMode = "light" | "dark";
const MODE_KEY = "color-mode-v2";

type Ctx = {
  mode: ColorMode;
  setMode: (m: ColorMode) => void;
  toggleMode: () => void;
  hue: number;
};

const ThemeContext = createContext<Ctx | null>(null);

const getInitial = (): ColorMode => {
  try {
    const v = localStorage.getItem(MODE_KEY) as ColorMode | null;
    if (v === "light" || v === "dark") return v;
  } catch { /* noop */ }
  return "dark";
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setModeState] = useState<ColorMode>(getInitial);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", mode === "dark");
    root.classList.toggle("light", mode === "light");
    root.dataset.mode = mode;
    root.style.setProperty("--fx-hue", mode === "dark" ? "158" : "38");
  }, [mode]);

  const setMode = (m: ColorMode) => {
    setModeState(m);
    try { localStorage.setItem(MODE_KEY, m); } catch { /* noop */ }
  };
  const toggleMode = () => setMode(mode === "dark" ? "light" : "dark");

  return (
    <ThemeContext.Provider value={{ mode, setMode, toggleMode, hue: mode === "dark" ? 158 : 38 }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useLuxuryTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useLuxuryTheme must be used within ThemeProvider");
  return ctx;
};
