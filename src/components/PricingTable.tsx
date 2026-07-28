import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Magnetic } from "./fx/Magnetic";

interface Plan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
  ctaHref: string;
}

const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "$2,500",
    period: "one-time",
    description: "Perfect for small projects and MVPs that need solid architecture without the overhead.",
    features: [
      "Up to 2 engineering pods",
      "Standard cloud deployment",
      "Basic CI/CD pipeline",
      "Email support (48h SLA)",
      "1 revision round",
    ],
    ctaLabel: "Get Started",
    ctaHref: "/contact?plan=starter",
  },
  {
    name: "Professional",
    price: "$6,000",
    period: "one-time",
    description: "The sweet spot for growing teams — full-stack delivery with dedicated mentorship and priority support.",
    features: [
      "Up to 4 engineering pods",
      "Multi-cloud deployment",
      "Advanced CI/CD + monitoring",
      "Priority support (24h SLA)",
      "3 revision rounds",
      "Architecture review session",
      "Performance optimization",
    ],
    highlighted: true,
    ctaLabel: "Deploy Now",
    ctaHref: "/contact?plan=professional",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "per engagement",
    description: "Full-scale enterprise engagements with dedicated squads, SLA guarantees, and ongoing support.",
    features: [
      "Dedicated squad (6+ engineers)",
      "Custom cloud infrastructure",
      "SOC 2 & ISO 27001 hardening",
      "24/7 support & SLA",
      "Unlimited revision rounds",
      "Dedicated project manager",
      "Post-launch maintenance",
      "Quarterly strategy reviews",
    ],
    ctaLabel: "Request Proposal",
    ctaHref: "/contact?plan=enterprise",
  },
];

interface PricingTableProps {
  className?: string;
  title?: string;
  subtitle?: string;
}

export const PricingTable = ({
  className,
  title = "Choose your engagement",
  subtitle = "Transparent pricing for every stage of your project.",
}: PricingTableProps) => {
  return (
    <div className={cn("mx-auto max-w-6xl", className)}>
      <div className="mb-12 text-center">
        <h2 className="font-serif text-3xl sm:text-4xl">{title}</h2>
        {subtitle && (
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">{subtitle}</p>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-3 lg:items-start">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={cn(
              "relative flex flex-col rounded-none border transition-all duration-300",
              plan.highlighted
                ? "border-primary bg-surface/80 shadow-[0_0_40px_hsl(var(--primary)/0.15)]"
                : "border-border/60 bg-surface/40 hover:border-primary/40",
            )}
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/60 bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                  Most Popular
                </span>
              </div>
            )}

            <div className="p-6 sm:p-8">
              <h3 className="text-lg font-semibold tracking-wide text-foreground">
                {plan.name}
              </h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-mono text-3xl font-bold text-foreground">
                  {plan.price}
                </span>
                <span className="text-xs text-muted-foreground">{plan.period}</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                {plan.description}
              </p>

              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-foreground/85">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto p-6 pt-0 sm:p-8 sm:pt-0">
              <Magnetic>
                <Button
                  asChild
                  variant={plan.highlighted ? "default" : "outline"}
                  className={cn(
                    "w-full justify-center",
                    plan.highlighted
                      ? "cta-glow bg-primary text-primary-foreground hover:bg-primary/90"
                      : "border-primary/40 text-primary hover:bg-primary/10",
                  )}
                >
                  <Link to={plan.ctaHref}>{plan.ctaLabel}</Link>
                </Button>
              </Magnetic>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};