import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Section } from "@/components/Section";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, Calendar } from "lucide-react";

interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  author_name: string;
  tags: string[];
  published_at: string | null;
  created_at: string;
}

const BlogPost = () => {
  const { slug } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [state, setState] = useState<"loading" | "found" | "missing">("loading");

  useEffect(() => {
    if (!slug) return;
    supabase
      .from("blog_posts")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          setPost(data as Post);
          setState("found");
          document.title = `${data.title} — A Square Innovations`;
        } else {
          setState("missing");
        }
      });
  }, [slug]);

  if (state === "loading") return <Section><p className="text-center text-muted-foreground">Loading…</p></Section>;
  if (state === "missing" || !post)
    return (
      <Section>
        <div className="mx-auto max-w-xl text-center">
          <h1 className="text-2xl font-bold">Article not found</h1>
          <p className="mt-2 text-muted-foreground">It may have been unpublished or moved.</p>
          <Link to="/blog" className="story-link mt-4 inline-block text-primary">Back to Insights & Blog</Link>
        </div>
      </Section>
    );

  return (
    <Section className="max-w-3xl !mx-auto">
      <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> All insights
      </Link>
      <article className="mt-6">
        <div className="flex flex-wrap gap-1.5">
          {post.tags.map((t) => <span key={t} className="chip">{t}</span>)}
        </div>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{post.title}</h1>
        <div className="mt-3 flex items-center gap-3 text-sm text-muted-foreground">
          <span>{post.author_name}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {new Date(post.published_at ?? post.created_at).toLocaleDateString()}
          </span>
        </div>
        {post.cover_image_url && (
          <img src={post.cover_image_url} alt={post.title} className="mt-6 w-full rounded-xl border border-border" />
        )}
        <div className="prose prose-invert mt-8 max-w-none whitespace-pre-line text-foreground/90">
          {post.content}
        </div>
      </article>
    </Section>
  );
};

export default BlogPost;
