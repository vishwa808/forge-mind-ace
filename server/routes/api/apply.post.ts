import { defineHandler, getRequestIP } from "nitro";
import { readBody, createError } from "nitro/h3";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { verifyTurnstile } from "../lib/captcha";
import { enforceRateLimit } from "../../middleware/rate-limit";
import { sendJobApplicationEmail } from "../lib/email";
import { validateOrigin, setOriginVaryHeader } from "../lib/csrf";

// Known program types from the application content
const VALID_PROGRAM_TYPES = ["internship", "course", "ambassador"] as const;
type ProgramType = (typeof VALID_PROGRAM_TYPES)[number];

// Known program names mapped to their types
const PROGRAM_ALLOWLIST = {
  internship: ["Elite Internship Program"],
  course: ["Full-Stack Mastery Track"],
  ambassador: ["A Square Ambassador Program"],
} as const;

const HONEYPOT_FIELD = "website";

// Validation schema with strict mode to reject unknown fields
const applicationSchema = z
  .object({
    full_name: z.string().trim().min(1, "Full name is required").max(200),
    email: z.string().trim().email("Valid email required").max(320),
    phone: z.string().trim().max(40).optional().or(z.literal("")),
    education: z.string().trim().max(500).optional().or(z.literal("")),
    experience: z.string().trim().max(2000).optional().or(z.literal("")),
    motivation: z.string().trim().min(10, "Tell us a bit more (min 10 chars)").max(5000),
    program_type: z.enum(VALID_PROGRAM_TYPES),
    program_name: z
      .string()
      .trim()
      .min(1, "Program name is required")
      .max(200),
    // Honeypot field - must be empty
    [HONEYPOT_FIELD]: z.string().optional(),
    // Optional Turnstile token from client
    "cf-turnstile-response": z.string().optional(),
    "turnstile-token": z.string().optional(),
    "__cf_challenge": z.string().optional(),
  })
  .strict() // Reject any unknown fields
  .refine(
    (data) => {
      // Honeypot must be empty/undefined
      const hp = (data as Record<string, unknown>)[HONEYPOT_FIELD];
      if (typeof hp === "string" && hp.length > 0) return false;
      return true;
    },
    { message: "Spam protection failed", path: [HONEYPOT_FIELD] }
  )
  .refine(
    (data) => {
      // program_name must be valid for the given program_type
      const allowed =
        PROGRAM_ALLOWLIST[data.program_type as keyof typeof PROGRAM_ALLOWLIST];
      return allowed ? allowed.includes(data.program_name as never) : false;
    },
    { message: "Invalid program name for selected program type", path: ["program_name"] }
  );

export default defineHandler(async (event) => {
  // CSRF guard: reject cross-origin requests from untrusted origins
  const originError = validateOrigin(event);
  if (originError) throw originError;
  setOriginVaryHeader(event);

  try {
    // Enforce per-IP rate limit: 5 submissions / 10 minutes
    enforceRateLimit(event, {
      max: 5,
      windowMs: 10 * 60_000,
      message: "Too many applications. Please wait before trying again.",
      prefix: "/api/apply",
    });

    const body = await readBody(event);

    // Validate form data strictly - rejects unknown fields and honeypot
    const parsed = applicationSchema.safeParse(body);
    if (!parsed.success) {
      throw createError({
        statusCode: 400,
        statusMessage: "Invalid form submission",
      });
    }

    const {
      full_name,
      email,
      phone,
      education,
      experience,
      motivation,
      program_type,
      program_name,
    } = parsed.data;

    // Verify Turnstile CAPTCHA token (skipped if TURNSTILE_SECRET_KEY is not configured)
    const turnstileToken =
      (body as Record<string, unknown>)["cf-turnstile-response"] ||
      (body as Record<string, unknown>)["turnstile-token"] ||
      (body as Record<string, unknown>)["__cf_challenge"] ||
      undefined;
    const captchaValid = await verifyTurnstile(turnstileToken as string | undefined);
    if (!captchaValid) {
      throw createError({
        statusCode: 400,
        statusMessage: "Invalid form submission",
      });
    }

    // Get client IP for logging context (no PII in logs)
    const ip = getRequestIP(event, { xForwardedFor: true }) || "unknown";

    // Use service role key for inserting into program_applications.
    // The service-role key remains server-side only; it is never sent to the client.
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseServiceRoleKey) {
      // Safe server-side logging - no PII
      console.error("Application form: server configuration missing");
      throw createError({
        statusCode: 500,
        statusMessage: "Server configuration error",
      });
    }

    // Create Supabase client with service role for bypassing RLS
    const supabase = createClient(supabaseUrl, supabaseServiceRoleKey);

    // Insert program application - only allowed fields, no id/created_at/admin_notes
    const { error } = await supabase
      .from("program_applications")
      .insert([
        {
          full_name,
          email,
          phone: phone || null,
          education: education || null,
          experience: experience || null,
          motivation,
          program_type,
          program_name,
        },
      ]);

    if (error) {
      // Safe server-side logging - no PII in error messages
      console.error("Application form submission failed");
      throw createError({
        statusCode: 500,
        statusMessage: "Failed to submit application",
      });
    }

    // Send notification email — failures are logged but never block the response.
    // The DB record above is the source of truth; an email outage must not
    // cause the user's submission to be reported as failed.
    await sendJobApplicationEmail({
      full_name,
      email,
      phone: phone || null,
      education: education || null,
      experience: experience || null,
      motivation,
      program_type,
      program_name,
    });

    return {
      success: true,
      message: "Application submitted successfully",
    };
  } catch (error: any) {
    if (error?.statusCode) {
      // Re-throw Nitro errors as-is
      throw error;
    }
    // Generic error - never expose internal details
    console.error("Application form processing error");
    throw createError({
      statusCode: 500,
      statusMessage: "Internal server error",
    });
  }
});
