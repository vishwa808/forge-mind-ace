import { useEffect, useState } from "react";
import { ShieldCheck, Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { readStorage, writeStorage, isValidCookieConsent } from "@/lib/safeStorage";

const COOKIE_STORAGE_KEY = "asquare_cookie_consent_v1";

export const CookieConsent = () => {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const saved = readStorage<{ essential: boolean; analytics: boolean; marketing: boolean; timestamp: number }>(COOKIE_STORAGE_KEY, isValidCookieConsent);
    if (!saved) setVisible(true);
  }, []);

  const acceptAll = () => {
    const consent = { essential: true, analytics: true, marketing: true, timestamp: Date.now() };
    writeStorage(COOKIE_STORAGE_KEY, consent);
    setVisible(false);
  };

  const acceptNecessary = () => {
    const consent = { essential: true, analytics: false, marketing: false, timestamp: Date.now() };
    writeStorage(COOKIE_STORAGE_KEY, consent);
    setVisible(false);
  };

  const saveCustom = () => {
    const consent = { essential: true, analytics, marketing, timestamp: Date.now() };
    writeStorage(COOKIE_STORAGE_KEY, consent);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 right-4 z-[999] mx-auto max-w-3xl rounded-none border border-primary/40 bg-surface/95 p-5 backdrop-blur-md shadow-2xl sm:bottom-6 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-primary/40 bg-primary/10 text-primary">
            <Cookie className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-foreground">Global Privacy & Data Protection</h3>
            <p className="text-xs text-muted-foreground">
              We use cookies to secure session integrity, analyze international traffic, and optimize performance in compliance with GDPR and CCPA.
            </p>
          </div>
        </div>
        <button onClick={acceptNecessary} className="text-muted-foreground hover:text-foreground" aria-label="Close cookie banner">
          <X className="h-4 w-4" />
        </button>
      </div>

      {showDetails && (
        <div className="mt-4 space-y-3 border-t border-border pt-4 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-medium text-foreground">Essential System Cookies</span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Required</span>
          </div>
          <p className="text-muted-foreground">Maintains session state, security headers, and authentication tokens.</p>

          <div className="flex items-center justify-between pt-2">
            <label htmlFor="consent-analytics" className="font-medium text-foreground cursor-pointer">Performance & Analytics</label>
            <input
              id="consent-analytics"
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="accent-primary h-4 w-4"
            />
          </div>
          <p className="text-muted-foreground">Helps us measure site performance across international regions.</p>

          <div className="flex items-center justify-between pt-2">
            <label htmlFor="consent-marketing" className="font-medium text-foreground cursor-pointer">Personalized Outreach</label>
            <input
              id="consent-marketing"
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
              className="accent-primary h-4 w-4"
            />
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-border/50">
        <button
          type="button"
          onClick={() => setShowDetails(!showDetails)}
          className="text-xs font-medium text-muted-foreground hover:text-foreground underline mr-auto"
        >
          {showDetails ? "Hide preferences" : "Customize preferences"}
        </button>
        <Button variant="outline" size="sm" onClick={acceptNecessary} className="text-xs border-border/80">
          Essential Only
        </Button>
        {showDetails ? (
          <Button size="sm" onClick={saveCustom} className="text-xs bg-primary text-primary-foreground hover:bg-primary/90">
            Save Preferences
          </Button>
        ) : (
          <Button size="sm" onClick={acceptAll} className="cta-gold text-xs py-1.5">
            <ShieldCheck className="mr-1.5 h-3.5 w-3.5" /> Accept All
          </Button>
        )}
      </div>
    </aside>
  );
};