import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, LockKeyhole, LogIn, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { SEO } from "@/components/SEO";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/components/AuthProvider";
import { getSupabase } from "@/integrations/supabase/client";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { session, isAdmin, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && session && isAdmin) navigate("/admin", { replace: true });
  }, [isAdmin, loading, navigate, session]);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const supabase = getSupabase();
    if (!supabase) {
      toast.error("Authentication is not configured. Please contact support.");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setSubmitting(false);

    if (error) {
      toast.error(error.message.includes("Invalid login credentials") ? "Email or password is incorrect." : error.message);
      return;
    }

    const requestedPath = (location.state as { from?: string } | null)?.from;
    navigate(requestedPath === "/admin" ? "/admin" : "/admin", { replace: true });
  };

  return (
    <main className="grid min-h-screen place-items-center bg-background px-4 py-10 sm:px-6">
      <SEO title="Admin Login" description="Secure operator login for A Square Innovations." path="/login" />
      <div className="w-full max-w-md">
        <div className="mb-10 flex items-center justify-between">
          <Logo compact size="md" />
          <Link to="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Public site
          </Link>
        </div>
        <h1 className="sr-only">Operator login - A Square Innovations</h1>

        <section className="glass p-6 sm:p-10">
          <div className="flex items-start justify-between gap-6 border-b border-border pb-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-primary">Restricted access</p>
              <h1 className="mt-3 text-3xl text-foreground">Operator login</h1>
              <p className="mt-2 text-sm text-muted-foreground">Sign in to manage the company’s live hiring and inquiry pipeline.</p>
            </div>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-primary/40 bg-primary/10 text-primary" aria-hidden>
              <ShieldCheck className="h-5 w-5" />
            </span>
          </div>

          <form onSubmit={onSubmit} className="mt-8 space-y-6">
            <div>
              <Label htmlFor="admin-email" className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Email</Label>
              <input id="admin-email" className="lux-field" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </div>
            <div>
              <Label htmlFor="admin-password" className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Password</Label>
              <div className="relative">
                <input id="admin-password" className="lux-field pr-10" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
                <LockKeyhole className="pointer-events-none absolute right-0 top-3 h-4 w-4 text-muted-foreground" aria-hidden />
              </div>
            </div>
            <Button type="submit" className="h-12 w-full uppercase tracking-[0.2em]" disabled={submitting}>
              <LogIn className="h-4 w-4" />
              {submitting ? "Verifying" : "Enter control room"}
            </Button>
          </form>
        </section>
      </div>
    </main>
  );
};

export default Login;