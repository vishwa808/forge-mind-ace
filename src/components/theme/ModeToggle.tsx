import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLuxuryTheme } from "./ThemeContext";
import { cn } from "@/lib/utils";

export const ModeToggle = ({ className }: { className?: string }) => {
  const { mode, toggleMode } = useLuxuryTheme();
  const isDark = mode === "dark";
  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleMode}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn("h-10 w-10 border-border bg-secondary/40 hover:bg-secondary", className)}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
};
