import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroBackground } from "@/components/HeroBackground";
import { Section } from "@/components/Section";
import { services, projects, programs, values } from "@/lib/content";
import { site } from "@/lib/site";

const Home = () => {
  const ambassador = programs.find((p) => p.type === "ambassador")!;

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <HeroBackground />
        <div className="container-page relative z-10 flex min-h-[88vh] flex-col items-center justify-center py-20 text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" /> {site.legalName} · Est. {site.established}
          </span>

          <h1 className="animate-fade-in-up max-w-4xl text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            Forge the Mind.{" "}
            <span className="gradient-text">Rule the Machine.</span>
          </h1>

          <p className="animate-fade-in-up delay-100 mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
            We integrate full-spectrum IT services with elite placement training — delivering flawless technology and
            day-one-ready talent with zero margin for error.
          </p>

          <div className="animate-fade-in-up delay-200 mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="cta-glow bg-primary text-primary-foreground hover:bg-primary/90">
              <Link to="/contact">Hire Us <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary/40 text-foreground hover:bg-primary/10 hover:text-foreground">
              <Link to="/academy">Join the Academy</Link>
            </Button>
          </div>

          <dl className="animate-fade-in-up delay-300 mt-16 grid w-full max-w-3xl grid-cols-3 gap-6 border-t border-border pt-8 text-left">
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Domains</dt>
              <dd className="mt-1 text-2xl font-semibold text-foreground">Web · Mobile · Cloud · Cyber</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Based in</dt>
              <dd className="mt-1 text-2xl font-semibold text-foreground">Chennai, IN</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Mission</dt>
              <dd className="mt-1 text-2xl font-semibold text-foreground">Zero margin for error</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* SERVICE PILLARS */}
      <Section
        eyebrow="What we do"
        title="Three pillars. One operating system for excellence."
        description="Engineered tech, strategic innovation and an elite talent ecosystem — built to make corporations move faster and students arrive ready."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <article key={s.title} className="glow-card p-6">
              <s.icon className="h-8 w-8 text-primary" />
              <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.summary}</p>
              <ul className="mt-4 space-y-1.5 text-sm">
                {s.items.map((i) => (
                  <li key={i} className="flex items-start gap-2 text-foreground/80">
                    <span className="mt-2 h-1 w-1 rounded-full bg-primary" /> {i}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="ghost" className="text-primary hover:bg-primary/10 hover:text-primary">
            <Link to="/services">Explore all services <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
      </Section>

      {/* AMBASSADOR HIGHLIGHT */}
      <Section eyebrow="Featured Program">
        <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-surface p-8 sm:p-12">
          <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" aria-hidden />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="chip border-primary/40 text-primary">A Square Ambassador Program</span>
              <h3 className="mt-4 text-3xl font-bold sm:text-4xl">Lead your campus. Wire it directly to industry.</h3>
              <p className="mt-4 text-muted-foreground">
                {ambassador.summary}
              </p>
              <ul className="mt-6 space-y-2 text-sm text-foreground/85">
                {ambassador.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {h}
                  </li>
                ))}
              </ul>
              <Button asChild className="cta-glow mt-8 bg-primary text-primary-foreground hover:bg-primary/90">
                <Link to="/academy#ambassador">Apply to the program</Link>
              </Button>
            </div>
            <div className="hidden justify-center lg:flex">
              <div className="animate-float relative flex h-64 w-64 items-center justify-center rounded-full border border-primary/40 bg-background/40">
                <div className="absolute inset-3 rounded-full border border-primary/20" />
                <div className="absolute inset-8 rounded-full border border-primary/10" />
                <Sparkles className="h-20 w-20 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* FEATURED PROJECTS */}
      <Section eyebrow="Selected work" title="Architecture, in production." description="A snapshot of recent systems we've engineered.">
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <article key={p.title} className="glow-card p-6">
              <p.icon className="h-7 w-7 text-primary" />
              <p className="mt-4 text-xs uppercase tracking-wider text-primary">{p.tag}</p>
              <h3 className="mt-1 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* VISION STRIP */}
      <Section>
        <div className="grid gap-6 md:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="rounded-xl border border-border bg-surface/40 p-6">
              <v.icon className="h-6 w-6 text-primary" />
              <h4 className="mt-3 text-base font-semibold">{v.title}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CONTACT CTA */}
      <Section>
        <div className="rounded-2xl border border-border bg-gradient-to-br from-surface to-background p-10 text-center">
          <h3 className="text-2xl font-bold sm:text-3xl">Ready to build with absolute precision?</h3>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Whether you need a corporate engineering partner or want to enter the industry as elite talent — let's talk.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="cta-glow bg-primary text-primary-foreground hover:bg-primary/90">
              <Link to="/contact">Start a conversation</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary/40 hover:bg-primary/10">
              <Link to="/services">See services</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Home;
