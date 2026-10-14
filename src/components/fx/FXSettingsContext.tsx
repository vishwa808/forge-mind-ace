import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { readStorage, writeStorage, isValidFXSettings } from "@/lib/safeStorage";

export type FXQualityPreference = "auto" | "high" | "balanced" | "performance" | "reduced";
export type FXQuality = Exclude<FXQualityPreference, "auto">;

export type FXSettings = {
  enabled: boolean;
  quality: FXQualityPreference;
  trailIntervalMs: number;
  trailDragIntervalMs: number;
  trailLifetimeMs: number;
  rippleSize: number;
  rippleSizeLarge: number;
  revealDurationMs: number;
};

export const DEFAULT_FX: FXSettings = {
  enabled: true,
  quality: "auto",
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
  effectiveQuality: FXQuality;
  autoQuality: FXQuality;
  update: (patch: Partial<FXSettings>) => void;
  reset: () => void;
};

const FXContext = createContext<Ctx | null>(null);

type NavigatorHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

const getReducedPreference = () =>
  typeof window !== "undefined" &&
  (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    window.matchMedia("(prefers-reduced-transparency: reduce)").matches);

const detectQuality = (): FXQuality => {
  if (typeof window === "undefined") return "balanced";
  if (getReducedPreference()) return "reduced";

  const nav = navigator as NavigatorHints;
  const narrowViewport = window.innerWidth < 640;
  const constrainedMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;
  const constrainedCpu = typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4;
  const saveData = nav.connection?.saveData === true;

  if (saveData || constrainedMemory || (constrainedCpu && narrowViewport)) return "performance";
  if (constrainedCpu || narrowViewport || window.devicePixelRatio > 2.5) return "balanced";
  return "high";
};

export const FXSettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<FXSettings>(() => {
    const stored = readStorage<Partial<FXSettings>>(STORAGE_KEY, isValidFXSettings);
    return stored ? { ...DEFAULT_FX, ...stored } : DEFAULT_FX;
  });
  const [autoQuality, setAutoQuality] = useState<FXQuality>(detectQuality);
  const [reducedPreference, setReducedPreference] = useState(getReducedPreference);

  useEffect(() => {
    writeStorage(STORAGE_KEY, settings);
    const root = document.documentElement;
    root.style.setProperty("--fx-reveal-duration", `${settings.revealDurationMs}ms`);
    root.style.setProperty("--fx-ripple-size", `${settings.rippleSize}px`);
    root.style.setProperty("--fx-ripple-size-lg", `${settings.rippleSizeLarge}px`);
    root.style.setProperty("--fx-trail-lifetime", `${settings.trailLifetimeMs}ms`);
  }, [settings]);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const transparencyQuery = window.matchMedia("(prefers-reduced-transparency: reduce)");
    const updatePreferences = () => setReducedPreference(motionQuery.matches || transparencyQuery.matches);
    const refreshQuality = () => setAutoQuality(detectQuality());

    updatePreferences();
    refreshQuality();
    motionQuery.addEventListener("change", updatePreferences);
    transparencyQuery.addEventListener("change", updatePreferences);
    window.addEventListener("resize", refreshQuality, { passive: true });

    let frame = 0;
    let timer = 0;
    let measuring = false;
    const sampleFrames = () => {
      if (measuring || settings.quality !== "auto" || getReducedPreference()) return;
      measuring = true;
      let count = 0;
      let last = performance.now();
      let total = 0;
      const sample = (now: number) => {
        total += Math.min(now - last, 100);
        last = now;
        count += 1;
        if (count < 24) {
          frame = requestAnimationFrame(sample);
          return;
        }
        const average = total / count;
        if (average > 28) setAutoQuality("performance");
        else if (average > 19) setAutoQuality("balanced");
        else setAutoQuality(detectQuality());
        measuring = false;
      };
      frame = requestAnimationFrame(sample);
    };
    const scheduleSample = () => {
      sampleFrames();
      timer = window.setTimeout(scheduleSample, 7000);
    };
    timer = window.setTimeout(scheduleSample, 2500);

    return () => {
      motionQuery.removeEventListener("change", updatePreferences);
      transparencyQuery.removeEventListener("change", updatePreferences);
      window.removeEventListener("resize", refreshQuality);
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [settings.quality]);

  const effectiveQuality: FXQuality = reducedPreference
    ? "reduced"
    : settings.quality === "auto"
      ? autoQuality
      : settings.quality;

  useEffect(() => {
    document.documentElement.dataset.fxQuality = effectiveQuality;
  }, [effectiveQuality]);

  const value = useMemo<Ctx>(() => ({
    settings,
    effectiveQuality,
    autoQuality,
    update: (patch) => setSettings((current) => ({ ...current, ...patch })),
    reset: () => setSettings(DEFAULT_FX),
  }), [settings, effectiveQuality, autoQuality]);

  return <FXContext.Provider value={value}>{children}</FXContext.Provider>;
};

export const useFXSettings = () => {
  const ctx = useContext(FXContext);
  if (!ctx) throw new Error("useFXSettings must be used within FXSettingsProvider");
  return ctx;
};
