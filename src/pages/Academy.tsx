import { useState } from "react";
import { Section } from "@/components/Section";
import { programs } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { ApplyDialog } from "@/components/ApplyDialog";

const Academy = () => {
  const [active, setActive] = useState<{ type: string; name: string } | null>(null);

  return (
    <>
      <Section
        eyebrow="Academy"
        title={<>Train. Build. <span className="gradient-text">Deploy.</span></>}
        description="Our programs turn ambitious students into day-one-ready professionals — through real projects, expert mentorship and direct industry pipelines."
      >
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {programs.map((p) => (
            <article
              key={p.type}
              id={p.type}
              className="glow-card flex flex-col p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-primary/30 bg-primary/5">
                  <p.icon className="h-6 w-6 text-primary" />
                </div>
                <span className="chip border-primary/30 text-primary">{p.type}</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold">{p.name}</h3>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span>{p.duration}</span>
                <span>·</span>
                <span>{p.mode}</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{p.summary}</p>
              <ul className="mt-4 flex-1 space-y-1.5 text-sm">
                {p.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-foreground/85">
                    <span className="mt-2 h-1 w-1 rounded-full bg-primary" /> {h}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => setActive({ type: p.type, name: p.name })}
                className="cta-glow mt-6 w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Apply now
              </Button>
            </article>
          ))}
        </div>
      </Section>

      <ApplyDialog
        open={!!active}
        onOpenChange={(o) => !o && setActive(null)}
        programType={active?.type ?? ""}
        programName={active?.name ?? ""}
      />
    </>
  );
};

export default Academy;
