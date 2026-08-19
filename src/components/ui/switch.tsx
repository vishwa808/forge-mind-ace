import * as React from "react";

const Switch = ({
  id,
  checked,
  onCheckedChange,
  className,
  ...props
}: {
  id: string;
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
  className?: string;
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onCheckedChange(e.target.checked);
  };

  return (
    <div
      className={cn(
        "flex items-center gap-2",
        className,
        "relative w-11 h-6 rounded-full bg-surface/40 transition-colors"
      )}
      {...props}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        className="sr-only peer"
      />
      <div
        className={cn(
          "peer-checked:translate-x-5",
          "peer w-6 h-6 rounded-full bg-background transition-colors"
        )}
      />
    </div>
  );
};

export { Switch };