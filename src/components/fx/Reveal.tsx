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
}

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

export const Reveal = ({ children, mode = "rise", delay = 0, className }: RevealProps) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={variants[mode]}
      transition={{ delay, duration: 0.8 }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;