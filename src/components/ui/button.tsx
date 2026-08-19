import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  onClick?: () => void;
  asChild?: boolean;
}

const Button = ({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  onClick,
  asChild = false,
}: ButtonProps) => {
  const baseClasses = "inline-flex items-center justify-center";

  const variantClasses = {
    primary:
      "bg-primary text-primary-foreground hover:bg-primary/90",
    secondary:
      "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    danger:
      "bg-destructive text-destructive-foreground hover:bg-destructive/90",
  };

  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} rounded-md font-medium transition-colors ${disabled ? "opacity-50 cursor-not-allowed" : ""}`;

  if (asChild) {
    return <button className={classes} onClick={onClick} disabled={disabled}>{children}</button>;
  }

  return (
    <button
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
export { Button };