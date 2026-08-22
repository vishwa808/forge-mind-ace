"use client";

import { ReactNode, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
  disabled?: boolean;
}

/**
 * Magnetic cursor effect with performance optimizations.
 * Uses spring physics for smooth, natural movement.
 */
export const Magnetic = ({ 
  children, 
  strength = 0.3, 
  className,
  disabled = false 
}: MagneticProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Use spring for smooth, natural movement
  const springX = useSpring(x, {
    stiffness: 200,
    damping: 20,
    mass: 0.5,
  });

  const springY = useSpring(y, {
    stiffness: 200,
    damping: 20,
    mass: 0.5,
  });

  const onMove = (e: React.MouseEvent) => {
    if (disabled || !ref.current) return;
    
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    
    x.set(deltaX * strength);
    y.set(deltaY * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ 
        x: disabled ? 0 : springX, 
        y: disabled ? 0 : springY,
        display: "inline-block",
        // Performance optimizations
        willChange: "transform",
        backfaceVisibility: "hidden",
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
};

export default Magnetic;