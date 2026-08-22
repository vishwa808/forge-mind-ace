import { useEffect, useState, useRef } from "react";

/**
 * Hook to manage reveal animations with performance optimizations.
 * Disables animations for users with prefers-reduced-motion.
 * Uses Intersection Observer for efficient scroll detection.
 */
export const useRevealAnimation = () => {
  const [shouldAnimate, setShouldAnimate] = useState(true);
  const reducedMotionRef = useRef<MediaQueryList | null>(null);

  useEffect(() => {
    // Check for reduced motion preference
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)");
    
    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      setShouldAnimate(!e.matches);
    };

    // Initial check
    setShouldAnimate(!reducedMotionRef.current?.matches);

    // Listen for changes
    reducedMotionRef.current?.addEventListener("change", handleReducedMotionChange);

    return () => {
      reducedMotionRef.current?.removeEventListener("change", handleReducedMotionChange);
    };
  }, []);

  return { shouldAnimate };
};

/**
 * Hook for scroll reveal functionality using Intersection Observer.
 * More performant than scroll event listeners.
 */
export const useScrollReveal = () => {
  const { shouldAnimate } = useRevealAnimation();
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (!shouldAnimate) {
      // If reduced motion, reveal all elements immediately
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        el.classList.add("is-revealed");
      });
      return;
    }

    // Create observer with optimized settings
    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("is-revealed");
            observerRef.current?.unobserve(entry.target);
          }
        }
      },
      { 
        threshold: 0.1,
        rootMargin: "0px 0px -20px 0px" // Trigger slightly before fully visible
      }
    );

    // Observe all elements with data-reveal attribute
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)");
    elements.forEach((el) => observerRef.current?.observe(el));

    // Re-scan on DOM changes
    const mutationObserver = new MutationObserver(() => {
      const newElements = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)");
      newElements.forEach((el) => observerRef.current?.observe(el));
    });

    mutationObserver.observe(document.body, { 
      childList: true, 
      subtree: true 
    });

    return () => {
      observerRef.current?.disconnect();
      mutationObserver.disconnect();
    };
  }, [shouldAnimate]);

  return { shouldAnimate };
};