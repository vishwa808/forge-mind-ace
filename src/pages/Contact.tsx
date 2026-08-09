import { useState } from "react";
import { z } from "zod";
import { Section } from "@/components/Section";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { site, buildWhatsAppLink } from "@/lib/site";
import { Socials } from "@/components/Socials";
import { SEO } from "@/components/SEO";
import { Mail, Phone, MapPin, MessageCircle, Clock, Linkedin } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(200),
  email: z.string().trim().email("Valid email required").max(320),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  inquiry_type: z.enum(["corporate", "student", "other"]),
  message: z.string().trim().min(10, "Tell us a bit more (min 10 chars)").max(5000),
  // Honeypot field - must be empty (bots fill hidden fields)
  website: z.string().optional(),
});

type FormState = z.infer<typeof schema>;

const Contact = () => {
  const [form, setForm] = useState<FormState & { website?: string }>({
    name: "", email: "", phone: "", inquiry_type: "corporate", message: "", website: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const update = <K extends keyof (FormState & { website?: string })>(k: K, v: (FormState & { website?: string })[K]) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Honeypot check: if the hidden field is filled, it's a bot — silently reject
    if (form.website && form.website.trim().length > 0) {
      return;
    }
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("contact_submissions").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      inquiry_type: parsed.data.inquiry_type,
      message: parsed.data.message,
    });
    setSubmitting(false);
    if (error) {
      toast.error("Could not send. Please try again.");
      return;
    }
    toast.success("Message received. We'll be in touch shortly.");
    setForm({ name: "", email: "", phone: "", inquiry_type: "corporate", message: "", website: "" });
  };

  const wa = buildWhatsAppLink(`Hi A Square — ${form.name || "I"} would like to connect about ${form.inquiry_type}.`);

  return (
    <>
      <SEO
        title="Contact Support & Inquiries"
        description="Initiate a project or briefing with A Square Innovations architects in Chennai."
        path="/contact"
      />

      <Section
        eyebrow="Partnership Protocol"
        title={<>Open a <span className="gradient-text">secure channel.</span></>}
        description="Tell us about your engagement, application or partnership. We respond within one business day."
      >
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <form onSubmit={onSubmit} className="glass space-y-8 p-6 sm:p-10">
                      <div className="grid gap-8 sm:grid-cols-2">
                        <div>
                          <Label htmlFor="name" className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Full name *</Label>
                          <input id="name" className="lux-field" value={form.name} onChange={(e) => update("name", e.target.value)} maxLength={200} required />
                        </div>
                        <div>
                          <Label htmlFor="email" className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Email *</Label>
                          <input id="email" type="email" className="lux-field" value={form.email} onChange={(e) => update("email", e.target.value)} maxLength={320} required />
                        </div>
                      </div>
                      <div className="grid gap-8 sm:grid-cols-2">
                        <div>
                          <Label htmlFor="phone" className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Phone</Label>
                          <input id="phone" className="lux-field" value={form.phone} onChange={(e) => update("phone", e.target.value)} maxLength={40} />
                        </div>
                        <div>
                          <Label htmlFor="inquiry_type" className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Inquiry type *</Label>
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
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="message" className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Message *</Label>
                        <textarea id="message" rows={5} className="lux-field resize-none" value={form.message} onChange={(e) => update("message", e.target.value)} maxLength={5000} required />
                      </div>
                      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                        <input type="text" name="website" className="hidden" tabIndex={-1} aria-hidden="true" autocomplete="off" placeholder="Leave this field empty" />
                        <button type="submit" disabled={submitting} className="cta-gold disabled:opacity-60">
                          {submitting ? "Transmitting…" : "Deploy Inquiry"}
                        </button>
                        {wa && (
                          <a href={wa} target="_blank" rel="noopener noreferrer" className="cta-ghost">
                            <MessageCircle className="h-4 w-4" /> WhatsApp
                          </a>
                        )}
                      </div>
                    </form>

          <aside className="space-y-4">
            {site.contact.email && (
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.contact.email)}&su=${encodeURIComponent("Inquiry from website")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-card group flex items-center gap-4 p-6 transition-all hover:border-primary hover:shadow-[0_0_28px_hsl(var(--primary)/0.30)]"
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
                  <p className="truncate text-base font-semibold text-foreground">{site.contact.email}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">One-tap compose — reply within 1 business day.</p>
                </span>
              </a>
            )}

            {site.social.linkedin && (
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-card group flex items-center gap-4 p-6 transition-all hover:border-primary hover:shadow-[0_0_28px_hsl(var(--primary)/0.30)]"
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
              </a>
            )}

            {buildWhatsAppLink("Hi A Square Innovations, I'd like to connect.") && (
              <a
                href={buildWhatsAppLink("Hi A Square Innovations, I'd like to connect.")}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-card group flex items-center gap-4 p-6 transition-all hover:border-primary hover:shadow-[0_0_28px_hsl(var(--primary)/0.30)]"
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
              </a>
            )}

            <div className="glow-card p-6">
              <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Follow the signal</p>
              <h3 className="mt-1 text-lg font-semibold">Official channels</h3>
              <div className="mt-4"><Socials /></div>
            </div>

            <div className="glow-card p-6">
              <h3 className="text-lg font-semibold">Headquarters</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                  <span>{site.contact.address ? `${site.contact.address}, ${site.city}` : `${site.city}, ${site.country}`}</span>
                </li>
                {site.contact.email && (
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 text-primary" />
                    <a className="hover:text-foreground" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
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
            </div>

            <div className="glow-card p-6">
              <h3 className="text-lg font-semibold">What to expect</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>• Response within one business day</li>
                <li>• Confidential discovery conversation</li>
                <li>• Clear next steps with no obligation</li>
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
};

export default Contact;