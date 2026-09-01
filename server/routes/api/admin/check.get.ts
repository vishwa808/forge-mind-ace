import { defineHandler, getRequestHeaders, createError } from "nitro/h3";
import { createClient } from "@supabase/supabase-js";

export default defineHandler(async (event) => {
  // Extract Authorization header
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
    global: {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  });

  const { data: { user }, error: authError } = await supabase.auth.getUser(token);

  if (authError || !user) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized: Invalid or expired token" });
  }

  try {
    const { data: roleData, error: roleError } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .eq("role", "admin")
      .single();

    if (roleError && roleError.code !== "PGRST116") {
      throw createError({ statusCode: 500, statusMessage: "Database operation failed" });
    }

    const isAdmin = roleData !== null && roleData?.role === "admin";

    return { isAdmin, userId: user.id };
  } catch (error: any) {
    if (error?.statusCode) throw error;
    throw createError({ statusCode: 500, statusMessage: "Internal server error" });
  }
});
