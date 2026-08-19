import * as React from "react";

const Progress = ({
  value,
  max = 100,
  className,
  ...props
}: {
  value: number;
  max?: number;
  className?: string;
}) => {
  const percentage = (value / max) * 100;

  return (
    <div className={cn("h-2 rounded-full bg-surface/40 overflow-hidden", className)} {...props}>
      <div
        className={cn(
          "h-full bg-primary transition-all duration-500",
          "w-[0%]",
          `w-${percentage}%`
        )}
      />
    </div>
  );
};

export { Progress };