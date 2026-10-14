import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { Socials } from "./Socials";
import { site } from "@/lib/site";

export const SiteFooter = () => (
  <footer className="site-footer">
    <div className="container-page py-12 sm:py-16">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_0.7fr_0.9fr] lg:gap-16">
        <div>
          <Logo size="lg" />
          <p className="mt-5 max-w-md text-[0.95rem] leading-7 text-muted-foreground">
            A Square Innovations integrates high-end corporate IT development with advanced placement training — delivering seamless technological execution and top-tier talent.
          </p>
          <p className="footer-tagline mt-5">Forge the Mind. Rule the Machine.</p>
        </div>

        <div>
          <p className="footer-label">Explore</p>
          <nav className="mt-5 flex flex-col gap-3 text-sm" aria-label="Footer navigation">
            <Link to="/about" className="footer-link">About</Link>
            <Link to="/services" className="footer-link">Services</Link>
            <Link to="/academy" className="footer-link">Academy</Link>
            <Link to="/careers" className="footer-link">Careers</Link>
            <Link to="/contact" className="footer-link">Contact</Link>
          </nav>
        </div>

        <div>
          <p className="footer-label">Open a channel</p>
          <div className="mt-5 space-y-4 text-sm text-muted-foreground">
            <a className="footer-contact" href={`mailto:${site.contact.canonicalEmail}`}><Mail className="h-4 w-4 text-primary" />{site.contact.canonicalEmail}</a>
            <a className="footer-contact" href={`tel:${site.contact.phone}`}><Phone className="h-4 w-4 text-primary" />{site.contact.phone}</a>
            <p className="footer-contact"><MapPin className="h-4 w-4 text-primary" />{site.city}, {site.country}</p>
          </div>
          <div className="mt-7"><Socials /></div>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-4 border-t border-border/70 pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
        <div className="flex flex-wrap gap-5">
          <Link to="/privacy" className="footer-link">Privacy Policy</Link>
          <Link to="/terms" className="footer-link">Terms of Service</Link>
          <Link to="/contact" className="footer-link inline-flex items-center gap-1">Project inquiry <ArrowUpRight className="h-3 w-3" /></Link>
        </div>
      </div>
    </div>
  </footer>
);
