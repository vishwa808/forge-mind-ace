import { useTheme } from "next-themes"
import { Toaster as SonnerToaster } from "sonner"

export function Toaster() {
  const { theme } = useTheme()

  return (
    <SonnerToaster
      theme={theme as "light" | "dark" | "system"}
      className="toaster group"
      style={
        {
          "--normal-toast-foreground": "hsl(var(--foreground))",
          "--normal-toast-background": "hsl(var(--background))",
          "--normal-toast-border-color": "hsl(var(--border))",
        } as React.CSSProperties
      }
    />
  )
}