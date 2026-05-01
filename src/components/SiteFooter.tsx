import { Link } from "react-router-dom";
import { Github, Linkedin } from "lucide-react";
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
          <li><Link className="hover:text-foreground" to="/blog">Insights</Link></li>
          <li><Link className="hover:text-foreground" to="/contact">Contact</Link></li>
        </ul>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Connect</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <Linkedin className="h-4 w-4 text-primary" /> LinkedIn — coming soon
          </li>
          <li className="flex items-center gap-2">
            <Github className="h-4 w-4 text-primary" /> GitHub — coming soon
          </li>
          <li className="text-xs text-muted-foreground/80">Chennai, Tamil Nadu, India</li>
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
