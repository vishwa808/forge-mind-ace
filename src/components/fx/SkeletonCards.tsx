"use client";

import { cn } from "@/lib/utils";

interface SkeletonCardProps {
  className?: string;
  lines?: number;
}

/** Stable line widths — no Math.random() to avoid hydration mismatch. */
const LINE_WIDTHS = ["95%", "80%", "90%", "70%", "85%"] as const;

/**
 * Skeleton card shown during async data fetching.
 * Uses shimmer animation with zero layout shift.
 * Fully hidden when prefers-reduced-motion is active.
 */
export const SkeletonCard = ({ className, lines = 3 }: SkeletonCardProps) => {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced) return null;

  return (
    <div className={cn("space-y-3", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="skeleton h-4 rounded"
          style={{ width: LINE_WIDTHS[i % LINE_WIDTHS.length] }}
        />
      ))}
    </div>
  );
};

interface SkeletonBlockProps {
  className?: string;
}

/** A single skeleton block — useful for placeholder layouts. */
export const SkeletonBlock = ({ className }: SkeletonBlockProps) => {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced) return null;

  return <div className={cn("skeleton h-5 w-full rounded", className)} />;
};

/**
 * Full card skeleton for open roles loading state.
 * Matches the shape of LaserCard-based role cards.
 */
export const RoleCardSkeleton = () => {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div className="glass rounded-xl p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          {reduced ? (
            <div className="h-6 w-48 rounded bg-muted" />
          ) : (
            <div className="skeleton h-6 w-48 rounded" />
          )}
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={cn(
                  "h-3 w-20 rounded",
                  reduced ? "bg-muted" : "skeleton"
                )}
              />
            ))}
          </div>
        </div>
        <div className={cn("h-9 w-24 rounded-md", reduced ? "bg-muted" : "skeleton")} />
      </div>
      <div className="mt-4 space-y-2">
        <SkeletonCard lines={4} />
      </div>
    </div>
  );
};
