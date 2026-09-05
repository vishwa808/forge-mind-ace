import { defineHandler, createError } from "nitro";
import { readBody } from "nitro/h3";
import { sendNotificationEmail } from "~~/server/utils/email";

/** Canonical constant — never accept this from the client. */
const NOTIFICATION_EMAIL = "asquareinnovationsinfo@gmail.com";

const schema = {
  name: { type: "string", required: true, minLength: 1, maxLength: 200 },
  email: { type: "string", required: true },
  phone: { type: "string", required: false },
  inquiry_type: { type: "string", required: true },
  message: { type: "string", required: true, minLength: 10, maxLength: 5000 },
  website: { type: "string", required: false },
};

function isValidEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function isValidEnum(v: string, allowed: readonly string[]): boolean {
  return allowed.includes(v);
}

export default defineHandler(async (event) => {
  const body = await readBody<Record<string, unknown>>(event);

  // ── 1. Validate ──────────────────────────────────────────────────────────────
  if (!body || typeof body !== "object") {
    throw createError({ statusCode: 400, statusMessage: "Invalid request body" });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const phone = body.phone != null ? String(body.phone).trim() : null;
  const inquiry_type = String(body.inquiry_type ?? "").trim();
  const message = String(body.message ?? "").trim();
  const website = body.website != null ? String(body.website) : "";

  if (!name || name.length > 200)
    throw createError({ statusCode: 400, statusMessage: "Invalid name" });
  if (!isValidEmail(email) || email.length > 320)
    throw createError({ statusCode: 400, statusMessage: "Invalid email" });
  if (!isValidEnum(inquiry_type, ["corporate", "student", "other"]))
    throw createError({ statusCode: 400, statusMessage: "Invalid inquiry_type" });
  if (message.length < 10 || message.length > 5000)
    throw createError({ statusCode: 400, statusMessage: "Message too short or too long" });

  // Honeypot — must be empty string (or absent) to be accepted.
  // Bots typically fill it in.
  if (website && website.length > 0) {
    // Silently accept but do not process (appears as a bot submission).
    // Return success so bots don't know they were caught.
    return { ok: true, bot: true };
  }

  // ── 2. Store in Supabase ────────────────────────────────────────────────────
  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY) {
    const { createClient } = await import("@supabase/supabase-js");
    const sb = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { error: dbError } = await sb
      .from("contact_submissions")
      .insert({
        name,
        email,
        phone: phone || null,
        inquiry_type,
        message,
        status: "pending",
      });

    if (dbError) {
      console.error("[contact] Supabase insert error:", dbError);
      // Non-fatal: still send the notification email.
    }
  }

  // ── 3. Send notification email (fire-and-forget with logging) ───────────────
  const ip =
    event.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    event.headers.get("cf-connecting-ip") ??
    "unknown";

  const userAgent = event.headers.get("user-agent") ?? "unknown";

  sendNotificationEmail({
    to: NOTIFICATION_EMAIL,
    subject: `[Website] ${inquiry_type === "corporate" ? "Corporate" : inquiry_type === "student" ? "Student" : "General"} inquiry from ${name}`,
    title: "New contact inquiry",
    fields: [
      { label: "Name", value: name },
      { label: "Email", value: email },
      { label: "Phone", value: phone ?? "" },
      { label: "Inquiry type", value: inquiry_type.charAt(0).toUpperCase() + inquiry_type.slice(1) },
      { label: "Message", value: message },
    ],
    meta: [
      { label: "Source", value: "Website contact form" },
      { label: "Notification sent to", value: NOTIFICATION_EMAIL },
      { label: "IP", value: ip },
      { label: "User agent", value: userAgent.slice(0, 120) },
    ],
  }).catch((err: unknown) => console.error("[contact] Email send error:", err));

  return { ok: true };
});
