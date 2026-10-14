"use client";

import { ReactNode, useState, useEffect } from "react";
import { motion, Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/fx/ScrollReveal";

type Mode = "rise" | "blur" | "split" | "unfold";

interface RevealProps {
  children: ReactNode;
  mode?: Mode;
  delay?: number;
  className?: string;
  /** Use IntersectionObserver instead of Framer Motion's whileInView (default: false) */
  useIO?: boolean;
  /** Trigger threshold (0-1) */
  threshold?: number;
  /** Duration in seconds, overrides Framer default */
  duration?: number;
}

const reducedVariants: Record<Mode, Variants> = {
  rise: {
    hidden: { opacity: 0 },
    show: { opacity: 1 },
  },
  blur: {
    hidden: { opacity: 0 },
    show: { opacity: 1 },
  },
  split: {
    hidden: { opacity: 0 },
    show: { opacity: 1 },
  },
  unfold: {
    hidden: { opacity: 0 },
    show: { opacity: 1 },
  },
};

const variants: Record<Mode, Variants> = {
  rise: {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  },
  blur: {
    hidden: { opacity: 0, filter: "blur(12px)", y: 12 },
    show: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  },
  split: {
    hidden: { opacity: 0, x: -24 },
    show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  },
  unfold: {
    hidden: { opacity: 0, y: 18, scaleY: 0.96 },
    show: { opacity: 1, y: 0, scaleY: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  },
};

const dirMap: Record<Mode, "up" | "down" | "left" | "right"> = {
  rise: "up",
  blur: "up",
  split: "left",
  unfold: "up",
};

/**
 * Animated reveal component.
 * Uses Framer Motion's whileInView by default (GPU-friendly: opacity, transform, filter).
 * Falls back to IntersectionObserver when `useIO` is true.
 * Automatically reduces animations when `prefers-reduced-motion` is active.
 */
export const Reveal = ({
  children,
  mode = "rise",
  delay = 0,
  className,
  useIO = false,
  threshold,
  duration,
}: RevealProps) => {
  const prefersReduced = useIsReducedMotion();
  const activeVariants = prefersReduced ? reducedVariants : variants;
  const dur = duration ?? 0.8;

  if (useIO) {
    return (
      <ScrollReveal
        className={className}
        direction={dirMap[mode]}
        delay={delay * 1000}
        duration={dur * 1000}
        threshold={threshold ?? 0.15}
      >
        {children}
      </ScrollReveal>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: threshold ?? 0.25 }}
      variants={activeVariants[mode]}
      transition={{ delay, duration: dur }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
};

/** Returns true when the user has requested reduced motion via OS/browser settings. */
function useReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  if (typeof window !== "undefined") {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", handler);
    // Return current value (hook already captured the ref above)
    return prefersReduced;
  }

  return false;
}

// Separate cleanup hook to prevent the memory leak in useReducedMotion
function useReducedMotionListener(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    if (typeof mq.addEventListener === "function") mq.addEventListener("change", handler);
    else mq.addListener(handler);
    return () => {
      if (typeof mq.removeEventListener === "function") mq.removeEventListener("change", handler);
      else mq.removeListener(handler);
    };
  }, []);

  return prefersReduced;
}

function useIsReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return useReducedMotionListener();
}

export default Reveal;
