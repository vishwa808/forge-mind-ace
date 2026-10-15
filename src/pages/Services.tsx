import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/fx/Reveal";
import { ProjectEstimator } from "@/components/ProjectEstimator";
import { SEO } from "@/components/SEO";
import { services } from "@/lib/content";

const Services = () => (
  <>
    <SEO title="IT Services & Software Solutions" description="A² Innovations (A Square Innovations) provides software development, cloud deployment, cybersecurity, technology consulting, and talent development in Chennai." path="/services" />
    <PageIntro eyebrow="Services / Capability map" title={<>Technology with a clear <span className="gradient-text">reason.</span></>} description="From custom enterprise systems to ecosystem development, every engagement is shaped around the outcome and the actual operating context." note="Existing capabilities · Chennai, Tamil Nadu" />

    <section className="container-page py-20 sm:py-28">
      <div className="space-y-16">
        {services.map((service, index) => (
          <Reveal key={service.title} mode="rise" delay={index * 0.05}>
            <article className="grid gap-8 border-t border-border/70 pt-7 lg:grid-cols-[0.25fr_1fr_0.55fr] lg:gap-12">
              <div className="flex items-start justify-between lg:block"><span className="font-mono text-sm text-primary">0{index + 1}</span><service.icon className="h-7 w-7 text-primary lg:mt-16" /></div>
              <div><p className="eyebrow">Capability pillar</p><h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.05em] sm:text-5xl">{service.title}</h2><p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">{service.summary}</p><div className="mt-7 flex flex-wrap gap-2">{service.tech.map((tech) => <span className="chip" key={tech}>{tech}</span>)}</div></div>
              <div className="lg:border-l lg:border-border/70 lg:pl-8"><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Included focus</p><ul className="mt-5 space-y-3">{service.items.map((item) => <li className="flex gap-3 text-sm text-foreground/85" key={item}><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-primary" />{item}</li>)}</ul><Link to={`/contact?inquiry=corporate&pillar=${index === 0 ? "fullstack" : index === 1 ? "cloud" : "talent"}`} className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">Discuss this pillar <ArrowRight className="h-4 w-4" /></Link></div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>

    <section className="section-rule bg-surface/30"><div className="container-page py-20 sm:py-28"><div className="mb-12 max-w-2xl"><p className="eyebrow">Engagement planning</p><h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">Shape the first <span className="gradient-text">conversation.</span></h2><p className="mt-5 text-muted-foreground">Use the existing scope estimator for a starting point, then send the details to our contact workflow for a considered response.</p></div><ProjectEstimator /></div></section>

    <section className="section-rule"><div className="container-page flex flex-col gap-8 py-20 sm:py-28 lg:flex-row lg:items-end lg:justify-between"><div><p className="eyebrow">Next step</p><h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">A brief is enough to <span className="gradient-text">begin.</span></h2></div><Link to="/contact" className="cta-gold">Open a project channel <ArrowUpRight className="h-4 w-4" /></Link></div></section>
  </>
);

export default Services;
