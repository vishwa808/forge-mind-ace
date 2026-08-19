import * as React from "react";

const ToggleGroup = ({
  children,
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("toggle-group", className)} {...props}>
      {React.Children.toArray(children)}
    </div>
  );
};

export { ToggleGroup };