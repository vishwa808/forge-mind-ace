import * as React from "react";

const Separator = ({
  className,
  ...props
}: {
  className?: string;
}) => {
  return (
    <hr className={cn("my-6 border-border", className)} {...props} />
  );
};

export { Separator };