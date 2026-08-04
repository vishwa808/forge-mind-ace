import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Section } from "@/components/Section";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { site, buildWhatsAppLink } from "@/lib/site";
import { Socials } from "@/components/Socials";
import { SEO } from "@/components/SEO";
import {
  ShieldCheck,
  Lock,
  Github,
  Mail,
  AlertCircle,
  RefreshCw,
  KeyRound,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";

const schema = z.object({
  email: z.string().trim().email("Valid email required").max(320),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72, "Password must not exceed 72 characters"),
});

const Auth = () => {
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
    const [email, setEmail] = useState("");
    const passwordRef = useRef<HTMLInputElement>(null);
    const [busy, setBusy] = useState(false);
  const [resending, setResending] = useState(false);
  const [unconfirmedEmail, setUnconfirmedEmail] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // -------------------------------------------------------------------------
  // 1️⃣  Show any Supabase‑generated error messages (e.g. “email not confirmed”)
  // -------------------------------------------------------------------------
  useEffect(() => {
    const errorDesc = searchParams.get("error_description");
    if (errorDesc) {
      toast.error(decodeURIComponent(errorDesc));
    }

    // If a session already exists, redirect to the admin area
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate("/admin", { replace: true });
    });
  }, [navigate, searchParams]);

  // -------------------------------------------------------------------------
  // 2️⃣  Resend verification email
  // -------------------------------------------------------------------------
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
      options: { emailRedirectTo: `${window.location.origin}/admin` },
    });
    setResending(false);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success(`Verification email sent to ${targetEmail}! Check inbox & spam folder.`);
    }
  };

  // -------------------------------------------------------------------------
  // 3️⃣  Handle forgot‑password flow
  // -------------------------------------------------------------------------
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

  // -------------------------------------------------------------------------
  // 4️⃣  Main sign‑in / sign‑up submission
  // -------------------------------------------------------------------------
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUnconfirmedEmail(false);

    // ----- Forgot password -------------------------------------------------
    if (mode === "forgot") {
      return handleForgotPassword(e);
    }

    // ----- Validation -------------------------------------------------------
    const password = passwordRef.current?.value ?? "";
    const parsed = schema.safeParse({ email, password });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }

    setBusy(true);

    // ----- Sign‑in ---------------------------------------------------------
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (passwordRef.current) passwordRef.current.value = "";
      setBusy(false);

      if (error) {
        // Supabase returns a specific error when the email is not confirmed.
        if (error.message.toLowerCase().includes("email not confirmed")) {
          setUnconfirmedEmail(true);
          toast.error(
            "Email not verified yet. Confirm in Supabase Dashboard or click “Resend Verification Email” below."
          );
        } else {
          toast.error(error.message);
        }
        return;
      }

      toast.success("Signed in successfully");
      navigate("/admin");
    }

    // ----- Sign‑up ---------------------------------------------------------
    else {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: { emailRedirectTo: `${window.location.origin}/admin` },
      });
      setBusy(false);

      // Clear the password from the DOM ref to minimize exposure in memory
      if (passwordRef.current) passwordRef.current.value = "";

      if (error) {
        toast.error(error.message);
        return;
      }

      if (data.session) {
        toast.success("Account created and signed in!");
        navigate("/admin");
      } else {
        // User was created but not yet confirmed – show manual confirmation path.
        setUnconfirmedEmail(true);
        toast.success(
          "Account created! A verification email has been sent. " +
            "You can also confirm the email manually via the Supabase Dashboard."
        );
      }
    }
  };

  // -------------------------------------------------------------------------
  // 5️⃣  OAuth providers (Google / GitHub)
  // -------------------------------------------------------------------------
  const handleOAuth = async (provider: "google" | "github") => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: `${window.location.origin}/admin` },
      });
      if (error) {
        toast.error(
          `${provider} OAuth error: ${error.message}. Ensure ${provider} provider is enabled in Supabase Dashboard.`
        );
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to initiate OAuth login");
    }
  };

  // -------------------------------------------------------------------------
  // 6️⃣  Render
  // -------------------------------------------------------------------------
  return (
    <Section
      eyebrow="Secure Portal"
      title="Enterprise Sign‑In"
      description="Restricted authentication endpoint for A Square Innovations administrators & team members."
    >
      <div className="mx-auto max-w-md glow-card space-y-6 p-6 sm:p-8">
        {/* ---- Confirmation notice for unconfirmed email ---- */}
        {unconfirmedEmail && (
          <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 text-xs text-amber-200 space-y-3">
            <div className="flex items-center gap-2 font-semibold text-amber-400">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>Email Not Confirmed Yet</span>
            </div>

            <p className="text-amber-100/90 leading-relaxed">
              To log in immediately as Admin:
            </p>

            <ol className="list-decimal list-inside space-y-1 text-[11px] text-amber-200/90">
              <li>Open your <strong>Supabase Dashboard</strong></li>
              <li>Go to <strong>Authentication → Users</strong></li>
              <li>Find <strong>{email || "your email"}</strong></li>
              <li>Click <strong>...</strong> and select <strong>Confirm Email</strong></li>
            </ol>

            <div className="pt-1 flex flex-col gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={resending}
                onClick={handleResendVerification}
                className="w-full text-xs border-amber-500/40 text-amber-300 hover:bg-amber-500/20"
              >
                <RefreshCw className={`mr-1.5 h-3.5 w-3.5 ${resending ? "animate-spin" : ""}`} />
                {resending ? "Resending Email…" : "Resend Verification Email"}
              </Button>

              <a
                href="https://supabase.com/dashboard"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 text-[11px] text-primary hover:underline font-medium pt-1"
              >
                Open Supabase Dashboard <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        )}

        {/* ---- OAuth & SSO buttons ---- */}
        {mode !== "forgot" && (
          <div className="flex items-center gap-2 border-b border-border/60 pb-4 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>ISO 27001 & SOC 2 Encrypted Channel</span>
          </div>
        )}

        {mode !== "forgot" && (
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
            <div className="relative flex justify-center text-[10px] uppercase">{/* placeholder */}</div>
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
                ref={passwordRef}
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                required
              />
            </div>
          )}

          <Button type="submit" disabled={busy} className="w-full cta-glow bg-primary text-primary-foreground hover:bg-primary/90">
            {mode === "forgot"
              ? <KeyRound className="mr-1.5 h-3.5 w-3.5" />
              : mode === "signin"
              ? "Sign In"
              : mode === "signup"
              ? "Register Account"
              : "Send Reset Link"}
          </Button>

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
                {mode === "signin"
                  ? "No account? Create one"
                  : "Have an account? Sign in"}
              </button>
            )}
          </div>
        </form>
      </div>
    </Section>
  );
};

export default Auth;