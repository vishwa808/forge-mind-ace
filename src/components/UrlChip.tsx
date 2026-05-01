import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import logoImg from "@/assets/logo.png";
import { cn } from "@/lib/utils";

/**
 * Address-bar style chip showing the favicon next to the current site URL,
 * with a one-tap copy-to-clipboard button.
 */
export const UrlChip = ({ className }: { className?: string }) => {
  const [host, setHost] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setHost(window.location.host);
    }
  }, []);

  const fullUrl =
    typeof window !== "undefined" ? window.location.origin + window.location.pathname : "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl || host);
      setCopied(true);
      toast.success("Link copied to clipboard");
      setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error("Couldn't copy link");
    }
  };

  if (!host) return null;

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy link ${fullUrl}`}
      className={cn(
        "group inline-flex max-w-[260px] items-center gap-2 rounded-full border border-border bg-surface/60 px-2 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground",
        className
      )}
    >
      <img
        src={logoImg}
        alt=""
        aria-hidden="true"
        className="h-4 w-4 shrink-0 rounded-sm object-cover"
      />
      <span className="truncate font-mono">{host}</span>
      {copied ? (
        <Check className="h-3.5 w-3.5 shrink-0 text-primary" />
      ) : (
        <Copy className="h-3.5 w-3.5 shrink-0 opacity-70 group-hover:opacity-100" />
      )}
    </button>
  );
};
