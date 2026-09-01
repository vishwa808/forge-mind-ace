import { defineHandler } from "nitro";
import { createClient } from "@supabase/supabase-js";

export default defineHandler(async (event) => {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw createError({ statusCode: 500, statusMessage: "Supabase configuration not available" });
  }

  // Create Supabase client with anon key — RLS enforces published=true only
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  const { data, error } = await supabase
    .from("blog_posts")
    .select("id, title, excerpt, cover_image_url, slug, tags, published, published_at, created_at, updated_at, author_name")
    .eq("published", true)
    .order("published_at", { ascending: false });

  if (error) {
    throw createError({ statusCode: 500, statusMessage: "Failed to fetch blog posts", cause: error });
  }

  return { data, error: null };
});