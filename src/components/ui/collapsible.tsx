import * as React from "react";

const Collapsible = ({
  children,
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("collapsible", className)} {...props}>
      {children}
    </div>
  );
};

export { Collapsible };