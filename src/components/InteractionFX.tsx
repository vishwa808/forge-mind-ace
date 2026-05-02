import { useEffect, useRef } from "react";

/**
 * Site-wide interaction FX:
 * - Glowing cursor follower with comet trail (mouse move)
 * - Gold click ripples (click / tap)
 * - Magnetic drag glow trail (pointer drag)
 * Disabled automatically for users with prefers-reduced-motion.
 */
export const InteractionFX = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    // Skip on coarse pointer (touch) — we still keep tap ripples
    const fine = window.matchMedia("(pointer: fine)").matches;

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const layer = layerRef.current!;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let dragging = false;
    let lastTrailAt = 0;

    const spawnTrail = (x: number, y: number, hue = 43) => {
      const el = document.createElement("span");
      el.className = "fx-trail";
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty("--fx-hue", String(hue));
      layer.appendChild(el);
      window.setTimeout(() => el.remove(), 700);
    };

    const spawnRipple = (x: number, y: number, big = false) => {
      const el = document.createElement("span");
      el.className = big ? "fx-ripple fx-ripple-lg" : "fx-ripple";
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      layer.appendChild(el);
      window.setTimeout(() => el.remove(), 800);
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (fine) {
        dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }
      const now = performance.now();
      const interval = dragging ? 18 : 55;
      if (now - lastTrailAt > interval) {
        lastTrailAt = now;
        spawnTrail(mx, my, dragging ? 357 : 43);
      }
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      spawnRipple(e.clientX, e.clientY, true);
      ring.classList.add("fx-ring-active");
    };
    const onUp = (e: PointerEvent) => {
      if (dragging) spawnRipple(e.clientX, e.clientY, false);
      dragging = false;
      ring.classList.remove("fx-ring-active");
    };
    const onLeave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };
    const onEnter = () => {
      dot.style.opacity = "";
      ring.style.opacity = "";
    };

    let raf = 0;
    const tick = () => {
      // smooth ring follow
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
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
  }, []);

  return (
    <div ref={layerRef} className="fx-layer" aria-hidden>
      <div ref={ringRef} className="fx-ring" />
      <div ref={dotRef} className="fx-dot" />
    </div>
  );
};
