import * as React from "react";

const Sidebar = ({
  children,
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <nav
      className={cn("sidebar sidebar-primary", className)}
      {...props}
    >
      {children}
    </nav>
  );
};

export { Sidebar };