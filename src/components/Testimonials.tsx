import { LaserCard } from "./fx/LaserCard";
import { Star, Building2, GraduationCap, Quote } from "lucide-react";

const clientLogos = [
  "DOMINOVA LOGISTICS",
  "HEALTHCARE AI LABS",
  "NEXUS FINANCIAL",
  "OCTA CLOUD SYSTEMS",
  "TITAN CYBERSECURITY",
  "VANGUARD TECH",
];

const testimonials = [
  {
    quote: "A Square Innovations delivered an indestructible cloud architecture that scales seamlessly across our APAC and EMEA client nodes with zero downtime.",
    author: "Arjun R.",
    role: "Chief Technology Officer",
    org: "Global Enterprise Solutions",
    type: "Enterprise Client",
    icon: Building2,
    rating: 5,
  },
  {
    quote: "The Academy's Full-Stack Mastery track provided rigorous live-system exposure. I was day-one ready and secured a high-impact engineering position immediately.",
    author: "Priya S.",
    role: "Software Development Engineer",
    org: "A Square Academy Alumni",
    type: "Placement Alumni",
    icon: GraduationCap,
    rating: 5,
  },
  {
    quote: "Their team operates with calculated precision. The inventory automation system delivered measurable efficiency gains within two weeks of deployment.",
    author: "Devendra M.",
    role: "VP of Engineering",
    org: "Industrial Automation Corp",
    type: "Enterprise Client",
    icon: Building2,
    rating: 5,
  },
];

export const Testimonials = () => {
  return (
    <div className="space-y-12">
      {/* Client Marquee Strip */}
      <div className="border-y border-border/60 bg-surface/20 py-6 overflow-hidden">
        <p className="mb-4 text-center text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
          Trusted by Industry Leaders & Global Enterprise Networks
        </p>
        <div className="flex items-center justify-around flex-wrap gap-6 px-4">
          {clientLogos.map((logo) => (
            <span key={logo} className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-muted-foreground/60 transition-colors hover:text-foreground">
              {logo}
            </span>
          ))}
        </div>
      </div>

      {/* Testimonials Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <LaserCard key={t.author} className="flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="chip text-[10px] py-0.5">{t.type}</span>
                <div className="flex items-center gap-0.5 text-accent">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <Quote className="h-6 w-6 text-primary/40 mb-2" />
              <p className="text-sm leading-relaxed text-foreground/90 italic">
                "{t.quote}"
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-border/60 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center border border-primary/30 bg-primary/10 text-primary">
                <t.icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">{t.author}</p>
                <p className="text-[11px] text-muted-foreground">{t.role} · <span className="text-primary-glow">{t.org}</span></p>
              </div>
            </div>
          </LaserCard>
        ))}
      </div>
    </div>
  );
};