import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY ??
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY) as string | undefined;

/**
 * Supabase client — lazily created so that missing or invalid env vars
 * don't crash the entire app at import time. Components that use auth or
 * data must handle the null case gracefully (e.g. show a message).
 */
let _supabase: SupabaseClient | null = null;

function isValidUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

function getClient(): SupabaseClient | null {
  if (_supabase) return _supabase;

  if (!supabaseUrl || !supabaseAnonKey || !isValidUrl(supabaseUrl)) {
    console.warn(
      "[A²I] Supabase env vars are missing or invalid. " +
        "Auth and data features will not function. " +
        "Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.",
    );
    return null;
  }

  try {
    _supabase = createClient(supabaseUrl, supabaseAnonKey);
  } catch (err) {
    console.error("[A²I] Failed to create Supabase client:", err);
    return null;
  }

  return _supabase;
}

/**
 * Returns the Supabase client, or `null` if credentials are missing/invalid.
 * Import this directly; do NOT re-export `supabase` as a default export
 * to avoid triggering the module at import time.
 */
export const getSupabase = getClient;

/**
 * Convenience alias. Prefer `getSupabase()` where you need the null check.
 * Usage: `const sb = supabase; if (!sb) return;`
 */
export const supabase = _supabase;
