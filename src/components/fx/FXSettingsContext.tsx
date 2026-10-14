import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { readStorage, writeStorage, isValidFXSettings } from "@/lib/safeStorage";

export type FXQuality = "auto" | "high" | "performance" | "reduced";
export type FXProfile = "high" | "balanced" | "performance" | "reduced";

export type FXSettings = {
  enabled: boolean;
  quality: FXQuality;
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
  profile: FXProfile;
  update: (patch: Partial<FXSettings>) => void;
  reset: () => void;
};

const FXContext = createContext<Ctx | null>(null);

const getAutoProfile = (): FXProfile => {
  if (typeof window === "undefined") return "balanced";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reducedTransparency = window.matchMedia("(prefers-reduced-transparency: reduce)").matches;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const constrained = connection?.saveData === true || (memory !== undefined && memory <= 4) || navigator.hardwareConcurrency <= 4;

  if (reducedMotion || reducedTransparency) return "reduced";
  if (constrained) return "performance";
  if (navigator.hardwareConcurrency >= 8 && (memory === undefined || memory >= 8)) return "high";
  return "balanced";
};

const profileForQuality = (quality: FXQuality): FXProfile => {
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "reduced";
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-transparency: reduce)").matches) return "reduced";
  if (quality === "high") return "high";
  if (quality === "performance") return "performance";
  if (quality === "reduced") return "reduced";
  return getAutoProfile();
};

export const FXSettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<FXSettings>(() => {
    const stored = readStorage<FXSettings>(STORAGE_KEY, isValidFXSettings);
    if (stored) return { ...DEFAULT_FX, ...stored };
    return DEFAULT_FX;
  });
  const [profile, setProfile] = useState<FXProfile>(() => profileForQuality(settings.quality));

  useEffect(() => {
    writeStorage(STORAGE_KEY, settings);
    const root = document.documentElement;
    root.style.setProperty("--fx-reveal-duration", `${settings.revealDurationMs}ms`);
    root.style.setProperty("--fx-ripple-size", `${settings.rippleSize}px`);
    root.style.setProperty("--fx-ripple-size-lg", `${settings.rippleSizeLarge}px`);
    root.style.setProperty("--fx-trail-lifetime", `${settings.trailLifetimeMs}ms`);
  }, [settings]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.fxProfile = profile;
  }, [profile]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reducedTransparency = window.matchMedia("(prefers-reduced-transparency: reduce)");

    const setRequestedProfile = () => {
      if (reducedMotion.matches || reducedTransparency.matches) {
        setProfile("reduced");
      } else if (settings.quality === "auto") {
        setProfile(getAutoProfile());
      } else {
        setProfile(profileForQuality(settings.quality));
      }
    };
    const listen = (query: MediaQueryList, listener: () => void) => {
      if (typeof query.addEventListener === "function") query.addEventListener("change", listener);
      else query.addListener(listener);
    };
    const unlisten = (query: MediaQueryList, listener: () => void) => {
      if (typeof query.removeEventListener === "function") query.removeEventListener("change", listener);
      else query.removeListener(listener);
    };

    setRequestedProfile();
    listen(reducedMotion, setRequestedProfile);
    listen(reducedTransparency, setRequestedProfile);

    if (settings.quality !== "auto" || reducedMotion.matches || reducedTransparency.matches) {
      return () => {
        unlisten(reducedMotion, setRequestedProfile);
        unlisten(reducedTransparency, setRequestedProfile);
      };
    }

    let frameId = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let stopped = false;

    const sample = () => {
      const started = performance.now();
      let frames = 0;
      const measure = (now: number) => {
        frames += 1;
        if (frames < 36 && !stopped) {
          frameId = requestAnimationFrame(measure);
          return;
        }

        const averageFrameMs = (now - started) / Math.max(frames, 1);
        if (averageFrameMs > 24) setProfile("performance");
        else if (averageFrameMs < 18) setProfile(getAutoProfile());
        if (!stopped) timer = setTimeout(sample, 3500);
      };
      frameId = requestAnimationFrame(measure);
    };

    timer = setTimeout(sample, 1800);

    return () => {
      stopped = true;
      cancelAnimationFrame(frameId);
      if (timer) clearTimeout(timer);
      unlisten(reducedMotion, setRequestedProfile);
      unlisten(reducedTransparency, setRequestedProfile);
    };
  }, [settings.quality]);

  const value = useMemo<Ctx>(() => ({
    settings,
    profile,
    update: (patch) => setSettings((current) => ({ ...current, ...patch })),
    reset: () => setSettings(DEFAULT_FX),
  }), [settings, profile]);

  return <FXContext.Provider value={value}>{children}</FXContext.Provider>;
};

export const useFXSettings = () => {
  const ctx = useContext(FXContext);
  if (!ctx) throw new Error("useFXSettings must be used within FXSettingsProvider");
  return ctx;
};
