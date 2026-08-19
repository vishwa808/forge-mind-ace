import * as React from "react";

const Slider = ({
  min,
  max,
  step,
  value,
  onValueChange,
  className,
  ...props
}: {
  min: number;
  max: number;
  step: number;
  value: number;
  onValueChange: (v: number) => void;
  className?: string;
}) => {
  const [currentValue, setCurrentValue] = React.useState(value);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setCurrentValue(val);
    onValueChange(val);
  };

  const trackStyle = {
    background: "linear-gradient(to right, hsl(var(--primary)), hsl(var(--primary-glow)))",
  };

  const thumbStyle = {
    width: "calc(" + (currentValue - min) / (max - min) * 100 + "%)",
    height: "1.5rem",
    width: "1.5rem",
    borderRadius: "9999px",
    background: "hsl(var(--primary))",
    border: "2px solid hsl(var(--background))",
    boxShadow: "0 0 10px hsl(var(--primary) / 0.5)",
    transition: "transform 0.2s ease",
  };

  return (
    <div className={cn("relative w-full h-2 rounded-md overflow-hidden", className)} {...props}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={currentValue}
        onChange={handleChange}
        className="absolute inset-0 cursor-pointer"
        style={{ width: "100%" }}
      />
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-primary shadow-lg"
        style={thumbStyle}
      />
    </div>
  );
};

export { Slider };