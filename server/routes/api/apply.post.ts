import { defineHandler } from "nitro";
import { readBody, createError } from "nitro/h3";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

// Validation schema for program application
const applicationSchema = z.object({
  full_name: z.string().trim().min(1, "Full name is required").max(200),
  email: z.string().trim().email("Valid email required").max(320),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  education: z.string().trim().max(500).optional().or(z.literal("")),
  experience: z.string().trim().max(2000).optional().or(z.literal("")),
  motivation: z.string().trim().min(10, "Tell us a bit more (min 10 chars)").max(5000),
  program_type: z.string().min(1, "Program type is required").max(100),
  program_name: z.string().min(1, "Program name is required").max(200),
});

export default defineHandler(async (event) => {
  try {
    const body = await readBody(event);

    // Validate form data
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

    // Insert program application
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
      console.error("Application insert error:", error);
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
      throw error;
    }
    console.error("Application form error:", error);
    throw createError({
      statusCode: 500,
      statusMessage: "Internal server error",
    });
  }
});