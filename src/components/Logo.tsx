import { Link } from "react-router-dom";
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
    sm: { width: "h-6 w-6", height: "h-6 w-6" },
    md: { width: "h-9 w-9", height: "h-9 w-9" },
    lg: { width: "h-10 w-10", height: "h-10 w-10" },
  };

  const { width, height } = sizeMap[size];

  return (
    <Link
      to="/"
      className={cn(
        "group inline-flex items-center gap-2 sm:gap-3 sm:trtracking-tight",
        "text-primary",
        className
      )}
      aria-label="A Square Innovations home"
    >
      <img
        src="/new-asi.png"
        alt="A Square Innovitions"
        className={cn(
          "block object-contain",
          width,
          height,
          "transition-transform duration-200 group-hover:scale-105"
        )} />
      {(!compact && size !== "sm") && (
        <span className={cn(
          "font-sans",
          "tracking-wide",
          "text-primary",
          "title-case",
          "capitalize-lowercase",
          "font-semibold",
          "sm:text-base",
          "md:text-lg",
          "lg:text-xl",
          "leading-snug",
          "lg:leading-none",
          className
        )}>
          A SQUARE
          <span className="block mt-0.5">Innovations</span>
        </span>
      )}
    </Link>
  );
};