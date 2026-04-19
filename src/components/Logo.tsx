import { Link } from "react-router-dom";

export const Logo = ({ compact = false }: { compact?: boolean }) => (
  <Link to="/" className="group flex items-center gap-2.5" aria-label="A Square Innovations home">
    <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-md border border-primary/40 bg-surface-elevated transition-colors group-hover:border-primary">
      <svg viewBox="0 0 32 32" className="h-5 w-5 text-primary" aria-hidden="true">
        <path d="M6 26 L16 6 L26 26 M11 20 H21" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="absolute -inset-px rounded-md bg-primary/0 transition-colors group-hover:bg-primary/5" />
    </span>
    {!compact && (
      <span className="flex flex-col leading-none">
        <span className="text-sm font-semibold tracking-wide text-foreground">A SQUARE</span>
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-primary">Innovations</span>
      </span>
    )}
  </Link>
);
