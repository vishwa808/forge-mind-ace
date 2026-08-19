import * as React from "react";

const InputOTP = ({
  value,
  onChange,
  length = 6,
  className,
  ...props
}: {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  className?: string;
}) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key >= "0" && e.key <= "9") {
      const index = parseInt(e.target.getAttribute("data-index") || "0");
      if (index < length - 1) {
        e.target.setAttribute("data-index", (index + 1).toString());
        e.target.form.elements[index + 1].focus();
      }
    }
  };

  return (
    <div className={cn("grid grid-cols-6 gap-2", className)} {...props}>
      {Array.from({ length: length }, (_, i) => (
        <input
          key={i}
          type="text"
          data-index={i}
          maxLength={1}
          value={value[i] || ""}
          onChange={(e) => {
            onChange(value.slice(0, i) + e.target.value + value.slice(i + 1));
          }}
          onKeyDown={handleKeyDown}
          className="border border-primary/40 bg-primary/10 text-center rounded-md w-full py-2 font-mono"
        />
      ))}
    </div>
  );
};

export { InputOTP };