import { createClient } from '@supabase/supabase-js';

/**
 * Initialize Supabase client with ANON_KEY.
 * 
 * SECURITY NOTE: The ANON_KEY is intentionally exposed client-side as per Supabase design.
 * Row Level Security (RLS) policies MUST be properly configured in Supabase to restrict
 * access to sensitive data. The ANON_KEY itself should be granted minimal permissions
 * via RLS - typically read-only access to public data only.
 * 
 * For user-specific operations, ensure users are authenticated via supabase.auth.signIn()
 * which will automatically use their JWT for RLS evaluation.
 */
export const supabase = createClient(
  process.env.VITE_SUPABASE_URL!,
  process.env.VITE_SUPABASE_ANON_KEY!
);