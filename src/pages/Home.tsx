import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Sparkles, Zap } from "lucide-react";
import { HeroBackground } from "@/components/HeroBackground";
import { Section } from "@/components/Section";
import { LaserCard } from "@/components/fx/LaserCard";
import { Magnetic } from "@/components/fx/Magnetic";
import { Reveal } from "@/components/fx/Reveal";
import { services, projects, programs, values } from "@/lib/content";
import { site } from "@/lib/site";

const Home = () => {
  const ambassador = programs.find((p) => p.type === "ambassador") ?? programs[0];
  const S0 = services[0].icon;
  const S1 = services[1].icon;
  const S2 = services[2].icon;

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <HeroBackground />
        <div className="container-page relative z-10 flex min-h-[92vh] flex-col items-center justify-center py-20 text-center">
          <Reveal mode="split">
            <span className="chip mb-8">
              <Sparkles className="mr-2 h-3 w-3" /> {site.legalName} · Est. {site.established}
            </span>
          </Reveal>

          <Reveal mode="blur" delay={0.1}>
            <h1 className="max-w-5xl text-5xl font-semibold leading-[1.02] sm:text-7xl lg:text-[5.5rem]">
              Forge the Mind.
              <br />
              <span className="gradient-text inline-block pb-2">Rule the Machine.</span>
            </h1>
          </Reveal>

          <Reveal mode="rise" delay={0.3}>
            <p className="mx-auto mt-8 max-w-2xl text-base text-muted-foreground sm:text-lg">
              A precision-engineered operating system for elite enterprise technology and the
              next generation of industry-ready talent. Zero margin for error.
            </p>
          </Reveal>

          <Reveal mode="rise" delay={0.5}>
            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
              <Magnetic><Link to="/contact" className="cta-gold">Deploy Inquiry <ArrowRight className="h-4 w-4" /></Link></Magnetic>
              <Magnetic><Link to="/academy" className="cta-ghost">Initialize Training</Link></Magnetic>
            </div>
          </Reveal>

          <Reveal mode="rise" delay={0.65}>
            <div
              className="mx-auto mt-8 inline-flex max-w-full flex-col items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-center backdrop-blur-sm sm:flex-row sm:gap-3"
              role="region"
              aria-label="Government MSME registration trust badge"
            >
              <BadgeCheck className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
                Officially Recognized by the Ministry of Micro, Small and Medium Enterprises.{" "}
                <span className="text-foreground/70">A SQUARE INNOVATION (Reg No: UDYAM-TN-18-0100597)</span>
              </p>
            </div>
          </Reveal>

          <Reveal mode="rise" delay={0.7}>
            <dl className="mt-20 grid w-full max-w-3xl grid-cols-3 gap-6 border-t border-border pt-8 text-left">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Domains</dt>
                <dd className="mt-2 text-sm font-medium text-foreground sm:text-base">Web · Mobile · Cloud · Cyber</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Based</dt>
                <dd className="mt-2 text-sm font-medium text-foreground sm:text-base">Chennai, IN</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Mission</dt>
                <dd className="mt-2 text-sm font-medium text-foreground sm:text-base">Zero margin for error</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* SERVICE PILLARS — BENTO */}
      <Section
        eyebrow="Operating Pillars"
        title={<>Three pillars. <span className="gradient-text">One precision system.</span></>}
        description="Engineered tech, strategic innovation and an elite talent ecosystem — built to make corporations move faster and graduates arrive ready."
      >
        <div className="grid gap-4 md:grid-cols-6 md:grid-rows-2">
          {/* Big tile */}
          <LaserCard className="md:col-span-4 md:row-span-2 min-h-[420px]">
            <S0 className="h-10 w-10 text-primary" />
            <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-primary">{`01 / Pillar`}</p>
            <h3 className="mt-2 text-3xl font-semibold sm:text-4xl">{services[0].title}</h3>
            <p className="mt-4 max-w-xl text-muted-foreground">{services[0].summary}</p>
            <ul className="mt-8 grid gap-2 sm:grid-cols-2">
              {services[0].items.map((i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground/85">
                  <span className="mt-2 h-1 w-3 bg-primary" /> {i}
                </li>
              ))}
            </ul>
          </LaserCard>

          <LaserCard className="md:col-span-2 min-h-[200px]">
            <S1 className="h-8 w-8 text-primary" />
            <p className="mt-4 text-[11px] uppercase tracking-[0.28em] text-primary">{`02 / Pillar`}</p>
            <h3 className="mt-1 text-xl font-semibold">{services[1].title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{services[1].summary}</p>
          </LaserCard>

          <LaserCard className="md:col-span-2 min-h-[200px]">
            <S2 className="h-8 w-8 text-primary" />
            <p className="mt-4 text-[11px] uppercase tracking-[0.28em] text-primary">{`03 / Pillar`}</p>
            <h3 className="mt-1 text-xl font-semibold">{services[2].title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{services[2].summary}</p>
          </LaserCard>
        </div>

        <div className="mt-10 text-center">
          <Magnetic><Link to="/services" className="cta-ghost">Explore All Services <ArrowRight className="h-4 w-4" /></Link></Magnetic>
        </div>
      </Section>

      {/* AMBASSADOR / FELLOWSHIP */}
      <Section eyebrow="Featured Protocol">
        <LaserCard className="min-h-[360px]">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="chip">A Square Fellowship</span>
              <h3 className="mt-5 text-3xl font-semibold sm:text-4xl">Lead your campus. Wire it directly to industry.</h3>
              <p className="mt-4 text-muted-foreground">{ambassador.summary}</p>
              <ul className="mt-6 space-y-2 text-sm text-foreground/85">
                {ambassador.highlights?.map((h: string) => (
                  <li key={h} className="flex items-center gap-3">
                    <span className="h-px w-6 bg-primary" /> {h}
                  </li>
                ))}
              </ul>
              <Magnetic>
                <Link to="/academy#ambassador" className="cta-gold mt-10">Initialize Training</Link>
              </Magnetic>
            </div>
            <div className="hidden justify-center lg:flex">
              <div className="animate-float relative flex h-72 w-72 items-center justify-center border border-primary/40">
                <div className="absolute inset-3 border border-primary/25" />
                <div className="absolute inset-8 border border-primary/15" />
                <Zap className="h-20 w-20 text-primary" />
              </div>
            </div>
          </div>
        </LaserCard>
      </Section>

      {/* PORTFOLIO */}
      <Section eyebrow="Selected Work" title={<>Architecture, <span className="gradient-text">in production.</span></>}>
        <div className="grid gap-4 md:grid-cols-3">
          {projects.map((p, i) => (
            <LaserCard key={p.title} className="min-h-[260px]">
              <p.icon className="h-7 w-7 text-primary" />
              <p className="mt-4 text-[10px] uppercase tracking-[0.32em] text-primary">{String(i + 1).padStart(2, "0")} · {p.tag}</p>
              <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
            </LaserCard>
          ))}
        </div>
      </Section>

      {/* VISION BENTO */}
      <Section eyebrow="Vision Protocol" title="Doctrine of precision.">
        <div className="grid gap-4 md:grid-cols-4">
          {values.map((v) => (
            <LaserCard key={v.title} className="min-h-[200px]">
              <v.icon className="h-6 w-6 text-primary" />
              <h4 className="mt-4 text-base font-semibold">{v.title}</h4>
              <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
            </LaserCard>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <LaserCard className="text-center">
          <Reveal mode="split">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-primary">Partnership Protocol</p>
          </Reveal>
          <h3 className="mt-4 text-3xl font-semibold sm:text-4xl">Ready to build with absolute precision?</h3>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Open a secure channel with our architects. Corporate engagements and fellowship enrolment alike.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Magnetic><Link to="/contact" className="cta-gold">Deploy Inquiry</Link></Magnetic>
            <Magnetic><Link to="/services" className="cta-ghost">See Services</Link></Magnetic>
          </div>
        </LaserCard>
      </Section>
    </>
  );
};

export default Home;
