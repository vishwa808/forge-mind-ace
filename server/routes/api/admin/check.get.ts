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
    // Check if the authenticated user has the admin role
    // Query user_roles table directly — server-side authorization
    const { data: roleData, error: roleError } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .eq("role", "admin")
      .single();

    if (roleError && roleError.code !== "PGRST116") {
      throw createError({ statusCode: 500, statusMessage: "Database operation failed", cause: roleError });
    }

    const isAdmin = roleData !== null && roleData?.role === "admin";

    return {
      isAdmin,
      userId: user.id,
    };
  } catch (error) {
    if (error.statusCode) {
      throw error;
    }
    throw createError({ statusCode: 500, statusMessage: "Database operation failed", cause: error });
  }
});