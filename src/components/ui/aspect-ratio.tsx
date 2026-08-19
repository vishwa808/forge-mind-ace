import * as React from "react";

const AspectRatio = ({
  children,
  ratio = "16/9",
  className,
  ...props
}: {
  children: React.ReactNode;
  ratio?: string;
  className?: string;
}) => {
  const ratioNum = ratio.split("/");
  const width = ratioNum[0];
  const height = ratioNum[1];

  return (
    <div
      className={cn(
        `aspect-[${width}/${height}] relative`,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export { AspectRatio };