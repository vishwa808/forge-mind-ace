import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Section } from "@/components/Section";
import { supabase } from "@/integrations/supabase/client";
import { Calendar, ArrowRight } from "lucide-react";

interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  cover_image_url: string | null;
  author_name: string;
  tags: string[];
  published_at: string | null;
  created_at: string;
}

const Blog = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("blog_posts")
      .select("id,slug,title,excerpt,cover_image_url,author_name,tags,published_at,created_at")
      .eq("published", true)
      .order("published_at", { ascending: false, nullsFirst: false })
      .then(({ data }) => {
        setPosts((data as Post[]) ?? []);
        setLoading(false);
      });
  }, []);

  return (
    <Section
      eyebrow="Insights"
      title={<>Field notes from the <span className="gradient-text">command center.</span></>}
      description="Strategy, architecture, and engineering writing from the A Square team."
    >
      {loading ? (
        <p className="text-center text-muted-foreground">Loading…</p>
      ) : posts.length === 0 ? (
        <div className="mx-auto max-w-xl rounded-xl border border-dashed border-border bg-surface/40 p-10 text-center">
          <h3 className="text-lg font-semibold">First articles incoming</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Our editorial pipeline is being prepared. Check back soon for in-depth writing on architecture, strategy and elite tech training.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Link key={p.id} to={`/blog/${p.slug}`} className="glow-card group flex flex-col overflow-hidden">
              {p.cover_image_url ? (
                <div className="aspect-video w-full overflow-hidden bg-surface-elevated">
                  <img
                    src={p.cover_image_url}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="aspect-video w-full bg-gradient-to-br from-surface to-background" />
              )}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.slice(0, 3).map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
                <h3 className="mt-3 text-lg font-semibold leading-snug">{p.title}</h3>
                {p.excerpt && <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{p.excerpt}</p>}
                <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(p.published_at ?? p.created_at).toLocaleDateString()}
                  </span>
                  <span className="inline-flex items-center gap-1 text-primary">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </Section>
  );
};

export default Blog;
