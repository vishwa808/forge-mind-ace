import { useEffect, useMemo, useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import { LaserCard } from "@/components/fx/LaserCard";
import { Reveal } from "@/components/fx/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/components/ui/sonner";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Flame,
  Library,
  Mail,
  Sparkles,
  Code2,
  Cpu,
  GraduationCap,
  Megaphone,
  Layers,
  type LucideIcon,
} from "lucide-react";

type CategoryKey =
  | "Web Development"
  | "AI"
  | "Workshops"
  | "Company News"
  | "All";

const CATEGORY_META: Record<
  Exclude<CategoryKey, "All">,
  { icon: LucideIcon; hue: string; glyph: string }
> = {
  "Web Development": { icon: Code2, hue: "210", glyph: "</>" },
  AI: { icon: Cpu, hue: "280", glyph: "AI" },
  Workshops: { icon: GraduationCap, hue: "150", glyph: "WS" },
  "Company News": { icon: Megaphone, hue: "20", glyph: "A²" },
};

const ALL_META = { icon: Layers };

const resolveCategory = (tag?: string): Exclude<CategoryKey, "All"> => {
  if (tag && tag in CATEGORY_META) return tag as Exclude<CategoryKey, "All">;
  return "Web Development";
};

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

const FALLBACK_FEATURED: Post = {
  id: "featured-fallback",
  slug: "scalable-web-architecture-2026",
  title: "Why Scalable Web Architecture is Crucial in 2026",
  excerpt:
    "Distributed systems, edge runtimes, and AI-native pipelines are redefining what 'production-ready' means. A field guide for CTOs and founding engineers.",
  cover_image_url: null,
  author_name: "A Square Engineering",
  tags: ["Web Development"],
  published_at: new Date().toISOString(),
  created_at: new Date().toISOString(),
};

const FALLBACK_POSTS: Post[] = [
  {
    id: "f1",
    slug: "ai-workshops-2026",
    title: "Inside the A Square AI Workshop: Shipping LLM Products in 14 Days",
    excerpt: "How our intensive bootcamp moves engineers from prompt prototypes to production-grade AI features.",
    cover_image_url: null,
    author_name: "A Square Academy",
    tags: ["AI"],
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
  },
  {
    id: "f2",
    slug: "tech-training-roadmap",
    title: "A 2026 Roadmap for Modern Tech Training Programs",
    excerpt: "From microservices to MLOps — the curriculum that turns junior engineers into senior contributors.",
    cover_image_url: null,
    author_name: "A Square Academy",
    tags: ["Workshops"],
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
  },
  {
    id: "f3",
    slug: "company-news-fellowship",
    title: "Announcing the A Square Fellowship: Cohort 04",
    excerpt: "Twelve new fellows. Six countries. One mission — build the operating system for elite engineering teams.",
    cover_image_url: null,
    author_name: "A Square HQ",
    tags: ["Company News"],
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
  },
  {
    id: "f4",
    slug: "edge-runtimes-deep-dive",
    title: "Edge Runtimes: A Pragmatic Deep Dive",
    excerpt: "When the edge actually wins — and when it quietly becomes a latency tax. Benchmarks and decision frameworks.",
    cover_image_url: null,
    author_name: "Platform Team",
    tags: ["Web Development"],
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
  },
  {
    id: "f5",
    slug: "evals-for-ai-products",
    title: "Evals First: The Discipline Behind Reliable AI Products",
    excerpt: "Why every serious AI team is investing in evaluation pipelines before model selection.",
    cover_image_url: null,
    author_name: "AI Lab",
    tags: ["AI"],
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
  },
  {
    id: "f6",
    slug: "engineering-culture-letters",
    title: "Engineering Culture Letters: Vol. I",
    excerpt: "Notes from the field on hiring, code review, and the quiet rituals of high-trust teams.",
    cover_image_url: null,
    author_name: "A Square HQ",
    tags: ["Company News"],
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
  },
];

const PostThumb = ({ post, className = "" }: { post: Post; className?: string }) => {
  if (post.cover_image_url) {
    return (
      <img
        src={post.cover_image_url}
        alt={post.title}
        loading="lazy"
        className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] ${className}`}
      />
    );
  }
  const category = resolveCategory(post.tags[0]);
  const meta = CATEGORY_META[category];
  const Icon = meta.icon;
  const hue = meta.hue;
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-surface-elevated ${className}`}
      style={{ ["--cat-hue" as string]: hue }}
      aria-hidden
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--cat-hue)_85%_55%/0.28),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_90%,hsl(var(--primary)/0.22),transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_0,transparent_48%,hsl(var(--cat-hue)_85%_60%/0.18)_50%,transparent_52%)]" />
      <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(hsl(var(--cat-hue)_80%_60%/0.45)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--cat-hue)_80%_60%/0.45)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="relative flex h-20 w-20 items-center justify-center rounded-2xl border backdrop-blur-sm transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-3"
          style={{
            borderColor: `hsl(${hue} 85% 60% / 0.45)`,
            background: `linear-gradient(135deg, hsl(${hue} 85% 55% / 0.18), hsl(${hue} 85% 35% / 0.08))`,
            boxShadow: `0 10px 40px -10px hsl(${hue} 85% 55% / 0.5)`,
          }}
        >
          <Icon
            className="h-9 w-9"
            style={{ color: `hsl(${hue} 90% 70%)` }}
            strokeWidth={1.5}
          />
        </div>
      </div>
      <div
        className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.32em]"
        style={{ color: `hsl(${hue} 85% 70% / 0.85)` }}
      >
        {meta.glyph} // {category}
      </div>
    </div>
  );
};

const Blog = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("All");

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

  const { featured, rest, categoryCounts } = useMemo(() => {
    const list = posts.length > 0 ? posts : [FALLBACK_FEATURED, ...FALLBACK_POSTS];
    const featured = list[0];
    const restAll = list.slice(1);
    const counts: Record<string, number> = { All: restAll.length };
    for (const p of restAll) {
      const c = resolveCategory(p.tags[0]);
      counts[c] = (counts[c] ?? 0) + 1;
    }
    const rest =
      activeCategory === "All"
        ? restAll
        : restAll.filter((p) => resolveCategory(p.tags[0]) === activeCategory);
    return { featured, rest, categoryCounts: counts };
  }, [posts, activeCategory]);

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribing(true);
    try {
      await supabase.from("contact_submissions").insert({
        name: "Newsletter Subscriber",
        email,
        message: "Newsletter subscription from Blog page",
        inquiry_type: "other",
      });
      toast.success("You're in. Welcome to the network.");
      setEmail("");
    } catch {
      toast.error("Could not subscribe. Try again shortly.");
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <div className="relative">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,hsl(var(--primary)/0.28),transparent_70%)] blur-2xl" />
          <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(hsl(var(--primary)/0.5)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--primary)/0.5)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        </div>
        <div className="container-page relative py-24 sm:py-32 text-center">
          <Reveal mode="split">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.32em] text-primary">
              <Sparkles className="h-3 w-3" /> Blog & Insights
            </p>
          </Reveal>
          <Reveal mode="unfold" delay={0.1}>
            <h1 className="mx-auto max-w-4xl text-4xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
              Insights & <span className="gradient-text">Engineering.</span>
            </h1>
          </Reveal>
          <Reveal mode="rise" delay={0.25}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Explore the latest in scalable web architecture, AI workshops, and tech training — written by the engineers shipping it.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FEATURED */}
      <section className="container-page py-16 sm:py-20">
        <Reveal mode="rise">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.32em] text-primary">
                <Flame className="h-3 w-3" /> Featured
              </p>
              <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Latest from the lab</h2>
            </div>
            <div className="hidden h-px flex-1 ml-8 bg-gradient-to-r from-primary/40 to-transparent sm:block" />
          </div>
        </Reveal>

        <Reveal mode="rise" delay={0.1}>
          <Link to={`/blog/${featured.slug}`} className="group block">
            <LaserCard className="grid gap-0 !p-0 lg:grid-cols-2">
              <div className="aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[420px]">
                <PostThumb post={featured} />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-14">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-primary">
                    {featured.tags[0] ?? "Web Development"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(featured.published_at ?? featured.created_at).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold leading-tight sm:text-4xl">
                  {featured.title}
                </h3>
                {featured.excerpt && (
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                    {featured.excerpt}
                  </p>
                )}
                <div className="mt-8">
                  <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.22em] text-primary transition-transform duration-300 ease-out will-change-transform group-hover:scale-[1.04]">
                    Read Article <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </LaserCard>
          </Link>
        </Reveal>
      </section>

      {/* GRID */}
      <section className="container-page pb-20">
        <Reveal mode="rise">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.32em] text-primary">
                <Library className="h-3 w-3" /> Archive
              </p>
              <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">All articles</h2>
            </div>
            <div className="hidden h-px flex-1 ml-8 bg-gradient-to-r from-primary/40 to-transparent sm:block" />
          </div>
        </Reveal>

        {/* Category filter */}
        <Reveal mode="rise" delay={0.05}>
          <div className="mb-8 flex flex-wrap gap-2">
            {(["All", ...Object.keys(CATEGORY_META)] as CategoryKey[]).map((cat) => {
              const Icon = cat === "All" ? ALL_META.icon : CATEGORY_META[cat as Exclude<CategoryKey, "All">].icon;
              const hue = cat === "All" ? null : CATEGORY_META[cat as Exclude<CategoryKey, "All">].hue;
              const isActive = activeCategory === cat;
              const count = categoryCounts[cat] ?? 0;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`group/chip inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] transition-all duration-300 ease-out will-change-transform hover:-translate-y-0.5 ${
                    isActive
                      ? "border-primary bg-primary/15 text-primary shadow-[0_10px_30px_-15px_hsl(var(--primary)/0.6)]"
                      : "border-border/60 bg-surface-elevated/40 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                  style={
                    isActive && hue
                      ? {
                          borderColor: `hsl(${hue} 85% 60% / 0.6)`,
                          background: `hsl(${hue} 85% 55% / 0.15)`,
                          color: `hsl(${hue} 90% 75%)`,
                          boxShadow: `0 10px 30px -15px hsl(${hue} 85% 55% / 0.6)`,
                        }
                      : undefined
                  }
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{cat}</span>
                  <span className="rounded-full bg-foreground/10 px-1.5 py-0.5 text-[9px] tracking-normal">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {loading ? (
          <p className="text-center text-muted-foreground">Loading…</p>
        ) : rest.length === 0 ? (
          <p className="text-center text-muted-foreground">No articles in this category yet.</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.id} mode="rise" delay={Math.min(i, 5) * 0.05}>
                <Link to={`/blog/${p.slug}`} className="group block h-full">
                  <article className="glass relative flex h-full flex-col overflow-hidden border border-border/50 transition-all duration-300 ease-out will-change-transform hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_20px_60px_-30px_hsl(var(--primary)/0.5)]">
                    <div className="aspect-video w-full overflow-hidden">
                      <PostThumb post={p} />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap gap-1.5">
                        {p.tags.slice(0, 2).map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-primary/30 bg-primary/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight transition-colors duration-300 group-hover:text-primary">
                        {p.title}
                      </h3>
                      {p.excerpt && (
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                          {p.excerpt}
                        </p>
                      )}
                      <div className="mt-auto flex items-center justify-between pt-5 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {new Date(p.published_at ?? p.created_at).toLocaleDateString()}
                        </span>
                        <span className="inline-flex items-center gap-1 text-primary transition-transform duration-300 group-hover:translate-x-0.5">
                          Read <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* NEWSLETTER */}
      <section className="container-page pb-24">
        <Reveal mode="rise">
          <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-surface-elevated via-background to-surface px-6 py-12 sm:px-12 sm:py-16">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,hsl(var(--primary)/0.35),transparent_70%)] blur-2xl" />
              <div className="absolute -left-20 -bottom-20 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,hsl(var(--primary)/0.18),transparent_70%)] blur-2xl" />
            </div>
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.32em] text-primary">
                  <Mail className="h-3 w-3" /> Newsletter
                </p>
                <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
                  Join our network of <span className="gradient-text">1,200+ engineers</span> and startup founders.
                </h2>
                <p className="mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">
                  Monthly dispatches on architecture patterns, AI tooling, and the playbooks behind our cohorts. No fluff.
                </p>
              </div>
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3 sm:flex-row">
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="h-12 flex-1 bg-background/60 text-base"
                />
                <Button
                  type="submit"
                  disabled={subscribing}
                  className="h-12 px-6 text-sm font-semibold uppercase tracking-[0.22em] transition-transform duration-300 ease-out will-change-transform hover:scale-[1.04]"
                >
                  {subscribing ? "Subscribing…" : "Subscribe"}
                </Button>
              </form>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default Blog;
