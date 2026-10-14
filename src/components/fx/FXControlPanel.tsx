import { useState } from "react";
import { RotateCcw, Settings2, X } from "lucide-react";
import { useFXSettings, FXQualityPreference } from "./FXSettingsContext";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const qualityOptions: Array<{ value: FXQualityPreference; label: string }> = [
  { value: "auto", label: "Auto" },
  { value: "high", label: "High quality" },
  { value: "performance", label: "Performance" },
  { value: "reduced", label: "Reduced motion" },
];

const Row = ({ label, value, suffix, min, max, step, onChange }: { label: string; value: number; suffix: string; min: number; max: number; step: number; onChange: (value: number) => void }) => (
  <div className="space-y-1.5">
    <div className="flex items-center justify-between gap-3 text-xs">
      <Label className="text-muted-foreground">{label}</Label>
      <span className="font-mono text-foreground">{value}{suffix}</span>
    </div>
    <Slider min={min} max={max} step={step} value={[value]} onValueChange={(values) => onChange(values[0])} />
  </div>
);

export const FXControlPanel = () => {
  const { settings, effectiveQuality, autoQuality, update, reset } = useFXSettings();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Close effects settings" : "Open effects settings"}
        aria-expanded={open}
        aria-controls="effects-settings"
        onClick={() => setOpen((value) => !value)}
        className={cn("fixed bottom-5 left-5 z-[10000] inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/40 bg-background/90 text-primary shadow-glow transition-transform hover:scale-105", "[bottom:env(safe-area-inset-bottom,1.25rem)]")}
      >
        {open ? <X className="h-4 w-4" /> : <Settings2 className="h-4 w-4" />}
      </button>

      {open && (
        <div id="effects-settings" role="dialog" aria-label="Effects settings" className="fixed bottom-20 left-5 z-[10000] w-[min(92vw,330px)] rounded-xl border border-border bg-background/95 p-4 shadow-elegant backdrop-blur-md [bottom:calc(env(safe-area-inset-bottom,1.25rem)+4.5rem)]">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold">Visual effects</h3>
              <p className="mt-1 text-[11px] text-muted-foreground">Auto adapts to your device and preferences.</p>
            </div>
            <Button size="sm" variant="ghost" onClick={reset} className="h-8 px-2 text-xs"><RotateCcw className="mr-1 h-3 w-3" /> Reset</Button>
          </div>

          <fieldset className="mb-4 space-y-2">
            <legend className="mb-2 text-xs font-semibold text-foreground">Quality preference</legend>
            <div className="grid grid-cols-2 gap-2">
              {qualityOptions.map((option) => (
                <label key={option.value} className="flex cursor-pointer items-center gap-2 rounded-md border border-border px-2.5 py-2 text-[11px] text-muted-foreground transition-colors hover:border-primary/60 has-[:checked]:border-primary has-[:checked]:text-foreground">
                  <input type="radio" name="fx-quality" value={option.value} checked={settings.quality === option.value} onChange={() => update({ quality: option.value })} className="accent-[hsl(var(--primary))]" />
                  {option.label}
                </label>
              ))}
            </div>
            <p className="text-[10px] text-muted-foreground">Active: <span className="text-primary">{effectiveQuality}</span>{settings.quality === "auto" && ` · detected ${autoQuality}`}</p>
          </fieldset>

          <div className="mb-4 flex items-center justify-between rounded-lg border border-border bg-surface/40 px-3 py-2">
            <Label htmlFor="fx-enabled" className="text-sm">Enable effects</Label>
            <Switch id="fx-enabled" checked={settings.enabled} onCheckedChange={(enabled) => update({ enabled })} />
          </div>

          <div className={cn("space-y-4", !settings.enabled && "pointer-events-none opacity-50")}>
            <Row label="Trail density" value={settings.trailIntervalMs} suffix="ms" min={20} max={120} step={5} onChange={(value) => update({ trailIntervalMs: value })} />
            <Row label="Trail lifetime" value={settings.trailLifetimeMs} suffix="ms" min={300} max={1500} step={50} onChange={(value) => update({ trailLifetimeMs: value })} />
            <Row label="Reveal duration" value={settings.revealDurationMs} suffix="ms" min={200} max={1500} step={50} onChange={(value) => update({ revealDurationMs: value })} />
          </div>
        </div>
      )}
    </>
  );
};
