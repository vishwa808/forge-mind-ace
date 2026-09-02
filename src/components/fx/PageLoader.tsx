"use client";

/**
 * Minimal page-level loading indicator shown during lazy route imports.
 * Uses CSS animation only — no JS, no layout, no reflow.
 * The loader is invisible to users with reduced-motion preference.
 */
export const PageLoader = () => {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced) return null;

  return (
    <div
      aria-label="Loading page"
      role="status"
      className="pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center bg-background/60 backdrop-blur-sm"
    >
      <span className="loader-ring" aria-hidden="true" />
    </div>
  );
};
