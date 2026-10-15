import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Compass, Cpu, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/fx/Reveal";
import { CinematicHero } from "@/components/fx/CinematicHero";
import { SEO } from "@/components/SEO";
import { services, programs, projects } from "@/lib/content";
import { site } from "@/lib/site";

const expertise = [
  { icon: Cpu, title: "Architecture", text: "Custom software, full-stack web and mobile platforms." },
  { icon: ShieldCheck, title: "Resilience", text: "Cloud deployment and cybersecurity hardening." },
  { icon: Compass, title: "Alignment", text: "UI / UX systems, consulting, and startup guidance." },
];

const Home = () => (
  <>
    <SEO
      description="A² Innovations (A Square Innovations), Chennai, India — IT services, software solutions and technology training. Forge the Mind. Rule the Machine."
      path="/"
    />

    <section className="hero-image hero-shell relative overflow-hidden border-b border-border/70">
      <div className="hero-art absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0 grid-bg opacity-40" aria-hidden="true" />
      <div className="container-page relative z-10 flex flex-col justify-center py-14 sm:py-20 lg:py-24">
        <div className="min-w-0 max-w-6xl">
          <Reveal mode="split">
            <p className="eyebrow mb-7">A Square Innovations / Chennai, India</p>
          </Reveal>
          <h1 className="max-w-4xl text-xl font-semibold tracking-[-0.03em] text-foreground sm:text-2xl">A² Innovations <span className="font-normal text-muted-foreground">(A Square Innovations)</span></h1>
          <CinematicHero
            className="max-w-5xl"
            baseDelay={0.1}
            lineDelay={0.2}
            lines={[
              { text: "Forge the Mind.", className: "hero-title text-[clamp(2.45rem,11.5vw,8.5rem)] font-semibold leading-[0.94] tracking-[-0.07em] text-foreground" },
              { text: "Rule the Machine.", className: "hero-title hero-title-accent text-[clamp(2.45rem,11.5vw,8.5rem)] font-semibold leading-[0.94] tracking-[-0.07em] text-primary-glow" },
            ]}
          />
          <Reveal mode="rise" delay={0.55}>
            <div className="mt-10 grid max-w-4xl gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                A high-end IT services and tech training collective. We build reliable digital architecture and develop the people who make it move.
              </p>
              <div className="flex min-w-0 flex-col gap-3 sm:flex-row">
                <Link to="/contact" className="cta-gold w-full sm:w-auto">Initiate a project <ArrowUpRight className="h-4 w-4" /></Link>
                <Link to="/services" className="cta-ghost w-full sm:w-auto">View capabilities <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="absolute bottom-7 right-5 hidden items-center gap-3 font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground sm:flex lg:right-12">
          <span className="h-px w-14 bg-primary/60" /> Scroll to explore
        </div>
      </div>
    </section>

    <section className="section-rule">
      <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <Reveal mode="split"><p className="eyebrow">01 / Company position</p></Reveal>
        <Reveal mode="rise">
          <div>
            <h2 className="max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-6xl">Complex technology, made <span className="gradient-text">decisive.</span></h2>
            <div className="mt-8 grid gap-8 text-sm leading-relaxed text-muted-foreground sm:grid-cols-2">
              <p>A Square Innovations bridges the gap between complex digital architecture and industry-ready professionals — with a focus on reliable execution and useful outcomes.</p>
              <p>From custom software and cloud deployment to cybersecurity, design systems, and placement-led training, our work is structured around the real requirement in front of us.</p>
            </div>
            <Link to="/about" className="mt-9 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary hover:text-primary-glow">Read our story <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </Reveal>
      </div>
    </section>

    <section className="section-rule bg-surface/30">
      <div className="container-page py-16 sm:py-24">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="eyebrow">02 / Services</p><h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">Three disciplines. <span className="gradient-text">One system.</span></h2></div>
          <Link to="/services" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">All capabilities <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid gap-px overflow-hidden border border-border/70 bg-border/70 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} mode="rise" delay={index * 0.08}>
              <article className="group flex h-full min-h-[320px] flex-col bg-background p-7 transition-colors hover:bg-surface-elevated sm:p-9">
                <div className="flex items-center justify-between"><service.icon className="h-7 w-7 text-primary" /><span className="font-mono text-xs text-muted-foreground">0{index + 1}</span></div>
                <h3 className="mt-12 max-w-xs text-2xl font-semibold leading-tight tracking-[-0.04em]">{service.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
                <Link to={`/contact?inquiry=corporate&pillar=${index === 0 ? "fullstack" : index === 1 ? "cloud" : "talent"}`} className="mt-auto inline-flex items-center gap-2 pt-8 text-xs font-semibold uppercase tracking-[0.16em] text-primary">Discuss this capability <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="section-rule">
      <div className="container-page grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16">
        <Reveal mode="rise">
          <p className="eyebrow">03 / Technology & expertise</p>
          <h2 className="mt-5 max-w-xl text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-6xl">Built across the <span className="gradient-text">stack.</span></h2>
          <p className="mt-7 max-w-lg text-base leading-relaxed text-muted-foreground">Our existing service practice spans software engineering, full-stack web and mobile development, cloud deployment, cybersecurity, UI/UX design, and technology consulting.</p>
          <div className="mt-9 flex flex-wrap gap-2">{services.flatMap((service) => service.tech).map((tech) => <span className="chip" key={tech}>{tech}</span>)}</div>
        </Reveal>
        <Reveal mode="rise" delay={0.12}>
          <div className="border-t border-border/70">
            {expertise.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-5 border-b border-border/70 py-6"><Icon className="mt-1 h-5 w-5 shrink-0 text-primary" /><div><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p></div></div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>

    <section className="section-rule bg-surface/30">
      <div className="container-page py-16 sm:py-24">
        <div className="mb-10"><p className="eyebrow">04 / Projects & innovation</p><h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">Work that exists in the <span className="gradient-text">real world.</span></h2></div>
        <div className="grid gap-5 md:grid-cols-3">
          {projects.map((project, index) => <Reveal key={project.title} mode="rise" delay={index * 0.08}><article className="glow-card flex h-full flex-col"><div className="flex items-center justify-between"><project.icon className="h-6 w-6 text-primary" /><span className="chip">{project.tag}</span></div><h3 className="mt-10 text-xl font-semibold leading-tight">{project.title}</h3><p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{project.body}</p></article></Reveal>)}
        </div>
      </div>
    </section>

    <section className="section-rule">
      <div className="container-page grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_0.8fr] lg:items-end">
        <Reveal mode="rise"><p className="eyebrow">05 / Academy preview</p><h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">Train for the work <span className="gradient-text">ahead.</span></h2><p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">{programs[1].summary} Explore the full set of training paths, internships, and the A Square Ambassador Program.</p><Link to="/academy" className="mt-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Explore the academy <ArrowRight className="h-4 w-4" /></Link></Reveal>
        <Reveal mode="rise" delay={0.12}><div className="border-l border-primary/50 pl-6"><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Current pathways</p>{programs.map((program) => <div key={program.type} className="flex items-center gap-3 border-b border-border/70 py-4 text-sm"><Check className="h-4 w-4 text-primary" />{program.name}</div>)}</div></Reveal>
      </div>
    </section>

    <section className="section-rule">
      <div className="container-page grid gap-8 py-16 sm:py-24 lg:grid-cols-[1fr_auto] lg:items-end"><Reveal mode="rise"><p className="eyebrow">06 / Project inquiry</p><h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">Bring the next brief to <span className="gradient-text">A Square.</span></h2><p className="mt-5 max-w-xl text-muted-foreground">Tell us what you are building, learning, or solving. We will route the conversation to the right path.</p></Reveal><Reveal mode="rise" delay={0.1}><Link to="/contact" className="cta-gold">Open a channel <ArrowUpRight className="h-4 w-4" /></Link></Reveal></div>
    </section>

    <div className="sr-only">{site.name} — {site.tagline}</div>
  </>
);

export default Home;
