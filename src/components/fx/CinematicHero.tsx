"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CinematicHeroProps {
  /** Array of words or lines to animate in sequence */
  lines: Array<{ text: string; className?: string }>;
  eyebrow?: ReactNode;
  eyebrowDelay?: number;
  className?: string;
  /** Base delay before the first line (default: 0.1s) */
  baseDelay?: number;
  /** Delay between each line (default: 0.15s) */
  lineDelay?: number;
}

/**
 * Cinematic word-by-word hero title reveal.
 * Each line animates in word-by-word with a smooth stagger.
 * Respects prefers-reduced-motion by showing content immediately.
 */
export const CinematicHero = ({
  lines,
  eyebrow,
  eyebrowDelay = 0,
  className,
  baseDelay = 0.1,
  lineDelay = 0.15,
}: CinematicHeroProps) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className={cn("space-y-1", className)}>
        {eyebrow && <div>{eyebrow}</div>}
        {lines.map((line, li) => (
          <h1 key={li} className={line.className}>
            {line.text}
          </h1>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("space-y-1", className)}>
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: eyebrowDelay, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow}
        </motion.div>
      )}

      {lines.map((line, li) => {
        const words = line.text.trim().split(/\s+/);
        const lineDelayTotal = baseDelay + eyebrowDelay + li * lineDelay;

        return (
          <motion.h1
            key={li}
            className={cn("inline-block", line.className)}
            initial="hidden"
            animate="visible"
          >
            {words.map((word, wi) => (
              <motion.span
                key={wi}
                className="inline-block mr-[0.28em]"
                variants={{
                  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: {
                      duration: 0.65,
                      delay: lineDelayTotal + wi * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>
        );
      })}
    </div>
  );
};

export default CinematicHero;