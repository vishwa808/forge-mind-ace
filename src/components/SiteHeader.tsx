import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { HeaderLogo } from "./HeaderLogo";
import { ModeToggle } from "./theme/ModeToggle";
import { cn } from "@/lib/utils";

const links = [
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/academy", label: "Academy" },
  { to: "/careers", label: "Careers" },
];

export const SiteHeader = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const firstFocusable = panelRef.current?.querySelector<HTMLElement>("a, button");
    firstFocusable?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
      if (event.key === "Tab" && panelRef.current) {
        const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a, button"));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const toggleMenu = useCallback(() => setOpen((value) => !value), []);

  return (
    <header className={cn("site-header", scrolled && "site-header-scrolled")}>
      <div className="container-page flex h-[4.5rem] items-center justify-between">
        <HeaderLogo />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          <NavLink to="/" end className={({ isActive }) => cn("nav-link", isActive && "nav-link-active")}>
            Home
          </NavLink>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => cn("nav-link", isActive && "nav-link-active")}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ModeToggle />
          <Link to="/contact" className="header-cta inline-flex">
            Execute Now <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ModeToggle />
          <button
            ref={triggerRef}
            type="button"
            className="menu-trigger"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            data-testid="open-menu"
            onClick={toggleMenu}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="mobile-navigation"
            className="mobile-nav-panel lg:hidden"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.22 }}
          >
            <nav className="container-page flex flex-col py-5" aria-label="Mobile">
              <NavLink to="/" end onClick={() => setOpen(false)} className="mobile-nav-link">Home</NavLink>
              {links.map((link) => (
                <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} className="mobile-nav-link">
                  {link.label}
                </NavLink>
              ))}
              <Link to="/contact" onClick={() => setOpen(false)} className="cta-gold mt-4 w-full">
                Execute Now <ArrowUpRight className="h-4 w-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
