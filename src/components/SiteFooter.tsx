import { Link } from "react-router-dom";
import { Github, Linkedin, Instagram, Twitter, Mail, MessageCircle, Phone } from "lucide-react";
import { Logo } from "./Logo";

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
        <h3 className="mb-3 text-sm font-semibold text-foreground">Connect</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>
            <a
              href="https://www.linkedin.com/company/a-square-innovations"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-foreground"
            >
              <Linkedin className="h-4 w-4 text-primary" /> LinkedIn
            </a>
          </li>
          <li>
            <a
              href="https://github.com/a-square-innovations"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-foreground"
            >
              <Github className="h-4 w-4 text-primary" /> GitHub
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com/asquareinnovations"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-foreground"
            >
              <Instagram className="h-4 w-4 text-primary" /> Instagram
            </a>
          </li>
          <li>
            <a
              href="https://x.com/asquareinnov"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-foreground"
            >
              <Twitter className="h-4 w-4 text-primary" /> X (Twitter)
            </a>
          </li>
          <li>
            <a
              href="https://wa.me/916383083336?text=Hi%20A%20Square%20Innovations%2C%20I%27d%20like%20to%20connect."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-foreground"
            >
              <MessageCircle className="h-4 w-4 text-primary" /> WhatsApp
            </a>
          </li>
          <li>
            <a
              href="tel:+916383083336"
              className="flex items-center gap-2 hover:text-foreground"
            >
              <Phone className="h-4 w-4 text-primary" /> +91 63830 83336
            </a>
          </li>
          <li>
            <a
              href="mailto:contact@asquareinnovations.com?subject=Inquiry%20from%20website"
              className="flex items-center gap-2 hover:text-foreground"
            >
              <Mail className="h-4 w-4 text-primary" /> Gmail
            </a>
          </li>
          <li className="pt-1 text-xs text-muted-foreground/80">Chennai, Tamil Nadu, India</li>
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
