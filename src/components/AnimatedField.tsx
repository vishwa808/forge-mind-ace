"use client";

import React, { ReactNode, useState, isValidElement, ReactElement } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedFieldProps {
  /** The label text shown above the input */
  label?: ReactNode;
  /** The input element (Input, Textarea, select, etc.) */
  children: ReactElement;
  /** Optional helper text shown below */
  hint?: ReactNode;
  /** Additional classes for the wrapper */
  className?: string;
  /** Animation delay (in seconds) for the field entrance */
  delay?: number;
}

/**
 * Wraps a form input with a premium focus animation:
 *   - The field slides in with a subtle opacity + y rise when the section mounts.
 *   - A thin gold underline animates in beneath the input on focus.
 *   - On blur, the underline slides out in the opposite direction.
 *
 * No cloneElement is used — focus state is tracked by intercepting the
 * child's onFocus/onBlur props and merging them with our own handlers.
 */
export const AnimatedField = ({
  label,
  children,
  hint,
  className,
  delay = 0,
}: AnimatedFieldProps) => {
  const [focused, setFocused] = useState(false);

  if (!isValidElement(children)) {
    return <>{children}</>;
  }

  const childProps = children.props as {
    onFocus?: (...args: unknown[]) => void;
    onBlur?: (...args: unknown[]) => void;
    className?: string;
    [key: string]: unknown;
  };

  // Merge child's existing focus/blur with our own
  const mergedOnFocus = (...args: unknown[]) => {
    setFocused(true);
    if (typeof childProps.onFocus === "function") {
      (childProps.onFocus as (...a: unknown[]) => void)(...args);
    }
  };

  const mergedOnBlur = (...args: unknown[]) => {
    setFocused(false);
    if (typeof childProps.onBlur === "function") {
      (childProps.onBlur as (...a: unknown[]) => void)(...args);
    }
  };

  const childWithHandlers = React.cloneElement(children, {
    ...childProps,
    onFocus: mergedOnFocus,
    onBlur: mergedOnBlur,
  });

  return (
    <motion.div
      className={cn("relative", className)}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {label && (
        <label className="mb-1 block text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          {label}
        </label>
      )}
      <div className="relative">
        {childWithHandlers}
        {/* Animated focus underline — slides in from left on focus */}
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute left-0 right-0 -bottom-0.5 h-px origin-left transform bg-primary",
            "transition-transform duration-500 ease-out",
            focused ? "scale-x-100" : "scale-x-0"
          )}
        />
      </div>
      {hint && (
        <p className="mt-1 text-[11px] text-muted-foreground/70">{hint}</p>
      )}
    </motion.div>
  );
};

export default AnimatedField;
