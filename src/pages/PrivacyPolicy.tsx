import { Link } from "react-router-dom";
import { Section } from "@/components/Section";
import { LaserCard } from "@/components/fx/LaserCard";
import { Shield, Lock, FileText, Globe, ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { SEO } from "@/components/SEO";

const PrivacyPolicy = () => {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Privacy policy for A² Innovations. Learn how we collect, use, and protect your data in accordance with GDPR, CCPA, and Indian IT Act guidelines."
        path="/privacy"
      />
      <Section
      eyebrow="Compliance & Governance"
      title={<>Global Privacy <span className="gradient-text">Policy</span></>}
      description="Effective Date: January 1, 2026 · Compliant with GDPR, CCPA, and Information Technology Act guidelines."
    >
      <div className="mx-auto max-w-4xl space-y-8 text-sm leading-relaxed text-muted-foreground">
        <LaserCard>
          <div className="flex items-center gap-3 mb-4">
            <Shield className="h-6 w-6 text-primary" />
            <h3 className="text-xl font-semibold text-foreground">Data Controller & Commitment</h3>
          </div>
          <p>
            {site.legalName} ("A Square Innovations", "we", "us") operates in accordance with international data protection standards.
            We respect your privacy and are committed to protecting personal data submitted through our portals, training academy applications, and enterprise contact endpoints.
          </p>
        </LaserCard>

        <div className="grid gap-6 md:grid-cols-2">
          <LaserCard>
            <Lock className="h-5 w-5 text-primary mb-3" />
            <h4 className="text-base font-semibold text-foreground mb-2">1. Data We Collect</h4>
            <ul className="space-y-1.5 list-disc list-inside">
              <li><strong>Contact Data:</strong> Name, professional email, phone number, and inquiry messages.</li>
              <li><strong>Academy Applications:</strong> Educational history, resume links, and motivation statements.</li>
              <li><strong>Technical Logs:</strong> IP address, browser type, timezone, and security telemetry.</li>
            </ul>
          </LaserCard>

          <LaserCard>
            <FileText className="h-5 w-5 text-primary mb-3" />
            <h4 className="text-base font-semibold text-foreground mb-2">2. How We Use Data</h4>
            <ul className="space-y-1.5 list-disc list-inside">
              <li>Executing enterprise consulting and software engineering requests.</li>
              <li>Evaluating and responding to Academy & placement applications.</li>
              <li>Maintaining system security, audit trails, and anti-abuse protocols.</li>
            </ul>
          </LaserCard>
        </div>

        <LaserCard>
                  <Globe className="h-5 w-5 text-primary mb-3" />
                  <h4 className="text-base font-semibold text-foreground mb-2">3. International Data Transfers & Rights</h4>
                  <p className="mb-3">
                    Your data is stored securely on encrypted infrastructure hosted via Supabase Postgres with Row Level Security (RLS) policies enabled.
                    Under GDPR and CCPA regulations, you hold the following rights:
                  </p>
                  <ul className="space-y-1 list-disc list-inside text-xs">
                    <li>Right to access and export your personal data records.</li>
                    <li>Right to request immediate erasure ("Right to be forgotten").</li>
                    <li>Right to revoke cookie or telemetry consent at any time via our privacy banner.</li>
                  </ul>
                  <p className="mt-4 text-xs">
                    To exercise your privacy rights, email our Data Governance Officer at{" "}
                    <a href={`mailto:${site.contact.canonicalEmail}`} className="text-primary hover:underline font-medium">
                      {site.contact.canonicalEmail}
                    </a>.
                  </p>
                </LaserCard>
              </div>
            </Section>
                  <h1 className="sr-only">Privacy Policy — A² Innovations</h1>
                  <Section eyebrow="Continue" title={<>More ways to <span className="gradient-text">engage.</span></>} description="Review our terms, explore our academy, or contact our team.">
                    <div className="grid gap-4 md:grid-cols-3">
                      <LaserCard className="text-center group">
                        <p className="text-[10px] uppercase tracking-[0.28em] text-primary">Terms</p>
                        <h3 className="mt-2 text-xl font-semibold group-hover:text-primary transition-colors">Terms of Service</h3>
                        <p className="mt-3 text-sm text-muted-foreground">Governing standards for enterprise software services.</p>
                        <Link to="/terms" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-glow transition-colors">
                          Read Terms <ArrowRight className="h-4 w-4" />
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

export default PrivacyPolicy;