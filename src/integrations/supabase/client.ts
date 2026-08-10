import { createClient } from '@supabase/supabase-js';

/**
 * Initialize Supabase client with security best practices:
 * 1. Use environment variables for credentials
 * 2. Enable row-level security (RLS) policies
 * 3. Restrict ANON_KEY permissions via Supabase RLS
 * 4. Use secure connection (https)
 */
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL!,
  import.meta.env.VITE_SUPABASE_ANON_KEY!
);

// Add RLS validation check (server-side implementation required)
// This is a placeholder for future server-side validation
// Currently relies on Supabase configuration
// Add server-side RLS validation in API routes for critical operations