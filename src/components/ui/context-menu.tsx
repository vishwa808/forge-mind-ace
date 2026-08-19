import * as React from "react";

const ContextMenu = ({
  children,
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("context-menu", className)} {...props}>
      {children}
    </div>
  );
};

export { ContextMenu };