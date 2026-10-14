import { cn } from "@/lib/utils";

type LogoSize = "sm" | "md" | "lg";

interface LogoProps {
  compact?: boolean;
  size?: LogoSize;
  className?: string;
  testId?: string;
}

const logoAsset = "/asi-approved-logo.png";

const sizeMap: Record<LogoSize, string> = {
  sm: "h-11 w-[7rem] sm:h-12 sm:w-[8rem]",
  md: "h-14 w-[8.5rem] sm:h-16 sm:w-[10rem]",
  lg: "h-28 w-[18rem] sm:h-32 sm:w-[20rem]",
};

export const Logo = ({ compact = false, size = "md", className, testId }: LogoProps) => (
  <a
    href="/"
    className={cn(
      "group inline-flex min-w-0 items-center overflow-hidden",
      "transition-transform duration-300 hover:scale-[1.02]",
      sizeMap[size],
      compact && "sm:w-[10rem]",
      className
    )}
    aria-label="A Square Innovations home"
  >
    <img
      src={logoAsset}
      alt="A² Innovations"
      width={1800}
      height={900}
      decoding="async"
      loading={size === "lg" ? "lazy" : "eager"}
      className="block h-full w-full object-contain object-center transition-transform duration-200 group-hover:scale-[1.02]"
      data-testid={testId}
    />
  </a>
);
