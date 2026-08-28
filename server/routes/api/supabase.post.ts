import { defineHandler } from "nitro";
import { readBody, createError, getRequestHeaders } from "nitro/h3";
import { createClient } from "@supabase/supabase-js";

export default defineHandler(async (event) => {
  // Extract Authorization header
  const headers = getRequestHeaders(event);
  const authHeader = headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized: Missing or invalid Authorization header" });
  }

  const token = authHeader.slice(7); // Remove "Bearer " prefix

  const { table, operation, data, query } = await readBody(event);

  if (!table || !operation) {
    throw createError({ statusCode: 400, statusMessage: "table and operation are required" });
  }

  // Validate table name to prevent injection
  if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(table)) {
    throw createError({ statusCode: 400, statusMessage: "Invalid table name" });
  }

  // Validate operation
  const validOperations = ["select", "insert", "update", "delete"];
  if (!validOperations.includes(operation)) {
    throw createError({ statusCode: 400, statusMessage: `Unsupported operation: ${operation}` });
  }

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
    let result;

    switch (operation) {
      case "select": {
        // Validate filter if provided
        if (query?.filter) {
          if (!query.filter.key || !/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(query.filter.key)) {
            throw createError({ statusCode: 400, statusMessage: "Invalid filter key" });
          }
        }
        const columns = query?.columns || "*";
        // Validate columns to prevent injection
        if (columns !== "*" && !/^[a-zA-Z_][a-zA-Z0-9_,\s]*$/.test(columns)) {
          throw createError({ statusCode: 400, statusMessage: "Invalid columns" });
        }
        result = await supabase.from(table).select(columns);
        if (query?.filter) {
          result = result.eq(query.filter.key, query.filter.value);
        }
        break;
      }
      case "insert": {
        // Validate data is an object
        if (!data || typeof data !== "object" || Array.isArray(data)) {
          throw createError({ statusCode: 400, statusMessage: "Invalid data for insert" });
        }
        result = await supabase.from(table).insert(data);
        break;
      }
      case "update": {
        // Validate data is an object
        if (!data || typeof data !== "object" || Array.isArray(data)) {
          throw createError({ statusCode: 400, statusMessage: "Invalid data for update" });
        }
        // Validate filter
        if (!query?.filter || !query.filter.key || !/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(query.filter.key)) {
          throw createError({ statusCode: 400, statusMessage: "Invalid filter for update" });
        }
        result = await supabase.from(table).update(data).eq(query.filter.key, query.filter.value);
        break;
      }
      case "delete": {
        // Validate filter
        if (!query?.filter || !query.filter.key || !/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(query.filter.key)) {
          throw createError({ statusCode: 400, statusMessage: "Invalid filter for delete" });
        }
        result = await supabase.from(table).delete().eq(query.filter.key, query.filter.value);
        break;
      }
      default:
        throw createError({ statusCode: 400, statusMessage: `Unsupported operation: ${operation}` });
    }

    return {
      data: result.data,
      error: result.error,
      count: result.count,
    };
  } catch (error) {
    throw createError({ statusCode: 500, statusMessage: "Database operation failed", cause: error });
  }
});