import { cn } from "@/lib/utils";

export const HeaderLogo = ({ className }: { className?: string }) => (
  <a
    href="/"
    className={cn(
      "group inline-flex h-11 w-[8.5rem] min-w-0 items-center overflow-hidden",
      "transition-transform duration-300 hover:scale-[1.02]",
      "sm:h-12 sm:w-[10rem]",
      className
    )}
    aria-label="A Square Innovations home"
  >
    <img
      src="/asi-header-logo.webp"
      alt="A² Innovations"
      width={2732}
      height={724}
      decoding="async"
      className="block h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
      data-testid="site-header-logo"
    />
  </a>
);
