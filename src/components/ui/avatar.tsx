import * as React from "react";

const Avatar = ({
  src,
  alt,
  className,
  ...props
}: {
  src?: string;
  alt?: string;
  className?: string;
}) => {
  return (
    <div
      className={cn("relative w-12 h-12 rounded-full overflow-hidden", className)}
      {...props}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full bg-primary/20 flex items-center justify-center">
          <span className="text-primary font-bold">{alt ? alt[0] : "A"}</span>
        </div>
      )}
    </div>
  );
};

export { Avatar };