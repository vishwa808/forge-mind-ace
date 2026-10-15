import { useEffect, useState } from "react";
import { z } from "zod";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone, Linkedin } from "lucide-react";
import { toast } from "sonner";
import { PageIntro } from "@/components/PageIntro";
import { AnimatedField } from "@/components/AnimatedField";
import { Reveal } from "@/components/fx/Reveal";
import { SEO } from "@/components/SEO";
import { Socials } from "@/components/Socials";
import { apiPost, ApiError, isOffline } from "@/lib/api";
import { buildWhatsAppLink, site } from "@/lib/site";

const inquiryTypes = ["corporate", "student", "other"] as const;
const pillars = ["fullstack", "cloud", "cyber", "talent"] as const;
const currencies = ["USD", "EUR", "GBP", "INR", "AED"] as const;

const querySchema = z.object({
  inquiry: z.enum(inquiryTypes).optional(),
  pillar: z.enum(pillars).optional(),
  budget: z.string().optional(),
  currency: z.enum(currencies).optional(),
  plan: z.string().optional(),
});

const formSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(200),
  email: z.string().trim().email("Enter a valid email").max(320),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  inquiry_type: z.enum(inquiryTypes),
  message: z.string().trim().min(10, "Tell us a little more (minimum 10 characters)").max(5000),
  website: z.string().optional(),
});

type FormState = z.infer<typeof formSchema>;

const Contact = () => {
  const [form, setForm] = useState<FormState>({ name: "", email: "", phone: "", inquiry_type: "corporate", message: "", website: "" });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const parsed = querySchema.safeParse({ inquiry: params.get("inquiry") || undefined, pillar: params.get("pillar") || undefined, budget: params.get("budget") || undefined, currency: params.get("currency") || undefined, plan: params.get("plan") || undefined });
    if (!parsed.success) return;

    const pillarNames: Record<string, string> = { fullstack: "Full-Stack Custom App", cloud: "Cloud & DevOps Architecture", cyber: "Cybersecurity & Hardening", talent: "Talent Pipeline / Corporate Internship" };
    const planNames: Record<string, string> = { starter: "Starter", professional: "Professional", enterprise: "Enterprise" };
    let context = "";
    if (parsed.data.inquiry) setForm((current) => ({ ...current, inquiry_type: parsed.data.inquiry! }));
    if (parsed.data.pillar) context += `I'm interested in ${pillarNames[parsed.data.pillar] || parsed.data.pillar}`;
    if (parsed.data.budget) context += ` (estimated budget: ${parsed.data.currency || "USD"} ${Number(parsed.data.budget).toLocaleString()})`;
    if (context) context += ".\n\n";
    if (parsed.data.plan) context += `I'm interested in the ${planNames[parsed.data.plan] || parsed.data.plan} plan.\n\n`;
    if (context) setForm((current) => ({ ...current, message: context }));
  }, []);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setFeedback("");
    setForm((current) => ({ ...current, [key]: value }));
  };

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = formSchema.safeParse(form);
    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? "Please check the form";
      setFeedback(message);
      toast.error(message);
      return;
    }

    setSubmitting(true);
    setFeedback("");
    try {
      await apiPost("/api/contact", { name: parsed.data.name, email: parsed.data.email, phone: parsed.data.phone || null, inquiry_type: parsed.data.inquiry_type, message: parsed.data.message, website: parsed.data.website || "" });
      setFeedback("Your message has been received. We will respond within one business day.");
      toast.success("Your message has been received successfully.");
      setForm({ name: "", email: "", phone: "", inquiry_type: "corporate", message: "", website: "" });
    } catch (error) {
      const message = error instanceof ApiError && error.isNetworkError ? "Network error. Please check your connection and try again." : "Could not send your message. Please try again.";
      setFeedback(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const whatsapp = buildWhatsAppLink(`Hi A Square — ${form.name || "I"} would like to connect about ${form.inquiry_type}.`);
  const gmailParams = new URLSearchParams({ view: "cm", fs: "1", to: site.contact.canonicalEmail, su: "Inquiry from website" });
  const gmailUrl = `https://mail.google.com/mail/?${gmailParams.toString()}`;

  return (
    <>
      <SEO title="Contact A² Innovations" description="Contact A² Innovations (A Square Innovations) in Chennai, Tamil Nadu for IT services, software solutions, technology training, and partnerships." path="/contact" />
      <PageIntro eyebrow="Contact / Partnership protocol" title={<>Open a <span className="gradient-text">channel.</span></>} description="Tell us about your engagement, application, or partnership. The existing team responds within one business day." note="Your message routes through the existing secure contact workflow" />

      <section className="container-page grid gap-12 py-20 sm:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <Reveal mode="rise">
          <form onSubmit={onSubmit} className="glass p-6 sm:p-10" noValidate>
            <div className="mb-10 flex items-end justify-between gap-4 border-b border-border/70 pb-5"><div><p className="eyebrow">01 / Brief the team</p><h2 className="mt-3 text-2xl font-semibold">Project or program inquiry</h2></div><span className="font-mono text-[10px] text-muted-foreground">All fields marked *</span></div>
            <div className="grid gap-7 sm:grid-cols-2">
              <AnimatedField label="Full name *"><input id="name" className="lux-field" value={form.name} onChange={(event) => update("name", event.target.value)} required maxLength={200} /></AnimatedField>
              <AnimatedField label="Email *"><input id="email" type="email" className="lux-field" value={form.email} onChange={(event) => update("email", event.target.value)} required maxLength={320} /></AnimatedField>
              <AnimatedField label="Phone"><input id="phone" className="lux-field" value={form.phone} onChange={(event) => update("phone", event.target.value)} maxLength={40} /></AnimatedField>
              <AnimatedField label="Inquiry type *"><select id="inquiry_type" className="lux-field" value={form.inquiry_type} onChange={(event) => update("inquiry_type", event.target.value as FormState["inquiry_type"])}><option value="corporate">Corporate / Business</option><option value="student">Student / Academy</option><option value="other">Other</option></select></AnimatedField>
            </div>
            <div className="mt-7"><AnimatedField label="Message *"><textarea id="message" rows={6} className="lux-field resize-none" value={form.message} onChange={(event) => update("message", event.target.value)} required maxLength={5000} /></AnimatedField></div>
            <input type="text" name="website" value={form.website} onChange={(event) => update("website", event.target.value)} className="hidden" tabIndex={-1} aria-hidden="true" autoComplete="off" />
            {feedback && <p className="mt-5 text-sm text-primary" role="status" aria-live="polite">{feedback}</p>}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><button type="submit" disabled={submitting || isOffline()} className="cta-gold disabled:cursor-not-allowed disabled:opacity-60">{submitting ? "Transmitting…" : "Deploy Inquiry"}</button>{whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="cta-ghost"><MessageCircle className="h-4 w-4" /> WhatsApp</a>}</div>
          </form>
        </Reveal>

        <aside className="space-y-5">
          <Reveal mode="rise" delay={0.08}><a href={gmailUrl} target="_blank" rel="noopener noreferrer" className="glow-card block"><p className="eyebrow">Direct email</p><p className="mt-4 break-all text-lg font-semibold">{site.contact.canonicalEmail}</p><p className="mt-2 text-sm text-muted-foreground">Open a pre-addressed Gmail message.</p></a></Reveal>
          {site.social.linkedin && <Reveal mode="rise" delay={0.12}><a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="glow-card flex items-start gap-4"><Linkedin className="mt-1 h-5 w-5 text-primary" /><span><p className="eyebrow">LinkedIn</p><p className="mt-3 font-semibold">A Square Innovations</p><p className="mt-2 text-sm text-muted-foreground">Corporate updates, partnerships, and hires.</p></span></a></Reveal>}
          <Reveal mode="rise" delay={0.16}><div className="glow-card"><p className="eyebrow">02 / Reach us</p><ul className="mt-6 space-y-4 text-sm text-muted-foreground"><li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 text-primary" />{site.city}, {site.country}</li><li className="flex items-start gap-3"><Mail className="mt-0.5 h-4 w-4 text-primary" /><a href={`mailto:${site.contact.canonicalEmail}`} className="break-all hover:text-foreground">{site.contact.canonicalEmail}</a></li><li className="flex items-start gap-3"><Phone className="mt-0.5 h-4 w-4 text-primary" /><a href={`tel:${site.contact.phone}`} className="hover:text-foreground">{site.contact.phone}</a></li><li className="flex items-start gap-3"><Clock className="mt-0.5 h-4 w-4 text-primary" />{site.contact.workingHours}</li></ul><div className="mt-7 border-t border-border/70 pt-5"><Socials /></div></div></Reveal>
        </aside>
      </section>

      <section className="section-rule"><div className="container-page flex flex-col gap-8 py-20 sm:py-28 lg:flex-row lg:items-end lg:justify-between"><div><p className="eyebrow">Continue</p><h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">Keep exploring the <span className="gradient-text">system.</span></h2></div><div className="flex flex-wrap gap-5"><Link to="/services" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">Services <ArrowRight className="h-4 w-4" /></Link><Link to="/academy" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">Academy <ArrowRight className="h-4 w-4" /></Link></div></div></section>
    </>
  );
};

export default Contact;
