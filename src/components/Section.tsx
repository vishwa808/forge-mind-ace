import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/fx/Reveal";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  className?: string;
  children: ReactNode;
}

export const Section = ({ id, eyebrow, title, description, className, children }: SectionProps) => (
  <section id={id} className={cn("container-page py-20 sm:py-28", className)}>
    {(eyebrow || title || description) && (
      <header className="mx-auto mb-14 max-w-3xl text-center">
        {eyebrow && (
          <Reveal mode="split">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-primary">{eyebrow}</p>
          </Reveal>
        )}
        {title && (
          <Reveal mode="unfold" delay={0.1}>
            <h2 className="text-3xl font-semibold sm:text-5xl">{title}</h2>
          </Reveal>
        )}
        {description && (
          <Reveal mode="rise" delay={0.25}>
            <p className="mt-5 text-base text-muted-foreground sm:text-lg">{description}</p>
          </Reveal>
        )}
      </header>
    )}
    <Reveal mode="rise" delay={0.1}>{children}</Reveal>
  </section>
);
