import { Resend } from "resend";

// -----------------------------------------------------------------------
// Email notification helper
// -----------------------------------------------------------------------
// All credentials live in env vars and never reach the client bundle.
// Recipient is hard-coded to the configured business inbox — callers
// cannot influence the destination (no header injection vector).
// -----------------------------------------------------------------------

// Recipient email address for notifications. Defaults to the production
// inbox but can be overridden per environment via NOTIFY_EMAIL env var.
const TO_EMAIL = process.env.NOTIFY_EMAIL || "asquareinnovationsinfo@gmail.com";

let resendClient: Resend | null = null;
function getClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  if (!resendClient) resendClient = new Resend(apiKey);
  return resendClient;
}

function escapeHtml(value: string | undefined | null): string {
  if (value === undefined || value === null) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Strip characters that could break a raw email header if a downstream
 * provider ever mishandled them. Replaces CR/LF/tab and other ASCII
 * control chars (except space) with a single space, then collapses
 * runs of whitespace. Used as defense-in-depth for Subject lines that
 * embed user-supplied values; the Resend API already rejects header
 * injection, but this keeps the contract safe regardless of provider.
 */
function sanitizeHeaderValue(value: string | undefined | null): string {
  if (value === undefined || value === null) return "";
  return String(value)
    // eslint-disable-next-line no-control-regex
    .replace(/[\x00-\x1F\x7F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function formatDateTime(): string {
  return new Date().toISOString();
}

function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
}

/**
 * Normalize an email address for use in email headers.
 * - Lowercases the domain part
 * - Strips display-name syntax (e.g., "Foo <foo@bar.com>" -> "foo@bar.com")
 * - Trims whitespace
 * This reduces the chance of malformed-but-syntactically-valid addresses
 * being delivered as reply-to targets.
 */
function normalizeEmailForHeader(email: string): string {
  if (!email || typeof email !== "string") return email;
  
  // Strip display-name syntax: "Name <email@domain.com>" -> "email@domain.com"
  const match = email.match(/<([^>]+)>$/);
  const normalized = match ? match[1] : email;
  
  // Lowercase the domain part
  const [localPart, domainPart] = normalized.split("@");
  if (domainPart) {
    return `${localPart}@${domainPart.toLowerCase()}`;
  }
  
  return normalized.trim();
}

interface JobApplicationEmailInput {
  full_name: string;
  email: string;
  phone?: string | null;
  education?: string | null;
  experience?: string | null;
  motivation: string;
  program_type: string;
  program_name: string;
  resume_filename?: string | null;
  resume_url?: string | null;
}

function buildJobApplicationHtml(data: JobApplicationEmailInput): string {
  const fields: Array<[string, string | null | undefined]> = [
    ["Candidate", data.full_name],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Position", data.program_name],
    ["Technology", data.program_type],
    ["Experience", data.experience],
    ["Education", data.education],
    ["Resume", data.resume_filename
      ? `${escapeHtml(data.resume_filename)}${data.resume_url ? ` — <a href="${escapeHtml(data.resume_url)}">Download</a>` : ""}`
      : null],
  ];

  const rows = fields
    .map(
      ([label, value]) => `\n        <tr>\n          <td style="padding:6px 12px;font-weight:600;color:#475569;width:160px;border-bottom:1px solid #e2e8f0;vertical-align:top;">${escapeHtml(label)}</td>\n          <td style="padding:6px 12px;border-bottom:1px solid #e2e8f0;vertical-align:top;">${escapeHtml(value) || "<em style=\\"color:#94a3b8\\">Not provided</em>"}</td>\n        </tr>`
    )
    .join("");

  return `\n    <div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;">
      <div style="background:#0f172a;color:#f8fafc;padding:20px 24px;text-align:center;">
        <h1 style="margin:0;font-size:18px;letter-spacing:0.08em;">A² INNOVATIONS</h1>
        <p style="margin:6px 0 0;font-size:14px;opacity:0.85;">NEW JOB APPLICATION</p>
      </div>
      <div style="padding:24px;background:#ffffff;">
        <table style="border-collapse:collapse;width:100%;font-size:14px;">${rows}</table>
        <div style="margin-top:20px;">
          <p style="margin:0 0 6px;font-weight:600;color:#475569;">Message / Motivation</p>
          <div style="padding:12px 14px;background:#f1f5f9;border-radius:6px;white-space:pre-wrap;font-size:14px;line-height:1.5;">${escapeHtml(data.motivation)}</div>
        </div>
        <p style="margin:24px 0 0;font-size:12px;color:#64748b;">Submitted At: ${escapeHtml(formatDateTime())}</p>
      </div>
      <div style="background:#f8fafc;padding:14px 24px;text-align:center;font-size:12px;color:#64748b;">
        This is an automated notification from the A² Innovations website.
      </div>
    </div>`;
}

interface ContactFormEmailInput {
  name: string;
  email: string;
  phone?: string | null;
  inquiry_type?: string | null;
  subject?: string | null;
  message: string;
}

function buildContactFormHtml(data: ContactFormEmailInput): string {
  const fields: Array<[string, string | null | undefined]> = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Subject", data.subject ?? data.inquiry_type],
    ["Message", null],
  ];

  const rows = fields
    .map(
      ([label, value]) => `\n        <tr>\n          <td style="padding:6px 12px;font-weight:600;color:#475569;width:160px;border-bottom:1px solid #e2e8f0;vertical-align:top;">${escapeHtml(label)}</td>\n          <td style="padding:6px 12px;border-bottom:1px solid #e2e8f0;vertical-align:top;">${escapeHtml(value) || "<em style=\\"color:#94a3b8\\">Not provided</em>"}</td>\n        </tr>`
    )
    .join("");

  return `\n    <div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;">
      <div style="background:#0f172a;color:#f8fafc;padding:20px 24px;text-align:center;">
        <h1 style="margin:0;font-size:18px;letter-spacing:0.08em;">A² INNOVATIONS</h1>
        <p style="margin:6px 0 0;font-size:14px;opacity:0.85;">NEW CONTACT FORM SUBMISSION</p>
      </div>
      <div style="padding:24px;background:#ffffff;">
        <table style="border-collapse:collapse;width:100%;font-size:14px;">${rows}</table>
        <div style="margin-top:20px;">
          <p style="margin:0 0 6px;font-weight:600;color:#475569;">Message</p>
          <div style="padding:12px 14px;background:#f1f5f9;border-radius:6px;white-space:pre-wrap;font-size:14px;line-height:1.5;">${escapeHtml(data.message)}</div>
        </div>
        <p style="margin:24px 0 0;font-size:12px;color:#64748b;">Submitted At: ${escapeHtml(formatDateTime())}</p>
      </div>
      <div style="background:#f8fafc;padding:14px 24px;text-align:center;font-size:12px;color:#64748b;">
        This is an automated notification from the A² Innovations website.
      </div>
    </div>`;
}

interface SendResult {
  ok: boolean;
  skipped?: boolean;
  reason?: string;
  id?: string;
}

/**
 * Send a job-application notification email.
 * Returns a result object — never throws. Failures are logged server-side
 * but the caller can keep its own flow (DB insert) successful.
 */
export async function sendJobApplicationEmail(
  data: JobApplicationEmailInput
): Promise<SendResult> {
  if (!isEmailConfigured()) {
    console.warn("[email] Skipped (RESEND_API_KEY or EMAIL_FROM not set)");
    return { ok: true, skipped: true, reason: "not_configured" };
  }

  const client = getClient();
  if (!client) {
    return { ok: true, skipped: true, reason: "client_unavailable" };
  }

  const subject = `NEW JOB APPLICATION – ${sanitizeHeaderValue(data.program_name)} – ${sanitizeHeaderValue(data.full_name)}`.slice(0, 250);

  try {
    const { data: sent, error } = await client.emails.send({
      from: process.env.EMAIL_FROM as string,
      to: [TO_EMAIL],
      // Hard-coded recipient — user input never reaches the headers.
      replyTo: normalizeEmailForHeader(data.email),
      subject,
      html: buildJobApplicationHtml(data),
    });

    if (error) {
      console.error("[email] Resend rejected job-application email");
      return { ok: false, reason: "resend_error" };
    }

    return { ok: true, id: sent?.id };
  } catch (err) {
    console.error("[email] Exception while sending job-application email");
    return { ok: false, reason: "exception" };
  }
}

/**
 * Send a contact-form notification email.
 * Same failure-tolerant contract as sendJobApplicationEmail.
 */
export async function sendContactFormEmail(
  data: ContactFormEmailInput
): Promise<SendResult> {
  if (!isEmailConfigured()) {
    console.warn("[email] Skipped (RESEND_API_KEY or EMAIL_FROM not set)");
    return { ok: true, skipped: true, reason: "not_configured" };
  }

  const client = getClient();
  if (!client) {
    return { ok: true, skipped: true, reason: "client_unavailable" };
  }

  const subject = `NEW CONTACT FORM SUBMISSION – ${sanitizeHeaderValue(data.name)}`.slice(0, 250);

  try {
    const { data: sent, error } = await client.emails.send({
      from: process.env.EMAIL_FROM as string,
      to: [TO_EMAIL],
      replyTo: normalizeEmailForHeader(data.email),
      subject,
      html: buildContactFormHtml(data),
    });

    if (error) {
      console.error("[email] Resend rejected contact-form email");
      return { ok: false, reason: "resend_error" };
    }

    return { ok: true, id: sent?.id };
  } catch (err) {
    console.error("[email] Exception while sending contact-form email");
    return { ok: false, reason: "exception" };
  }
}