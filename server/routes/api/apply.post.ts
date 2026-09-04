import { defineHandler, createError } from "nitro";
import { readBody } from "nitro/h3";
import { sendNotificationEmail, NOTIFY_TO } from "nitro/utils/email";

/** Canonical constant — never accept this from the client. */
const NOTIFICATION_EMAIL = NOTIFY_TO;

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

  const program_type = String(body.program_type ?? "").trim();
  const program_name = String(body.program_name ?? "").trim();
  const full_name = String(body.full_name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const phone = body.phone != null ? String(body.phone).trim() : null;
  const education = body.education != null ? String(body.education).trim() : null;
  const experience = body.experience != null ? String(body.experience).trim() : null;
  const motivation = String(body.motivation ?? "").trim();
  const website = body.website != null ? String(body.website) : "";

  if (!isValidEnum(program_type, ["internship", "course", "ambassador"]))
    throw createError({ statusCode: 400, statusMessage: "Invalid program_type" });
  if (!full_name || full_name.length > 200)
    throw createError({ statusCode: 400, statusMessage: "Invalid full_name" });
  if (!isValidEmail(email) || email.length > 320)
    throw createError({ statusCode: 400, statusMessage: "Invalid email" });
  if (motivation.length < 10 || motivation.length > 5000)
    throw createError({ statusCode: 400, statusMessage: "Motivation too short or too long" });

  // Honeypot
  if (website && website.length > 0) {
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
      .from("program_applications")
      .insert({
        program_type,
        program_name,
        full_name,
        email,
        phone: phone || null,
        education: education || null,
        experience: experience || null,
        motivation,
        status: "pending",
      });

    if (dbError) {
      console.error("[apply] Supabase insert error:", dbError);
      // Non-fatal: still send the notification email.
    }
  }

  // ── 3. Send notification email ───────────────────────────────────────────────
  const ip =
    event.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    event.headers.get("cf-connecting-ip") ??
    "unknown";

  const userAgent = event.headers.get("user-agent") ?? "unknown";

  const programTypeLabel =
    program_type === "ambassador"
      ? "Ambassador Program"
      : program_type === "course"
        ? "Course Enrollment"
        : "Elite Internship Program";

  sendNotificationEmail({
    subject: `[Website] New application: ${full_name} — ${programTypeLabel}`,
    title: "New program application",
    fields: [
      { label: "Applicant name", value: full_name },
      { label: "Email", value: email },
      { label: "Phone", value: phone ?? "" },
      { label: "Program type", value: programTypeLabel },
      { label: "Program name", value: program_name },
      { label: "Education", value: education ?? "" },
      { label: "Experience / Projects", value: experience ?? "" },
      { label: "Motivation", value: motivation },
    ],
    meta: [
      { label: "Source", value: "Website application form" },
      { label: "Notification sent to", value: NOTIFICATION_EMAIL },
      { label: "IP", value: ip },
      { label: "User agent", value: userAgent.slice(0, 120) },
    ],
  }).catch((err) => console.error("[apply] Email send error:", err));

  return { ok: true };
});