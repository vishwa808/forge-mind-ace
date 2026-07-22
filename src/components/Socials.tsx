import { Linkedin, Instagram, Twitter, MessageCircle, Mail } from "lucide-react";
import { site, buildWhatsAppLink } from "@/lib/site";

type Item = { label: string; href: string; Icon: typeof Linkedin };

const buildItems = (): Item[] => {
  const items: Item[] = [];
  if (site.social.linkedin) items.push({ label: "LinkedIn", href: site.social.linkedin, Icon: Linkedin });
  if (site.social.instagram) items.push({ label: "Instagram", href: site.social.instagram, Icon: Instagram });
  if (site.social.x) items.push({ label: "X", href: site.social.x, Icon: Twitter });
  const wa = buildWhatsAppLink("Hi A Square Innovations, I'd like to connect.");
  if (wa) items.push({ label: "WhatsApp", href: wa, Icon: MessageCircle });
  if (site.contact.email) items.push({ label: "Email", href: `mailto:${site.contact.email}`, Icon: Mail });
  return items;
};

interface SocialsProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  align?: "start" | "center";
}

export const Socials = ({ className = "", size = "md", align = "start" }: SocialsProps) => {
  const items = buildItems();
  const sz = size === "lg" ? "h-12 w-12" : size === "sm" ? "h-9 w-9" : "h-11 w-11";
  const ic = size === "lg" ? "h-5 w-5" : size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]";
  const justify = align === "center" ? "justify-center" : "justify-start";

  return (
    <ul className={`flex flex-wrap items-center gap-3 ${justify} ${className}`}>
      {items.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer external"
            aria-label={label}
            title={label}
            className={`group inline-flex ${sz} items-center justify-center border border-border bg-surface/40 text-foreground/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary/10 hover:text-primary hover:shadow-[0_0_22px_hsl(var(--primary)/0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
          >
            <Icon className={ic} />
          </a>
        </li>
      ))}
    </ul>
  );
};
