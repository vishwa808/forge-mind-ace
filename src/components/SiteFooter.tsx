import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { Socials } from "./Socials";
import { site } from "@/lib/site";

export const SiteFooter = () => (
  <footer className="mt-24 border-t border-border bg-surface/40">
    <div className="container-page grid gap-10 py-12 md:grid-cols-4">
      <div className="md:col-span-2">
        <Logo size="lg" />
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
          A Square Innovations integrates high-end corporate IT development with advanced placement training —
          delivering seamless technological execution and top-tier talent with zero margin for error.
        </p>
        <p className="mt-4 text-xs uppercase tracking-[0.2em] text-primary">Forge the Mind. Rule the Machine.</p>

        {/* Dedicated socials block */}
        <div className="mt-8">
          <p className="mb-3 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Follow the signal</p>
          <Socials />
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Explore</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><Link className="hover:text-foreground" to="/about">About</Link></li>
          <li><Link className="hover:text-foreground" to="/services">Services</Link></li>
          <li><Link className="hover:text-foreground" to="/academy">Academy</Link></li>
          <li><Link className="hover:text-foreground" to="/careers">Careers</Link></li>
          <li><Link className="hover:text-foreground" to="/blog">Insights & Blog</Link></li>
          <li><Link className="hover:text-foreground" to="/contact">Contact</Link></li>
        </ul>
      </div>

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
          {site.contact.email && (
            <li>
              <a
                href={`mailto:${site.contact.email}?subject=Inquiry%20from%20website`}
                className="flex items-center gap-2 break-all hover:text-foreground"
              >
                <Mail className="h-4 w-4 text-primary" /> {site.contact.email}
              </a>
            </li>
          )}
          <li className="flex items-center gap-2 text-xs text-muted-foreground/80">
            <MapPin className="h-4 w-4 text-primary" /> Chennai, Tamil Nadu, India
          </li>
        </ul>
      </div>
    </div>

    <div className="border-t border-border">
      <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} A Square Innovations Pvt Ltd. All rights reserved.</p>
        <p>Engineered for zero margin of error.</p>
      </div>
    </div>
  </footer>
);
