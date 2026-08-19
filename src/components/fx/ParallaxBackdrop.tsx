"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useFXSettings } from "./FXSettingsContext";

export const ParallaxBackdrop = () => {
  const { settings } = useFXSettings();
  const y1 = useMotionValue(0);
  const y2 = useMotionValue(0);
  const y3 = useMotionValue(0);
  const sy1 = useSpring(y1, { stiffness: 50, damping: 30 });
  const sy2 = useSpring(y2, { stiffness: 40, damping: 28 });
  const sy3 = useSpring(y3, { stiffness: 45, damping: 30 });

  useEffect(() => {
    if (!settings.enabled) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const onScroll = () => {
      const scrollY = window.scrollY;
      y1.set(scrollY * 0.15);
      y2.set(scrollY * -0.1);
      y3.set(scrollY * 0.08);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [settings.enabled]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        style={{ y: sy1 }}
        className="absolute -top-40 left-[10%] h-[60vh] w-[60vh] rounded-full blur-[120px]"
      >
        <div className="h-full w-full" style={{ background: "radial-gradient(circle, hsl(210 55% 45% / 0.18), transparent 60%)" }} />
      </motion.div>
      <motion.div style={{ y: sy2 }} className="absolute top-[40%] right-[-10%] h-[70vh] w-[70vh] blur-[140px]">
        <div className="h-full w-full" style={{ background: "radial-gradient(circle, hsl(218 45% 50% / 0.10), transparent 60%)" }} />
      </motion.div>
      <motion.div style={{ y: sy3 }} className="absolute bottom-[-20%] left-[20%] h-[60vh] w-[60vh] blur-[120px]">
        <div className="h-full w-full" style={{ background: "radial-gradient(circle, hsl(210 55% 40% / 0.12), transparent 60%)" }} />
      </motion.div>
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0 scanline opacity-60" />
    </div>
  );
};