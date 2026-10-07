"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef, useEffect, useState } from "react";

/**
 * Soft parallax orbs + grid behind all content.
 * Optimized: reduced motion on coarse-pointer devices, memoized transforms,
 * lazy activation via IntersectionObserver, responsive blur intensity.
 */
export const ParallaxBackdrop = () => {
  const { scrollY } = useScroll();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  // Detect coarse pointer (touch devices) for reduced motion
  const isCoarse = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(pointer: coarse)").matches;
  }, []);

  // Detect reduced motion preference
  const prefersReduced = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  // Lazy activation: only animate when visible in viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollMultiplier = isCoarse ? 0.3 : 1;

  const y1 = useTransform(scrollY, [0, 1000], [0, -80 * scrollMultiplier]);
  const y2 = useTransform(scrollY, [0, 1000], [0, 60 * scrollMultiplier]);
  const y3 = useTransform(scrollY, [0, 1000], [0, -40 * scrollMultiplier]);

  const gradient1 = useMemo(
    () =>
      "radial-gradient(circle, hsl(210 55% 45% / 0.12), transparent 60%)",
    []
  );

  const gradient2 = useMemo(
    () =>
      "radial-gradient(circle, hsl(218 45% 50% / 0.08), transparent 60%)",
    []
  );

  const gradient3 = useMemo(
    () =>
      "radial-gradient(circle, hsl(210 55% 40% / 0.10), transparent 60%)",
    []
  );

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ willChange: "transform" }}
    >
      <motion.div
        style={{ y: y1 }}
        className="absolute -top-32 left-[15%] h-[50vh] w-[50vh] rounded-full blur-[80px] sm:blur-[100px] md:blur-[120px]"
        animate={isVisible && !prefersReduced ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="h-full w-full" style={{ background: gradient1 }} />
      </motion.div>

      <motion.div
        style={{ y: y2 }}
        className="absolute top-[45%] right-[-15%] h-[60vh] w-[60vh] rounded-full blur-[100px] sm:blur-[120px] md:blur-[140px]"
        animate={isVisible && !prefersReduced ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="h-full w-full" style={{ background: gradient2 }} />
      </motion.div>

      <motion.div
        style={{ y: y3 }}
        className="absolute bottom-[-15%] left-[25%] h-[50vh] w-[50vh] rounded-full blur-[80px] sm:blur-[100px] md:blur-[120px]"
        animate={isVisible && !prefersReduced ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="h-full w-full" style={{ background: gradient3 }} />
      </motion.div>

      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-0 scanline opacity-50" />
    </div>
  );
};

export default ParallaxBackdrop;