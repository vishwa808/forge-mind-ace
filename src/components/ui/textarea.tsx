import * as React from "react";

const Textarea = ({
  id,
  value,
  onChange,
  maxLength,
  rows,
  className,
  ...props
}: {
  id?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  maxLength?: number;
  rows?: number;
  className?: string;
}) => {
  return (
    <textarea
      id={id}
      value={value}
      onChange={onChange}
      maxLength={maxLength}
      rows={rows}
      className={cn("lux-field resize-none", className)}
      {...props}
    />
  );
};

export { Textarea };