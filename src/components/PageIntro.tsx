import { ReactNode } from "react";
import { Reveal } from "@/components/fx/Reveal";

interface PageIntroProps {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  note?: string;
}

export const PageIntro = ({ eyebrow, title, description, note }: PageIntroProps) => (
  <section className="page-intro border-b border-border/60">
    <div className="container-page grid gap-10 py-20 sm:py-28 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-20">
      <div>
        <Reveal mode="split">
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
        <Reveal mode="rise" delay={0.08}>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-7xl lg:text-[6.6rem]">{title}</h1>
        </Reveal>
      </div>
      <Reveal mode="rise" delay={0.18}>
        <div className="max-w-md lg:justify-self-end">
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
          {note && <p className="mt-6 border-l border-primary/60 pl-4 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">{note}</p>}
        </div>
      </Reveal>
    </div>
  </section>
);
