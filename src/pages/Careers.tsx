import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Section } from "@/components/Section";
import { LaserCard } from "@/components/fx/LaserCard";
import { Magnetic } from "@/components/fx/Magnetic";
import { Reveal } from "@/components/fx/Reveal";
import { Briefcase, MapPin, Mail, ChevronDown } from "lucide-react";
import { SEO } from "@/components/SEO";
import { ApiError } from "@/lib/api";

interface OpenRole {
  id: string;
  title: string;
  department: string | null;
  location: string | null;
  employment_type: string | null;
  description: string;
  apply_email: string | null;
}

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
            headers: {
              "Content-Type": "application/json",
            },
          });
  
          if (!response.ok) {
            setError("Failed to load open roles. Please try again later.");
            return;
          }
  
          const result = await response.json();
  
          if (result.error) {
            console.error("Error fetching roles:", result.error);
            setError("Failed to load open roles. Please try again later.");
          } else {
            setRoles((result.data as OpenRole[]) ?? []);
          }
        } catch (err) {
          console.error("Unexpected error fetching roles:", err);
          if (err instanceof ApiError) {
            setError("Network error. Please check your connection and try again.");
          } else {
            setError("Failed to load open roles. Please try again later.");
          }
        } finally {
          setLoading(false);
        }
      };
  
      fetchRoles();
    }, []);

  return (
    <>
      <SEO
        title="Careers & Placement Pipelines"
        description="Explore open engineering positions and placement programs at A Square Innovations."
        path="/careers"
      />

      <Section
        eyebrow="Careers & Placement"
        title={<>Deploy elite talent. <span className="gradient-text">Build elite careers.</span></>}
        description="We don't place candidates — we deploy professionals. Our placement philosophy is built on rigorous training, live project experience and direct industry pipelines."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} mode="rise" delay={i * 0.08}>
              <LaserCard className="min-h-[180px]">
                <p className="text-[10px] uppercase tracking-[0.32em] text-primary">{String(i + 1).padStart(2, "0")} / Doctrine</p>
                <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
              </LaserCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section eyebrow="Open Roles" title={<>Join the <span className="gradient-text">core team.</span></>}>
        {loading ? (
          <p className="text-center text-muted-foreground">Loading…</p>
        ) : error ? (
          <LaserCard className="mx-auto max-w-xl text-center">
            <Briefcase className="mx-auto h-8 w-8 text-primary" />
            <h3 className="mt-4 text-lg font-semibold">Unable to load roles</h3>
            <p className="mt-2 text-sm text-muted-foreground">{error}</p>
            <div className="mt-6 flex justify-center">
              <Magnetic><Link to="/contact" className="cta-ghost">Open a Channel</Link></Magnetic>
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
              <Magnetic><Link to="/contact" className="cta-ghost">Open a Channel</Link></Magnetic>
            </div>
          </LaserCard>
        ) : (
          <div className="space-y-4">
            {roles.map((r, i) => {
              const expanded = expandedId === r.id;
              return (
                <Reveal key={r.id} mode="rise" delay={Math.min(i, 5) * 0.05}>
                  <LaserCard className="jd-card group">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold transition-colors duration-300 group-hover:text-primary">{r.title}</h3>
                        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                          {r.department && <span>{r.department}</span>}
                          {r.location && <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{r.location}</span>}
                          {r.employment_type && <span>{r.employment_type}</span>}
                        </div>
                      </div>
                      {r.apply_email && (
                        <Magnetic>
                          <a
                            href={`mailto:${r.apply_email}?subject=${encodeURIComponent("Application: " + r.title)}`}
                            className="cta-gold"
                          >
                            <Mail className="h-4 w-4" /> Apply
                          </a>
                        </Magnetic>
                      )}
                    </div>

                    {/* JD — GPU-cheap expand/collapse via CSS grid-rows trick */}
                    <div
                      className={`jd-body ${expanded ? "jd-open" : ""}`}
                      onClick={() => setExpandedId(expanded ? null : r.id)}
                      role="button"
                      aria-expanded={expanded}
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setExpandedId(expanded ? null : r.id); } }}
                    >
                      <p className={`whitespace-pre-line pt-4 text-sm text-muted-foreground ${expanded ? "" : "jd-clamp"}`}>
                        {r.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedId(expanded ? null : r.id)}
                      className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary transition-opacity hover:opacity-80"
                    >
                      {expanded ? "Hide JD" : "Read full JD"}
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
                    </button>
                  </LaserCard>
                </Reveal>
              );
            })}
          </div>
        )}
      </Section>
    </>
  );
};

export default Careers;