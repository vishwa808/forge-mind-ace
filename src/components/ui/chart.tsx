import * as React from "react";
import { Line } from "recharts";

const Chart = ({
  data,
  className,
  ...props
}: {
  data: Array<{ name: string; uv: number; pv: number; amt: number }>;
  className?: string;
}) => {
  return (
    <div className={cn("h-64 w-full", className)} {...props}>
      <Line
        data={data}
        stroke="#8884d8"
        activeDot={{ r: 8 }}
        tooltip={{ contentRenderer: ({ active, payload }) => (active ? payload.amt : null) }}
      />
    </div>
  );
};

export { Chart };