import { getRequestHeader, setResponseHeader, createError } from "nitro/h3";

/**
 * Allowed origins for CSRF protection on public JSON endpoints.
 * - Production: asquareinnovations.in and www.asquareinnovations.in
 * - Development: localhost on common dev ports
 * - Preview: Vercel preview URLs (*.vercel.app)
 */
const ALLOWED_ORIGINS = new Set([
  "https://asquareinnovations.in",
  "https://www.asquareinnovations.in",
  // Local development origins
  "http://localhost:3000",
  "http://localhost:5173",
  "http://localhost:4173",
]);

/**
 * Checks if the origin matches Vercel preview patterns.
 * Accepts any *.vercel.app subdomain for preview environments.
 */
function isVercelPreviewOrigin(origin: string): boolean {
  return /^https:\/\/[^.]+\.vercel\.app$/.test(origin);
}

/**
 * CSRF guard for JSON POST endpoints.
 *
 * Rejects requests whose Origin header is not in the allow-list.
 * Browsers send no Origin on same-origin POSTs, so an empty/missing Origin
 * is permitted (same-origin requests are inherently safe from CSRF).
 *
 * Also sets `Vary: Origin` so HTTP caches are aware that responses
 * may differ by origin.
 *
 * Usage:
 *   const originError = validateOrigin(event);
 *   if (originError) throw originError;
 */
export function validateOrigin(event: any): ReturnType<typeof createError> | null {
  const origin = getRequestHeader(event, "origin") || "";

  // Same-origin requests (no Origin header) are always allowed
  if (!origin) {
    return null;
  }

  // Check exact matches first
  if (ALLOWED_ORIGINS.has(origin)) {
    return null;
  }

  // Check for Vercel preview origins
  if (isVercelPreviewOrigin(origin)) {
    return null;
  }

  return createError({
    statusCode: 403,
    statusMessage: "Forbidden",
  });
}

/**
 * Sets the Vary: Origin header on the response.
 * Call this before returning from any handler that calls validateOrigin().
 */
export function setOriginVaryHeader(event: any): void {
  setResponseHeader(event, "Vary", "Origin");
}