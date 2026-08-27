/**
 * Server-side API wrapper for Supabase operations.
 * This module uses the secure `/api/supabase` endpoint which runs on the server,
 * keeping Supabase credentials safe from client-side exposure.
 */

export interface SupabaseApiConfig {
  baseUrl?: string;
}

export interface SelectOptions {
  columns?: string;
  filter?: { key: string; value: string };
}

export interface InsertOptions {
  table: string;
  data: Record<string, unknown>;
}

export interface UpdateOptions {
  table: string;
  data: Record<string, unknown>;
  filter: { key: string; value: string };
}

export interface DeleteOptions {
  table: string;
  filter: { key: string; value: string };
}

export interface SupabaseResponse<T = any> {
  data?: T;
  error?: any;
  count?: number;
}

export class SupabaseApi {
  private baseUrl: string;

  constructor(config: SupabaseApiConfig = {}) {
    this.baseUrl = config.baseUrl || "/api/supabase";
  }

  async select<T = any>(
    table: string,
    options: SelectOptions = {}
  ): Promise<SupabaseResponse<T[]>> {
    const response = await fetch(this.baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table,
        operation: "select",
        query: {
          columns: options.columns || "*",
          filter: options.filter,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Supabase API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async insert<T = any>(
    table: string,
    data: Record<string, unknown>
  ): Promise<SupabaseResponse<T[]>> {
    const response = await fetch(this.baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table,
        operation: "insert",
        data,
      }),
    });

    if (!response.ok) {
      throw new Error(`Supabase API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async update<T = any>(
    table: string,
    data: Record<string, unknown>,
    filter: { key: string; value: string }
  ): Promise<SupabaseResponse<T[]>> {
    const response = await fetch(this.baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table,
        operation: "update",
        data,
        query: { filter },
      }),
    });

    if (!response.ok) {
      throw new Error(`Supabase API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async delete<T = any>(
    table: string,
    filter: { key: string; value: string }
  ): Promise<SupabaseResponse<T[]>> {
    const response = await fetch(this.baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table,
        operation: "delete",
        query: { filter },
      }),
    });

    if (!response.ok) {
      throw new Error(`Supabase API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }
}

// Default instance for convenience
export const supabaseApi = new SupabaseApi();