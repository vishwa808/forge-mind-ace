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
        "group inline-flex items-center gap-2.5 sm:gap-3.5 sm:tracking-tight",
        "text-primary",
        "font-sans",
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
          "transition-transform duration-300 group-hover:scale-105",
          "transform-rotate-0"
        )} />
      {(!compact && size !== "sm") && (
        <span className={cn(
          "flex flex-col leading-none",
          "text-primary",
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
          <span className="font-bold tracking-tight">A SQUARE</span>
          <span className="mt-0.5 font-medium tracking-normal">Innovations</span>
        </span>
      )}
    </Link>
  );
};