/**
 * Safe localStorage utilities with validation.
 * 
 * Provides type-safe localStorage access with:
 * - JSON validation
 * - Schema validation
 * - Graceful fallback on errors
 * - Protection against XSS-modified values
 */

export interface StorageReadResult<T> {
  value: T | null;
  error: Error | null;
}

/**
 * Safely read a JSON value from localStorage with validation
 */
export function readStorage<T>(
  key: string,
  validator?: (value: unknown) => boolean
): T | null {
  try {
    if (typeof localStorage === "undefined") {
      return null;
    }

    const raw = localStorage.getItem(key);
    if (raw === null) {
      return null;
    }

    // Attempt to parse JSON
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      // Invalid JSON, remove corrupted value
      localStorage.removeItem(key);
      return null;
    }

    // If validator provided, validate the parsed value
    if (validator && !validator(parsed)) {
      localStorage.removeItem(key);
      return null;
    }

    return parsed as T;
  } catch {
    // localStorage access failed (e.g., disabled, quota exceeded)
    return null;
  }
}

/**
 * Safely write a value to localStorage with JSON serialization
 */
export function writeStorage<T>(key: string, value: T): boolean {
  try {
    if (typeof localStorage === "undefined") {
      return false;
    }
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/**
 * Remove a value from localStorage
 */
export function removeStorage(key: string): boolean {
  try {
    if (typeof localStorage === "undefined") {
      return false;
    }
    localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

/**
 * Read a string value from localStorage (non-JSON)
 */
export function readString(key: string, allowedValues?: string[]): string | null {
  try {
    if (typeof localStorage === "undefined") {
      return null;
    }

    const raw = localStorage.getItem(key);
    if (raw === null) {
      return null;
    }

    // Basic validation: ensure it's a string and not unreasonably large
    if (typeof raw !== "string" || raw.length > 10000) {
      localStorage.removeItem(key);
      return null;
    }

    // If allowed values specified, check against them
    if (allowedValues && !allowedValues.includes(raw)) {
      localStorage.removeItem(key);
      return null;
    }

    return raw;
  } catch {
    return null;
  }
}

/**
 * Write a string value to localStorage
 */
export function writeString(key: string, value: string): boolean {
  try {
    if (typeof localStorage === "undefined") {
      return false;
    }
    if (typeof value !== "string" || value.length > 10000) {
      return false;
    }
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

/**
 * Type guard for cookie consent data
 */
export function isValidCookieConsent(value: unknown): value is {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: number;
} {
  if (!value || typeof value !== "object") {
    return false;
  }

  const v = value as Record<string, unknown>;

  return (
    typeof v.essential === "boolean" &&
    typeof v.analytics === "boolean" &&
    typeof v.marketing === "boolean" &&
    typeof v.timestamp === "number" &&
    Number.isFinite(v.timestamp) &&
    v.timestamp > 0
  );
}

/**
 * Type guard for FX settings
 */
export function isValidFXSettings(value: unknown): boolean {
  if (!value || typeof value !== "object") {
    return false;
  }

  const v = value as Record<string, unknown>;
  const validQuality = v.quality === undefined || ["auto", "high", "performance", "reduced"].includes(String(v.quality));

  return (
    typeof v.enabled === "boolean" &&
    validQuality &&
    typeof v.trailIntervalMs === "number" &&
    typeof v.trailDragIntervalMs === "number" &&
    typeof v.trailLifetimeMs === "number" &&
    typeof v.rippleSize === "number" &&
    typeof v.rippleSizeLarge === "number" &&
    typeof v.revealDurationMs === "number" &&
    Number.isFinite(v.trailIntervalMs) &&
    Number.isFinite(v.trailDragIntervalMs) &&
    Number.isFinite(v.trailLifetimeMs) &&
    Number.isFinite(v.rippleSize) &&
    Number.isFinite(v.rippleSizeLarge) &&
    Number.isFinite(v.revealDurationMs)
  );
}