import { defineHandler, getRequestIP } from "nitro";
import { readBody, createError } from "nitro/h3";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { verifyTurnstile } from "../lib/captcha";
import { sendContactFormEmail } from "../lib/email";
import { validateOrigin, setOriginVaryHeader } from "../lib/csrf";

// Known inquiry types for the contact form
const VALID_INQUIRY_TYPES = ["corporate", "student", "other"] as const;
type InquiryType = (typeof VALID_INQUIRY_TYPES)[number];

// Honeypot field name - must match the hidden field name in the form
const HONEYPOT_FIELD = "website";

// Validation schema with strict mode to reject unknown fields
const contactFormSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required").max(200),
    email: z.string().trim().email("Valid email required").max(320),
    phone: z.string().trim().max(40).optional().or(z.literal("")),
    inquiry_type: z.enum(VALID_INQUIRY_TYPES),
    message: z.string().trim().min(10, "Tell us a bit more (min 10 chars)").max(5000),
    // Honeypot field - must be empty for valid submission
    [HONEYPOT_FIELD]: z.string().optional().refine((val) => !val || val === "", {
      message: "Spam protection failed",
    }),
    // Turnstile token from client
    "cf-turnstile-response": z.string().optional(),
    "turnstile-token": z.string().optional(),
    "__cf_challenge": z.string().optional(),
  })
  .strict(); // Reject any unknown fields

export default defineHandler(async (event) => {
  // CSRF guard: reject cross-origin requests from untrusted origins
  const originError = validateOrigin(event);
  if (originError) throw originError;
  setOriginVaryHeader(event);

  try {
    const body = await readBody(event);

    // Validate form data strictly - rejects unknown fields
    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      throw createError({
        statusCode: 400,
        statusMessage: "Invalid form submission",
      });
    }

    const { name, email, phone, inquiry_type, message } = parsed.data;

    // Verify Turnstile CAPTCHA token
    const turnstileToken = body["cf-turnstile-response"] || body["turnstile-token"] || body["__cf_challenge"] || undefined;
    const captchaValid = await verifyTurnstile(turnstileToken);
    if (!captchaValid) {
      throw createError({
        statusCode: 400,
        statusMessage: "Invalid form submission",
      });
    }

    // Get client IP for rate limiting context (already enforced by middleware)
    const ip = getRequestIP(event, { xForwardedFor: true }) || "unknown";

    // Use service role key for bypassing RLS on public contact form
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseServiceRoleKey) {
      throw createError({
        statusCode: 500,
        statusMessage: "Server configuration error",
      });
    }

    // Create Supabase client with service role for bypassing RLS
    const supabase = createClient(supabaseUrl, supabaseServiceRoleKey);

    // Insert contact submission - only allowed fields, no id/created_at/status/admin_notes
    const { error } = await supabase
      .from("contact_submissions")
      .insert([
        {
          name,
          email,
          phone: phone || null,
          inquiry_type,
          message,
          status: "new",
        },
      ]);

    if (error) {
      // Safe server-side logging - no PII in error messages
      console.error("Contact form submission failed");
      throw createError({
        statusCode: 500,
        statusMessage: "Failed to submit contact form",
      });
    }

    // Send notification email — failures are logged but never block the response.
    await sendContactFormEmail({
      name,
      email,
      phone: phone || null,
      inquiry_type,
      message,
    });

    return {
      success: true,
      message: "Contact form submitted successfully",
    };
  } catch (error) {
    if (error.statusCode) {
      // Re-throw Nitro errors as-is
      throw error;
    }
    // Generic error - never expose internal details
    console.error("Contact form processing error");
    throw createError({
      statusCode: 500,
      statusMessage: "Internal server error",
    });
  }
});
