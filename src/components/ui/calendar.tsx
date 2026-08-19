import * as React from "react";

const Calendar = ({
  value,
  onChange,
  className,
  ...props
}: {
  value: Date | null;
  onChange: (date: Date) => void;
  className?: string;
}) => {
  return (
    <div className={cn("calendar", className)} {...props}>
      {/* Calendar implementation */}
      <p className="text-center text-muted-foreground">Calendar placeholder</p>
    </div>
  );
};

export { Calendar };