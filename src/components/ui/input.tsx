import * as React from "react";

const Input = ({
  id,
  type,
  value,
  onChange,
  maxLength,
  className,
  ...props
}: {
  id?: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  maxLength?: number;
  className?: string;
}) => {
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      maxLength={maxLength}
      className={cn("lux-field", className)}
      {...props}
    />
  );
};

export { Input };