import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Award, Users, Target, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/fx/Reveal";
import { site } from "@/lib/site";

export const About = () => (
  <div className="container-page py-16 md:py-24">
    <Reveal>
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">About A Square Innovations</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          We integrate high-end corporate IT development with advanced placement training —
          delivering seamless technological execution and top-tier talent with zero margin for error.
        </p>
      </div>
    </Reveal>

    <div className="mt-16 grid gap-10 md:grid-cols-2">
      <Reveal>
        <div>
          <h2 className="text-2xl font-semibold">Our Mission</h2>
          <p className="mt-3 text-muted-foreground">
            To architect reliable corporate tech solutions while empowering the next generation
            of IT professionals through hands-on, placement-oriented training.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Zero-margin execution guarantee",
              "End-to-end enterprise delivery",
              "Placement-first training methodology",
              "Continuous innovation & upskilling",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal>
        <div className="rounded-none border border-border bg-surface/50 p-8">
          <h2 className="text-2xl font-semibold">Founder's Message</h2>
          <p className="mt-3 text-muted-foreground">
            A dedicated technologist and strategic planner driven by a commitment to excellence.
            Vishwa founded A Square Innovations to architect reliable corporate tech solutions
            while empowering the next generation of IT professionals.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-none bg-primary/10 text-primary">
              {site.founder.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <p className="font-semibold">{site.founder.name}</p>
              <p className="text-sm text-muted-foreground">{site.founder.title}</p>
            </div>
          </div>
        </div>
      </Reveal>
    </div>

    <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {[
        { icon: Target, title: "Vision", desc: "To be the most trusted partner for enterprise technology and talent." },
        { icon: Users, title: "Team", desc: "Cross-functional experts with 50+ years of combined IT experience." },
        { icon: Award, title: "Excellence", desc: "Certified processes, proven delivery, and continuous improvement." },
        { icon: ShieldCheck, title: "Reliability", desc: "Zero margin for error — every commitment is a guarantee." },
      ].map((item) => (
        <Reveal key={item.title}>
          <div className="rounded-none border border-border bg-surface/30 p-6">
            <item.icon className="h-8 w-8 text-primary" />
            <h3 className="mt-3 font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
          </div>
        </Reveal>
      ))}
    </div>

    <div className="mt-16 text-center">
      <Link
        to="/contact"
        className="cta-gold inline-flex items-center gap-2 rounded-none px-6 py-3 text-sm font-semibold"
      >
        Start a conversation
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  </div>
);