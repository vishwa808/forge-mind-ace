import { Link } from "react-router-dom";
import logoImg from "@/assets/logo.png";
import { cn } from "@/lib/utils";

type LogoSize = "sm" | "md" | "lg";

interface LogoProps {
  compact?: boolean;
  size?: LogoSize;
  className?: string;
}

const markSize: Record<LogoSize, { box: string; px: number }> = {
  // Mark dimensions per size — explicit width/height on <img> prevents CLS.
  sm: { box: "h-8 w-8 sm:h-9 sm:w-9", px: 36 },
  md: { box: "h-9 w-9 sm:h-10 sm:w-10", px: 40 },
  lg: { box: "h-10 w-10 sm:h-12 sm:w-12", px: 48 },
};

const wordmarkSize: Record<LogoSize, { primary: string; secondary: string }> = {
  sm: { primary: "text-xs sm:text-sm", secondary: "text-[9px] sm:text-[10px]" },
  md: { primary: "text-sm sm:text-base", secondary: "text-[10px] sm:text-[11px]" },
  lg: { primary: "text-base sm:text-lg", secondary: "text-[11px] sm:text-xs" },
};

export const Logo = ({ compact = false, size = "md", className }: LogoProps) => {
  const mark = markSize[size];
  const words = wordmarkSize[size];

  return (
    <Link
      to="/"
      className={cn("group flex shrink-0 items-center gap-2 sm:gap-2.5", className)}
      aria-label="A Square Innovations home"
    >
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-md border border-primary/30 bg-surface-elevated transition-colors group-hover:border-primary",
          mark.box
        )}
      >
        <img
          src={logoImg}
          alt="A Square Innovations logo"
          width={mark.px}
          height={mark.px}
          className="h-full w-full object-cover"
          loading="eager"
          decoding="async"
        />
      </span>
      {!compact && (
        <span className="flex min-w-0 flex-col leading-none">
          <span className={cn("font-semibold tracking-wide text-foreground", words.primary)}>
            A SQUARE
          </span>
          <span
            className={cn(
              "font-medium uppercase tracking-[0.18em] text-primary",
              words.secondary
            )}
          >
            Innovations
          </span>
        </span>
      )}
    </Link>
  );
};
