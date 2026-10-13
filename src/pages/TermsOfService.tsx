import { Link } from "react-router-dom";
import { ArrowRight, FileCheck, Scale, ShieldAlert } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { SEO } from "@/components/SEO";
import { site } from "@/lib/site";

const TermsOfService = () => (
  <>
    <SEO title="Terms of Service" description="Terms of service for A² Innovations covering enterprise software services and Academy programs." path="/terms" />
    <PageIntro eyebrow="Legal / Master agreement" title={<>Terms of <span className="gradient-text">service.</span></>} description="Effective Date: January 1, 2026 · Governing standards for enterprise software services and Academy programs." note="Please review these standards before using the platform" />
    <section className="container-page py-20 sm:py-28"><div className="mx-auto max-w-4xl space-y-6 text-sm leading-relaxed text-muted-foreground">
      <article className="glass p-7 sm:p-10"><Scale className="h-6 w-6 text-primary" /><h2 className="mt-5 text-2xl font-semibold text-foreground">1. Engagement Framework</h2><p className="mt-4">By accessing or submitting inquiries through the {site.name} web platform, you agree to comply with these Terms of Service. All enterprise software engineering, cloud architecture, and placement engagements are governed by formal Master Services Agreements (MSAs) executed directly between {site.legalName} and client organizations.</p></article>
      <div className="grid gap-6 md:grid-cols-2"><article className="glass p-7"><FileCheck className="h-5 w-5 text-primary" /><h3 className="mt-4 text-lg font-semibold text-foreground">2. Intellectual Property</h3><p className="mt-4">All trademarks, design tokens, source code architecture, and proprietary curriculum material on this platform remain the exclusive property of {site.legalName}. Client custom code IP rights transfer upon contractual fulfillment per signed statements of work.</p></article><article className="glass p-7"><ShieldAlert className="h-5 w-5 text-primary" /><h3 className="mt-4 text-lg font-semibold text-foreground">3. Acceptable Use & Security</h3><p className="mt-4">Users must not attempt automated scraping, vulnerability scanning, or denial-of-service vectors against our infrastructure. Unauthorized attempts are logged and reported to appropriate cybersecurity authorities.</p></article></div>
      <article className="glass p-7 sm:p-10"><h3 className="text-lg font-semibold text-foreground">4. Jurisdiction & Dispute Resolution</h3><p className="mt-4">These Terms shall be governed by and construed in accordance with the laws of India, with primary jurisdiction under the courts of Chennai, Tamil Nadu. For international corporate entities, dispute arbitration protocols are specified within individual enterprise MSAs.</p></article>
    </div></section>
    <section className="section-rule"><div className="container-page flex flex-col gap-8 py-20 sm:py-28 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow">Continue</p><h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">Keep exploring the <span className="gradient-text">system.</span></h2></div><div className="flex flex-wrap gap-5"><Link to="/privacy" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">Privacy <ArrowRight className="h-4 w-4" /></Link><Link to="/contact" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">Contact <ArrowRight className="h-4 w-4" /></Link></div></div></section>
  </>
);

export default TermsOfService;
