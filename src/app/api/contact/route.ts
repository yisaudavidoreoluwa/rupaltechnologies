import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { siteConfig } from "@/lib/site-config";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number is too long.")
    .optional()
    .default(""),
  company: z
    .string()
    .trim()
    .max(140, "Company name is too long.")
    .optional()
    .default(""),
  service: z
    .string()
    .trim()
    .min(1, "Please select a service or inquiry topic.")
    .max(100),
  timeline: z.string().trim().max(80).optional().default("Flexible"),
  budget: z.string().trim().max(80).optional().default("To be discussed"),
  message: z
    .string()
    .trim()
    .min(15, "Please share a brief overview of at least 15 characters.")
    .max(4000, "Message must be under 4,000 characters."),
  // Honeypot field — must stay empty for real users
  website: z.string().max(200).optional().default(""),
});

/**
 * Basic in-memory per-IP rate limiter (5 requests per 10 minutes).
 * NOTE: For multi-region / multi-instance Vercel scale, back this with
 * Upstash Redis or Vercel KV.
 */
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(
  data: z.infer<typeof contactSchema>,
  referenceId: string
): string {
  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 14px;border-bottom:1px solid #e6e6e8;font-weight:600;color:#52525b;width:160px;vertical-align:top;font-size:13px;">${escapeHtml(label)}</td>
      <td style="padding:10px 14px;border-bottom:1px solid #e6e6e8;color:#0b0b0b;font-size:14px;">${value}</td>
    </tr>`;

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title>New Inquiry — ${escapeHtml(siteConfig.name)}</title></head>
<body style="margin:0;padding:24px;background:#f7f7f8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0b0b0b;">
  <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e6e6e8;border-top:4px solid #b3001b;">
    <div style="padding:24px 28px;background:#0b0b0b;color:#ffffff;">
      <p style="margin:0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#ff334e;font-weight:700;">New Website Inquiry · ${escapeHtml(referenceId)}</p>
      <h1 style="margin:8px 0 0;font-size:20px;font-weight:700;color:#ffffff;">${escapeHtml(siteConfig.name)}</h1>
    </div>
    <table style="width:100%;border-collapse:collapse;">
      ${row("Full Name", escapeHtml(data.name))}
      ${row("Email", `<a href="mailto:${escapeHtml(data.email)}" style="color:#b3001b;text-decoration:none;">${escapeHtml(data.email)}</a>`)}
      ${row("Phone / WhatsApp", data.phone ? escapeHtml(data.phone) : "Not provided")}
      ${row("Company", data.company ? escapeHtml(data.company) : "Not provided")}
      ${row("Service / Topic", escapeHtml(data.service))}
      ${row("Timeline", escapeHtml(data.timeline || "Flexible"))}
      ${row("Estimated Budget", escapeHtml(data.budget || "To be discussed"))}
    </table>
    <div style="padding:20px 28px;">
      <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#52525b;font-weight:700;">Project Details</p>
      <p style="margin:0;font-size:14px;line-height:1.65;white-space:pre-wrap;color:#0b0b0b;">${escapeHtml(data.message)}</p>
    </div>
    <div style="padding:14px 28px;background:#f7f7f8;font-size:12px;color:#52525b;border-top:1px solid #e6e6e8;">
      Sent from ${escapeHtml(siteConfig.url)}/contact · Reply directly to respond to ${escapeHtml(data.name)}.
    </div>
  </div>
</body>
</html>`;
}

function buildEmailText(
  data: z.infer<typeof contactSchema>,
  referenceId: string
): string {
  return [
    `New Website Inquiry (${referenceId}) — ${siteConfig.name}`,
    `-----------------------------------------------------`,
    `Full Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone / WhatsApp: ${data.phone || "Not provided"}`,
    `Company: ${data.company || "Not provided"}`,
    `Service / Topic: ${data.service}`,
    `Timeline: ${data.timeline || "Flexible"}`,
    `Estimated Budget: ${data.budget || "To be discussed"}`,
    ``,
    `Project Details:`,
    data.message,
  ].join("\n");
}

async function sendViaResend(params: {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  html: string;
  text: string;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: params.from,
      to: [params.to],
      reply_to: params.replyTo,
      subject: params.subject,
      html: params.html,
      text: params.text,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "Unknown Resend error");
    throw new Error(`Resend API error (${response.status}): ${errText}`);
  }
}

async function sendViaSmtp(params: {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  html: string;
  text: string;
}): Promise<void> {
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: params.from,
    to: params.to,
    replyTo: params.replyTo,
    subject: params.subject,
    html: params.html,
    text: params.text,
  });
}

export async function POST(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp = forwarded?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many inquiries submitted in a short period. Please wait a few minutes or email us directly at info@rupaltechnologies.com.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot check — silently succeed without sending email
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({ ok: true, referenceId: "RTL-OK" });
  }

  const referenceId = `RTL-${Date.now().toString(36).toUpperCase()}`;
  const toEmail = process.env.CONTACT_TO_EMAIL || siteConfig.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    `${siteConfig.name} <no-reply@rupaltechnologies.com>`;
  const subject = `[Inquiry · ${referenceId}] ${data.service} — ${data.name}`;
  const html = buildEmailHtml(data, referenceId);
  const text = buildEmailText(data, referenceId);

  const hasResend = Boolean(process.env.RESEND_API_KEY?.trim());
  const hasSmtp = Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim()
  );

  try {
    if (hasResend) {
      await sendViaResend({
        from: fromEmail,
        to: toEmail,
        replyTo: data.email,
        subject,
        html,
        text,
      });
      return NextResponse.json({
        ok: true,
        provider: "resend",
        referenceId,
        message:
          "Thank you for reaching out. Your inquiry has been received and our team will respond within one business day.",
      });
    }

    if (hasSmtp) {
      await sendViaSmtp({
        from: fromEmail,
        to: toEmail,
        replyTo: data.email,
        subject,
        html,
        text,
      });
      return NextResponse.json({
        ok: true,
        provider: "smtp",
        referenceId,
        message:
          "Thank you for reaching out. Your inquiry has been received and our team will respond within one business day.",
      });
    }
  } catch (err) {
    console.error("[contact-api] Email dispatch failed:", err);
    return NextResponse.json(
      {
        ok: false,
        error: `We could not deliver your message automatically right now. Please email us directly at ${siteConfig.email} or call ${siteConfig.phoneDisplay}.`,
      },
      { status: 502 }
    );
  }

  // No email provider configured yet
  if (process.env.NODE_ENV !== "production") {
    console.info("[contact-api] Preview mode inquiry received:", {
      referenceId,
      name: data.name,
      email: data.email,
      service: data.service,
      timeline: data.timeline,
      budget: data.budget,
    });
    return NextResponse.json({
      ok: true,
      mode: "preview",
      referenceId,
      message:
        "Preview mode: inquiry validated successfully. Configure RESEND_API_KEY or SMTP environment variables before going live to deliver emails.",
    });
  }

  return NextResponse.json(
    {
      ok: false,
      error: `Email delivery is not yet configured on this server. Please reach us directly at ${siteConfig.email} or call/WhatsApp ${siteConfig.phoneDisplay}.`,
    },
    { status: 503 }
  );
}
