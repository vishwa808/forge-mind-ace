import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  className?: string;
  children: ReactNode;
}

export const Section = ({ id, eyebrow, title, description, className, children }: SectionProps) => (
  <section id={id} className={cn("container-page py-16 sm:py-24", className)}>
    {(eyebrow || title || description) && (
      <header className="mx-auto mb-12 max-w-3xl text-center">
        {eyebrow && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">{eyebrow}</p>
        )}
        {title && <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>}
        {description && <p className="mt-4 text-base text-muted-foreground">{description}</p>}
      </header>
    )}
    {children}
  </section>
);
