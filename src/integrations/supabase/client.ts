import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? "";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? "";

// Client-side Supabase instance for auth and row-level-security-gated reads only.
// Never expose the service role key or perform privileged operations from the browser.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
