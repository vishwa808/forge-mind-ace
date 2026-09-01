import { defineHandler, getRequestHeaders } from "nitro/h3";
import { createClient } from "@supabase/supabase-js";

export default defineHandler(async (event) => {
  // Extract Authorization header
  const headers = getRequestHeaders(event);
  const authHeader = headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized: Missing or invalid Authorization header" });
  }

  const token = authHeader.slice(7); // Remove "Bearer " prefix

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw createError({ statusCode: 500, statusMessage: "Supabase configuration not available" });
  }

  // Create Supabase client with user's token for RLS enforcement
  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  });

  // Verify the user's token
  const { data: { user }, error: authError } = await supabase.auth.getUser(token);

  if (authError || !user) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized: Invalid or expired token" });
  }

  try {
    // Fetch careers open roles with specific columns
    // RLS will enforce: authenticated users can only see active roles
    // Admins (via internal.has_role) can see all roles
    const { data, error, count } = await supabase
      .from("careers_open_roles")
      .select("id, title, department, location, employment_type, description, apply_email, active, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      throw createError({ statusCode: 500, statusMessage: "Failed to fetch careers data", cause: error });
    }

    return {
      data,
      error: null,
      count,
    };
  } catch (error) {
    if (error.statusCode) {
      throw error;
    }
    throw createError({ statusCode: 500, statusMessage: "Database operation failed", cause: error });
  }
});