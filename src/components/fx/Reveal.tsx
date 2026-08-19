<<<<<<< HEAD
"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useFXSettings } from "./FXSettingsContext";

type RevealMode = "rise" | "fade" | "blur" | "unfold" | "split";

interface RevealProps {
  children: ReactNode;
  mode?: RevealMode;
=======
import { ReactNode } from "react";
import { motion, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type Mode = "rise" | "blur" | "split" | "unfold";

interface RevealProps {
  children: ReactNode;
  mode?: Mode;
>>>>>>> 01a5fb2a56ec788216ffdeebca688176116e3f92
  delay?: number;
  className?: string;
}

<<<<<<< HEAD
const variants = {
  rise: {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60, damping: 18 } },
  },
  fade: {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.6 } },
  },
  blur: {
    hidden: { opacity: 0, filter: "blur(12px)" },
    show: { opacity: 1, filter: "blur(0px)", transition: { duration: 0.8 } },
  },
  unfold: {
    hidden: { opacity: 0, scale: 0.96, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 20 } },
  },
  split: {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
=======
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
>>>>>>> 01a5fb2a56ec788216ffdeebca688176116e3f92
  },
};

export const Reveal = ({ children, mode = "rise", delay = 0, className }: RevealProps) => {
<<<<<<< HEAD
  const { settings } = useFXSettings();
  const duration = settings.revealDurationMs / 1000;

=======
>>>>>>> 01a5fb2a56ec788216ffdeebca688176116e3f92
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={variants[mode]}
      transition={{ delay, duration }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
