import { defineEventHandler, getRequestIP, getRequestURL, createError } from "nitro/h3";

/**
 * In-memory rate limiter for Nitro server routes.
 * Tracks requests per key (IP or IP+user) within a sliding time window.
 *
 * NOTE: In-memory storage is sufficient for single-instance deployments.
 * For multi-instance (e.g. Vercel Edge), use a shared store like Redis.
 */

interface RateLimitEntry {
  count: number;
  resetAt: number;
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
  /** Message returned when rate limit is exceeded */
  message?: string;
  /** Optional prefix to namespace the limit (e.g. route path) */
  prefix?: string;
}

/**
 * Enforces a rate limit on the current request.
 * Throws a 429 error if the limit is exceeded.
 * Returns the remaining count and reset time for response headers.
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
      throw createError({
        statusCode: 429,
        statusMessage: config.message || "Too many requests. Please try again later.",
        data: {
          retryAfter: Math.ceil((entry.resetAt - now) / 1000),
        },
      });
    }
    entry.count++;
  } else {
    store.set(key, { count: 1, resetAt: now + config.windowMs });
  }

  const current = store.get(key)!;
  return {
    remaining: Math.max(0, config.max - current.count),
    resetAt: current.resetAt,
  };
}

/**
 * Nitro middleware that applies rate limiting to public form endpoints.
 * Separate limits for contact and apply forms.
 */
export default defineEventHandler((event) => {
  const url = getRequestURL(event);
  const path = url.pathname;

  // Rate limit public form endpoints
  if (path === "/api/contact" || path === "/api/apply") {
    enforceRateLimit(event, {
      max: 5,
      windowMs: 10 * 60_000, // 5 submissions per 10 minutes per IP
      message: "Too many submissions. Please wait before trying again.",
      prefix: path,
    });
  }
});
