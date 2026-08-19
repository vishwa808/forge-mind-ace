"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/** Soft parallax orbs + grid behind all content. */
export const ParallaxBackdrop = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, -120]);
  const y2 = useTransform(scrollY, [0, 1000], [0, 90]);
  const y3 = useTransform(scrollY, [0, 1000], [0, -60]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        style={{ y: y1 }}
        className="absolute -top-40 left-[10%] h-[60vh] w-[60vh] rounded-full blur-[120px]"
      >
        <div
          className="h-full w-full"
          style={{ background: "radial-gradient(circle, hsl(210 55% 45% / 0.18), transparent 60%)" }}
        />
      </motion.div>
      <motion.div style={{ y: y2 }} className="absolute top-[40%] right-[-10%] h-[70vh] w-[70vh] blur-[140px]">
        <div
          className="h-full w-full"
          style={{ background: "radial-gradient(circle, hsl(218 45% 50% / 0.10), transparent 60%)" }}
        />
      </motion.div>
      <motion.div style={{ y: y3 }} className="absolute bottom-[-20%] left-[20%] h-[60vh] w-[60vh] blur-[120px]">
        <div
          className="h-full w-full"
          style={{ background: "radial-gradient(circle, hsl(210 55% 40% / 0.12), transparent 60%)" }}
        />
      </motion.div>
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0 scanline opacity-60" />
    </div>
  );
};

export default ParallaxBackdrop;