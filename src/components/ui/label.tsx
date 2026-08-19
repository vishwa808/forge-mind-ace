import * as React from "react";

const Label = ({
  htmlFor,
  children,
  className,
  ...props
}: {
  htmlFor?: string;
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <label htmlFor={htmlFor} className={cn("text-sm font-medium", className)} {...props}>
      {children}
    </label>
  );
};

export { Label };