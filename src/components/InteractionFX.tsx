import { useEffect, useRef } from "react";
import { useFXSettings } from "./fx/FXSettingsContext";

/**
 * Site-wide interaction FX (cursor dot + ring, trail, ripples).
 * All intensities driven by FXSettingsContext via a live ref so updates
 * apply instantly without re-binding global listeners.
 */
export const InteractionFX = () => {
  const { settings } = useFXSettings();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  const settingsRef = useRef(settings);
  useEffect(() => { settingsRef.current = settings; }, [settings]);

  useEffect(() => {
    if (!settings.enabled) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const fine = window.matchMedia("(pointer: fine)").matches;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const layer = layerRef.current;

    if (!dot || !ring || !layer) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let dragging = false;
    let lastTrailAt = 0;

    const spawnTrail = (x: number, y: number, hue = 158) => {
      const s = settingsRef.current;
      if (!s || !s.enabled || !layer) return;
      const el = document.createElement("span");
      el.className = "fx-trail";
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty("--fx-hue", String(hue));
      layer.appendChild(el);
      window.setTimeout(() => el.remove(), (s.trailLifetimeMs || 700) + 50);
    };

    const spawnRipple = (x: number, y: number, big = false) => {
      const s = settingsRef.current;
      if (!s || !s.enabled || !layer) return;
      const el = document.createElement("span");
      el.className = big ? "fx-ripple fx-ripple-lg" : "fx-ripple";
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      layer.appendChild(el);
      window.setTimeout(() => el.remove(), 950);
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const s = settingsRef.current;
      if (!s || !s.enabled) return;
      if (fine && dot) dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      const now = performance.now();
      const interval = dragging ? s.trailDragIntervalMs : s.trailIntervalMs;
      if (now - lastTrailAt > (interval || 40)) {
        lastTrailAt = now;
        spawnTrail(mx, my, dragging ? 357 : 158);
      }
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      spawnRipple(e.clientX, e.clientY, true);
      if (ring) ring.classList.add("fx-ring-active");
    };

    const onUp = (e: PointerEvent) => {
      if (dragging) spawnRipple(e.clientX, e.clientY, false);
      dragging = false;
      if (ring) ring.classList.remove("fx-ring-active");
    };

    const onLeave = () => {
      if (dot) dot.style.opacity = "0";
      if (ring) ring.style.opacity = "0";
    };

    const onEnter = () => {
      if (dot) dot.style.opacity = "";
      if (ring) ring.style.opacity = "";
    };

    let raf = 0;
    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ring) ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [settings.enabled]);

  if (!settings.enabled) return null;
  return (
    <div ref={layerRef} className="fx-layer" aria-hidden>
      <div ref={ringRef} className="fx-ring" />
      <div ref={dotRef} className="fx-dot" />
    </div>
  );
};