"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HeroLine {
  text: string;
  className?: string;
}

interface CinematicHeroProps {
  /** Headline lines to display */
  lines: HeroLine[];
  /** Delay before the eyebrow label appears */
  eyebrowDelay?: number;
  /** Base delay before text animation starts */
  baseDelay?: number;
  /** Stagger delay between each line */
  lineDelay?: number;
  /** CSS class(es) for the wrapper */
  className?: string;
}

/**
 * CinematicHero — premium multi-line headline animation.
 *
 * Each line clips from the bottom with a blur that clears as it rises,
 * creating the "typewriter-from-fog" effect. Fully GPU-composited via
 * transform/opacity/filter so it never blocks the main thread.
 *
 * Respects `prefers-reduced-motion`: lines become instantly visible.
 */
export const CinematicHero = ({
  lines,
  eyebrowDelay = 0.1,
  baseDelay = 0.2,
  lineDelay = 0.3,
  className,
}: CinematicHeroProps) => {
  const [mounted, setMounted] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) {
    // SSR / pre-hydration: render static text to avoid layout flash
    return (
      <div className={cn("space-y-2", className)}>
        {lines.map((line, i) => (
          <p key={i} className={line.className}>
            {line.text}
          </p>
        ))}
      </div>
    );
  }

  if (prefersReduced) {
    return (
      <div className={cn("space-y-2", className)}>
        {lines.map((line, i) => (
          <p key={i} className={line.className}>
            {line.text}
          </p>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("space-y-2", className)}>
      {lines.map((line, i) => {
        const delay = baseDelay + i * lineDelay;
        return (
          <div
            key={i}
            className="overflow-hidden"
          >
            <motion.p
              initial={{ y: "100%", opacity: 0, filter: "blur(16px)" }}
              animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
              transition={{
                duration: 1.1,
                delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={line.className}
            >
              {line.text}
            </motion.p>
          </div>
        );
      })}
    </div>
  );
};

export default CinematicHero;
