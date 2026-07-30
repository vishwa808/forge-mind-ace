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
        "group flex items-center gap-1.5 sm:gap-2.5 shrink-0",
        className
      )}
      aria-label="A Square Innovations home"
    >
      <img
        src="/new-asi.png"
        alt="A Square Innovations"
        className={cn(
          "group-hover:opacity-90 object-contain",
          width,
          height
        )} />
      {!compact && (
        <span className="flex min-w-0 flex-col leading-none">
          <span className={cn(
            "text-2xl md:text-3xl font-bold tracking-tight text-primary",
            "font-semibold",
            "tracking-[0.15em]"
          )}>
            A SQUARE
          </span>
          <span className={cn(
            "mt-1 text-lg md:text-xl font-medium tracking-normal text-primary",
            "text-foreground"
          )}>
            Innovations
          </span>
        </span>
      )}
    </Link>
  );
};