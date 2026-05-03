import { Check, Palette } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { THEMES, useLuxuryTheme, type LuxuryTheme } from "./ThemeContext";
import { cn } from "@/lib/utils";

export const ThemeSwitcher = ({ className }: { className?: string }) => {
  const { theme, setTheme } = useLuxuryTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className={cn("relative h-10 w-10 border-border bg-secondary/40 hover:bg-secondary", className)}
          aria-label="Change luxury theme"
        >
          <Palette className="h-4 w-4" />
          <span
            aria-hidden
            className="absolute bottom-1 right-1 h-2 w-2 rounded-full ring-1 ring-background"
            style={{ background: `hsl(${THEMES[theme].swatch})` }}
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>Luxury palette</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {(Object.keys(THEMES) as LuxuryTheme[]).map((key) => {
          const t = THEMES[key];
          const active = key === theme;
          return (
            <DropdownMenuItem
              key={key}
              onClick={() => setTheme(key)}
              className="flex items-center gap-3"
            >
              <span
                aria-hidden
                className="inline-block h-4 w-4 rounded-full border border-border"
                style={{ background: `hsl(${t.swatch})` }}
              />
              <span className="flex-1">{t.label}</span>
              {active && <Check className="h-4 w-4 text-primary" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
