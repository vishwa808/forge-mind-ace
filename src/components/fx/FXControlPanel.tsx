import { useState } from "react";
import { Sparkles, X, RotateCcw } from "lucide-react";
import { useFXSettings, FXQuality } from "./FXSettingsContext";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const Row = ({
  label, value, suffix, min, max, step, onChange,
}: {
  label: string; value: number; suffix: string;
  min: number; max: number; step: number; onChange: (v: number) => void;
}) => (
  <div className="space-y-1.5">
    <div className="flex items-center justify-between text-xs">
      <Label className="text-muted-foreground">{label}</Label>
      <span className="font-mono text-foreground">{value}{suffix}</span>
    </div>
    <Slider min={min} max={max} step={step} value={[value]} onValueChange={(v) => onChange(v[0])} />
  </div>
);

export const FXControlPanel = () => {
  const { settings, profile, update, reset } = useFXSettings();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Close FX settings" : "Open FX settings"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "fixed bottom-5 right-20 z-[10000] inline-flex h-12 w-12 items-center justify-center rounded-full",
          "border border-primary/40 bg-background/80 text-primary backdrop-blur-md",
          "shadow-[0_0_24px_hsl(var(--primary)/0.35)] transition-all hover:scale-105 hover:bg-primary/10",
        )}
      >
        {open ? <X className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Interaction FX settings"
          className={cn(
            "fixed bottom-20 right-3 z-[10000] max-h-[calc(100dvh-7rem)] w-[min(92vw,320px)] overflow-y-auto",
            "rounded-xl border border-border bg-background/95 p-4 backdrop-blur-md sm:right-5",
            "shadow-[0_20px_60px_-20px_hsl(0_0%_0%/0.6)] animate-fade-in",
          )}
        >
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold">Visual effects</h3>
              <p className="text-[11px] text-muted-foreground">Auto adapts to this device. Saved locally.</p>
            </div>
            <Button size="sm" variant="ghost" onClick={reset} className="h-8 shrink-0 px-2 text-xs">
              <RotateCcw className="mr-1 h-3 w-3" /> Reset
            </Button>
          </div>

          <div className="mb-4 space-y-3 rounded-lg border border-border bg-surface/40 px-3 py-3">
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="fx-quality" className="text-sm">Quality mode</Label>
              <select
                id="fx-quality"
                value={settings.quality}
                onChange={(event) => update({ quality: event.target.value as FXQuality })}
                className="max-w-[9rem] rounded border border-border bg-background px-2 py-1.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="auto">Auto</option>
                <option value="high">High quality</option>
                <option value="performance">Performance</option>
                <option value="reduced">Reduced motion</option>
              </select>
            </div>
            <p className="text-[10px] leading-relaxed text-muted-foreground">Active profile: <span className="font-medium capitalize text-primary">{profile}</span></p>
            <div className="flex items-center justify-between border-t border-border/60 pt-3">
              <Label htmlFor="fx-enabled" className="text-sm">Enable FX</Label>
              <Switch id="fx-enabled" checked={settings.enabled} onCheckedChange={(v) => update({ enabled: v })} />
            </div>
          </div>

          <div className={cn("space-y-4", !settings.enabled && "pointer-events-none opacity-50")}>
            <Row label="Trail density (move)" value={settings.trailIntervalMs} suffix="ms" min={20} max={120} step={5} onChange={(v) => update({ trailIntervalMs: v })} />
            <Row label="Trail density (drag)" value={settings.trailDragIntervalMs} suffix="ms" min={8} max={60} step={2} onChange={(v) => update({ trailDragIntervalMs: v })} />
            <Row label="Trail lifetime" value={settings.trailLifetimeMs} suffix="ms" min={300} max={1500} step={50} onChange={(v) => update({ trailLifetimeMs: v })} />
            <Row label="Click ripple size" value={settings.rippleSize} suffix="px" min={80} max={360} step={10} onChange={(v) => update({ rippleSize: v })} />
            <Row label="Drag ripple size" value={settings.rippleSizeLarge} suffix="px" min={120} max={500} step={10} onChange={(v) => update({ rippleSizeLarge: v })} />
            <Row label="Reveal duration" value={settings.revealDurationMs} suffix="ms" min={200} max={1500} step={50} onChange={(v) => update({ revealDurationMs: v })} />
          </div>
        </div>
      )}
    </>
  );
};
