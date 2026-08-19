import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase environment variables are not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.");
}

export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "placeholder-key"
);

// Server-side API wrapper for secure operations
export const supabaseApi = {
  async select(table: string, columns = "*", filter?: { key: string; value: string }) {
    const response = await fetch("/api/supabase", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table,
        operation: "select",
        query: { columns, filter },
      }),
    });
    return response.json();
  },

  async insert(table: string, data: Record<string, unknown>) {
    const response = await fetch("/api/supabase", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table,
        operation: "insert",
        data,
      }),
    });
    return response.json();
  },

  async update(table: string, data: Record<string, unknown>, filter: { key: string; value: string }) {
    const response = await fetch("/api/supabase", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table,
        operation: "update",
        data,
        query: { filter },
      }),
    });
    return response.json();
  },

  async delete(table: string, filter: { key: string; value: string }) {
    const response = await fetch("/api/supabase", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table,
        operation: "delete",
        query: { filter },
      }),
    });
    return response.json();
  },
};