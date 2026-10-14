"use client";

import { useEffect, useRef, useCallback } from "react";
import { useFXSettings } from "./FXSettingsContext";

/**
 * Site-wide interaction FX (cursor dot + ring, trail, ripples).
 * Optimized: only runs on fine-pointer devices, throttled, and
 * stops the rAF loop when the mouse is idle.
 */
export const InteractionFX = () => {
  const { settings } = useFXSettings();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  const settingsRef = useRef(settings);
  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  const spawnTrailRef = useRef<((x: number, y: number, hue?: number) => void) | null>(null);
  const spawnRippleRef = useRef<((x: number, y: number, big?: boolean) => void) | null>(null);

  useEffect(() => {
    if (!settings.enabled) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;

    // Reduce FX intensity on mobile / low-performance devices
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const lowPerformance = navigator.hardwareConcurrency <= 4;
    const reduceFX = isMobile || lowPerformance;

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
    let rafId = 0;
    let mouseActive = false;
    let mouseTimeout: ReturnType<typeof setTimeout>;

    const stopLoop = () => {
      mouseActive = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (mouseActive || rafId) return;
      mouseActive = true;
      const tick = () => {
        rx += (mx - rx) * 0.18;
        ry += (my - ry) * 0.18;
        if (ring) ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    const spawnTrail = useCallback((x: number, y: number, hue = 158) => {
      const s = settingsRef.current;
      if (!s.enabled || !layer) return;

      const el = document.createElement("span");
      el.className = "fx-trail";
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty("--fx-hue", String(hue));
      layer.appendChild(el);

      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, s.trailLifetimeMs + 50);
    }, []);

    const spawnRipple = useCallback((x: number, y: number, big = false) => {
      const s = settingsRef.current;
      if (!s.enabled || !layer) return;

      const el = document.createElement("span");
      el.className = big ? "fx-ripple fx-ripple-lg" : "fx-ripple";
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      layer.appendChild(el);

      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 950);
    }, []);

    spawnTrailRef.current = spawnTrail;
    spawnRippleRef.current = spawnRipple;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;

      if (fine && dot) {
        dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }

      if (!mouseActive) startLoop();
      clearTimeout(mouseTimeout);
      mouseTimeout = setTimeout(stopLoop, 150);

      const now = performance.now();
      // Throttle trails on mobile/low-performance devices
      const interval = reduceFX
        ? dragging
          ? settingsRef.current.trailDragIntervalMs * 2
          : settingsRef.current.trailIntervalMs * 2
        : dragging
          ? settingsRef.current.trailDragIntervalMs
          : settingsRef.current.trailIntervalMs;

      if (now - lastTrailAt > interval) {
        lastTrailAt = now;
        spawnTrailRef.current?.(mx, my, dragging ? 357 : 158);
      }
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      spawnRippleRef.current?.(e.clientX, e.clientY, true);
      if (ring) ring.classList.add("fx-ring-active");
    };

    const onUp = () => {
      if (dragging) spawnRippleRef.current?.(mx, my, false);
      dragging = false;
      if (ring) ring.classList.remove("fx-ring-active");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    // Start loop immediately so ring follows cursor
    startLoop();

    return () => {
      stopLoop();
      clearTimeout(mouseTimeout);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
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
