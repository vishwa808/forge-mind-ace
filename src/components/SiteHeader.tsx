import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Award, KeyRound, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { ModeToggle } from "./theme/ModeToggle";
import { Magnetic } from "./fx/Magnetic";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/AuthProvider";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/academy", label: "Academy" },
  { to: "/careers", label: "Careers" },
];

export const SiteHeader = () => {
  const { session, isAdmin } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sticky top-3 z-50 px-3 sm:top-5 sm:px-6">
      <header
        className={cn(
          "relative mx-auto w-full max-w-7xl transition-all duration-500 ease-out",
          "glass",
          scrolled ? "py-1.5" : "py-3"
        )}
        style={{
          boxShadow: scrolled
            ? "0 18px 40px -20px hsl(0 0% 0% / 0.7)"
            : "0 12px 30px -20px hsl(0 0% 0% / 0.5)",
        }}
      >
        {/* Razor-thin gold bottom border */}
        <span
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, hsl(var(--primary) / 0.9), transparent)" }}
          aria-hidden
        />
        <div className="flex items-center justify-between px-4 sm:px-6">
          <Logo size={scrolled ? "sm" : "md"} />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "px-3 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground",
                    isActive && "text-primary"
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <div
              className="flex items-center gap-2 border border-border/60 px-2.5 py-1.5"
              role="img"
              aria-label="Government of India registered MSME. UDYAM Registration Number UDYAM-TN-18-0100597. Enterprise type: Micro."
            >
              <Award className="h-4 w-4 text-gold" aria-hidden="true" />
              <span className="whitespace-nowrap text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                Govt. Registered MSME <span className="text-foreground/70">| UDYAM-TN-18-0100597</span>
              </span>
            </div>
            <ModeToggle />
            <Link
              to={isAdmin ? "/admin" : "/login"}
              className="inline-flex items-center gap-2 px-2 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-primary"
            >
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
              {session ? "Control room" : "Operator login"}
            </Link>
            <Magnetic>
              <Link to="/contact" className="cta-gold">
                Execute Now
              </Link>
            </Magnetic>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ModeToggle />
            <span
              className="inline-flex h-10 w-10 items-center justify-center border border-border/60"
              role="img"
              aria-label="Government of India registered MSME. UDYAM Registration Number UDYAM-TN-18-0100597."
            >
              <Award className="h-5 w-5 text-gold" aria-hidden="true" />
            </span>
            <button
              className="inline-flex h-10 w-10 items-center justify-center border border-border"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="mt-2 border-t border-border/60 lg:hidden">
            <nav className="flex flex-col gap-1 px-4 py-3" aria-label="Mobile">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "px-3 py-2 text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground hover:text-foreground",
                      isActive && "text-primary"
                    )
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <Link to={isAdmin ? "/admin" : "/login"} onClick={() => setOpen(false)} className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground hover:text-primary">
                <KeyRound className="h-4 w-4" aria-hidden="true" />
                {session ? "Control room" : "Operator login"}
              </Link>
              <Link to="/contact" onClick={() => setOpen(false)} className="cta-gold mt-2 self-start">
                Execute Now
              </Link>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
};