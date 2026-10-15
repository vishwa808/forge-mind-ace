import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Section } from "@/components/Section";
import { LaserCard } from "@/components/fx/LaserCard";
import { Magnetic } from "@/components/fx/Magnetic";
import { Reveal } from "@/components/fx/Reveal";
import { RoleCardSkeleton } from "@/components/fx/SkeletonCards";
import { ApplyDialog } from "@/components/ApplyDialog";
import { Briefcase, MapPin, Mail, ChevronDown, ArrowRight } from "lucide-react";
import { SEO } from "@/components/SEO";

// ─── Types ────────────────────────────────────────────────────────────────────

interface OpenRole {
  id: string;
  title: string;
  department: string | null;
  location: string | null;
  employment_type: string | null;
  description: string;
  apply_email: string | null;
}

interface TrainerCard {
  id: string;
  tech: string;
  techLabel: string;
  icon: React.ReactNode;
  accentColor: string;
  skills: string[];
  programType: "internship" | "course" | "ambassador";
  /** Exact program name as stored in the database — must match Supabase enum */
  apiProgramName: string;
  /** Display name shown in the dialog title */
  dialogTitle: string;
}

// ─── Inline SVG icons for each technology ────────────────────────────────────

const JavaIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden>
    <circle cx="16" cy="16" r="15" fill="#F8F8F8" stroke="#E0E0E0" strokeWidth="1" />
    <text x="16" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fontFamily="Arial Black, sans-serif" fill="#5382A1">J</text>
  </svg>
);

const PythonIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden>
    <circle cx="16" cy="16" r="15" fill="#387EB8" />
    <text x="16" y="22" textAnchor="middle" fontSize="13" fontWeight="800" fontFamily="Arial Black, sans-serif" fill="white">Py</text>
  </svg>
);

const VlsiIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden>
    <circle cx="16" cy="16" r="15" fill="#1A1A2E" />
    <rect x="7" y="7" width="18" height="18" rx="2" stroke="#00D4FF" strokeWidth="1.5" fill="none" />
    <line x1="7" y1="11" x2="4" y2="11" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="7" y1="16" x2="4" y2="16" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="7" y1="21" x2="4" y2="21" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="25" y1="11" x2="28" y2="11" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="25" y1="16" x2="28" y2="16" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="25" y1="21" x2="28" y2="21" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="11" y1="7" x2="11" y2="4" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="16" y1="7" x2="16" y2="4" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="21" y1="7" x2="21" y2="4" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="11" y1="25" x2="11" y2="28" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="16" y1="25" x2="16" y2="28" stroke="#00D4FF" strokeWidth="1.2" />
    <line x1="21" y1="25" x2="21" y2="28" stroke="#00D4FF" strokeWidth="1.2" />
  </svg>
);

const EmbeddedIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden>
    <circle cx="16" cy="16" r="15" fill="#003A5D" />
    <rect x="8" y="10" width="16" height="12" rx="1.5" stroke="#00FFA3" strokeWidth="1.5" fill="none" />
    <line x1="8" y1="13" x2="5" y2="13" stroke="#00FFA3" strokeWidth="1.2" />
    <line x1="8" y1="16" x2="5" y2="16" stroke="#00FFA3" strokeWidth="1.2" />
    <line x1="8" y1="19" x2="5" y2="19" stroke="#00FFA3" strokeWidth="1.2" />
    <line x1="24" y1="13" x2="27" y2="13" stroke="#00FFA3" strokeWidth="1.2" />
    <line x1="24" y1="16" x2="27" y2="16" stroke="#00FFA3" strokeWidth="1.2" />
    <line x1="24" y1="19" x2="27" y2="19" stroke="#00FFA3" strokeWidth="1.2" />
    <circle cx="13" cy="24" r="1.5" fill="#FFD700" />
    <circle cx="16" cy="24" r="1.5" fill="#FFD700" />
    <circle cx="19" cy="24" r="1.5" fill="#00FFA3" />
  </svg>
);

const CyberIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden>
    <circle cx="16" cy="16" r="15" fill="#0D1117" />
    <path d="M16 5 L23 8.5 L23 15.5 C23 20 20 23.5 16 25.5 C12 23.5 9 20 9 15.5 L9 8.5 Z" stroke="#00FF41" strokeWidth="1.5" fill="none" />
    <path d="M13 15 L15.5 17.5 L20 12.5" stroke="#00FF41" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

const CIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden>
    <circle cx="16" cy="16" r="15" fill="#1E3A5F" />
    <text x="16" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fontFamily="Arial Black, sans-serif" fill="#A8B9CC">C</text>
  </svg>
);

const CppIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden>
    <circle cx="16" cy="16" r="15" fill="#00599C" />
    <text x="16" y="22" textAnchor="middle" fontSize="12" fontWeight="900" fontFamily="Arial Black, sans-serif" fill="white">C++</text>
  </svg>
);

// ─── Static trainer card data ─────────────────────────────────────────────────

const TRAINER_CARDS: TrainerCard[] = [
  {
    id: "java-trainer",
    tech: "JAVA",
    techLabel: "Java",
    icon: <JavaIcon />,
    accentColor: "#5382A1",
    skills: ["Core Java", "OOP", "Collections", "JDBC / APIs", "Project Development"],
    programType: "internship",
    apiProgramName: "Elite Internship Program",
    dialogTitle: "Java — Technical Trainer & Developer",
  },
  {
    id: "python-trainer",
    tech: "PYTHON",
    techLabel: "Python",
    icon: <PythonIcon />,
    accentColor: "#387EB8",
    skills: ["Python", "OOP", "Libraries / Frameworks", "Automation / Data", "Project Development"],
    programType: "internship",
    apiProgramName: "Elite Internship Program",
    dialogTitle: "Python — Technical Trainer & Developer",
  },
  {
    id: "vlsi-trainer",
    tech: "VLSI",
    techLabel: "VLSI Design",
    icon: <VlsiIcon />,
    accentColor: "#00D4FF",
    skills: ["Digital Electronics", "Verilog / SystemVerilog", "RTL Design", "Simulation", "VLSI Projects"],
    programType: "internship",
    apiProgramName: "Elite Internship Program",
    dialogTitle: "VLSI — Technical Trainer & Developer",
  },
  {
    id: "embedded-trainer",
    tech: "EMBEDDED SYSTEMS",
    techLabel: "Embedded Systems",
    icon: <EmbeddedIcon />,
    accentColor: "#00FFA3",
    skills: ["Embedded C/C++", "Microcontrollers", "Sensors", "Comm. Protocols", "Embedded Projects"],
    programType: "internship",
    apiProgramName: "Elite Internship Program",
    dialogTitle: "Embedded Systems — Technical Trainer & Developer",
  },
  {
    id: "cybersecurity-trainer",
    tech: "CYBERSECURITY",
    techLabel: "Cybersecurity",
    icon: <CyberIcon />,
    accentColor: "#00FF41",
    skills: ["Networking", "Security Fundamentals", "Ethical Practices", "Security Analysis", "Security Tools"],
    programType: "internship",
    apiProgramName: "Elite Internship Program",
    dialogTitle: "Cybersecurity — Technical Trainer & Developer",
  },
  {
    id: "c-trainer",
    tech: "C",
    techLabel: "C Programming",
    icon: <CIcon />,
    accentColor: "#A8B9CC",
    skills: ["C Programming", "Pointers & Memory", "Data Structures", "Problem Solving", "Project Development"],
    programType: "internship",
    apiProgramName: "Elite Internship Program",
    dialogTitle: "C — Technical Trainer & Developer",
  },
  {
    id: "cpp-trainer",
    tech: "C++",
    techLabel: "C++ Development",
    icon: <CppIcon />,
    accentColor: "#00599C",
    skills: ["C++", "OOP", "STL", "DSA", "Problem Solving", "Project Development"],
    programType: "internship",
    apiProgramName: "Elite Internship Program",
    dialogTitle: "C++ — Technical Trainer & Developer",
  },
];

const ROLE_DESCRIPTION =
  "We are looking for technically strong professionals who can conduct technical training sessions and actively contribute to real-world project development. The role involves classroom training, student mentoring, technical guidance, and hands-on project development.";

// ─── Trainer Job Card ─────────────────────────────────────────────────────────

const TrainerCard = ({ card }: { card: TrainerCard }) => {
  const [applyOpen, setApplyOpen] = useState(false);

  return (
    <>
      <div className="group relative flex flex-col rounded-xl border border-border/80 bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_8px_30px_hsl(var(--primary)/0.15)] dark:bg-card">
        {/* Technology header */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            {card.icon}
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground font-medium">
                Technical Trainer
              </p>
              <h3 className="text-base font-bold leading-tight text-foreground mt-0.5">
                {card.tech}
              </h3>
            </div>
          </div>
        </div>

        {/* Role description */}
        <p className="text-xs leading-relaxed text-muted-foreground mb-5 line-clamp-3">
          {ROLE_DESCRIPTION}
        </p>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-5">
          <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-primary">
            Training + Project Development
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-emerald-600 dark:text-emerald-400">
            TFA Support Available
          </span>
        </div>

        {/* Skills */}
        <div className="mb-6 flex-1">
          <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-semibold">
            Key Skills
          </p>
          <div className="flex flex-wrap gap-1.5">
            {card.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-border/60 bg-muted/40 px-2 py-0.5 text-[10px] text-muted-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Apply Now button */}
        <button
          type="button"
          onClick={() => setApplyOpen(true)}
          className="mt-auto flex w-full items-center justify-center gap-2 rounded-lg border border-primary/60 bg-primary/5 px-4 py-2.5 text-sm font-semibold text-primary transition-all duration-200 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_20px_hsl(var(--primary)/0.30)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Apply Now
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>

        {/* TFA note — shown on hover on desktop */}
        <div className="mt-3 rounded-md border border-border/40 bg-muted/30 p-2.5 text-[10px] leading-relaxed text-muted-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100 max-sm:opacity-100">
          <span className="font-semibold text-foreground/70">TFA:</span> Technical Faculty Assistance will be provided during project assignments as required.
        </div>
      </div>

      <ApplyDialog
        open={applyOpen}
        onOpenChange={setApplyOpen}
        programType={card.programType}
        programName={card.apiProgramName}
      />
    </>
  );
};

// ─── Open Roles (from Supabase) ──────────────────────────────────────────────

const pillars = [
  { title: "Industry-aligned curriculum", body: "We teach what corporations actually use today — not last decade's stack." },
  { title: "Project-first proof", body: "Every candidate ships real software before they interview, period." },
  { title: "Direct partner pipelines", body: "Strategic relationships with growing companies looking for day-one-ready hires." },
];

const Careers = () => {
  const [roles, setRoles] = useState<OpenRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await fetch("/api/careers/open-roles", {
          headers: { "Content-Type": "application/json" },
        });

        if (!response.ok) {
          setError("Failed to load open roles. Please try again later.");
          return;
        }

        const result = await response.json();

        if (result.error) {
          setError("Failed to load open roles. Please try again later.");
        } else {
          setRoles((result.data as OpenRole[]) ?? []);
        }
      } catch {
        setError("Network error. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchRoles();
  }, []);

  return (
    <>
      <SEO
        title="Careers at A² Innovations"
        description="Explore engineering, technical trainer, and placement opportunities at A² Innovations (A Square Innovations) in Chennai, Tamil Nadu."
        path="/careers"
      />

      <h1 className="sr-only">Careers at A² Innovations — Join Our Team</h1>

      {/* ── Pillars ─────────────────────────────────────────────────────── */}
      <Section
        eyebrow="Careers & Placement"
        title={<>Deploy elite talent. <span className="gradient-text">Build elite careers.</span></>}
        description="We don't place candidates — we deploy professionals. Our placement philosophy is built on rigorous training, live project experience and direct industry pipelines."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} mode="rise" delay={i * 0.08}>
              <LaserCard className="min-h-[180px]">
                <p className="text-[10px] uppercase tracking-[0.32em] text-primary">
                  {String(i + 1).padStart(2, "0")} / Doctrine
                </p>
                <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
              </LaserCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ── We're Hiring ─────────────────────────────────────────────────── */}
      <Section
        eyebrow="We're Hiring"
        title={<>Join <span className="gradient-text">A² Innovations</span> and build your career through technology, training and real-world projects.</>}
      >
        {/* Responsive grid: 3 cols desktop, 2 cols tablet, 1 col mobile */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TRAINER_CARDS.map((card, i) => (
            <Reveal key={card.id} mode="rise" delay={i * 0.06}>
              <TrainerCard card={card} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ── Open Roles (from Supabase) ──────────────────────────────────── */}
      <Section eyebrow="Open Roles" title={<>Join the <span className="gradient-text">core team.</span></>}>
        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <RoleCardSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <LaserCard className="mx-auto max-w-xl text-center">
            <Briefcase className="mx-auto h-8 w-8 text-primary" />
            <h3 className="mt-4 text-lg font-semibold">Unable to load roles</h3>
            <p className="mt-2 text-sm text-muted-foreground">{error}</p>
            <div className="mt-6 flex justify-center">
              <Magnetic>
                <Link to="/contact" className="cta-ghost">Open a Channel</Link>
              </Magnetic>
            </div>
          </LaserCard>
        ) : roles.length === 0 ? (
          <LaserCard className="mx-auto max-w-xl text-center">
            <Briefcase className="mx-auto h-8 w-8 text-primary" />
            <h3 className="mt-4 text-lg font-semibold">No open roles right now</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              We're always interested in exceptional talent. Open a channel and tell us how you'd contribute.
            </p>
            <div className="mt-6 flex justify-center">
              <Magnetic>
                <Link to="/contact" className="cta-ghost">Open a Channel</Link>
              </Magnetic>
            </div>
          </LaserCard>
        ) : (
          /* Responsive grid for open roles: 3 cols desktop, 2 cols tablet, 1 col mobile */
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {roles.map((r, i) => {
              const expanded = expandedId === r.id;
              return (
                <Reveal key={r.id} mode="rise" delay={Math.min(i, 5) * 0.05}>
                  <LaserCard className="jd-card group h-full flex flex-col">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold transition-colors duration-300 group-hover:text-primary truncate">
                          {r.title}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                          {r.department && <span>{r.department}</span>}
                          {r.location && (
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {r.location}
                            </span>
                          )}
                          {r.employment_type && <span>{r.employment_type}</span>}
                        </div>
                      </div>
                      {r.apply_email && (
                        <a
                          href={`mailto:${r.apply_email}?subject=${encodeURIComponent("Application: " + r.title)}`}
                          className="cta-gold shrink-0"
                        >
                          <Mail className="h-4 w-4" />
                          Apply
                        </a>
                      )}
                    </div>

                    {/* JD expand/collapse */}
                    <div
                      className={`jd-body flex-1 ${expanded ? "jd-open" : ""}`}
                      onClick={() => setExpandedId(expanded ? null : r.id)}
                      role="button"
                      aria-expanded={expanded}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setExpandedId(expanded ? null : r.id);
                        }
                      }}
                    >
                      <p
                        className={`whitespace-pre-line text-sm text-muted-foreground ${
                          expanded ? "" : "jd-clamp"
                        }`}
                      >
                        {r.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedId(expanded ? null : r.id)}
                      className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary transition-opacity hover:opacity-80"
                    >
                      {expanded ? "Hide JD" : "Read full JD"}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${
                          expanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </LaserCard>
                </Reveal>
              );
            })}
          </div>
        )}
      </Section>

      {/* Internal Links Section */}
      <Section eyebrow="Continue" title={<>More ways to <span className="gradient-text">engage.</span></>} description="Explore our services, learn about our academy, or open a direct channel.">
        <div className="grid gap-4 md:grid-cols-3">
          <LaserCard className="text-center group">
            <p className="text-[10px] uppercase tracking-[0.28em] text-primary">Services</p>
            <h3 className="mt-2 text-xl font-semibold group-hover:text-primary transition-colors">Enterprise Solutions</h3>
            <p className="mt-3 text-sm text-muted-foreground">Custom software, cloud architecture & cybersecurity.</p>
            <Link to="/services" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-glow transition-colors">
              View Services <ArrowRight className="h-4 w-4" />
            </Link>
          </LaserCard>
          <LaserCard className="text-center group">
            <p className="text-[10px] uppercase tracking-[0.28em] text-primary">Academy</p>
            <h3 className="mt-2 text-xl font-semibold group-hover:text-primary transition-colors">Training Programs</h3>
            <p className="mt-3 text-sm text-muted-foreground">Placement prep, full-stack tracks & live internships.</p>
            <Link to="/academy" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-glow transition-colors">
              Explore Academy <ArrowRight className="h-4 w-4" />
            </Link>
          </LaserCard>
          <LaserCard className="text-center group">
            <p className="text-[10px] uppercase tracking-[0.28em] text-primary">Contact</p>
            <h3 className="mt-2 text-xl font-semibold group-hover:text-primary transition-colors">Open a Channel</h3>
            <p className="mt-3 text-sm text-muted-foreground">Brief our architects on your needs.</p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-glow transition-colors">
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </LaserCard>
        </div>
      </Section>
    </>
  );
};

export default Careers;
