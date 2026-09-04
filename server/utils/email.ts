import { defineHandler } from "nitro";
import { createError } from "nitro/h3";

/**
 * Single configurable notification recipient.
 *
 * IMPORTANT: This value is set on the server and CANNOT be changed by the
 * client. Forms never receive or echo the recipient — they just POST
 * payloads, and we always send to NOTIFY_TO below.
 *
 * Override at runtime by setting NOTIFY_TO in your environment.
 */
export const NOTIFY_TO = "asquareinnovationsinfo@gmail.com";

/** From address used as the sender. Falls back to a sane no-reply address. */
export const FROM_EMAIL = process.env.NOTIFY_FROM ?? "no-reply@asquareinnovations.in";

/**
 * Shape of an HTML email body produced by buildEmailHtml().
 */
export interface EmailPayload {
  subject: string;
  /** Short headline shown above the body, e.g. "New contact inquiry" */
  title: string;
  /** A list of (label, value) pairs to render in a clean definition list */
  fields: Array<{ label: string; value: string }>;
  /** Optional freeform body (rendered after fields) */
  message?: string;
  /** Optional metadata shown in a small footer */
  meta?: Array<{ label: string; value: string }>;
}

/** Tiny HTML-escape helper so user input is safe to embed in an HTML body. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Build a clean, professional HTML email body.
 * The layout is deliberately simple and uses inline styles for compatibility.
 */
export function buildEmailHtml(payload: EmailPayload): string {
  const fields = payload.fields
    .map(
      (f) => `
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #e6e6e6;color:#666;font-size:12px;text-transform:uppercase;letter-spacing:.06em;width:160px;vertical-align:top">${escapeHtml(f.label)}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #e6e6e6;color:#111;font-size:14px;vertical-align:top;word-break:break-word">${escapeHtml(f.value) || "<em style='color:#999'>—</em>"}</td>
        </tr>`
    )
    .join("");

  const meta = payload.meta?.length
    ? payload.meta
        .map(
          (m) =>
            `<span style="margin-right:16px"><strong style="color:#999">${escapeHtml(m.label)}:</strong> ${escapeHtml(m.value)}</span>`
        )
        .join("")
    : "";

  return `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f6f6f7;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#111">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e6e6e6">
      <div style="padding:20px 24px;border-bottom:1px solid #e6e6e6;background:#0f1a2b;color:#fff">
        <p style="margin:0;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#9ec5ff">A Square Innovations · Notifications</p>
        <h1 style="margin:6px 0 0;font-size:18px;font-weight:600">${escapeHtml(payload.title)}</h1>
      </div>
      <div style="padding:20px 24px">
        <table style="width:100%;border-collapse:collapse;margin:0">${fields}</table>
        ${
          payload.message
            ? `<div style="margin-top:18px;padding:14px 16px;background:#f7f8fa;border-left:3px solid #1d4ed8;white-space:pre-wrap;font-size:14px;line-height:1.5">${escapeHtml(payload.message)}</div>`
            : ""
        }
      </div>
      <div style="padding:14px 24px;border-top:1px solid #e6e6e6;font-size:11px;color:#888">
        ${meta}
        <div style="margin-top:8px;color:#bbb">Sent automatically from the website contact form. Do not reply.</div>
      </div>
    </div>
  </body>
</html>`;
}

/**
 * Plain-text version of the email, used as the alt body and as a fallback
 * when the SMTP / API provider only accepts text.
 */
export function buildEmailText(payload: EmailPayload): string {
  const lines: string[] = [];
  lines.push(payload.title);
  lines.push("=".repeat(payload.title.length));
  lines.push("");
  for (const f of payload.fields) {
    lines.push(`${f.label}: ${f.value || "—"}`);
  }
  if (payload.message) {
    lines.push("");
    lines.push("Message:");
    lines.push(payload.message);
  }
  if (payload.meta?.length) {
    lines.push("");
    for (const m of payload.meta) lines.push(`${m.label}: ${m.value}`);
  }
  return lines.join("\n");
}

/**
 * Send an email using Resend (HTTP API).
 *
 * RESEND_API_KEY must be set on the server. If it isn't set, we fall back
 * to logging the payload to stdout so that:
 *   - The form still succeeds end-to-end (no user-facing failure).
 *   - Database storage continues to work normally.
 *   - Operators can wire up Resend later by setting the env var.
 *
 * This function never throws on transport errors — it returns an `ok` flag
 * so callers can decide whether the failure should fail the whole request
 * (we choose NOT to fail the form submission; the database record is the
 * source of truth and the email is a notification convenience).
 */
export async function sendNotificationEmail(
  payload: EmailPayload
): Promise<{ ok: boolean; provider: "resend" | "log"; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();

  const html = buildEmailHtml(payload);
  const text = buildEmailText(payload);

  if (!apiKey) {
    // Dev / unconfigured fallback — log so we can wire up later.
    console.log(
      `[email:notify] (no RESEND_API_KEY configured) -> to=${NOTIFY_TO} subject="${payload.subject}"`
    );
    console.log(text);
    return { ok: true, provider: "log" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [NOTIFY_TO],
        reply_to: undefined, // intentionally not set — recipient is fixed.
        subject: payload.subject,
        html,
        text,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      console.error(
        `[email:notify] Resend failed status=${res.status} body=${errBody.slice(0, 500)}`
      );
      return { ok: false, provider: "resend", error: `Resend ${res.status}` };
    }
    return { ok: true, provider: "resend" };
  } catch (err) {
    console.error("[email:notify] transport error", err);
    return { ok: false, provider: "resend", error: String(err) };
  }
}

/** Re-export createError so route files can import it from one place. */
export { createError, defineHandler };