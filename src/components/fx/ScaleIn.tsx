"use client";

import { ReactNode, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScaleInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  scale?: number;
}

/**
 * Scale-in animation component with optimized performance.
 * Uses transform for better GPU acceleration.
 */
export const ScaleIn = ({ 
  children, 
  className,
  delay = 0,
  duration = 0.25,
  scale = 0.95 
}: ScaleInProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <motion.div
      initial={{ opacity: 0, scale }}
      animate={{ 
        opacity: isVisible ? 1 : 0, 
        scale: isVisible ? 1 : scale 
      }}
      transition={{ 
        duration,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      className={cn(className)}
      style={{
        willChange: "opacity, transform",
        backfaceVisibility: "hidden",
      }}
    >
      {children}
    </motion.div>
  );
};

export default ScaleIn;