/**
 * CAPTCHA helper for server-side Turnstile verification.
 * Provides a reusable function for verifying Cloudflare Turnstile tokens.
 *
 * Environment variables required:
 * - TURNSTILE_SECRET_KEY: Your Cloudflare Turnstile secret key (server-side only)
 *
 * Optional:
 * - TURNSTILE_SITE_KEY: Your Cloudflare Turnstile site key (public, for client-side rendering)
 */

interface TurnstileVerifyResponse {
  success: boolean;
  "challenge-csp": string;
  challenge_ts: string;
  hostname: string;
  action?: string;
  cdata?: string;
  score?: number;
  score_reason?: string[];
}

/**
 * Verify a Cloudflare Turnstile token server-side.
 * @param token - The Turnstile token from the client
 * @returns true if the token is valid, false otherwise
 */
export async function verifyTurnstile(token: string | undefined): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  // If no secret is configured, skip CAPTCHA verification
  // In production, TURNSTILE_SECRET_KEY must be set
  if (!secret) {
    return true;
  }

  if (!token) {
    return false;
  }

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, challenge: token }),
    });

    const data: TurnstileVerifyResponse = await response.json();
    return data.success === true;
  } catch {
    return false;
  }
}