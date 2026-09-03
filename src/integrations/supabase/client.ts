import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ??
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // Fail loudly during development so missing env vars don't show up as
  // opaque "supabaseKey is required" errors deep inside @supabase/supabase-js.
  // In production builds these are public/anon values, so it's safe to throw.
  throw new Error(
    "Supabase env vars missing. Set VITE_SUPABASE_URL and " +
      "VITE_SUPABASE_ANON_KEY (or VITE_SUPABASE_PUBLISHABLE_KEY) in your .env file.",
  );
}

// Client-side Supabase instance for auth and row-level-security-gated reads only.
// Never expose the service role key or perform privileged operations from the browser.
export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey);
