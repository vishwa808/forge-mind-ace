import * as React from "react";

const Toggle = ({
  checked,
  onCheckedChange,
  className,
  ...props
}: {
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
  className?: string;
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onCheckedChange(e.target.checked);
  };

  return (
    <div className={cn("toggle toggle-primary", className)} {...props}>
      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        className="toggle-input"
      />
      <div
        className={cn(
          "toggle-slider",
          "bg-primary",
          checked ? "transform translateX-5" : ""
        )}
      />
    </div>
  );
};

export { Toggle };