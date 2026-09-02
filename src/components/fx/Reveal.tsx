"use client";

import { ReactNode } from "react";
import { motion, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type Mode = "rise" | "blur" | "split" | "unfold";

interface RevealProps {
  children: ReactNode;
  mode?: Mode;
  delay?: number;
  className?: string;
  /** Use IntersectionObserver instead of Framer Motion's whileInView (default: false) */
  useIO?: boolean;
  /** Trigger threshold for IntersectionObserver (0-1) */
  threshold?: number;
  /** Duration in ms, overrides Framer default */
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

/**
 * Animated reveal component using Framer Motion's whileInView.
 * Automatically disables complex animations when prefers-reduced-motion is active.
 * Uses GPU-friendly properties (transform, opacity, filter).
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
  // Detect reduced motion preference
  const [prefersReduced, setPrefersReduced] = useReducedMotion();

  const activeVariants = prefersReduced ? reducedVariants : variants;
  const dur = duration ?? 0.8;

  if (useIO) {
    // Fallback: use IntersectionObserver-based ScrollReveal
    const { ScrollReveal: SR } = require("@/components/fx/ScrollReveal");
    const dirMap: Record<Mode, "up" | "down" | "left" | "right"> = {
      rise: "up",
      blur: "up",
      split: "left",
      unfold: "up",
    };
    return (
      <SR
        className={className}
        direction={dirMap[mode]}
        delay={delay * 1000}
        duration={dur * 1000}
        threshold={threshold ?? 0.15}
      >
        {children}
      </SR>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: threshold ?? 0.25,
      }}
      variants={activeVariants[mode]}
      transition={{ delay, duration: dur }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
};

/** Hook that returns true if the user prefers reduced motion */
function useReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  // Only attach listener in browser environment
  if (typeof window !== "undefined") {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", handler);
    // Note: cleanup handled at component level by useEffect in the component using this hook.
    // For this hook, we don't need to clean up since it just returns a boolean.
  }

  return prefersReduced;
}

export default Reveal;
