import * as React from "react";

const Carousel = ({
  children,
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("carousel", className)} {...props}>
      {children}
    </div>
  );
};

export { Carousel };