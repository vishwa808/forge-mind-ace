import { Section } from "@/components/Section";
import { LaserCard } from "@/components/fx/LaserCard";
import { Magnetic } from "@/components/fx/Magnetic";
import { Reveal } from "@/components/fx/Reveal";
import { services } from "@/lib/content";
import { ProjectEstimator } from "@/components/ProjectEstimator";
import { PricingTable } from "@/components/PricingTable";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Services = () => (
  <>
    <SEO
      title="Technology & IT Services"
      description="Indestructible enterprise software engineering, cloud architecture, cybersecurity, and strategic tech consulting in Chennai, Tamil Nadu."
      path="/services"
    />

    <h1 className="sr-only">Technology & IT Services — A² Innovations</h1>

    <Section
      eyebrow="Services"
      title={<>Corporate solutions, <span className="gradient-text">strategically aligned.</span></>}
      description="From custom enterprise systems to elite ecosystem development — every engagement is engineered to outcomes, not deliverables."
    >
      <div className="space-y-4">
        {services.map((s, i) => (
          <Reveal key={s.title} mode="rise" delay={i * 0.08}>
            <LaserCard>
              <div className="grid gap-8 lg:grid-cols-[auto_1fr_auto] lg:items-center">
                <div className="flex h-16 w-16 items-center justify-center border border-primary/40 bg-primary/5">
                  <s.icon className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.32em] text-primary">{String(i + 1).padStart(2, "0")} / Pillar</p>
                  <h3 className="mt-2 text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-3 max-w-2xl text-sm text-muted-foreground">{s.summary}</p>
                  <ul className="mt-5 grid gap-1.5 sm:grid-cols-2">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-start gap-2 text-sm text-foreground/85">
                        <span className="mt-2 h-1 w-3 bg-primary" /> {it}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tech.map((t) => <span key={t} className="chip">{t}</span>)}
                  </div>
                </div>
                <div className="lg:w-44">
                  <Magnetic>
                    <Link to="/contact" className="cta-gold w-full justify-center">
                      Engage <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Magnetic>
                </div>
              </div>
            </LaserCard>
          </Reveal>
        ))}
      </div>
    </Section>

    {/* Estimator Section */}
    <Section eyebrow="Investment Calculation" title={<>Estimate your <span className="gradient-text">project scope.</span></>}>
      <ProjectEstimator />
    </Section>

    {/* Pricing Table Section */}
    <Section>
      <PricingTable />
    </Section>

    <Section>
      <LaserCard className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-primary">Partnership Protocol</p>
        <h3 className="mt-4 text-3xl font-semibold sm:text-4xl">Let's architect your next move.</h3>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Brief our architects on the outcome you need — we respond within one business day.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Magnetic><Link to="/contact" className="cta-gold">Deploy Inquiry</Link></Magnetic>
          <Magnetic><Link to="/about" className="cta-ghost">Learn About Us</Link></Magnetic>
        </div>
      </LaserCard>
    </Section>
  </>
);

export default Services;