import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type LogoSize = "sm" | "md" | "lg";

interface LogoProps {
  compact?: boolean;
  size?: LogoSize;
  className?: string;
}

export const Logo = ({ compact = false, size = "md", className }: LogoProps) => {
  const sizeMap: Record<LogoSize, { width: string; height: string }> = {
    sm: { width: "h-8 w-8", md: "h-9 w-9", lg: "h-10 w-10" },
  };
  
  // Safely get size config with fallback to md
  const sizeConfig = sizeMap[size] || sizeMap.md;
  const { width, height } = sizeConfig;

  return (
    <Link
      to="/"
      className={cn("group flex shrink-0 items-center gap-2 sm:gap-2.5", className)}
      aria-label="A Square Innovations home"
    >
      <img
        src="/new-asi.png"
        alt="A Square Innovations"
        className={cn(`${width} ${height}`, "group-hover:opacity-90")}
      />
      {!compact && (
        <span className="flex min-w-0 flex-col leading-none">
          <span className={cn("font-semibold tracking-wide text-foreground")}>
            A SQUARE
          </span>
          <span className={cn("font-medium uppercase tracking-[0.18em] text-primary")}>
            Innovations
          </span>
        </span>
      )}
    </Link>
  );
};