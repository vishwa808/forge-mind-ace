import { ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";

interface LaserCardProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section";
}

/** Glass card with a 1px gold border that follows the cursor like a laser scanner. */
export const LaserCard = ({ children, className, as: Tag = "div" }: LaserCardProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Tag
      ref={ref as never}
      onMouseMove={onMove}
      className={cn("laser-card glass relative overflow-hidden p-6 sm:p-8", className)}
    >
      <div className="relative z-[2]">{children}</div>
    </Tag>
  );
};
