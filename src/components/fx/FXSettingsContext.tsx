import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";

export type FXSettings = {
  enabled: boolean;
  /** Lower = denser trail. Milliseconds between trail particles when moving. 20–120 */
  trailIntervalMs: number;
  /** Lower = denser trail while dragging. 8–60 */
  trailDragIntervalMs: number;
  /** Trail particle lifetime in ms. 300–1500 */
  trailLifetimeMs: number;
  /** Max diameter (px) of click ripple. 80–360 */
  rippleSize: number;
  /** Max diameter (px) of large drag-start ripple. 120–500 */
  rippleSizeLarge: number;
  /** Reveal-on-scroll transition duration in ms. 200–1500 */
  revealDurationMs: number;
};

export const DEFAULT_FX: FXSettings = {
  enabled: true,
  trailIntervalMs: 55,
  trailDragIntervalMs: 18,
  trailLifetimeMs: 700,
  rippleSize: 160,
  rippleSizeLarge: 260,
  revealDurationMs: 700,
};

const STORAGE_KEY = "fx-settings-v1";

type Ctx = {
  settings: FXSettings;
  update: (patch: Partial<FXSettings>) => void;
  reset: () => void;
};

const FXContext = createContext<Ctx | null>(null);

export const FXSettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<FXSettings>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_FX;
      return { ...DEFAULT_FX, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_FX;
    }
  });

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch { /* ignore */ }
    // Expose values to CSS as variables for live updates (reveal duration, ripple sizes).
    const root = document.documentElement;
    root.style.setProperty("--fx-reveal-duration", `${settings.revealDurationMs}ms`);
    root.style.setProperty("--fx-ripple-size", `${settings.rippleSize}px`);
    root.style.setProperty("--fx-ripple-size-lg", `${settings.rippleSizeLarge}px`);
    root.style.setProperty("--fx-trail-lifetime", `${settings.trailLifetimeMs}ms`);
  }, [settings]);

  const value = useMemo<Ctx>(() => ({
    settings,
    update: (patch) => setSettings((s) => ({ ...s, ...patch })),
    reset: () => setSettings(DEFAULT_FX),
  }), [settings]);

  return <FXContext.Provider value={value}>{children}</FXContext.Provider>;
};

export const useFXSettings = () => {
  const ctx = useContext(FXContext);
  if (!ctx) throw new Error("useFXSettings must be used within FXSettingsProvider");
  return ctx;
};
