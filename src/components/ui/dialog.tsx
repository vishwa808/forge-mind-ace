import * as React from "react";

const Dialog = ({
  open,
  onOpenChange,
  children,
  className,
  ...props
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "fixed inset-0 z-50",
        open ? "visible/100" : "invisible/0",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export { Dialog };