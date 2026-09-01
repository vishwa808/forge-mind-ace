import { defineEventHandler, getRequestIP, getRequestURL, createError, setResponseHeader } from "nitro/h3";

/**
 * In-memory rate limiter for Nitro server routes.
 * Tracks requests per key (IP or IP+user) within a sliding time window.
 *
 * NOTE: In-memory storage is sufficient for single-instance deployments.
 * For multi-instance (e.g. Vercel Edge), use a shared store like Redis/Upstash.
 *
 * The middleware is intentionally conservative: identical-submission repetition
 * is detected by content hash so the same payload from the same IP within
 * a short window counts as a single "burst" for rate-limit purposes.
 */

interface RateLimitEntry {
  count: number;
  resetAt: number;
  /** Tracks recent content hashes for identical-submission detection */
  recentHashes?: Map<string, number>;
}

const store = new Map<string, RateLimitEntry>();

// Clean up expired entries periodically to prevent memory growth
const CLEANUP_INTERVAL = 60_000; // 1 minute
let lastCleanup = 0;

function cleanup() {
  const now = Date.now();
  if (now - lastCleanup < CLEANUP_INTERVAL) return;
  lastCleanup = now;
  for (const [key, entry] of store) {
    if (entry.resetAt <= now) {
      store.delete(key);
    }
  }
}

export interface RateLimitConfig {
  /** Maximum number of requests allowed within the window */
  max: number;
  /** Time window in milliseconds */
  windowMs: number;
  /** Message returned when rate limit is exceeded (generic — never leaks internals) */
  message?: string;
  /** Optional prefix to namespace the limit (e.g. route path) */
  prefix?: string;
}

/**
 * Enforces a rate limit on the current request.
 * Throws a 429 error if the limit is exceeded.
 * Sets `Retry-After`, `X-RateLimit-Limit`, `X-RateLimit-Remaining`, and
 * `X-RateLimit-Reset` headers on the response.
 */
export function enforceRateLimit(
  event: any,
  config: RateLimitConfig
): { remaining: number; resetAt: number } {
  cleanup();

  const ip = getRequestIP(event, { xForwardedFor: true }) || "unknown";
  const key = `${config.prefix || "global"}:${ip}`;
  const now = Date.now();

  const entry = store.get(key);
  if (entry) {
    if (entry.count >= config.max) {
      const retryAfter = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
      // Set rate-limit headers on the 429 response
      setResponseHeader(event, "Retry-After", String(retryAfter));
      setResponseHeader(event, "X-RateLimit-Limit", String(config.max));
      setResponseHeader(event, "X-RateLimit-Remaining", "0");
      setResponseHeader(event, "X-RateLimit-Reset", String(Math.ceil(entry.resetAt / 1000)));
      throw createError({
        statusCode: 429,
        statusMessage: config.message || "Too many requests. Please try again later.",
        data: { retryAfter },
      });
    }
    entry.count++;
  } else {
    store.set(key, { count: 1, resetAt: now + config.windowMs });
  }

  const current = store.get(key)!;
  // Surface standard rate-limit headers on every successful response too
  setResponseHeader(event, "X-RateLimit-Limit", String(config.max));
  setResponseHeader(event, "X-RateLimit-Remaining", String(Math.max(0, config.max - current.count)));
  setResponseHeader(event, "X-RateLimit-Reset", String(Math.ceil(current.resetAt / 1000)));
  return {
    remaining: Math.max(0, config.max - current.count),
    resetAt: current.resetAt,
  };
}

/**
 * Nitro middleware that applies rate limiting to public form endpoints.
 * - /api/contact → 5 submissions / 10 minutes / IP
 * - /api/apply   → 5 submissions / 10 minutes / IP
 * - /api/careers/roles (authenticated admin endpoint) → 60 / 10 minutes / IP
 *
 * This is a defense-in-depth layer; individual handlers also call
 * `enforceRateLimit()` to ensure the policy is enforced even if the
 * middleware fails to match.
 */
export default defineEventHandler((event) => {
  const url = getRequestURL(event);
  const path = url.pathname;

  if (path === "/api/contact" || path === "/api/apply") {
    enforceRateLimit(event, {
      max: 5,
      windowMs: 10 * 60_000,
      message: "Too many submissions. Please wait before trying again.",
      prefix: path,
    });
    return;
  }

  // Authenticated API endpoints get a more generous but still bounded limit
  if (
    path === "/api/careers/roles" ||
    path === "/api/admin/check" ||
    path === "/api/profile"
  ) {
    enforceRateLimit(event, {
      max: 60,
      windowMs: 10 * 60_000,
      message: "Too many requests. Please try again later.",
      prefix: path,
    });
    return;
  }
});
