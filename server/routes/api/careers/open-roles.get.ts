import { defineHandler } from "nitro";
import { createError } from "nitro/h3";
import { createClient } from "@supabase/supabase-js";

export default defineHandler(async (event) => {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw createError({ statusCode: 500, statusMessage: "Server configuration not available" });
  }

  // Use service role key — bypasses RLS so anonymous visitors can read active roles
  const supabase = createClient(supabaseUrl, supabaseServiceRoleKey);

  const { data, error } = await supabase
    .from("careers_open_roles")
    .select("id,title,department,location,employment_type,description,apply_email")
    .eq("active", true)
    .order("created_at", { ascending: false });

  if (error) {
    throw createError({ statusCode: 500, statusMessage: "Failed to fetch careers data", cause: error });
  }

  return { data, error: null };
});
