"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right" | "none";

interface ScrollRevealProps {
  children: ReactNode;
  /** CSS class names */
  className?: string;
  /** Transform direction */
  direction?: Direction;
  /** Delay in ms (0-1000) */
  delay?: number;
  /** Duration in ms (200-1200) */
  duration?: number;
  /** Start offset in px before triggering */
  threshold?: number;
  /** If true, animate out when scrolling up (default: false) */
  animateOut?: boolean;
  /** If true, only animate once (default: true) */
  once?: boolean;
}

/**
 * Lightweight scroll reveal using IntersectionObserver.
 * GPU-friendly: only animates `transform` and `opacity`.
 * Respects `prefers-reduced-motion: reduce` by showing content immediately.
 * Cleans up observer on unmount to prevent memory leaks.
 */
export const ScrollReveal = ({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 600,
  threshold = 0.15,
  animateOut = false,
  once = true,
}: ScrollRevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect reduced motion — show content immediately without animation
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (animateOut) {
          setVisible(false);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, animateOut, once]);

  const getInitialTransform = (): string => {
    switch (direction) {
      case "up":
        return "translateY(24px)";
      case "down":
        return "translateY(-24px)";
      case "left":
        return "translateX(24px)";
      case "right":
        return "translateX(-24px)";
      case "none":
        return "none";
    }
  };

  return (
    <div
      ref={ref}
      className={cn("will-change-transform", className)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : getInitialTransform(),
        transition: `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        // On reduced motion: override transitions to zero
        transitionDelay: window.matchMedia("(prefers-reduced-motion: reduce)")
          .matches
          ? "0ms"
          : `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
