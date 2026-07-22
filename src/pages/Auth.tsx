import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Section } from "@/components/Section";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ShieldCheck, Lock, Github, Mail, AlertCircle, RefreshCw, KeyRound } from "lucide-react";

const schema = z.object({
  email: z.string().trim().email("Valid email required").max(320),
  password: z.string().min(8, "Password must be at least 8 characters").max(72),
});

const Auth = () => {
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [resending, setResending] = useState(false);
  const [unconfirmedEmail, setUnconfirmedEmail] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    // Check if redirect came with error (e.g. OAuth misconfigured)
    const errorDesc = searchParams.get("error_description");
    if (errorDesc) {
      toast.error(decodeURIComponent(errorDesc));
    }

    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate("/admin", { replace: true });
    });
  }, [navigate, searchParams]);

  const handleResendVerification = async () => {
    const targetEmail = email.trim();
    if (!targetEmail) {
      toast.error("Please enter your email address first.");
      return;
    }
    setResending(true);
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: targetEmail,
      options: {
        emailRedirectTo: `${window.location.origin}/admin`,
      },
    });
    setResending(false);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success(`Verification email sent to ${targetEmail}! Check inbox & spam folder.`);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter your email address.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/auth`,
    });
    setBusy(false);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Password reset link sent! Please check your email.");
      setMode("signin");
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUnconfirmedEmail(false);

    if (mode === "forgot") {
      return handleForgotPassword(e);
    }

    const parsed = schema.safeParse({ email, password });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }

    setBusy(true);

    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      setBusy(false);

      if (error) {
        if (error.message.toLowerCase().includes("email not confirmed")) {
          setUnconfirmedEmail(true);
          toast.error("Email not verified yet. Click 'Resend Verification' below.");
        } else {
          toast.error(error.message);
        }
        return;
      }

      toast.success("Signed in successfully");
      navigate("/admin");
    } else {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: { emailRedirectTo: `${window.location.origin}/admin` },
      });
      setBusy(false);

      if (error) {
        toast.error(error.message);
        return;
      }

      // If user session exists immediately, email confirmation is off in Supabase
      if (data.session) {
        toast.success("Account created and signed in!");
        navigate("/admin");
      } else {
        setUnconfirmedEmail(true);
        toast.success("Account created! A verification link was sent to your email.");
      }
    }
  };

  const handleOAuth = async (provider: "google" | "github") => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: `${window.location.origin}/admin` },
      });
      if (error) {
        toast.error(`${provider} OAuth error: ${error.message}. Ensure ${provider} provider is configured in Supabase Authentication settings.`);
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to initiate OAuth login");
    }
  };

  return (
    <Section
      eyebrow="Secure Portal"
      title="Enterprise Sign-In"
      description="Restricted authentication endpoint for A Square Innovations administrators & team members."
    >
      <div className="mx-auto max-w-md glow-card space-y-6 p-6 sm:p-8">
        {/* Security Status Header */}
        <div className="flex items-center gap-2 border-b border-border/60 pb-4 text-xs text-muted-foreground">
          <ShieldCheck className="h-4 w-4 text-primary" />
          <span>ISO 27001 & SOC 2 Encrypted Channel</span>
        </div>

        {/* Notice box if email is unconfirmed */}
        {unconfirmedEmail && (
          <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 text-xs text-amber-200 space-y-2">
            <div className="flex items-center gap-2 font-semibold text-amber-400">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>Email Verification Needed</span>
            </div>
            <p>
              Check your inbox and spam folder for <strong>{email || "your email"}</strong>.
            </p>
            <p className="text-[11px] text-muted-foreground">
              <em>Note for Admin:</em> In Supabase Dashboard → <strong>Authentication → Providers → Email</strong>, you can toggle off <strong>"Confirm email"</strong> to allow instant sign-in without waiting for email delivery.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={resending}
              onClick={handleResendVerification}
              className="mt-2 w-full text-xs border-amber-500/40 text-amber-300 hover:bg-amber-500/20"
            >
              <RefreshCw className={`mr-1.5 h-3.5 w-3.5 ${resending ? "animate-spin" : ""}`} />
              {resending ? "Sending Email…" : "Resend Verification Email"}
            </Button>
          </div>
        )}

        {mode !== "forgot" && (
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Single Sign-On (SSO)</p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() => handleOAuth("google")}
                className="text-xs"
              >
                <svg className="mr-1.5 h-3.5 w-3.5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                Google
              </Button>
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() => handleOAuth("github")}
                className="text-xs"
              >
                <Github className="mr-1.5 h-3.5 w-3.5" /> GitHub
              </Button>
            </div>
            <p className="text-[10px] text-muted-foreground/70">
              * Google SSO requires Client ID configured in Supabase Dashboard → Auth → Providers.
            </p>
          </div>
        )}

        {mode !== "forgot" && (
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
            <div className="relative flex justify-center text-[10px] uppercase"><span className="bg-surface px-2 text-muted-foreground">Or password credentials</span></div>
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <Label htmlFor="email" className="text-xs">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="asquareinnovationsinfo@gmail.com"
              required
            />
          </div>

          {mode !== "forgot" && (
            <div>
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-xs">Password</Label>
                {mode === "signin" && (
                  <button
                    type="button"
                    onClick={() => setMode("forgot")}
                    className="text-[11px] text-primary hover:underline"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          )}

          <Button type="submit" disabled={busy} className="w-full cta-glow bg-primary text-primary-foreground hover:bg-primary/90">
            {mode === "forgot" ? <KeyRound className="mr-1.5 h-3.5 w-3.5" /> : <Lock className="mr-1.5 h-3.5 w-3.5" />}
            {busy
              ? "Processing…"
              : mode === "signin"
              ? "Sign In"
              : mode === "signup"
              ? "Register Account"
              : "Send Reset Link"}
          </Button>

          {mode === "signin" && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={resending}
              onClick={handleResendVerification}
              className="w-full text-xs"
            >
              <Mail className="mr-1.5 h-3.5 w-3.5 text-primary" />
              Resend Verification Email
            </Button>
          )}

          <div className="flex flex-col gap-1 text-center text-xs text-muted-foreground pt-2">
            {mode === "forgot" ? (
              <button
                type="button"
                onClick={() => setMode("signin")}
                className="hover:text-foreground underline"
              >
                Back to Sign In
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
                className="hover:text-foreground underline"
              >
                {mode === "signin" ? "No account? Create one" : "Have an account? Sign in"}
              </button>
            )}
          </div>
        </form>
      </div>
    </Section>
  );
};

export default Auth;