import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/fx/Reveal";
import { Magnetic } from "@/components/fx/Magnetic";
import { services, programs } from "@/lib/content";
import { site } from "@/lib/site";

const Home = () => {
  const ambassador = programs.find((p) => p.type === "ambassador") ?? programs[0];

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative min-h-[92vh] overflow-hidden border-b border-primary/20 px-6 py-24 md:px-16 lg:px-20">
        {/* editorial hairlines */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 right-0 hidden h-full w-1/2 border-l border-primary/10 lg:block" />
          <div className="absolute top-1/2 left-0 h-px w-full bg-primary/10" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[76vh] max-w-7xl flex-col justify-center">
          <Reveal mode="rise">
            <span className="mb-8 block text-xs font-semibold uppercase tracking-[0.3em] text-primary-glow">
              {site.legalName}
            </span>
          </Reveal>

          <Reveal mode="blur" delay={0.1}>
            <h1 className="font-serif text-6xl italic leading-[0.9] text-foreground sm:text-8xl lg:text-[10rem]">
              Forge the Mind.
              <br />
              <span className="ml-3 md:ml-24">Rule the Machine.</span>
            </h1>
          </Reveal>

          <div className="mt-14 flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <Reveal mode="rise" delay={0.3}>
              <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
                An elite IT services and high-performance tech training collective. We build
                the architecture of tomorrow by mastering the logic of today.
              </p>
            </Reveal>

            <Reveal mode="rise" delay={0.4}>
              <div className="flex flex-col gap-5">
                <Magnetic>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-4 bg-foreground px-10 py-5 text-sm font-medium uppercase tracking-[0.18em] text-background transition-colors duration-300 hover:bg-primary-glow"
                  >
                    Initiate Project
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Magnetic>
                <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-primary-glow">
                  <span className="h-px w-10 bg-primary-glow" />
                  MSME Registered · Govt. of India
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div
          aria-hidden
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 opacity-50"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-foreground">Scroll</span>
          <div className="h-12 w-px bg-gradient-to-b from-foreground to-transparent" />
        </div>
      </section>

      {/* ============ MSME BADGE — editorial band ============ */}
      <section className="border-b border-primary/15 bg-background/60 py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 px-6 md:flex-row md:px-10">
          <Reveal mode="rise">
            <div>
              <h2 className="font-serif text-4xl italic leading-tight sm:text-5xl">
                Certified Excellence
              </h2>
              <p className="mt-4 max-w-sm text-muted-foreground">
                Pvt Ltd registered enterprise under the Ministry of Micro, Small and Medium
                Enterprises, Government of India.
              </p>
            </div>
          </Reveal>

          <Reveal mode="rise" delay={0.15}>
            <div className="group relative border border-primary/40 p-12">
              <span aria-hidden className="absolute -top-[3px] -left-[3px] h-3 w-3 border-t border-l border-primary" />
              <span aria-hidden className="absolute -bottom-[3px] -right-[3px] h-3 w-3 border-b border-r border-primary" />
              <span className="font-serif text-6xl italic text-foreground/15 transition-opacity duration-700 group-hover:text-foreground/30 sm:text-7xl">
                MSME
              </span>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-center text-[10px] font-bold uppercase leading-loose tracking-[0.4em]">
                  Registered · Verified · Trusted
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ SERVICE PILLARS ============ */}
      <section className="bg-background px-6 py-32 md:px-16 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <Reveal mode="rise">
            <div className="mb-16 max-w-3xl">
              <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.4em] text-primary-glow">
                Operating Pillars
              </p>
              <h2 className="font-serif text-5xl italic leading-[0.95] sm:text-6xl">
                Three pillars. One precision system.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 border border-border/60 lg:grid-cols-3">
            {services.slice(0, 3).map((svc, i) => {
              const inverted = i === 1;
              return (
                <Reveal key={svc.title} mode="rise" delay={i * 0.08}>
                  <article
                    className={`h-full p-10 transition-colors duration-500 sm:p-12 ${
                      inverted
                        ? "bg-foreground text-background"
                        : "border-b border-border/60 hover:bg-surface lg:border-b-0"
                    } ${i < 2 ? "lg:border-r lg:border-border/60" : ""}`}
                  >
                    <span
                      className={`font-serif text-5xl italic ${
                        inverted ? "text-background/60" : "text-primary-glow"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3
                      className={`mt-8 text-2xl font-medium uppercase tracking-tight sm:text-3xl ${
                        inverted ? "text-background" : "text-foreground"
                      }`}
                      style={{ fontFamily: "'Work Sans', sans-serif" }}
                    >
                      {svc.title}
                    </h3>
                    <p
                      className={`mt-6 leading-relaxed ${
                        inverted ? "text-background/75" : "text-muted-foreground"
                      }`}
                    >
                      {svc.summary}
                    </p>
                    <ul
                      className={`mt-8 space-y-3 text-sm font-medium ${
                        inverted ? "text-background/85" : "text-primary-glow"
                      }`}
                    >
                      {svc.items.slice(0, 3).map((it) => (
                        <li key={it}>+ {it}</li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ ACADEMY HIGHLIGHT ============ */}
      <section className="relative overflow-hidden px-6 py-32 md:px-16 lg:px-20">
        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col items-center gap-16 lg:flex-row lg:gap-20">
            <div className="w-full lg:w-1/2">
              <Reveal mode="rise">
                <div className="relative aspect-[4/5] overflow-hidden bg-primary/20">
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-60 grayscale transition-transform duration-1000 hover:scale-105"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1600')",
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/70 to-transparent p-8">
                    <p className="text-xs uppercase tracking-[0.3em] text-foreground">
                      Training the next class of architects
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="w-full lg:w-1/2">
              <Reveal mode="blur">
                <h2 className="mb-10 font-serif text-5xl italic leading-[0.9] sm:text-7xl">
                  The Academy of<br />Technical Mastery
                </h2>
              </Reveal>
              <Reveal mode="rise" delay={0.1}>
                <p className="mb-8 text-lg leading-relaxed text-muted-foreground sm:text-xl">
                  {ambassador.summary} We don't teach syntax; we teach the philosophy of
                  construction. Graduates are chosen for their ability to think in systems and
                  solve at scale.
                </p>
              </Reveal>
              <Reveal mode="rise" delay={0.2}>
                <Magnetic>
                  <Link to="/academy" className="group inline-flex items-center gap-6">
                    <span className="border-b-2 border-foreground pb-1 text-xs font-bold uppercase tracking-[0.3em]">
                      Explore Curriculum
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground transition-colors group-hover:bg-foreground group-hover:text-background">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </Magnetic>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CONTACT CTA ============ */}
      <section className="border-t border-primary/25 bg-background/80 px-6 py-32 text-center">
        <div className="mx-auto max-w-4xl">
          <Reveal mode="blur">
            <h2 className="mb-8 font-serif text-5xl leading-[1.05] sm:text-7xl">
              Let's discuss your <span className="italic">mission-critical</span> needs.
            </h2>
          </Reveal>
          <Reveal mode="rise" delay={0.1}>
            <p className="mb-12 text-sm font-medium uppercase tracking-[0.28em] text-primary-glow">
              Headquartered in India · Serving the Global Tech Elite
            </p>
          </Reveal>
          <Reveal mode="rise" delay={0.2}>
            <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
              <Magnetic>
                <Link
                  to="/contact"
                  className="w-full border border-foreground/25 px-12 py-5 text-sm font-medium uppercase tracking-[0.2em] transition-colors duration-300 hover:bg-foreground hover:text-background sm:w-auto"
                >
                  Contact Support
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  to="/services"
                  className="w-full bg-primary px-12 py-5 text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground transition-colors duration-300 hover:bg-primary-glow sm:w-auto"
                >
                  Enterprise Inquiry
                </Link>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default Home;
