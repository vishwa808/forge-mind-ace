import * as React from "react";

const Select = ({
  value,
  onChange,
  options,
  className,
  ...props
}: {
  value: any;
  onChange: (value: any) => void;
  options: Array<{ label: string; value: any }>;
  className?: string;
}) => {
  return (
    <div className={cn("relative", className)} {...props}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn("w-full px-3 py-2 rounded-md bg-surface text-foreground focus:outline-none focus:ring-2 focus:ring-primary", className)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export { Select };