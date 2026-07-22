import { ReactNode } from "react";
import { motion, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type Mode = "split" | "unfold" | "rise" | "blur";

interface RevealProps {
  children: ReactNode;
  mode?: Mode;
  delay?: number;
  className?: string;
}

const variants: Record<Mode, Variants> = {
  // Center-line reveal — opens like a movie title card
  split: {
    hidden: { clipPath: "inset(0 50% 0 50%)", opacity: 0.0 },
    show: {
      clipPath: "inset(0 0% 0 0%)", opacity: 1,
      transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] },
    },
  },
  // Vertical unfold
  unfold: {
    hidden: { clipPath: "inset(50% 0 50% 0)", opacity: 0 },
    show: {
      clipPath: "inset(0% 0 0% 0)", opacity: 1,
      transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] },
    },
  },
  rise: {
    hidden: { y: 60, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] } },
  },
  blur: {
    hidden: { filter: "blur(14px)", opacity: 0, y: 24 },
    show: { filter: "blur(0px)", opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } },
  },
};

export const Reveal = ({ children, mode = "rise", delay = 0, className }: RevealProps) => (
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.25 }}
    variants={variants[mode]}
    transition={{ delay }}
    className={cn(className)}
  >
    {children}
  </motion.div>
);
