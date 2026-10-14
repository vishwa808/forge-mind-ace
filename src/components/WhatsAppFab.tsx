import { MessageCircle } from "lucide-react";
import { Magnetic } from "./fx/Magnetic";
import { buildWhatsAppLink, site } from "@/lib/site";

// Canonical contact email — never constructed from comma-split fallbacks
const CONTACT_EMAIL = site.contact.canonicalEmail ?? "hello@asquare.dev";

export const WhatsAppFab = () => {
  const wa = buildWhatsAppLink("Hello A Square — I'd like to open a partnership conversation.");
  const href = wa || `mailto:${CONTACT_EMAIL}`;

  return (
    <div className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-4 z-50 sm:right-6">
      <Magnetic strength={0.4}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group relative inline-flex h-14 w-14 items-center justify-center border border-primary/60 bg-background/70 text-primary backdrop-blur-md transition-colors hover:bg-primary hover:text-primary-foreground"
          style={{ boxShadow: "0 0 30px hsl(158 70% 50% / 0.40)" }}
        >
          <span className="absolute inset-0 -z-10 animate-ping bg-primary/20" />
          <MessageCircle className="h-6 w-6" />
        </a>
      </Magnetic>
    </div>
  );
};
