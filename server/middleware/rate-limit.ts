import { defineEventHandler, getRequestIP, createError } from "nitro/h3";

/**
 * Simple in-memory rate limiter for Nitro server routes.
 * Tracks requests per IP address within a sliding time window.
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
}

/**
 * Enforces a rate limit on the current request.
 * Throws a 429 error if the limit is exceeded.
 */
export function enforceRateLimit(event: any, config: RateLimitConfig): void {
  cleanup();

  const ip = getRequestIP(event, { xForwardedFor: true }) || "unknown";
  const key = `${config.windowMs}:${ip}`;
  const now = Date.now();

  const entry = store.get(key);
  if (entry) {
    if (entry.count >= config.max) {
      throw createError({
        statusCode: 429,
        statusMessage: config.message || "Too many requests. Please try again later.",
      });
    }
    entry.count++;
  } else {
    store.set(key, { count: 1, resetAt: now + config.windowMs });
  }
}

/**
 * Nitro middleware that applies rate limiting to specified paths.
 * Usage: place in server/middleware/ and configure paths.
 */
export default defineEventHandler((event) => {
  const url = getRequestURL(event);
  const path = url.pathname;

  // Rate limit contact and apply endpoints
  if (path === "/api/contact" || path === "/api/apply") {
    enforceRateLimit(event, {
      max: 5,
      windowMs: 10 * 60_000, // 5 submissions per 10 minutes per IP
      message: "Too many submissions. Please wait before trying again.",
    });
  }
});
