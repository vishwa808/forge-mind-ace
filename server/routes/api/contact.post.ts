import { defineHandler } from "nitro";
import { readBody, createError } from "nitro/h3";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

// Validation schema for contact form
const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(200),
  email: z.string().trim().email("Valid email required").max(320),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  inquiry_type: z.enum(["corporate", "student", "other"]),
  message: z.string().trim().min(10, "Tell us a bit more (min 10 chars)").max(5000),
  // Honeypot field - must be empty for valid submission
  website: z.string().optional().refine((val) => val === "" || val === undefined, {
    message: "Spam protection failed",
  }),
});

export default defineHandler(async (event) => {
  try {
    const body = await readBody(event);

    // Validate form data including honeypot
    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      // Don't reveal whether it was honeypot or validation error
      throw createError({
        statusCode: 400,
        statusMessage: "Invalid form submission",
      });
    }

    const { name, email, phone, inquiry_type, message } = parsed.data;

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

    // Insert contact submission
    const { error } = await supabase
      .from("contact_submissions")
      .insert([
        {
          name,
          email,
          phone: phone || null,
          inquiry_type,
          message,
          status: "new", // Default status
        },
      ]);

    if (error) {
      console.error("Contact form insert error:", error);
      throw createError({
        statusCode: 500,
        statusMessage: "Failed to submit contact form",
      });
    }

    return {
      success: true,
      message: "Contact form submitted successfully",
    };
  } catch (error) {
    if (error.statusCode) {
      // Re-throw Nitro errors as-is
      throw error;
    }
    console.error("Contact form error:", error);
    throw createError({
      statusCode: 500,
      statusMessage: "Internal server error",
    });
  }
});