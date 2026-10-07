import { Link } from "react-router-dom";
import { Section } from "@/components/Section";
import { LaserCard } from "@/components/fx/LaserCard";
import { Scale, FileCheck, ShieldAlert, ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { SEO } from "@/components/SEO";

const TermsOfService = () => {
  return (
    <>
      <SEO
        title="Terms of Service"
        description="Terms of service for A² Innovations. Governing standards for enterprise software services and Academy programs. Effective January 1, 2026."
        path="/terms"
      />
      <Section
      eyebrow="Legal Master Agreement"
      title={<>Terms of <span className="gradient-text">Service</span></>}
      description="Effective Date: January 1, 2026 · Governing standards for enterprise software services and Academy programs."
    >
      <div className="mx-auto max-w-4xl space-y-8 text-sm leading-relaxed text-muted-foreground">
        <LaserCard>
          <div className="flex items-center gap-3 mb-4">
            <Scale className="h-6 w-6 text-primary" />
            <h3 className="text-xl font-semibold text-foreground">1. Engagement Framework</h3>
          </div>
          <p>
            By accessing or submitting inquiries through the {site.name} web platform, you agree to comply with these Terms of Service.
            All enterprise software engineering, cloud architecture, and placement engagements are governed by formal Master Services Agreements (MSAs) executed directly between {site.legalName} and client organizations.
          </p>
        </LaserCard>

        <div className="grid gap-6 md:grid-cols-2">
          <LaserCard>
            <FileCheck className="h-5 w-5 text-primary mb-3" />
            <h4 className="text-base font-semibold text-foreground mb-2">2. Intellectual Property</h4>
            <p>
              All trademarks, design tokens, source code architecture, and proprietary curriculum material on this platform remain the exclusive property of {site.legalName}. Client custom code IP rights transfer upon contractual fulfillment per signed statements of work.
            </p>
          </LaserCard>

          <LaserCard>
            <ShieldAlert className="h-5 w-5 text-primary mb-3" />
            <h4 className="text-base font-semibold text-foreground mb-2">3. Acceptable Use & Security</h4>
            <p>
              Users must not attempt automated scraping, vulnerability scanning, or denial-of-service vectors against our infrastructure. Unauthorized attempts are logged and reported to appropriate cybersecurity authorities.
            </p>
          </LaserCard>
        </div>

        <LaserCard>
          <h4 className="text-base font-semibold text-foreground mb-2">4. Jurisdiction & Dispute Resolution</h4>
          <p className="text-xs leading-relaxed">
            These Terms shall be governed by and construed in accordance with the laws of India, with primary jurisdiction under the courts of Chennai, Tamil Nadu. For international corporate entities, dispute arbitration protocols are specified within individual enterprise MSAs.
          </p>
        </LaserCard>
      </div>
    </Section>
    <h1 className="sr-only">Terms of Service — A² Innovations</h1>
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

export default TermsOfService;