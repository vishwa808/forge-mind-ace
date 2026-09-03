"use client";

import { ReactNode, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";

interface LaserCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Glass card with laser scanline effect.
 * Uses CSS custom properties for the mouse-tracking laser beam.
 * GPU-friendly: only transforms and opacity are animated.
 */
export const LaserCard = ({ children, className }: LaserCardProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty(
      "--mx",
      `${((e.clientX - rect.left) / rect.width) * 100}%`
    );
    ref.current.style.setProperty(
      "--my",
      `${((e.clientY - rect.top) / rect.height) * 100}%`
    );
  }, []);

  const handleMouseEnter = useCallback(() => {
    ref.current?.classList.add("laser-active");
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (ref.current) {
      ref.current.classList.remove("laser-active");
      ref.current.style.setProperty("--mx", "50%");
      ref.current.style.setProperty("--my", "50%");
    }
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "laser-card glass relative overflow-hidden p-6 sm:p-8",
        "transition-all duration-300 will-change-transform",
        className
      )}
    >
      <div className="relative z-[2]">{children}</div>
    </div>
  );
};

export default LaserCard;
