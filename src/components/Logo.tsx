import { Link } from "react-router-dom";
import logoImg from "@/assets/logo.png";

export const Logo = ({ compact = false }: { compact?: boolean }) => (
  <Link to="/" className="group flex items-center gap-2.5" aria-label="A Square Innovations home">
    <span className="relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-md border border-primary/30 bg-surface-elevated transition-colors group-hover:border-primary">
      <img
        src={logoImg}
        alt="A Square Innovations logo"
        className="h-full w-full object-cover"
        loading="eager"
        decoding="async"
      />
    </span>
    {!compact && (
      <span className="flex flex-col leading-none">
        <span className="text-sm font-semibold tracking-wide text-foreground">A SQUARE</span>
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-primary">Innovations</span>
      </span>
    )}
  </Link>
);
