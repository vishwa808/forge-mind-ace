import { defineHandler, getRequestHeaders, createError } from "nitro/h3";
import { createClient } from "@supabase/supabase-js";

export default defineHandler(async (event) => {
  const headers = getRequestHeaders(event);
  const authHeader = headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized: Missing or invalid Authorization header" });
  }

  const token = authHeader.slice(7);

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw createError({ statusCode: 500, statusMessage: "Server configuration error" });
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
  });

  const { data: { user }, error: authError } = await supabase.auth.getUser(token);

  if (authError || !user) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized: Invalid or expired token" });
  }

  try {
    const { data, error } = await supabase
      .from("careers_open_roles")
      .select("id, title, department, location, employment_type, description, apply_email, active, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("careers roles fetch failed");
      throw createError({ statusCode: 500, statusMessage: "Failed to fetch careers data" });
    }

    return { data, error: null, count: data?.length ?? 0 };
  } catch (error: any) {
    if (error?.statusCode) throw error;
    throw createError({ statusCode: 500, statusMessage: "Database operation failed" });
  }
});
