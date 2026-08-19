import * as React from "react";

const DropdownMenu = ({
  children,
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "dropdown-menu dropdown-menu-sm dropdown-menu-left",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export { DropdownMenu };