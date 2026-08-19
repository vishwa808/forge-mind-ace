import * as React from "react";

const Alert = ({
  children,
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn("alert alert-warning", className)}
      {...props}
    >
      {children}
    </div>
  );
};

export { Alert };