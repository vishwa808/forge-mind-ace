import { Moon, Sun } from "lucide-react";
import { useLuxuryTheme } from "./ThemeContext";
import { cn } from "@/lib/utils";

export const ModeToggle = ({ className }: { className?: string }) => {
  const { mode, toggleMode } = useLuxuryTheme();
  const isDark = mode === "dark";
  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center border border-border bg-secondary/40 text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
};