"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useMemo } from "react";

/**
 * Soft parallax orbs + grid behind all content.
 * Optimized: reduced motion on coarse-pointer devices, memoized transforms.
 */
export const ParallaxBackdrop = () => {
  const { scrollY } = useScroll();

  // Reduce parallax intensity on touch devices for better performance
  const isCoarse = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(pointer: coarse)").matches;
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
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ willChange: "transform" }}
    >
      <motion.div
        style={{ y: y1 }}
        className="absolute -top-32 left-[15%] h-[50vh] w-[50vh] rounded-full blur-[100px] sm:blur-[120px]"
      >
        <div className="h-full w-full" style={{ background: gradient1 }} />
      </motion.div>

      <motion.div
        style={{ y: y2 }}
        className="absolute top-[45%] right-[-15%] h-[60vh] w-[60vh] blur-[120px] sm:blur-[140px]"
      >
        <div className="h-full w-full" style={{ background: gradient2 }} />
      </motion.div>

      <motion.div
        style={{ y: y3 }}
        className="absolute bottom-[-15%] left-[25%] h-[50vh] w-[50vh] blur-[100px] sm:blur-[120px]"
      >
        <div className="h-full w-full" style={{ background: gradient3 }} />
      </motion.div>

      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-0 scanline opacity-50" />
    </div>
  );
};

export default ParallaxBackdrop;