import { useState, useEffect } from "react";
import { Globe } from "lucide-react";

export const CURRENCIES = [
  { code: "USD", symbol: "$", label: "USD ($)" },
  { code: "EUR", symbol: "€", label: "EUR (€)" },
  { code: "GBP", symbol: "£", label: "GBP (£)" },
  { code: "INR", symbol: "₹", label: "INR (₹)" },
  { code: "AED", symbol: "د.إ", label: "AED (د.إ)" },
] as const;

export type CurrencyCode = typeof CURRENCIES[number]["code"];

const CURRENCY_STORAGE_KEY = "asquare_user_currency";

export const RegionSelector = () => {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [timeZone, setTimeZone] = useState("UTC");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CURRENCY_STORAGE_KEY) as CurrencyCode;
      if (saved && CURRENCIES.some((c) => c.code === saved)) {
        setCurrency(saved);
      }
    } catch { /* noop */ }

    try {
      setTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC");
    } catch { /* noop */ }
  }, []);

  const handleCurrencyChange = (c: CurrencyCode) => {
    setCurrency(c);
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, c);
    } catch { /* noop */ }
  };

  return (
    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
      <div className="flex items-center gap-1.5">
        <Globe className="h-3.5 w-3.5 text-primary" />
        <span className="font-mono text-[11px] uppercase">{timeZone}</span>
      </div>
      <span className="text-border">|</span>
      <div className="flex items-center gap-1">
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground/80">Region:</span>
        <select
          value={currency}
          onChange={(e) => handleCurrencyChange(e.target.value as CurrencyCode)}
          className="bg-transparent font-medium text-foreground border-none p-0 text-xs focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
          aria-label="Select currency"
        >
          {CURRENCIES.map((c) => (
            <option key={c.code} value={c.code} className="bg-background text-foreground">
              {c.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};