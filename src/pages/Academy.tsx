import { useState } from "react";
import { Section } from "@/components/Section";
import { LaserCard } from "@/components/fx/LaserCard";
import { Magnetic } from "@/components/fx/Magnetic";
import { Reveal } from "@/components/fx/Reveal";
import { programs } from "@/lib/content";
import { ApplyDialog } from "@/components/ApplyDialog";
import { SyllabusAccordion } from "@/components/SyllabusAccordion";
import { SEO } from "@/components/SEO";

const courseSchema = {
  "@context": "https://schema.org",
  "@graph": programs.map((p) => ({
    "@type": "Course",
    name: p.name,
    description: p.summary,
    provider: {
      "@type": "EducationalOrganization",
      name: "A Square Innovations Academy",
      sameAs: "https://forge-mind-ace.lovable.app/academy",
    },
    educationalCredentialAwarded: p.type,
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: p.mode,
      courseWorkload: p.duration,
    },
    offers: {
      "@type": "Offer",
      category: p.type,
      availability: "https://schema.org/InStock",
      url: "https://forge-mind-ace.lovable.app/academy",
    },
  })),
};

const Academy = () => {
  const [active, setActive] = useState<{ type: string; name: string } | null>(null);

  return (
    <>
      <SEO
        title="Academy & Placement Training"
        description="Elite placement preparation, full-stack software development tracks, and live internships in Chennai."
        path="/academy"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />

      <Section
        eyebrow="Academy"
        title={<>Train. Build. <span className="gradient-text">Deploy.</span></>}
        description="Our programs turn ambitious students into day-one-ready professionals — through real projects, expert mentorship and direct industry pipelines."
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 mb-16">
          {programs.map((p, i) => (
            <Reveal key={p.type} mode="rise" delay={i * 0.06}>
              <LaserCard className="flex h-full flex-col">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center border border-primary/40 bg-primary/5">
                    <p.icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="chip border-primary/30 text-primary">{p.type}</span>
                </div>
                <h3 className="mt-5 text-xl font-semibold">{p.name}</h3>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  <span>{p.duration}</span>
                  <span>·</span>
                  <span>{p.mode}</span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{p.summary}</p>
                <ul className="mt-4 flex-1 space-y-1.5 text-sm">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-foreground/85">
                      <span className="mt-2 h-1 w-3 bg-primary" /> {h}
                    </li>
                  ))}
                </ul>
                <Magnetic>
                  <button
                    onClick={() => setActive({ type: p.type, name: p.name })}
                    className="cta-gold mt-6 w-full justify-center"
                  >
                    Initialize Training
                  </button>
                </Magnetic>
              </LaserCard>
            </Reveal>
          ))}
        </div>

        {/* Detailed Syllabus Section */}
        <div className="mx-auto max-w-4xl">
          <SyllabusAccordion />
        </div>
      </Section>

      <ApplyDialog
        open={!!active}
        onOpenChange={(o) => !o && setActive(null)}
        programType={active?.type ?? ""}
        programName={active?.name ?? ""}
      />
    </>
  );
};

export default Academy;