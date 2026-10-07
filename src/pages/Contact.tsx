import { useState, useEffect } from "react";
import { z } from "zod";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Section } from "@/components/Section";
import { Label } from "@/components/ui/label";
import { LaserCard } from "@/components/fx/LaserCard";
import { toast } from "sonner";
import { apiPost, ApiError, isOffline } from "@/lib/api";
import { site, buildWhatsAppLink } from "@/lib/site";
import { Socials } from "@/components/Socials";
import { SEO } from "@/components/SEO";
import { Mail, Phone, MapPin, MessageCircle, Clock, Linkedin, ArrowRight } from "lucide-react";
import { AnimatedField } from "@/components/AnimatedField";

// Known inquiry types for validation
const VALID_INQUIRY_TYPES = ["corporate", "student", "other"] as const;

// Known services for pillar validation
const VALID_PILLARS = ["fullstack", "cloud", "cyber", "talent"] as const;

// Known currencies for validation
const VALID_CURRENCIES = ["USD", "EUR", "GBP", "INR", "AED"] as const;

// Query parameter schema for validation
const queryParamsSchema = z.object({
  inquiry: z.enum(VALID_INQUIRY_TYPES).optional(),
  pillar: z.enum(VALID_PILLARS).optional(),
  budget: z.string().optional(),
  currency: z.enum(VALID_CURRENCIES).optional(),
  plan: z.string().optional(),
});

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(200),
  email: z.string().trim().email("Valid email required").max(320),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  inquiry_type: z.enum(["corporate", "student", "other"]),
  message: z.string().trim().min(10, "Tell us a bit more (min 10 chars)").max(5000),
  website: z.string().optional(),
});

type FormState = z.infer<typeof schema>;

const Contact = () => {
  const [form, setForm] = useState<FormState & { website?: string }>({
    name: "",
    email: "",
    phone: "",
    inquiry_type: "corporate",
    message: "",
    website: "",
  });
  const [submitting, setSubmitting] = useState(false);

  // Read and validate query parameters on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rawParams = {
      inquiry: params.get("inquiry") || undefined,
      pillar: params.get("pillar") || undefined,
      budget: params.get("budget") || undefined,
      currency: params.get("currency") || undefined,
      plan: params.get("plan") || undefined,
    };

    const parsed = queryParamsSchema.safeParse(rawParams);

    // If inquiry type is valid, pre-fill it
    if (parsed.success && parsed.data.inquiry) {
      setForm((f) => ({ ...f, inquiry_type: parsed.data.inquiry! }));
    }

    // Build a contextual message from project estimator or plan params
    if (parsed.success) {
      let contextualMessage = "";
      if (parsed.data.pillar) {
        const pillarNames: Record<string, string> = {
          fullstack: "Full-Stack Custom App",
          cloud: "Cloud & DevOps Architecture",
          cyber: "Cybersecurity & Hardening",
          talent: "Talent Pipeline / Corporate Internship",
        };
        contextualMessage += `I'm interested in ${pillarNames[parsed.data.pillar] || parsed.data.pillar}`;
        if (parsed.data.budget) {
          contextualMessage += ` (estimated budget: ${parsed.data.currency || "USD"} ${Number(parsed.data.budget).toLocaleString()})`;
        }
        contextualMessage += ".\n\n";
      }
      if (parsed.data.plan) {
        const planNames: Record<string, string> = {
          starter: "Starter",
          professional: "Professional",
          enterprise: "Enterprise",
        };
        if (contextualMessage) {
          contextualMessage += `I'm interested in the ${planNames[parsed.data.plan] || parsed.data.plan} plan.\n\n`;
        }
      }
      if (contextualMessage && contextualMessage.length > 0) {
        setForm((f) => ({ ...f, message: contextualMessage }));
      }
    }
  }, []);

  const update = <K extends keyof (FormState & { website?: string })>(k: K, v: (FormState & { website?: string })[K]) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setSubmitting(true);
    try {
      await apiPost("/api/contact", {
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        inquiry_type: parsed.data.inquiry_type,
        message: parsed.data.message,
        website: parsed.data.website || "",
      });
      toast.success("Thank you for contacting A² Innovations. Your message has been received successfully.");
      setForm({ name: "", email: "", phone: "", inquiry_type: "corporate", message: "", website: "" });
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.isNetworkError) {
          toast.error("Network error. Please check your connection and try again.");
        } else if (error.isTimeout) {
          toast.error("Request timed out. Please try again.");
        } else if (error.status === 400) {
          toast.error("Could not send. Please check the form and try again.");
        } else {
          toast.error("Could not send. Please try again.");
        }
      } else {
        toast.error("Could not send. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const wa = buildWhatsAppLink(
    `Hi A Square — ${form.name || "I"} would like to connect about ${form.inquiry_type}.`
  );

  // Build Gmail compose URL using URLSearchParams for safety
  const gmailComposeUrl = (() => {
    const canonicalEmail = site.contact.canonicalEmail || "";
    if (!canonicalEmail) return null;
    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: canonicalEmail,
      su: "Inquiry from website",
    });
    return `https://mail.google.com/mail/?${params.toString()}`;
  })();

  return (
    <>
      <SEO
              title="Contact"
              description="Initiate a project or briefing with A² Innovations architects in Chennai, Tamil Nadu."
              path="/contact"
            />
      
            <h1 className="sr-only">Contact A² Innovations — Open a Secure Channel</h1>

      <Section
        eyebrow="Partnership Protocol"
        title={<>Open a <span className="gradient-text">secure channel.</span></>}
        description="Tell us about your engagement, application or partnership. We respond within one business day."
      >
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <motion.form
            onSubmit={onSubmit}
            className="glass space-y-8 p-6 sm:p-10"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid gap-8 sm:grid-cols-2">
              <AnimatedField label="Full name *">
                <input id="name" className="lux-field" value={form.name} onChange={(e) => update("name", e.target.value)} maxLength={200} required />
              </AnimatedField>
              <AnimatedField label="Email *">
                <input id="email" type="email" className="lux-field" value={form.email} onChange={(e) => update("email", e.target.value)} maxLength={320} required />
              </AnimatedField>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <AnimatedField label="Phone">
                <input id="phone" className="lux-field" value={form.phone} onChange={(e) => update("phone", e.target.value)} maxLength={40} />
              </AnimatedField>
              <AnimatedField label="Inquiry type *">
                <select
                  id="inquiry_type"
                  className="lux-field"
                  value={form.inquiry_type}
                  onChange={(e) => update("inquiry_type", e.target.value as FormState["inquiry_type"])}
                >
                  <option value="corporate">Corporate / Business</option>
                  <option value="student">Student / Academy</option>
                  <option value="other">Other</option>
                </select>
              </AnimatedField>
            </div>
            <AnimatedField label="Message *">
              <textarea id="message" rows={5} className="lux-field resize-none" value={form.message} onChange={(e) => update("message", e.target.value)} maxLength={5000} required />
            </AnimatedField>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <input type="text" name="website" className="hidden" tabIndex={-1} aria-hidden="true" autoComplete="off" placeholder="Leave this field empty" />
              <button type="submit" disabled={submitting || isOffline()} className="cta-gold relative disabled:opacity-60">
                {submitting && <span className="btn-spinner" aria-hidden="true" />}
                <span className={submitting ? "invisible" : ""}>Deploy Inquiry</span>
                {submitting && <span className="absolute inset-0 flex items-center justify-center text-primary-foreground">Transmitting…</span>}
              </button>
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="cta-ghost">
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              )}
            </div>
          </motion.form>

          <aside className="space-y-4">
            {site.contact.canonicalEmail && (
              <motion.a
                href={gmailComposeUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-card group flex items-center gap-4 p-6 transition-all hover:border-primary hover:shadow-[0_0_28px_hsl(var(--primary)/0.30)]"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center border border-border bg-surface/60 text-primary transition-colors group-hover:border-primary group-hover:bg-primary/10"
                  aria-hidden
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
                    <path d="M22 6.5v11a2 2 0 0 1-2 2h-2.4V10.2L12 14.1 6.4 10.2v9.3H4a2 2 0 0 1-2-2v-11C2 5.7 2.7 5 3.5 5c.3 0 .6.1.9.3L12 10.6l7.6-5.3c.3-.2.6-.3.9-.3.8 0 1.5.7 1.5 1.5Z" />
                  </svg>
                </span>
                <span className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Open in Gmail</p>
                  <p className="truncate text-base font-semibold text-foreground">{site.contact.canonicalEmail}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">One-tap compose — reply within 1 business day.</p>
                </span>
              </motion.a>
            )}

            {site.social.linkedin && (
              <motion.a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-card group flex items-center gap-4 p-6 transition-all hover:border-primary hover:shadow-[0_0_28px_hsl(var(--primary)/0.30)]"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center border border-border bg-surface/60 text-primary transition-colors group-hover:border-primary group-hover:bg-primary/10"
                  aria-hidden
                >
                  <Linkedin className="h-6 w-6" />
                </span>
                <span className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Connect on LinkedIn</p>
                  <p className="truncate text-base font-semibold text-foreground">A Square Innovations</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">Corporate updates, partnerships & hires.</p>
                </span>
              </motion.a>
            )}

            {buildWhatsAppLink("Hi A Square Innovations, I'd like to connect.") && (
              <motion.a
                href={buildWhatsAppLink("Hi A Square Innovations, I'd like to connect.")}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-card group flex items-center gap-4 p-6 transition-all hover:border-primary hover:shadow-[0_0_28px_hsl(var(--primary)/0.30)]"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center border border-border bg-surface/60 text-primary transition-colors group-hover:border-primary group-hover:bg-primary/10"
                  aria-hidden
                >
                  <MessageCircle className="h-6 w-6" />
                </span>
                <span className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Message on WhatsApp</p>
                  <p className="truncate text-base font-semibold text-foreground">{site.contact.phone}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">Direct chat — typically replies within minutes.</p>
                </span>
              </motion.a>
            )}

            <motion.div
              className="glow-card p-6"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Follow the signal</p>
              <h3 className="mt-1 text-lg font-semibold">Official channels</h3>
              <div className="mt-4"><Socials /></div>
            </motion.div>

            <motion.div
              className="glow-card p-6"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="text-lg font-semibold">Headquarters</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                  <span>{site.contact.address ? `${site.contact.address}, ${site.city}` : `${site.city}, ${site.country}`}</span>
                </li>
                {site.contact.canonicalEmail && (
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 text-primary" />
                    <a className="hover:text-foreground" href={`mailto:${site.contact.canonicalEmail}`}>{site.contact.canonicalEmail}</a>
                  </li>
                )}
                {site.contact.phone && (
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 text-primary" />
                    <a className="hover:text-foreground" href={`tel:${site.contact.phone}`}>{site.contact.phone}</a>
                  </li>
                )}
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 text-primary" />
                  <span>{site.contact.workingHours}</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="glow-card p-6"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="text-lg font-semibold">What to expect</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>• Response within one business day</li>
                <li>• Confidential discovery conversation</li>
                <li>• Clear next steps with no obligation</li>
              </ul>
            </motion.div>
          </aside>
        </div>
      </Section>
            <Section eyebrow="Continue" title={<>More ways to <span className="gradient-text">engage.</span></>} description="Explore our services, learn about our academy, or review our legal policies.">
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
                  <p className="text-[10px] uppercase tracking-[0.28em] text-primary">Legal</p>
                  <h3 className="mt-2 text-xl font-semibold group-hover:text-primary transition-colors">Terms & Privacy</h3>
                  <p className="mt-3 text-sm text-muted-foreground">Governing standards and data protection policies.</p>
                  <Link to="/terms" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-glow transition-colors">
                    Read Terms <ArrowRight className="h-4 w-4" />
                  </Link>
                </LaserCard>
              </div>
            </Section>
          </>
        );
      };

export default Contact;