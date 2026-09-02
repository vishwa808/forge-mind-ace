"use client";

import { useEffect, useState, useMemo, useRef } from "react";

/**
 * Lightweight decorative backdrop.
 *
 * Performance budget:
 *   - CSS-only animations when possible (gradient shift, no JS work per frame)
 *   - Scroll-driven transforms: a single, throttled requestAnimationFrame loop
 *     that updates ONE transform on a wrapper, instead of multiple Framer
 *     Motion subscriptions
 *   - Heavy `filter: blur()` is applied once and never animated
 *   - On mobile / reduced-motion / low-power devices, the parallax JS is
 *     disabled entirely — only the static gradient + grid remain
 *
 * This avoids the "heavy animation on every scroll frame" anti-pattern and
 * keeps the GPU work to a single transform update per frame at most.
 */
export const ParallaxBackdrop = () => {
  const [enabled, setEnabled] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const scrollYRef = useRef(0);

  // Decide once whether to run the scroll loop. Re-evaluate on viewport size
  // changes (e.g., orientation change) and on reduced-motion preference flips.
  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 640px)").matches;

    const evaluate = () => {
      const recheckReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const recheckMobile = window.matchMedia("(max-width: 640px)").matches;
      // Disable on mobile (saves CPU + battery) and when user prefers reduced motion.
      setEnabled(!recheckReduced && !recheckMobile);
    };

    evaluate();

    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMq.addEventListener("change", evaluate);
    window.addEventListener("resize", evaluate, { passive: true });

    return () => {
      reducedMq.removeEventListener("change", evaluate);
      window.removeEventListener("resize", evaluate);
    };
  }, []);

  // Throttled scroll handler — updates ONE CSS variable per frame max.
  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let ticking = false;

    const apply = () => {
      if (wrapperRef.current) {
        // Single transform: translate3d is GPU-friendly and avoids layout.
        // The orbs are positioned with top/left in CSS — we only nudge Y.
        wrapperRef.current.style.setProperty(
          "--parallax-y",
          `${scrollYRef.current * -0.08}px`
        );
      }
      ticking = false;
    };

    const onScroll = () => {
      scrollYRef.current = window.scrollY;
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(apply);
      }
    };

    // Initial sync
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  // Memoize the wrapper style so the object reference is stable.
  const wrapperStyle = useMemo(
    () =>
      ({
        // Single GPU-friendly transform driven by --parallax-y from the JS loop.
        transform: "translate3d(0, var(--parallax-y, 0), 0)",
        willChange: enabled ? "transform" : "auto",
      }) as React.CSSProperties,
    [enabled]
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Static orbs — no per-frame JS work. CSS only handles blur/position. */}
      <div
        ref={wrapperRef}
        className="absolute inset-0"
        style={wrapperStyle}
      >
        <div
          className="absolute -top-32 left-[15%] h-[50vh] w-[50vh] rounded-full blur-3xl opacity-60"
          style={{
            background:
              "radial-gradient(circle, hsl(210 55% 45% / 0.12), transparent 60%)",
          }}
        />
        <div
          className="absolute top-[45%] right-[-15%] h-[60vh] w-[60vh] rounded-full blur-3xl opacity-50"
          style={{
            background:
              "radial-gradient(circle, hsl(218 45% 50% / 0.08), transparent 60%)",
          }}
        />
        <div
          className="absolute bottom-[-15%] left-[25%] h-[50vh] w-[50vh] rounded-full blur-3xl opacity-60"
          style={{
            background:
              "radial-gradient(circle, hsl(210 55% 40% / 0.10), transparent 60%)",
          }}
        />
      </div>

      {/* Grid + scanline overlays — pure CSS, no animation cost. */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-0 scanline opacity-50" />
    </div>
  );
};

export default ParallaxBackdrop;