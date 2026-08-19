import * as React from "react";

const Card = ({
  className,
  children,
  ...props
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn("rounded-lg border border-border bg-surface/40 p-6", className)}
      {...props}
    >
      {children}
    </div>
  );
};

export { Card };