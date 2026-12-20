import { NextResponse } from "next/server";
import { company } from "@/data/company";
import { services } from "@/data/services";

export const dynamic = "force-dynamic";

type RateEntry = { count: number; resetAt: number };

const RATE_LIMIT = 6;
const RATE_WINDOW_MS = 10 * 60 * 1000;

// Best-effort, per-instance limiter. Good enough to stop casual form spam;
// put a proper WAF / Turnstile in front if abuse becomes a problem.
const globalStore = globalThis as unknown as { __tbContactRate?: Map<string, RateEntry> };
const rateMap: Map<string, RateEntry> = (globalStore.__tbContactRate ??= new Map());

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\-.\s\d]{7,22}$/;

const EMAIL_REPLY = `We could not submit your inquiry through the website right now. Please send it to ${company.email} instead — your email app will open with the details filled in.`;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().replace(/\r\n/g, "\n").slice(0, max) : "";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fallbackResponse(status = 503, message = EMAIL_REPLY) {
  return NextResponse.json(
    { ok: false, fallback: "mailto", message },
    { status }
  );
}

function rateLimited(key: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(key);

  if (rateMap.size > 5000) rateMap.clear();

  if (!entry || entry.resetAt < now) {
    rateMap.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request. Please try again." },
      { status: 400 }
    );
  }

  const data = (raw ?? {}) as Record<string, unknown>;

  // Honeypot — pretend success so bots do not learn anything.
  if (typeof data.website === "string" && data.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const inquiry = {
    fullName: clean(data.fullName, 120),
    companyName: clean(data.companyName, 160),
    email: clean(data.email, 200),
    phone: clean(data.phone, 40),
    country: clean(data.country, 80),
    service: clean(data.service, 120),
    requirements: clean(data.requirements, 600),
    message: clean(data.message, 5000),
  };

  const errors: Record<string, string> = {};
  if (inquiry.fullName.length < 2) errors.fullName = "Please enter your full name.";
  if (inquiry.companyName.length < 2) errors.companyName = "Please enter your company name.";
  if (!EMAIL_RE.test(inquiry.email)) errors.email = "Please enter a valid business email address.";
  if (!PHONE_RE.test(inquiry.phone) || inquiry.phone.replace(/\D/g, "").length < 7) {
    errors.phone = "Please enter a valid phone number, including country code.";
  }
  if (inquiry.country.length < 2) errors.country = "Please enter your country.";
  if (!inquiry.service) errors.service = "Please choose the service you are interested in.";
  if (inquiry.message.length < 20) {
    errors.message = "Please tell us a little more about your project (at least 20 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields and try again.", fields: errors },
      { status: 400 }
    );
  }

  // The selected service must be one we actually offer (or the "not sure" option).
  const allowedServices = [
    ...services.map((service) => service.label),
    "Not sure yet — I'd like guidance",
  ];
  if (!allowedServices.includes(inquiry.service)) {
    return NextResponse.json(
      { ok: false, error: "Please choose a service from the list.", fields: { service: "Invalid selection." } },
      { status: 400 }
    );
  }

  const forwardedFor = request.headers.get("x-forwarded-for") ?? "";
  const ip = forwardedFor.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
  if (rateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many inquiries sent from this connection. Please wait a few minutes or email ${company.email}.`,
      },
      { status: 429 }
    );
  }

  const subject = `New project inquiry — ${inquiry.companyName} (${inquiry.service})`;
  const lines = [
    "New inquiry from the Twin Bridge Technologies website",
    "",
    `Full Name: ${inquiry.fullName}`,
    `Company Name: ${inquiry.companyName}`,
    `Business Email: ${inquiry.email}`,
    `Phone Number: ${inquiry.phone}`,
    `Country: ${inquiry.country}`,
    `Service of Interest: ${inquiry.service}`,
    `Estimated Project or Campaign Requirements: ${inquiry.requirements || "Not provided"}`,
    "",
    "Message:",
    inquiry.message,
    "",
    `Received: ${new Date().toISOString()}`,
  ];
  const text = lines.join("\n");

  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Twin Bridge Website <onboarding@resend.dev>";

  // 1) Preferred: transactional email through Resend.
  if (resendKey && toEmail) {
    const html = `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:620px;margin:0 auto;color:#0a1b29">
        <div style="background:#0a1b29;color:#f3eee4;padding:22px 26px;border-radius:14px 14px 0 0">
          <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#ff7a4d">Twin Bridge Technologies</div>
          <div style="font-size:22px;margin-top:6px">New project inquiry</div>
        </div>
        <div style="border:1px solid #e3ddd0;border-top:0;border-radius:0 0 14px 14px;padding:22px 26px">
          <table style="width:100%;border-collapse:collapse;font-size:14px">
            ${[
              ["Full Name", inquiry.fullName],
              ["Company Name", inquiry.companyName],
              ["Business Email", inquiry.email],
              ["Phone Number", inquiry.phone],
              ["Country", inquiry.country],
              ["Service of Interest", inquiry.service],
              ["Requirements", inquiry.requirements || "Not provided"],
            ]
              .map(
                ([label, value]) =>
                  `<tr><td style="padding:7px 0;color:#6b7280;width:170px;vertical-align:top">${escapeHtml(label)}</td><td style="padding:7px 0;font-weight:600">${escapeHtml(value)}</td></tr>`
              )
              .join("")}
          </table>
          <div style="margin-top:14px;padding-top:14px;border-top:1px solid #e3ddd0">
            <div style="font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#6b7280">Message</div>
            <div style="white-space:pre-wrap;font-size:14px;line-height:1.65;margin-top:6px">${escapeHtml(inquiry.message)}</div>
          </div>
        </div>
      </div>`;

    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: toEmail.split(",").map((address) => address.trim()).filter(Boolean),
          reply_to: inquiry.email,
          subject,
          text,
          html,
        }),
      });

      if (res.ok) {
        return NextResponse.json({ ok: true });
      }
      console.error("Resend error:", res.status, await res.text().catch(() => ""));
      return fallbackResponse();
    } catch (error) {
      console.error("Resend request failed:", error);
      return fallbackResponse();
    }
  }

  // 2) Alternative: forward to a webhook / automation (Zapier, Make, CRM, etc.).
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "twinbridgetechnologies.com",
          subject,
          ...inquiry,
          receivedAt: new Date().toISOString(),
        }),
      });
      if (res.ok) {
        return NextResponse.json({ ok: true });
      }
      console.error("Contact webhook error:", res.status);
      return fallbackResponse();
    } catch (error) {
      console.error("Contact webhook failed:", error);
      return fallbackResponse();
    }
  }

  // 3) Nothing configured yet: be honest and hand the visitor a ready email draft.
  return fallbackResponse();
}

export function GET() {
  return NextResponse.json(
    { ok: false, error: "Method not allowed. Use POST to submit an inquiry." },
    { status: 405 }
  );
}
