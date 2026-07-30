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
    sm: { width: "h-8 w-8", height: "h-8 w-8" },
    md: { width: "h-12 w-12", height: "h-12 w-12" },
    lg: { width: "h-16 w-16", height: "h-16 w-16" },
  };

  const { width, height } = sizeMap[size];

  return (
    <Link
      to="/"
      className={cn(
        "group inline-flex items-center gap-3 sm:gap-4",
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
        )} />
      {(!compact && size !== "sm") && (
        <span className={cn(
          "flex flex-col leading-none",
          className
        )}>
          <span className={cn(
            "font-bold text-2xl md:text-3xl lg:text-4xl text-primary tracking-tight",
            "font-sans"
          )}>
            A SQUARE
          </span>
          <span className={cn(
            "mt-1 font-semibold text-xl md:text-2xl lg:text-3xl text-primary",
            "font-sans"
          )}>
            Innovations
          </span>
        </span>
      )}
    </Link>
  );
};