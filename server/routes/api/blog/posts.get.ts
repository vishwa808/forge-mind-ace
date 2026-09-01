import { defineHandler, createError } from "nitro/h3";
import { createClient } from "@supabase/supabase-js";

export default defineHandler(async (event) => {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw createError({ statusCode: 500, statusMessage: "Server configuration error" });
  }

  // RLS enforces published=true only for anon role
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  const { data, error } = await supabase
    .from("blog_posts")
    .select("id, title, excerpt, cover_image_url, slug, tags, published, published_at, created_at, updated_at, author_name")
    .eq("published", true)
    .order("published_at", { ascending: false });

  if (error) {
    // Safe server-side logging without exposing DB internals to the client
    console.error("blog posts fetch failed");
    throw createError({ statusCode: 500, statusMessage: "Failed to fetch blog posts" });
  }

  return { data, error: null };
});
