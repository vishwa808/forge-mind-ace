import * as React from "react";

const Skeleton = ({
  className,
  ...props
}: {
  className?: string;
}) => {
  return (
    <div className={cn("skeleton h-64 w-full rounded-md bg-surface/40 animate-pulse", className)} {...props} />
  );
};

export { Skeleton };