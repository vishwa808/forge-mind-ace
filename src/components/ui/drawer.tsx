import * as React from "react";

const Drawer = ({
  children,
  side = "left",
  className,
  ...props
}: {
  children: React.ReactNode;
  side?: "left" | "right";
  className?: string;
}) => {
  const transform = side === "right" ? "translateX(100%)" : "translateX(-100%)";

  return (
    <div
      className={cn(
        "drawer drawer-left sm:drawer-open",
        side === "right" ? "drawer-right" : "",
        className
      )}
      style={{ transform }}
      {...props}
    >
      {children}
    </div>
  );
};

export { Drawer };