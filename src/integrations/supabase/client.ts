import { supabaseApi } from "./server";

// Export only the server-side API wrapper - this uses server-side Supabase credentials
// that are NOT exposed to the client, providing secure database operations.
export { supabaseApi };

// The direct Supabase client is NOT exported to prevent exposing
// VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to the browser.
// Use supabaseApi for all database operations instead.