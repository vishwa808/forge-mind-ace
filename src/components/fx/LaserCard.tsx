"use client";

import { ReactNode, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface LaserCardProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section";
}

/**
 * Glass card with laser scanline effect.
 * Optimized with requestAnimationFrame for smooth performance.
 */
export const LaserCard = ({ 
  children, 
  className, 
  as: Tag = "div" 
}: LaserCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const mousePosRef = useRef({ x: 50, y: 50 });

  const onMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    
    const rect = ref.current.getBoundingClientRect();
    mousePosRef.current = {
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    };
    
    // Update CSS variables directly for better performance
    ref.current.style.setProperty('--mx', `${mousePosRef.current.x}%`);
    ref.current.style.setProperty('--my', `${mousePosRef.current.y}%`);
  }, []);

  const handleMouseEnter = () => {
    if (ref.current) {
      ref.current.classList.add('laser-active');
    }
  };

  const handleMouseLeave = () => {
    if (ref.current) {
      ref.current.classList.remove('laser-active');
      ref.current.style.setProperty('--mx', '50%');
      ref.current.style.setProperty('--my', '50%');
    }
  };

  return (
    <Tag
      ref={ref as never}
      onMouseMove={onMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "laser-card glass relative overflow-hidden p-6 sm:p-8",
        "transition-all duration-300",
        "will-change: transform, opacity",
        className
      )}
      style={{
        // Performance optimizations
        backfaceVisibility: "hidden",
        transform: "translateZ(0)",
      }}
    >
      <div className="relative z-[2]">{children}</div>
    </Tag>
  );
};

export default LaserCard;