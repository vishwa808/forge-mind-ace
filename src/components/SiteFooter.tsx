import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ShieldCheck } from "lucide-react";
import { Logo } from "./Logo";
import { Socials } from "./Socials";
import { RegionSelector } from "./RegionSelector";
import { site } from "@/lib/site";
import { Reveal } from "@/components/fx/Reveal";

export const SiteFooter = () => (
  <footer className="mt-24 border-t border-border bg-surface/40">
    <div className="container-page grid gap-10 py-12 md:grid-cols-4">
      <Reveal mode="rise" className="md:col-span-2">
        <div>
          <Logo size="lg" />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            A Square Innovations integrates high-end corporate IT development with advanced placement training —
            delivering seamless technological execution and top-tier talent with zero margin for error.
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-primary font-semibold">Forge the Mind. Rule the Machine.</p>

          {/* Region & Timezone selector */}
          <div className="mt-6 border-t border-border/60 pt-4">
            <RegionSelector />
          </div>

          {/* Dedicated socials block */}
          <div className="mt-6">
            <p className="mb-3 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Follow the signal</p>
            <Socials />
          </div>
        </div>
      </Reveal>

      <Reveal mode="rise" delay={0.08}>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-foreground">Explore</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link className="link-underline hover:text-foreground" to="/about">About</Link></li>
            <li><Link className="link-underline hover:text-foreground" to="/services">Services</Link></li>
            <li><Link className="link-underline hover:text-foreground" to="/academy">Academy</Link></li>
            <li><Link className="link-underline hover:text-foreground" to="/careers">Careers</Link></li>
            <li><Link className="link-underline hover:text-foreground" to="/contact">Contact</Link></li>
          </ul>

          <h3 className="mb-3 mt-6 text-sm font-semibold text-foreground">Governance</h3>
          <ul className="space-y-2 text-xs text-muted-foreground">
            <li><Link className="link-underline hover:text-foreground flex items-center gap-1" to="/privacy"><ShieldCheck className="h-3 w-3 text-primary" /> Privacy Policy</Link></li>
            <li><Link className="link-underline hover:text-foreground" to="/terms">Terms of Service</Link></li>
          </ul>
        </div>
      </Reveal>

      <Reveal mode="rise" delay={0.16}>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-foreground">Reach us</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            {site.contact.phone && (
              <li>
                <a href={`tel:${site.contact.phone}`} className="flex items-center gap-2 hover:text-foreground">
                  <Phone className="h-4 w-4 text-primary" /> {site.contact.phone}
                </a>
              </li>
            )}
            {site.contact.canonicalEmail && (
              <li>
                <a
                  href={`mailto:${site.contact.canonicalEmail}?subject=Inquiry%20from%20website`}
                  className="flex items-center gap-2 break-all hover:text-foreground"
                >
                  <Mail className="h-4 w-4 text-primary" /> {site.contact.canonicalEmail}
                </a>
              </li>
            )}
            <li className="flex items-center gap-2 text-xs text-muted-foreground/80">
              <MapPin className="h-4 w-4 text-primary" /> Chennai, Tamil Nadu, India
            </li>
            <li className="pt-2 text-[10px] font-mono text-muted-foreground/70">
              Govt Reg: UDYAM-TN-18-0100597
            </li>
          </ul>
        </div>
      </Reveal>
    </div>

    <motion.div
      className="border-t border-border"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
        <div className="flex gap-4 text-[11px]">
          <Link to="/privacy" className="hover:underline transition-colors hover:text-foreground">Privacy</Link>
          <Link to="/terms" className="hover:underline transition-colors hover:text-foreground">Terms</Link>
        </div>
      </div>
    </motion.div>
  </footer>
);