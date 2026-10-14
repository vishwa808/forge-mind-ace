import { useEffect, useRef } from "react";
import { useFXSettings, FXProfile } from "./FXSettingsContext";

export const InteractionFX = () => {
  const { settings, profile } = useFXSettings();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef(settings);
  const profileRef = useRef<FXProfile>(profile);

  useEffect(() => {
    settingsRef.current = settings;
    profileRef.current = profile;
  }, [settings, profile]);

  useEffect(() => {
    if (!settings.enabled || profile === "reduced") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const layer = layerRef.current;
    if (!dot || !ring || !layer) return;

    const constrained = profile !== "high";
    const maxTrailNodes = profile === "performance" ? 12 : constrained ? 24 : 40;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let dragging = false;
    let lastTrailAt = 0;
    let rafId = 0;
    let mouseTimeout: ReturnType<typeof setTimeout> | undefined;
    let active = true;

    const stopLoop = () => {
      active = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const startLoop = () => {
      if (active && rafId) return;
      active = true;
      const tick = () => {
        rx += (mx - rx) * 0.18;
        ry += (my - ry) * 0.18;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    const spawnTrail = (x: number, y: number, hue: number) => {
      const current = settingsRef.current;
      if (!current.enabled) return;
      while (layer.childElementCount > maxTrailNodes) layer.firstElementChild?.remove();
      const element = document.createElement("span");
      element.className = "fx-trail";
      element.style.left = `${x}px`;
      element.style.top = `${y}px`;
      element.style.setProperty("--fx-hue", String(hue));
      layer.appendChild(element);
      window.setTimeout(() => element.remove(), current.trailLifetimeMs + 50);
    };

    const spawnRipple = (x: number, y: number, big = false) => {
      if (!settingsRef.current.enabled) return;
      const element = document.createElement("span");
      element.className = big ? "fx-ripple fx-ripple-lg" : "fx-ripple";
      element.style.left = `${x}px`;
      element.style.top = `${y}px`;
      layer.appendChild(element);
      window.setTimeout(() => element.remove(), 950);
    };

    const onMove = (event: PointerEvent) => {
      mx = event.clientX;
      my = event.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      startLoop();
      if (mouseTimeout) clearTimeout(mouseTimeout);
      mouseTimeout = window.setTimeout(stopLoop, 150);

      const now = performance.now();
      const current = settingsRef.current;
      const multiplier = profileRef.current === "performance" ? 2.5 : constrained ? 1.7 : 1;
      const interval = (dragging ? current.trailDragIntervalMs : current.trailIntervalMs) * multiplier;
      if (now - lastTrailAt > interval) {
        lastTrailAt = now;
        spawnTrail(mx, my, dragging ? 357 : 158);
      }
    };

    const onDown = (event: PointerEvent) => {
      dragging = true;
      spawnRipple(event.clientX, event.clientY, true);
      ring.classList.add("fx-ring-active");
    };

    const onUp = () => {
      if (dragging) spawnRipple(mx, my);
      dragging = false;
      ring.classList.remove("fx-ring-active");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    startLoop();

    return () => {
      stopLoop();
      if (mouseTimeout) clearTimeout(mouseTimeout);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      while (layer.firstChild) layer.removeChild(layer.firstChild);
    };
  }, [settings.enabled, profile]);

  if (!settings.enabled || profile === "reduced") return null;

  return (
    <div ref={layerRef} className="fx-layer" aria-hidden="true">
      <div ref={ringRef} className="fx-ring" />
      <div ref={dotRef} className="fx-dot" />
    </div>
  );
};
