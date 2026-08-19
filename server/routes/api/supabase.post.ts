import { defineHandler } from "nitro";
import { readBody, createError } from "nitro/h3";
import { createClient } from "@supabase/supabase-js";

export default defineHandler(async (event) => {
  const { table, operation, data, query, headers } = await readBody(event);
  
  if (!table || !operation) {
    throw createError({ statusCode: 400, statusMessage: "table and operation are required" });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
  
  if (!supabaseUrl || !supabaseAnonKey) {
    throw createError({ statusCode: 500, statusMessage: "Supabase configuration not available" });
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  try {
    let result;
    
    switch (operation) {
      case "select":
        result = await supabase.from(table).select(query?.columns || "*").eq(query?.filter?.key, query?.filter?.value);
        break;
      case "insert":
        result = await supabase.from(table).insert(data);
        break;
      case "update":
        result = await supabase.from(table).update(data).eq(query?.filter?.key, query?.filter?.value);
        break;
      case "delete":
        result = await supabase.from(table).delete().eq(query?.filter?.key, query?.filter?.value);
        break;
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