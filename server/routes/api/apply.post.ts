import { defineHandler, getRequestIP } from "nitro";
import { readBody, createError } from "nitro/h3";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

// Known program types from the application content
const VALID_PROGRAM_TYPES = ["internship", "course", "ambassador"] as const;
type ProgramType = (typeof VALID_PROGRAM_TYPES)[number];

// Known program names mapped to their types
const PROGRAM_ALLOWLIST = {
  internship: ["Elite Internship Program"],
  course: ["Full-Stack Mastery Track"],
  ambassador: ["A Square Ambassador Program"],
} as const;

// Known program names
type ProgramName = (typeof PROGRAM_ALLOWLIST)[keyof typeof PROGRAM_ALLOWLIST][number];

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
  })
  .refine(
    (data) => {
      // program_name must be valid for the given program_type
      const allowed = PROGRAM_ALLOWLIST[data.program_type as keyof typeof PROGRAM_ALLOWLIST];
      return allowed ? allowed.includes(data.program_name) : false;
    },
    { message: "Invalid program name for selected program type", path: ["program_name"] }
  )
  .strict(); // Reject any unknown fields

export default defineHandler(async (event) => {
  try {
    const body = await readBody(event);

    // Validate form data strictly - rejects unknown fields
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

    // Get client IP for rate limiting context (already enforced by middleware)
    const ip = getRequestIP(event, { xForwardedFor: true }) || "unknown";

    // Use service role key for bypassing RLS on public application form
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

    return {
      success: true,
      message: "Application submitted successfully",
    };
  } catch (error) {
    if (error.statusCode) {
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