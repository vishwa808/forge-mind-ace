import { Section } from "@/components/Section";
import { values } from "@/lib/content";
import { site } from "@/lib/site";
import { Target, Eye } from "lucide-react";
import founderImg from "@/assets/founder-vishwa.jpeg";

const About = () => (
  <>
    <Section
      eyebrow="About"
      title={<>Engineering a digital landscape <span className="gradient-text">without failure.</span></>}
      description="A Square Innovations bridges the gap between complex digital architecture and industry-ready professionals — based in Chennai, operating with zero margin for error."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <article className="glow-card p-8">
          <Eye className="h-7 w-7 text-primary" />
          <h3 className="mt-4 text-xl font-semibold">Vision</h3>
          <p className="mt-3 text-muted-foreground">
            To be the ultimate industry standard for flawless IT architecture and elite talent deployment — engineering
            a digital landscape where technology and talent operate without failure.
          </p>
        </article>
        <article className="glow-card p-8">
          <Target className="h-7 w-7 text-primary" />
          <h3 className="mt-4 text-xl font-semibold">Mission</h3>
          <p className="mt-3 text-muted-foreground">
            To engineer indestructible technology solutions — across web, mobile, and cyber domains — that drive
            corporate dominance, while transforming students into elite, day-one-ready professionals.
          </p>
        </article>
      </div>
    </Section>

    <Section eyebrow="Core Values" title="The principles we operate on.">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {values.map((v, i) => (
          <article
            key={v.title}
            className="glow-card animate-fade-in-up p-6"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <v.icon className="h-7 w-7 text-primary" />
            <h4 className="mt-4 text-lg font-semibold">{v.title}</h4>
            <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
          </article>
        ))}
      </div>
    </Section>

    <Section eyebrow="Leadership" title="The mind behind the machine.">
      <article className="mx-auto max-w-3xl glow-card p-8">
        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
          <div className="h-32 w-32 shrink-0 overflow-hidden rounded-full border-2 border-primary/40 bg-surface-elevated">
            <img
              src={founderImg}
              alt={`${site.founder.name}, ${site.founder.title}`}
              width={128}
              height={128}
              className="h-full w-full object-cover object-top"
              loading="lazy"
            />
          </div>
          <div>
            <h3 className="text-2xl font-bold">{site.founder.name}</h3>
            <p className="text-sm font-medium text-primary">{site.founder.title}</p>
            <p className="mt-3 text-muted-foreground">{site.founder.bio}</p>
          </div>
        </div>
      </article>
    </Section>
  </>
);

export default About;
