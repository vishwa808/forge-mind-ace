"use client";

import { ReactNode, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

/**
 * Simple fade-in component with optimized performance.
 * Uses CSS opacity transitions for better performance.
 */
export const FadeIn = ({ 
  children, 
  className,
  delay = 0,
  duration = 0.3 
}: FadeInProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration, ease: "easeOut" }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
};

export default FadeIn;