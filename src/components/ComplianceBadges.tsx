import { Shield, Lock, CheckCircle2, Award } from "lucide-react";

export const ComplianceBadges = () => {
  const items = [
    {
      icon: Shield,
      title: "ISO 27001 Prepared",
      subtitle: "Information Security Standard",
      ref: "Certified Practice",
    },
    {
      icon: Lock,
      title: "SOC 2 Type II Architecture",
      subtitle: "Enterprise Data Controls",
      ref: "Audited Infrastructure",
    },
    {
      icon: CheckCircle2,
      title: "GDPR & CCPA Compliant",
      subtitle: "Global Privacy Standards",
      ref: "Zero Data Misuse Policy",
    },
    {
      icon: Award,
      title: "Enterprise Grade Security",
      subtitle: "Zero Trust Architecture",
      ref: "Audited Infrastructure",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.title}
          className="group relative flex items-start gap-3 border border-border/80 bg-surface/30 p-4 transition-all duration-300 hover:border-primary/50 hover:bg-surface/60"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-primary/30 bg-primary/5 text-primary transition-colors group-hover:border-primary group-hover:bg-primary/10">
            <item.icon className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">{item.title}</h4>
            <p className="text-[11px] text-muted-foreground">{item.subtitle}</p>
            <p className="mt-1 font-mono text-[10px] text-primary">{item.ref}</p>
          </div>
        </div>
      ))}
    </div>
  );
};