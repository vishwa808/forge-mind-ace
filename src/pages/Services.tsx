import { Section } from "@/components/Section";
import { services } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Services = () => (
  <>
    <Section
      eyebrow="Services"
      title={<>Corporate solutions, <span className="gradient-text">strategically aligned.</span></>}
      description="From custom enterprise systems to elite ecosystem development — every engagement is engineered to outcomes, not deliverables."
    >
      <div className="space-y-6">
        {services.map((s, i) => (
          <article
            key={s.title}
            className="glow-card animate-fade-in-up grid gap-6 p-8 lg:grid-cols-[auto_1fr_auto] lg:items-center"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-primary/30 bg-primary/5">
              <s.icon className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{s.summary}</p>
              <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                {s.items.map((i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-foreground/85">
                    <span className="mt-2 h-1 w-1 rounded-full bg-primary" /> {i}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {s.tech.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
            </div>
            <div className="lg:w-40">
              <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                <Link to="/contact">Engage</Link>
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Section>
  </>
);

export default Services;
