"use client";

import { ReactNode, useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/fx/ScrollReveal";

type Mode = "rise" | "blur" | "split" | "unfold";

interface RevealProps {
  children: ReactNode;
  mode?: Mode;
  delay?: number;
  className?: string;
  useIO?: boolean;
  threshold?: number;
  duration?: number;
}

const reducedVariants: Record<Mode, Variants> = {
  rise: { hidden: { opacity: 0 }, show: { opacity: 1 } },
  blur: { hidden: { opacity: 0 }, show: { opacity: 1 } },
  split: { hidden: { opacity: 0 }, show: { opacity: 1 } },
  unfold: { hidden: { opacity: 0 }, show: { opacity: 1 } },
};

const variants: Record<Mode, Variants> = {
  rise: { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } },
  blur: { hidden: { opacity: 0, filter: "blur(12px)", y: 12 }, show: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 0.8, ease: "easeOut" } } },
  split: { hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } },
  unfold: { hidden: { opacity: 0, y: 18, scaleY: 0.96 }, show: { opacity: 1, y: 0, scaleY: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } },
};

const direction: Record<Mode, "up" | "down" | "left" | "right"> = { rise: "up", blur: "up", split: "left", unfold: "up" };

export const Reveal = ({ children, mode = "rise", delay = 0, className, useIO = false, threshold, duration }: RevealProps) => {
  const prefersReduced = useReducedMotionPreference();
  const dur = duration ?? 0.8;

  if (useIO) {
    return <ScrollReveal className={className} direction={direction[mode]} delay={prefersReduced ? 0 : delay * 1000} duration={prefersReduced ? 1 : dur * 1000} threshold={threshold ?? 0.15}>{children}</ScrollReveal>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: threshold ?? 0.25 }}
      variants={prefersReduced ? reducedVariants[mode] : variants[mode]}
      transition={prefersReduced ? { duration: 0.01 } : { delay, duration: dur }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
};

function useReducedMotionPreference() {
  const [reduced, setReduced] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = (event: MediaQueryListEvent) => setReduced(event.matches);
    setReduced(media.matches);
    media.addEventListener?.("change", update);
    if (!media.addEventListener) media.addListener(update);
    return () => {
      media.removeEventListener?.("change", update);
      if (!media.removeEventListener) media.removeListener(update);
    };
  }, []);

  return reduced;
}

export default Reveal;
