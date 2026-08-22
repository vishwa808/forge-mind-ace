"use client";

import React from "react";
import { cn } from "@/lib/utils";

type LogoSize = "sm" | "md" | "lg";

interface LogoProps {
  compact?: boolean;
  size?: LogoSize;
  className?: string;
}

export const Logo = ({ 
  compact = false, 
  size = "md", 
  className 
}: LogoProps) => {
  const sizeMap: Record<LogoSize, { width: string; height: string }> = {
    sm: { width: "h-8 w-8", height: "h-8 w-8" },
    md: { width: "h-12 w-12", height: "h-12 w-12" },
    lg: { width: "h-16 w-16", height: "h-16 w-16" },
  };

  const { width, height } = sizeMap[size];

  return (
    <a
      href="/"
      className={cn(
        "group inline-flex items-center gap-4 sm:gap-5",
        "transition-transform duration-300",
        "hover:scale-105",
        className
      )}
      aria-label="A Square Innovations home"
    >
      <img
        src="/new-asi.png"
        alt="A Square Innovations"
        className={cn(
          "block object-contain",
          width,
          height,
          "transition-transform duration-300 group-hover:scale-105"
        )} loading="lazy" />
      {(!compact && size !== "sm") && (
        <span className={cn(
          "flex flex-col leading-none",
          "text-primary",
          "font-sans",
          "tracking-wide",
          className
        )}>
          <span className={cn(
            "font-black text-2xl md:text-3xl lg:text-4xl tracking-tighter",
            "transition-colors duration-300",
            "group-hover:text-primary/90"
          )}>
            A SQUARE
          </span>
          <span className={cn(
            "mt-1 font-semibold text-xl md:text-2xl lg:text-3xl tracking-normal",
            "transition-colors duration-300",
            "group-hover:text-primary/90"
          )}>
            Innovations
          </span>
        </span>
      )}
    </a>
  );
};