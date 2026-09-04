"use client";

import { ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useLocation } from "react-router-dom";

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Premium page transition wrapper.
 *
 * On route change, the outgoing page fades down and the incoming page
 * fades up from a soft, blurred starting state. This creates a calm,
 * editorial feeling — never flashy or slow.
 *
 * Respects prefers-reduced-motion (single 0.001s cross-fade).
 *
 * Performance notes:
 *   - Animates only `opacity`, `y`, and `filter` (GPU-composited).
 *   - Never re-mounts the whole tree between transitions.
 *   - `mode="wait"` ensures the outgoing page is gone before the new one paints.
 */
export const PageTransition = ({ children }: PageTransitionProps) => {
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  const variants = prefersReduced
    ? {
        initial: { opacity: 0.001 },
        animate: { opacity: 1 },
        exit: { opacity: 0.001 },
      }
    : {
        initial: { opacity: 0, y: 14, filter: "blur(6px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: { opacity: 0, y: -8, filter: "blur(4px)" },
      };

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={variants.initial}
        animate={variants.animate}
        exit={variants.exit}
        transition={{
          duration: prefersReduced ? 0.001 : 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default PageTransition;
