import { Link } from "react-router-dom";
import { Section } from "@/components/Section";
import { LaserCard } from "@/components/fx/LaserCard";
import { Reveal } from "@/components/fx/Reveal";
import { Socials } from "@/components/Socials";
import { values } from "@/lib/content";
import { site } from "@/lib/site";
import { Target, Eye, ArrowRight } from "lucide-react";
import founderImg from "@/assets/founder-vishwa.jpeg";
import { SEO } from "@/components/SEO";

const About = () => (
  <>
    <SEO
      title="About A² Innovations"
      description="Learn about A² Innovations' vision for flawless IT architecture and elite tech talent development in Chennai, Tamil Nadu."
      path="/about"
    />

    <h1 className="sr-only">About A² Innovations — Vision, Mission & Leadership</h1>

    <Section
      eyebrow="About"
      title={<>Engineering a digital landscape <span className="gradient-text">without failure.</span></>}
      description="A Square Innovations bridges the gap between complex digital architecture and industry-ready professionals — based in Chennai, operating with zero margin for error."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <LaserCard className="min-h-[260px]">
          <Eye className="h-8 w-8 text-primary" />
          <p className="mt-4 text-[11px] uppercase tracking-[0.28em] text-primary">01 / Vision</p>
          <h3 className="mt-2 text-2xl font-semibold">Industry standard for flawless architecture.</h3>
          <p className="mt-4 text-muted-foreground">
            To be the ultimate industry standard for flawless IT architecture and elite talent deployment — engineering
            a digital landscape where technology and talent operate without failure.
          </p>
        </LaserCard>
        <LaserCard className="min-h-[260px]">
          <Target className="h-8 w-8 text-primary" />
          <p className="mt-4 text-[11px] uppercase tracking-[0.28em] text-primary">02 / Mission</p>
          <h3 className="mt-2 text-2xl font-semibold">Indestructible technology. Elite talent.</h3>
          <p className="mt-4 text-muted-foreground">
            To engineer indestructible technology solutions — across web, mobile, and cyber domains — that drive
            corporate dominance, while transforming students into elite, day-one-ready professionals.
          </p>
        </LaserCard>
      </div>
    </Section>

    <Section eyebrow="Core Doctrine" title={<>The principles we <span className="gradient-text">operate on.</span></>}>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {values.map((v, i) => (
          <Reveal key={v.title} mode="rise" delay={i * 0.06}>
            <LaserCard className="min-h-[200px]">
              <v.icon className="h-7 w-7 text-primary" />
              <h4 className="mt-4 text-lg font-semibold">{v.title}</h4>
              <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
            </LaserCard>
          </Reveal>
        ))}
      </div>
    </Section>

    <Section eyebrow="Leadership" title={<>The mind behind <span className="gradient-text">the machine.</span></>}>
      <LaserCard className="mx-auto max-w-4xl">
        <div className="flex flex-col items-center gap-8 text-center sm:flex-row sm:text-left">
          <div className="h-36 w-36 shrink-0 overflow-hidden border-2 border-primary/40 bg-surface-elevated">
            <img
              src={founderImg}
              alt={`${site.founder.name}, ${site.founder.title}`}
              width={144}
              height={144}
              className="h-full w-full object-cover object-top"
              loading="lazy"
            />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.32em] text-primary">Founder Protocol</p>
            <h3 className="mt-2 text-2xl font-bold">{site.founder.name}</h3>
            <p className="text-sm font-medium text-primary">{site.founder.title}</p>
            <p className="mt-3 text-muted-foreground">{site.founder.bio}</p>
          </div>
        </div>
      </LaserCard>
    </Section>

    <Section eyebrow="Channels" title={<>Connect with <span className="gradient-text">A Square.</span></>} description="Reach us on the platforms we actually monitor — direct, real and responsive.">
      <LaserCard className="mx-auto max-w-3xl text-center">
        <p className="text-[10px] uppercase tracking-[0.32em] text-primary">Official Networks</p>
        <h3 className="mt-2 text-2xl font-semibold">Follow, message, or open a partnership channel.</h3>
        <div className="mt-8 flex justify-center">
          <Socials size="lg" align="center" />
        </div>
      </LaserCard>
    </Section>

    {/* Internal Links Section */}
    <Section eyebrow="Explore" title={<>Discover our <span className="gradient-text">capabilities.</span></>} description="Navigate to our core service pillars, academy programs, or open a direct channel.">
      <div className="grid gap-4 md:grid-cols-3">
        <LaserCard className="text-center group">
          <p className="text-[10px] uppercase tracking-[0.28em] text-primary">Services</p>
          <h3 className="mt-2 text-xl font-semibold group-hover:text-primary transition-colors">Enterprise Solutions</h3>
          <p className="mt-3 text-sm text-muted-foreground">Custom software, cloud architecture, cybersecurity & strategic consulting.</p>
          <Link to="/services" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-glow transition-colors">
            View Services <ArrowRight className="h-4 w-4" />
          </Link>
        </LaserCard>
        <LaserCard className="text-center group">
          <p className="text-[10px] uppercase tracking-[0.28em] text-primary">Academy</p>
          <h3 className="mt-2 text-xl font-semibold group-hover:text-primary transition-colors">Technical Mastery</h3>
          <p className="mt-3 text-sm text-muted-foreground">Elite internships, full-stack tracks & ambassador programs.</p>
          <Link to="/academy" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-glow transition-colors">
            Explore Academy <ArrowRight className="h-4 w-4" />
          </Link>
        </LaserCard>
        <LaserCard className="text-center group">
          <p className="text-[10px] uppercase tracking-[0.28em] text-primary">Contact</p>
          <h3 className="mt-2 text-xl font-semibold group-hover:text-primary transition-colors">Open a Channel</h3>
          <p className="mt-3 text-sm text-muted-foreground">Brief our architects on your mission-critical needs.</p>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-glow transition-colors">
            Contact Us <ArrowRight className="h-4 w-4" />
          </Link>
        </LaserCard>
      </div>
    </Section>
  </>
);

export default About;