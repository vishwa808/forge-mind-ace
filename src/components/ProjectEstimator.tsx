import { useState } from "react";
import { LaserCard } from "./fx/LaserCard";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Calculator, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const SERVICES_RATES = [
  { id: "fullstack", label: "Full-Stack Custom App", baseUsd: 4500, timeWeeks: 6 },
  { id: "cloud", label: "Cloud & DevOps Architecture", baseUsd: 3200, timeWeeks: 4 },
  { id: "cyber", label: "Cybersecurity & Hardening", baseUsd: 2800, timeWeeks: 3 },
  { id: "talent", label: "Talent Pipeline / Corporate Internship", baseUsd: 2000, timeWeeks: 4 },
] as const;

const MULTIPLIERS = {
  team: { standard: 1.0, dedicated: 1.55, enterprise: 2.2 },
  timeline: { relaxed: 0.95, standard: 1.0, expedited: 1.35 },
} as const;

const CURRENCY_RATES = {
  USD: { symbol: "$", factor: 1.0 },
  EUR: { symbol: "€", factor: 0.92 },
  GBP: { symbol: "£", factor: 0.79 },
  INR: { symbol: "₹", factor: 86.5 },
  AED: { symbol: "د.إ", factor: 3.67 },
} as const;

type ServiceId = (typeof SERVICES_RATES)[number]["id"];
type TeamSize = keyof typeof MULTIPLIERS.team;
type Timeline = keyof typeof MULTIPLIERS.timeline;
type CurrencyCode = keyof typeof CURRENCY_RATES;

// Allowlists for validation
const VALID_SERVICES: ServiceId[] = SERVICES_RATES.map((s) => s.id);
const VALID_TEAM_SIZES: TeamSize[] = Object.keys(MULTIPLIERS.team) as TeamSize[];
const VALID_TIMELINES: Timeline[] = Object.keys(MULTIPLIERS.timeline) as Timeline[];
const VALID_CURRENCIES: CurrencyCode[] = Object.keys(CURRENCY_RATES) as CurrencyCode[];

function validateService(value: string): ServiceId {
  if (VALID_SERVICES.includes(value as ServiceId)) {
    return value as ServiceId;
  }
  return "fullstack"; // safe default
}

function validateTeamSize(value: string): TeamSize {
  if (VALID_TEAM_SIZES.includes(value as TeamSize)) {
    return value as TeamSize;
  }
  return "standard"; // safe default
}

function validateTimeline(value: string): Timeline {
  if (VALID_TIMELINES.includes(value as Timeline)) {
    return value as Timeline;
  }
  return "standard"; // safe default
}

function validateCurrency(value: string): CurrencyCode {
  if (VALID_CURRENCIES.includes(value as CurrencyCode)) {
    return value as CurrencyCode;
  }
  return "USD"; // safe default
}

function validateBudget(value: number): number {
  if (Number.isFinite(value) && value > 0) {
    return Math.round(value);
  }
  return 0; // safe default
}

export const ProjectEstimator = () => {
  const [selectedService, setSelectedService] = useState<ServiceId>("fullstack");
  const [teamSize, setTeamSize] = useState<TeamSize>("standard");
  const [timeline, setTimeline] = useState<Timeline>("standard");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");

  const service = SERVICES_RATES.find((s) => s.id === selectedService) || SERVICES_RATES[0];
  const rate = CURRENCY_RATES[currency];

  const rawUsd = service.baseUsd * MULTIPLIERS.team[teamSize] * MULTIPLIERS.timeline[timeline];
  const calculatedCost = Math.round(rawUsd * rate.factor);

  // Build contact URL with validated parameters using URLSearchParams
  const contactUrl = (() => {
    const validatedService = validateService(selectedService);
    const validatedCurrency = validateCurrency(currency);
    const validatedBudget = validateBudget(calculatedCost);

    const params = new URLSearchParams({
      inquiry: "corporate",
      pillar: validatedService,
      budget: String(validatedBudget),
      currency: validatedCurrency,
    });

    return `/contact?${params.toString()}`;
  })();

  return (
    <LaserCard className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/60 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center border border-primary/40 bg-primary/10 text-primary">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Interactive Project Scope & ROI Estimator</h3>
            <p className="text-xs text-muted-foreground">Select requirements to calculate real-time project estimates.</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <Label htmlFor="estimator-currency" className="text-muted-foreground">Currency:</Label>
          <select
            id="estimator-currency"
            value={currency}
            onChange={(e) => setCurrency(validateCurrency(e.target.value))}
            className="rounded border border-border bg-surface px-2 py-1 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
            aria-label="Select currency"
          >
            {VALID_CURRENCIES.map((c) => (
              <option key={c} value={c}>{c} ({CURRENCY_RATES[c].symbol})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Step 1: Core Pillar */}
        <div className="space-y-2">
          <Label className="text-xs uppercase tracking-wider text-primary">1. Architecture Pillar</Label>
          <div className="space-y-1.5">
            {SERVICES_RATES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedService(validateService(s.id))}
                className={`flex w-full items-center justify-between border p-2.5 text-left text-xs transition-all ${
                  selectedService === s.id
                    ? "border-primary bg-primary/10 text-foreground font-medium"
                    : "border-border/60 text-muted-foreground hover:border-border hover:text-foreground"
                }`}
              >
                <span>{s.label}</span>
                {selectedService === s.id && <CheckCircle2 className="h-3.5 w-3.5 text-primary" />}
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Resource Allocation */}
        <div className="space-y-2">
          <Label className="text-xs uppercase tracking-wider text-primary">2. Engineering Capacity</Label>
          <div className="space-y-1.5">
            {[
              { id: "standard", label: "Core Pod (2 Engineers)", desc: "Balanced execution" },
              { id: "dedicated", label: "Dedicated Squad (4 Engineers)", desc: "High velocity" },
              { id: "enterprise", label: "Full Guild (6+ Engineers)", desc: "Enterprise scale" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTeamSize(validateTeamSize(t.id))}
                className={`flex w-full flex-col border p-2.5 text-left text-xs transition-all ${
                  teamSize === t.id
                    ? "border-primary bg-primary/10 text-foreground font-medium"
                    : "border-border/60 text-muted-foreground hover:border-border hover:text-foreground"
                }`}
              >
                <span>{t.label}</span>
                <span className="text-[10px] text-muted-foreground">{t.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 3: Deployment Speed */}
        <div className="space-y-2">
          <Label className="text-xs uppercase tracking-wider text-primary">3. Delivery Cadence</Label>
          <div className="space-y-1.5">
            {[
              { id: "relaxed", label: "Standard Sprint", desc: "Regular pace" },
              { id: "standard", label: "Accelerated Delivery", desc: "Prioritized milestone" },
              { id: "expedited", label: "Mission Critical / Rapid", desc: "24/7 sprint rotation" },
            ].map((tl) => (
              <button
                key={tl.id}
                type="button"
                onClick={() => setTimeline(validateTimeline(tl.id))}
                className={`flex w-full flex-col border p-2.5 text-left text-xs transition-all ${
                  timeline === tl.id
                    ? "border-primary bg-primary/10 text-foreground font-medium"
                    : "border-border/60 text-muted-foreground hover:border-border hover:text-foreground"
                }`}
              >
                <span>{tl.label}</span>
                <span className="text-[10px] text-muted-foreground">{tl.desc}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Output Summary */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-4 bg-surface/40 p-4">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Estimated Investment</p>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-2xl sm:text-3xl font-bold text-foreground">
              {rate.symbol}{calculatedCost.toLocaleString()}
            </span>
            <span className="text-xs text-muted-foreground">
              ~ {service.timeWeeks} weeks estimated duration
            </span>
          </div>
        </div>

        <Button asChild className="cta-gold">
          <Link to={contactUrl}>
            Request Proposal <ArrowRight className="ml-1.5 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </LaserCard>
  );
};