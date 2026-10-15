import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Target, Eye } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/fx/Reveal";
import { SEO } from "@/components/SEO";
import { Socials } from "@/components/Socials";
import { values } from "@/lib/content";
import { site } from "@/lib/site";
import founderImg from "@/assets/founder-vishwa.webp";

const About = () => (
  <>
    <SEO title="About A² Innovations (A Square Innovations)" description="Learn about A² Innovations, also known as A Square Innovations, and its IT services, technology solutions, and training work in Chennai, Tamil Nadu." path="/about" />
    <PageIntro eyebrow="About / Company identity" title={<>A company for the <span className="gradient-text">hard problems.</span></>} description="A Square Innovations bridges digital architecture and industry-ready professionals — based in Chennai and grounded in a commitment to reliable execution." note="Verified company information only" />

    <section className="container-page grid gap-px overflow-hidden border-x border-border/70 bg-border/70 py-20 sm:py-28 md:grid-cols-2">
      <Reveal mode="rise"><article className="h-full bg-background p-8 sm:p-12"><Eye className="h-7 w-7 text-primary" /><p className="mt-16 eyebrow">01 / Vision</p><h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Industry standard for flawless architecture.</h2><p className="mt-5 text-sm leading-relaxed text-muted-foreground">To be the ultimate industry standard for flawless IT architecture and elite talent deployment — engineering a digital landscape where technology and talent operate without failure.</p></article></Reveal>
      <Reveal mode="rise" delay={0.08}><article className="h-full bg-surface/50 p-8 sm:p-12"><Target className="h-7 w-7 text-primary" /><p className="mt-16 eyebrow">02 / Mission</p><h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Indestructible technology. Elite talent.</h2><p className="mt-5 text-sm leading-relaxed text-muted-foreground">To engineer indestructible technology solutions across web, mobile, and cyber domains that drive corporate outcomes, while transforming students into day-one-ready professionals.</p></article></Reveal>
    </section>

    <section className="section-rule bg-surface/30"><div className="container-page py-20 sm:py-28"><div className="mb-12"><p className="eyebrow">Operating principles</p><h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">The principles we <span className="gradient-text">operate on.</span></h2></div><div className="grid gap-px overflow-hidden border border-border/70 bg-border/70 md:grid-cols-2 lg:grid-cols-4">{values.map((value, index) => <Reveal key={value.title} mode="rise" delay={index * 0.06}><article className="h-full min-h-[220px] bg-background p-7"><value.icon className="h-6 w-6 text-primary" /><p className="mt-12 font-mono text-[10px] text-muted-foreground">0{index + 1}</p><h3 className="mt-3 text-lg font-semibold">{value.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{value.body}</p></article></Reveal>)}</div></div></section>

    <section className="section-rule"><div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-16"><Reveal mode="split"><p className="eyebrow">Leadership</p><h2 className="mt-4 max-w-md text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">The mind behind <span className="gradient-text">the machine.</span></h2></Reveal><Reveal mode="rise" delay={0.12}><div className="flex flex-col gap-7 border-t border-border/70 pt-7 sm:flex-row sm:items-start"><div className="aspect-[3/4] w-[min(100%,12rem)] shrink-0 overflow-hidden border border-primary/50 sm:w-48"><img src={founderImg} alt={`${site.founder.name}, ${site.founder.title}`} width={384} height={512} loading="lazy" className="h-full w-full object-cover object-top" /></div><div className="min-w-0 max-w-xl"><p className="eyebrow">Founder protocol</p><h3 className="mt-3 text-2xl font-semibold">{site.founder.name}</h3><p className="mt-1 text-sm text-primary">{site.founder.title}</p><p className="mt-5 text-sm leading-relaxed text-muted-foreground">{site.founder.bio}</p></div></div></Reveal></div></section>

    <section className="section-rule bg-surface/30"><div className="container-page grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_auto] lg:items-end"><div><p className="eyebrow">Official channels</p><h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">Connect with <span className="gradient-text">A Square.</span></h2><p className="mt-5 text-muted-foreground">Reach us on the platforms we actually monitor — direct, real, and responsive.</p><div className="mt-7"><Socials size="lg" /></div></div><Link to="/contact" className="cta-gold">Open a channel <ArrowUpRight className="h-4 w-4" /></Link></div></section>

    <section className="section-rule"><div className="container-page flex flex-col gap-8 py-20 sm:py-28 lg:flex-row lg:items-end lg:justify-between"><div><p className="eyebrow">Continue exploring</p><h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">See the work and the <span className="gradient-text">pathways.</span></h2></div><div className="flex flex-wrap gap-5"><Link to="/services" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">Services <ArrowRight className="h-4 w-4" /></Link><Link to="/academy" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">Academy <ArrowRight className="h-4 w-4" /></Link></div></div></section>
  </>
);

export default About;
