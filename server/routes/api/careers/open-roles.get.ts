import { defineHandler, getRequestHeaders } from "nitro/h3";
import { createClient } from "@supabase/supabase-js";

export default defineHandler(async (event) => {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw createError({ statusCode: 500, statusMessage: "Supabase configuration not available" });
  }

  // Create Supabase client with anon key — RLS enforces active=true only
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  const { data, error } = await supabase
    .from("careers_open_roles")
    .select("id, title, department, location, employment_type, description, apply_email")
    .eq("active", true)
    .order("created_at", { ascending: false });

  if (error) {
    throw createError({ statusCode: 500, statusMessage: "Failed to fetch careers data", cause: error });
  }

  return { data, error: null };
});