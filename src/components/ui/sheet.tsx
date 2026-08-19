import * as React from "react";

const Sheet = ({
  children,
  side = "bottom",
  className,
  ...props
}: {
  children: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  className?: string;
}) => {
  const sideMap = {
    top: "sheet-top",
    bottom: "sheet-bottom-sm",
    left: "sheet-left",
    right: "sheet-right",
  };

  return (
    <div className={cn(sideMap[side], className)} {...props}>
      {children}
    </div>
  );
};

export { Sheet };