import { Logo } from "./Logo";

export const HeaderLogo = ({ className }: { className?: string }) => (
  <Logo size="sm" className={className} testId="site-header-logo" />
);
