import * as React from "react";

const AlertDialog = ({
  children,
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn("alert-dialog", className)}
      {...props}
    >
      {children}
    </div>
  );
};

export { AlertDialog };