"use client";

import React from "react";
import { cn } from "@/lib/utils";

type LogoSize = "sm" | "md" | "lg";

interface LogoProps {
  compact?: boolean;
  size?: LogoSize;
  className?: string;
}

const sizeMap: Record<LogoSize, { width: string; height: string; px: number }> = {
  sm: { width: "h-8 w-8", height: "h-8 w-8", px: 32 },
  md: { width: "h-10 w-10 sm:h-12 sm:w-12", height: "h-10 w-10 sm:h-12 sm:w-12", px: 48 },
  lg: { width: "h-14 w-14 sm:h-16 sm:w-16", height: "h-14 w-14 sm:h-16 sm:w-16", px: 64 },
};

export const Logo = ({
  compact = false,
  size = "md",
  className,
}: LogoProps) => {
  const { width, height, px } = sizeMap[size];

  return (
    <a
      href="/"
      className={cn(
        "group inline-flex items-center gap-3 sm:gap-5",
        "transition-transform duration-300",
        "hover:scale-105",
        className
      )}
      aria-label="A Square Innovations home"
    >
      <img
        src="/new-asi.png"
        alt="A Square Innovations"
        width={px}
        height={px}
        decoding="async"
        fetchPriority="high"
        className={cn(
          "block object-contain",
          width,
          height,
          "transition-transform duration-300 group-hover:scale-105"
        )}
      />
      {(!compact && size !== "sm") && (
        <span className={cn(
          "flex flex-col leading-none",
          "text-primary",
          "font-sans",
          "tracking-wide",
          className
        )}>
          <span className={cn(
            "font-black text-xs sm:text-sm md:text-base lg:text-lg tracking-tighter",
            "transition-colors duration-300",
            "group-hover:text-primary/90"
          )}>
            A SQUARE
          </span>
          <span className={cn(
            "mt-0.5 font-semibold text-[10px] sm:text-xs md:text-[10px] lg:text-sm tracking-wide",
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