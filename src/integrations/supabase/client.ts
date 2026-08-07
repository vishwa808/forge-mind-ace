"use client";

import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const rawUrl = import.meta.env.VITE_SUPABASE_URL;
const rawKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const isValidUrl = (url: string | undefined): boolean => {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '""' || trimmed === "''") return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

const SUPABASE_URL = isValidUrl(rawUrl) ? rawUrl!.trim() : 'https://placeholder.supabase.co';
const SUPABASE_ANON_KEY =
  rawKey && typeof rawKey === 'string' && rawKey.trim().length > 0 && rawKey.trim() !== '""'
    ? rawKey.trim()
    : 'placeholder-key';

if (import.meta.env.PROD && SUPABASE_ANON_KEY === 'placeholder-key') {
  throw new Error('Missing or invalid Supabase anon key. Check your VITE_SUPABASE_ANON_KEY environment variable.');
}

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  },
});