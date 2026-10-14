import { useEffect, useRef } from "react";
import { useFXSettings } from "./fx/FXSettingsContext";

export const InteractionFX = () => {
  const { settings, effectiveQuality } = useFXSettings();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef(settings);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    if (!settings.enabled || effectiveQuality === "reduced" || effectiveQuality === "performance") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(pointer: fine)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const layer = layerRef.current;
    if (!dot || !ring || !layer) return;

    const densityMultiplier = effectiveQuality === "high" ? 1 : 2;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let dragging = false;
    let lastTrailAt = 0;
    let raf = 0;
    let idleTimer: number | undefined;

    const clearLayer = () => {
      while (layer.firstChild) layer.removeChild(layer.firstChild);
    };
    const stopRing = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };
    const startRing = () => {
      if (raf) return;
      const tick = () => {
        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        if (Math.abs(mouseX - ringX) > 0.2 || Math.abs(mouseY - ringY) > 0.2) raf = requestAnimationFrame(tick);
        else raf = 0;
      };
      raf = requestAnimationFrame(tick);
    };
    const spawn = (className: string, x: number, y: number, lifetime: number, hue: number) => {
      const element = document.createElement("span");
      element.className = className;
      element.style.left = `${x}px`;
      element.style.top = `${y}px`;
      element.style.setProperty("--fx-hue", String(hue));
      layer.appendChild(element);
      window.setTimeout(() => element.remove(), lifetime + 80);
    };
    const onMove = (event: PointerEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      startRing();
      if (idleTimer) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(stopRing, 180);

      const now = performance.now();
      const interval = (dragging ? settingsRef.current.trailDragIntervalMs : settingsRef.current.trailIntervalMs) * densityMultiplier;
      if (now - lastTrailAt > interval) {
        lastTrailAt = now;
        spawn("fx-trail", mouseX, mouseY, Math.min(settingsRef.current.trailLifetimeMs, effectiveQuality === "high" ? 900 : 550), dragging ? 357 : 158);
      }
    };
    const onDown = (event: PointerEvent) => {
      dragging = true;
      ring.classList.add("fx-ring-active");
      if (effectiveQuality === "high") spawn("fx-ripple fx-ripple-lg", event.clientX, event.clientY, 850, 158);
    };
    const onUp = (event: PointerEvent) => {
      if (dragging && effectiveQuality === "high") spawn("fx-ripple", event.clientX, event.clientY, 700, 158);
      dragging = false;
      ring.classList.remove("fx-ring-active");
    };
    const onLeave = () => { dot.style.opacity = "0"; ring.style.opacity = "0"; };
    const onEnter = () => { dot.style.opacity = ""; ring.style.opacity = ""; };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      stopRing();
      if (idleTimer) window.clearTimeout(idleTimer);
      clearLayer();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [effectiveQuality, settings.enabled]);

  if (!settings.enabled || effectiveQuality === "reduced" || effectiveQuality === "performance") return null;
  return <div ref={layerRef} className="fx-layer" aria-hidden><div ref={ringRef} className="fx-ring" /><div ref={dotRef} className="fx-dot" /></div>;
};
