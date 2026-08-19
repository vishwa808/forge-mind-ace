import { cn } from "@/lib/utils";

const buttonVariants = {
  default: "flex items-center justify-center",
  outline: "flex items-center justify-center border-2 border-primary text-primary hover:bg-primary/10",
  ghost: "flex items-center justify-center bg-transparent hover:bg-primary/10",
  cta: "flex items-center justify-center bg-primary text-primary-foreground hover:bg-primary/90",
  ctaGold: "flex items-center justify-center bg-primary text-primary-foreground hover:bg-primary/90",
};

const Button = ({
  children,
  variant = "default",
  className,
  ...props
}: {
  children: React.ReactNode;
  variant?: keyof typeof buttonVariants;
  className?: string;
}) => {
  const baseClasses = "px-4 py-2 rounded-md font-medium transition-colors";
  const variantClasses = buttonVariants[variant] || buttonVariants.default;

  return (
    <button
      type="button"
      className={cn(baseClasses, variantClasses, className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;