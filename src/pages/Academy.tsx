import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/fx/Reveal";
import { ApplyDialog } from "@/components/ApplyDialog";
import { SyllabusAccordion } from "@/components/SyllabusAccordion";
import { SEO } from "@/components/SEO";
import { programs } from "@/lib/content";

const Academy = () => {
  const [active, setActive] = useState<{ type: string; name: string } | null>(null);

  return (
    <>
      <SEO title="Technology Training Academy" description="A² Innovations Academy offers full-stack development, placement preparation, live internships, and technology training in Chennai, Tamil Nadu." path="/academy" />
      <PageIntro eyebrow="Academy / Learning system" title={<>Train to <span className="gradient-text">contribute.</span></>} description="Programs built around real projects, expert mentorship, and pathways into the work — from live internships to the Full-Stack Mastery Track and Ambassador Program." note="Existing programs · Hybrid, online, and campus pathways" />

      <section className="container-page py-20 sm:py-28">
        <div className="grid gap-px overflow-hidden border border-border/70 bg-border/70 lg:grid-cols-3">
          {programs.map((program, index) => <Reveal key={program.type} mode="rise" delay={index * 0.08}><article className="flex h-full min-h-[420px] flex-col bg-background p-7 sm:p-9"><div className="flex items-center justify-between"><program.icon className="h-7 w-7 text-primary" /><span className="font-mono text-xs text-muted-foreground">0{index + 1}</span></div><p className="mt-14 eyebrow">{program.type}</p><h2 className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.04em]">{program.name}</h2><div className="mt-3 flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"><span>{program.duration}</span><span>·</span><span>{program.mode}</span></div><p className="mt-5 text-sm leading-relaxed text-muted-foreground">{program.summary}</p><ul className="mt-6 flex-1 space-y-3 text-sm">{program.highlights.map((highlight) => <li key={highlight} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-primary" />{highlight}</li>)}</ul><button type="button" className="cta-gold mt-8 w-full" onClick={() => setActive({ type: program.type, name: program.name })}>Apply / enquire <ArrowUpRight className="h-4 w-4" /></button></article></Reveal>)}
        </div>
      </section>

      <section className="section-rule bg-surface/30"><div className="container-page grid gap-12 py-20 sm:py-28 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24"><Reveal mode="split"><div><p className="eyebrow">Curriculum view</p><h2 className="mt-4 max-w-md text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">See how the <span className="gradient-text">pathway works.</span></h2><p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">Review the available syllabus details before opening an application or academy conversation.</p></div></Reveal><Reveal mode="rise" delay={0.12}><SyllabusAccordion /></Reveal></div></section>

      <section className="section-rule"><div className="container-page grid gap-8 py-20 sm:py-28 md:grid-cols-3"><div><p className="eyebrow">Continue</p><h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">Choose your next <span className="gradient-text">move.</span></h2></div><Link to="/services" className="glow-card group"><p className="eyebrow">Services</p><h3 className="mt-5 text-xl font-semibold">Enterprise capabilities</h3><span className="mt-10 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">View services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span></Link><Link to="/contact" className="glow-card group"><p className="eyebrow">Contact</p><h3 className="mt-5 text-xl font-semibold">Open a direct channel</h3><span className="mt-10 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">Talk to us <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span></Link></div></section>

      <ApplyDialog open={!!active} onOpenChange={(open) => !open && setActive(null)} programType={active?.type ?? ""} programName={active?.name ?? ""} />
    </>
  );
};

export default Academy;
