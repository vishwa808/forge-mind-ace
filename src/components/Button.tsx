"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/fx/Magnetic";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  magnetic?: boolean;
}

const variantClasses: Record<string, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_hsl(var(--primary)/0.30)] hover:-translate-y-0.5 active:scale-[0.97]",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-secondary/80 active:scale-[0.97]",
  ghost:
    "bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground active:scale-[0.97]",
  outline:
    "border border-border bg-transparent text-foreground hover:bg-muted hover:border-primary/50 active:scale-[0.97]",
  danger:
    "bg-destructive text-destructive-foreground hover:bg-destructive/90 active:scale-[0.97]",
};

const sizeClasses: Record<string, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-8 text-sm",
};

/**
 * Polished button with micro-interactions, loading state, and proper a11y.
 * Uses transform + opacity only for smooth 60fps animation.
 *
 * Primary-variant buttons are wrapped in Magnetic for a premium feel.
 */
export const Button = forwardRef<HTMLButtonElement, Props>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      loading = false,
      magnetic = false,
      disabled,
      className,
      ...props
    },
    ref
  ) => {
    const inner = (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          // Base styles — narrow transitions to transform + colors for smooth 60fps
          "relative inline-flex items-center justify-center gap-2",
          "rounded-md font-medium uppercase tracking-[0.12em]",
          "transition-[transform,background-color,color,border-color,box-shadow] duration-200 ease-out will-change-transform",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "disabled:pointer-events-none disabled:opacity-50",
          // Variant
          variantClasses[variant],
          // Size
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {/* Loading spinner — absolutely positioned, never shifts layout */}
        {loading && (
          <span
            className="btn-spinner"
            aria-hidden="true"
          />
        )}
        {/* Label — hidden while loading for clean visual */}
        <span className={loading ? "invisible" : ""}>{children}</span>
      </button>
    );

    // Only apply magnetic when explicitly requested to avoid invalid HTML
    // (wrapping a <button> in a <div> breaks form semantics and a11y).
    if (magnetic) {
      return <Magnetic>{inner}</Magnetic>;
    }

    return inner;
  }
);

Button.displayName = "Button";

export default Button;
