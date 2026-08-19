import * as React from "react";

const Command = ({
  children,
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("command", className)} {...props}>
      {children}
    </div>
  );
};

export { Command };