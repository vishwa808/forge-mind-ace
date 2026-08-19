import * as React from "react";

const Tooltip = ({
  children,
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("relative inline-block", className)} {...props}>
      {children}
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-muted-foreground rounded-md">
        {children}
      </span>
    </div>
  );
};

export { Tooltip };