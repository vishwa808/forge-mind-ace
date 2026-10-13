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
  <section id={id} className={cn("container-page border-b border-border/60 py-20 sm:py-28", className)}>
    {(eyebrow || title || description) && (
      <header className="mb-12 max-w-4xl">
        {eyebrow && <Reveal mode="split"><p className="eyebrow">{eyebrow}</p></Reveal>}
        {title && <Reveal mode="rise" delay={0.08}><h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-6xl">{title}</h2></Reveal>}
        {description && <Reveal mode="rise" delay={0.16}><p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p></Reveal>}
      </header>
    )}
    <Reveal mode="rise" delay={0.05}>{children}</Reveal>
  </section>
);
