import { defineHandler } from "nitro";
import { createError, getRequestHeaders } from "nitro/h3";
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
    // Fetch only active careers open roles with specific columns
    const { data, error, count } = await supabase
      .from("careers_open_roles")
      .select("id,title,department,location,employment_type,description,apply_email")
      .eq("active", true);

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

// Helper to get request headers
function getRequestHeaders(event: any) {
  const headers: Record<string, string> = {};
  // Nitros event.headers is an array of [key, value] tuples
  if (Array.isArray(event.headers)) {
    for (const [key, value] of event.headers) {
      headers[key.toLowerCase()] = value;
    }
  } else if (typeof event.headers === "object" && event.headers !== null) {
    Object.assign(headers, event.headers);
  }
  return headers;
}