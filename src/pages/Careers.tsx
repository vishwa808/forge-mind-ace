import { useEffect, useState } from "react";
import { Section } from "@/components/Section";
import { supabase } from "@/integrations/supabase/client";
import { Briefcase, MapPin, Mail } from "lucide-react";

interface OpenRole {
  id: string;
  title: string;
  department: string | null;
  location: string | null;
  employment_type: string | null;
  description: string;
  apply_email: string | null;
}

const Careers = () => {
  const [roles, setRoles] = useState<OpenRole[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("careers_open_roles")
      .select("id,title,department,location,employment_type,description,apply_email")
      .eq("active", true)
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setRoles((data as OpenRole[]) ?? []);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Section
        eyebrow="Careers & Placement"
        title={<>Deploy elite talent. <span className="gradient-text">Build elite careers.</span></>}
        description="We don't place candidates — we deploy professionals. Our placement philosophy is built on rigorous training, live project experience and direct industry pipelines."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { title: "Industry-aligned curriculum", body: "We teach what corporations actually use today — not last decade's stack." },
            { title: "Project-first proof", body: "Every candidate ships real software before they interview, period." },
            { title: "Direct partner pipelines", body: "Strategic relationships with growing companies looking for day-one-ready hires." },
          ].map((p) => (
            <article key={p.title} className="glow-card p-6">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Open Roles" title="Join the core team.">
        {loading ? (
          <p className="text-center text-muted-foreground">Loading…</p>
        ) : roles.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-xl border border-dashed border-border bg-surface/40 p-10 text-center">
            <Briefcase className="mx-auto h-8 w-8 text-primary" />
            <h3 className="mt-4 text-lg font-semibold">No open roles right now</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              We're always interested in exceptional talent. Reach out via the contact page and tell us how you'd contribute.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {roles.map((r) => (
              <article key={r.id} className="glow-card p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">{r.title}</h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      {r.department && <span>{r.department}</span>}
                      {r.location && <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{r.location}</span>}
                      {r.employment_type && <span>{r.employment_type}</span>}
                    </div>
                  </div>
                  {r.apply_email && (
                    <a
                      href={`mailto:${r.apply_email}?subject=${encodeURIComponent("Application: " + r.title)}`}
                      className="inline-flex items-center gap-2 rounded-md border border-primary/40 px-3 py-2 text-sm text-primary hover:bg-primary/10"
                    >
                      <Mail className="h-4 w-4" /> Apply
                    </a>
                  )}
                </div>
                <p className="mt-3 whitespace-pre-line text-sm text-muted-foreground">{r.description}</p>
              </article>
            ))}
          </div>
        )}
      </Section>

      <Section eyebrow="Strategic Partners" title="Coming soon.">
        <p className="mx-auto max-w-xl text-center text-muted-foreground">
          We're onboarding partner companies for our placement pipeline. The first cohort of strategic partners will be announced shortly.
        </p>
      </Section>
    </>
  );
};

export default Careers;
