/**
 * POST /api/contact — Vercel Serverless Function that delivers contact-form
 * submissions through Resend.
 *
 * Security notes:
 * - The Resend API key is read from the server environment only. It is never
 *   exposed to the browser (no VITE_ prefix, no direct client → Resend calls).
 * - Only same-origin browser requests are accepted unless an explicit
 *   CONTACT_ALLOWED_ORIGINS list is configured, so the endpoint cannot be
 *   abused as an open email relay.
 * - All user input is validated, length-limited and HTML-escaped before it is
 *   interpolated into the notification email.
 * - Every submission must carry a Cloudflare Turnstile token that is verified
 *   server-side, so scripted POSTs that bypass the form are rejected.
 * - A honeypot field, a minimum fill time, a link limit and a best-effort
 *   per-instance rate limit keep casual spam out without adding a database
 *   dependency.
 * - The client IP is used only for the in-memory rate limit. It is never
 *   written into the notification email, so no persistent PII is created
 *   beyond what the visitor chose to submit.
 */

import { Resend } from "resend";
// Explicit .js extension: the package is ESM ("type": "module"), so Vercel's
// Node runtime needs it; TypeScript and Vite resolve it to services.ts.
import {
  estimateBrief,
  findAddon,
  findImpression,
  findPackage,
  findTimeline,
  formatEstimate,
  type Estimate,
} from "../src/data/services.js";
import {
  briefSections,
  countLinks,
  formatSections,
  validateAnswers,
  type BriefSection,
} from "../src/data/brief.js";

/**
 * Minimal structural types for the Vercel Node.js request/response helpers.
 * Declaring them locally keeps the function free of the heavy `@vercel/node`
 * dev dependency while covering the exact surface used below.
 */
export interface ContactRequest {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}

export interface ContactResponse {
  status(code: number): ContactResponse;
  json(payload: unknown): void;
  setHeader(name: string, value: string): void;
  end(): void;
}

const REASONS = {
  job: "Job opportunity",
  freelance: "Website development",
  collaboration: "Collaboration",
  question: "General question",
  other: "Other",
} as const;

type ReasonKey = keyof typeof REASONS;

const LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  message: { min: 10, max: 2000 },
  currentSite: { max: 200 },
  audience: { max: 120 },
  reference: { max: 200 },
} as const;

const EMAIL_PATTERN = /^[^\s@"<>()[\],;:]+@[^\s@"<>()[\],;:]+\.[^\s@"<>()[\],;:]{2,}$/;
const MAX_PAYLOAD_BYTES = 16_384;
const MAX_IP_ENTRIES = 5000;

// Honeypot field name chosen so browsers never autofill it (unlike "company",
// which maps to the organization autofill profile and can trap real visitors).
const HONEYPOT_FIELD = "website_url_hp";

// Humans need a few seconds to fill the form; bots usually post instantly.
const MIN_FILL_TIME_MS = 3000;

const MAX_MESSAGE_LINKS = 3;

const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TURNSTILE_TIMEOUT_MS = 8000;

// Best-effort abuse protection. Serverless instances are short-lived and can
// scale horizontally, so this throttles casual spam per instance rather than
// acting as a hard global quota (that would require a shared store).
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (requestLog.get(ip) ?? []).filter((time) => now - time < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);

  // Prune stale entries so the map cannot grow without bound.
  if (requestLog.size > MAX_IP_ENTRIES) {
    for (const [key, times] of requestLog) {
      const last = times[times.length - 1] ?? 0;
      if (now - last >= RATE_LIMIT_WINDOW_MS) requestLog.delete(key);
    }
  }

  return false;
}

function firstHeaderValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function getHeader(req: ContactRequest, name: string): string | undefined {
  return firstHeaderValue(req.headers[name]);
}

function getClientIp(req: ContactRequest): string {
  // `x-real-ip` is written by Vercel's edge network and cannot be spoofed by
  // the client; fall back to the first forwarded hop and then the socket.
  const realIp = getHeader(req, "x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwarded = getHeader(req, "x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || req.socket?.remoteAddress || "unknown";
}

function isAllowedOrigin(req: ContactRequest): boolean {
  const origin = getHeader(req, "origin");
  // Non-browser clients (curl, server-to-server) do not send Origin.
  if (!origin) return true;

  const allowList = (process.env.CONTACT_ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  if (allowList.length > 0) return allowList.includes(origin);

  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    return false;
  }

  const expectedHost = getHeader(req, "x-forwarded-host") ?? getHeader(req, "host");
  return Boolean(expectedHost) && originHost === expectedHost;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseBody(body: unknown): Record<string, unknown> | null {
  if (body == null) return {};
  if (typeof body === "string") {
    if (body.length > MAX_PAYLOAD_BYTES) return null;
    try {
      const parsed: unknown = JSON.parse(body);
      return isRecord(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }
  return isRecord(body) ? body : null;
}

function readString(payload: Record<string, unknown>, key: string): string {
  const value = payload[key];
  return typeof value === "string" ? value : "";
}

function readNumber(payload: Record<string, unknown>, key: string): number {
  const value = payload[key];
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function isJsonRequest(req: ContactRequest): boolean {
  const contentType = getHeader(req, "content-type")?.toLowerCase() ?? "";
  return contentType.split(";")[0].trim() === "application/json";
}

async function verifyTurnstile(token: string, secret: string, ip: string): Promise<boolean> {
  if (!token || token.length > 2048) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (ip !== "unknown") body.set("remoteip", ip);

  try {
    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      body,
      signal: AbortSignal.timeout(TURNSTILE_TIMEOUT_MS),
    });
    if (!response.ok) return false;
    const result = (await response.json()) as { success?: boolean; "error-codes"?: string[] };
    if (!result.success) {
      console.warn("[contact] Turnstile verification failed:", result["error-codes"]);
    }
    return result.success === true;
  } catch (verifyFailure) {
    console.error("[contact] Turnstile verification request failed:", verifyFailure);
    return false;
  }
}

interface BriefData {
  packageName: string;
  addonLabels: string[];
  timelineLabel: string;
  estimate: Estimate;
  currentSite: string;
  impressionLabel: string;
  audience: string;
  reference: string;
}

interface ContactData {
  name: string;
  email: string;
  reason: ReasonKey;
  message: string;
  brief?: BriefData;
  /** Answers from the unlisted /brief page, which has no message field. */
  sections?: BriefSection[];
}

/**
 * Optional project brief from the /services page. Only ids are accepted, each
 * checked against the shared price list; the estimate is recomputed here, so a
 * tampered client cannot put its own price into the email.
 */
function validateBrief(value: unknown, reason: ReasonKey): { brief?: BriefData; error?: string } {
  if (value === undefined || value === null) return {};

  const invalid = { error: "Please check the project brief and try again." };
  if (reason !== "freelance" || !isRecord(value)) return invalid;

  const packageId = typeof value.packageId === "string" ? value.packageId : "";
  const timeline = typeof value.timeline === "string" ? value.timeline : "";
  const addonIds = value.addonIds ?? [];
  if (!Array.isArray(addonIds) || !addonIds.every((id) => typeof id === "string")) return invalid;

  const estimate = estimateBrief({ packageId, addonIds, timeline });
  if (!estimate) return invalid;

  // Single-line free text: whitespace (and CR/LF) collapsed.
  const singleLine = (field: unknown) =>
    (typeof field === "string" ? field : "").trim().replace(/\s+/g, " ");

  const currentSite = singleLine(value.currentSite);
  if (currentSite.length > LIMITS.currentSite.max || countLinks(currentSite) > 1) {
    return { error: "Please enter one website or Instagram link." };
  }

  // Optional design answers. The impression is an id from the shared list.
  const impression = typeof value.impression === "string" ? value.impression : "";
  const impressionLabel = impression ? findImpression(impression)?.label : "";
  if (impressionLabel === undefined) return invalid;

  const audience = singleLine(value.audience);
  if (audience.length > LIMITS.audience.max || countLinks(audience) > 0) {
    return { error: "Please describe your audience in a few words, without links." };
  }

  const reference = singleLine(value.reference);
  if (reference.length > LIMITS.reference.max || countLinks(reference) > 1) {
    return { error: "Please enter one link to a site you like." };
  }

  return {
    brief: {
      packageName: findPackage(packageId)!.name,
      addonLabels: addonIds.map((id) => findAddon(id)!.label),
      timelineLabel: findTimeline(timeline)!.label,
      estimate,
      currentSite,
      impressionLabel,
      audience,
      reference,
    },
  };
}

function validate(payload: Record<string, unknown>): { data?: ContactData; error?: string } {
  // Collapse whitespace (this also strips CR/LF, preventing header injection
  // when the name is used in the subject line).
  const name = readString(payload, "name").trim().replace(/\s+/g, " ");
  const email = readString(payload, "email").trim();
  const reason = readString(payload, "reason").trim();
  const message = readString(payload, "message")
    // Keep line breaks, drop other control characters.
    // eslint-disable-next-line no-control-regex -- stripping control characters is the intent
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();

  if (name.length < LIMITS.name.min || name.length > LIMITS.name.max) {
    return { error: `Please enter a name between ${LIMITS.name.min} and ${LIMITS.name.max} characters.` };
  }
  if (email.length > LIMITS.email.max || !EMAIL_PATTERN.test(email)) {
    return { error: "Please enter a valid email address." };
  }
  if (!Object.prototype.hasOwnProperty.call(REASONS, reason)) {
    return { error: "Please choose a reason for getting in touch." };
  }
  if (countLinks(name) > 0) {
    return { error: "Please don't include links in your name." };
  }

  if (payload.questionnaire !== undefined) {
    if (reason !== "freelance") return { error: "Please check your answers and try again." };
    const { answers, error } = validateAnswers(payload.questionnaire);
    if (!answers) return { error };
    return { data: { name, email, reason, message: "", sections: briefSections(answers) } };
  }

  if (message.length < LIMITS.message.min) {
    return { error: `Please add a message of at least ${LIMITS.message.min} characters.` };
  }
  if (message.length > LIMITS.message.max) {
    return { error: `Please keep your message under ${LIMITS.message.max} characters.` };
  }
  if (countLinks(message) > MAX_MESSAGE_LINKS) {
    return { error: `Please include no more than ${MAX_MESSAGE_LINKS} links in your message.` };
  }

  const { brief, error } = validateBrief(payload.brief, reason as ReasonKey);
  if (error) return { error };

  return { data: { name, email, reason: reason as ReasonKey, message, brief } };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmail(data: ContactData, meta: { userAgent: string }) {
  const reason = REASONS[data.reason];
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeMessage = escapeHtml(data.message);
  const safeReason = escapeHtml(reason);
  const sentAt = new Date().toISOString();
  const userAgent = meta.userAgent.slice(0, 200);
  const brief = data.brief;
  const briefRows = brief
    ? [
        ["Package", brief.packageName],
        ["Add-ons", brief.addonLabels.join(", ") || "None"],
        ["Timeline", brief.timelineLabel],
        ["Estimate", formatEstimate(brief.estimate)],
        ["Current site", brief.currentSite],
        ["Impression", brief.impressionLabel],
        ["Audience", brief.audience],
        ["Reference", brief.reference],
      ].filter(([, value]) => value)
    : [];
  const briefHtml = brief
    ? `
        <div style="margin-top:20px;padding-top:20px;border-top:1px solid #2a2a2a;">
          <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.18em;text-transform:uppercase;color:#9a9a9a;">Project brief</p>
          <table style="width:100%;border-collapse:collapse;font-size:14px;">${briefRows
            .map(
              ([label, value]) => `
            <tr>
              <td style="padding:8px 0;color:#9a9a9a;width:110px;vertical-align:top;">${escapeHtml(label)}</td>
              <td style="padding:8px 0;color:#f5f5f5;">${escapeHtml(value)}</td>
            </tr>`,
            )
            .join("")}
          </table>
        </div>`
    : "";

  const sectionsHtml = (data.sections ?? [])
    .map(
      ({ title, rows }) => `
        <div style="margin-top:20px;padding-top:20px;border-top:1px solid #2a2a2a;">
          <h2 style="margin:0 0 16px;font-size:16px;color:#ffffff;">${escapeHtml(title)}</h2>${rows
            .map(
              ({ label, value }) => `
          <p style="margin:0 0 4px;font-size:13px;color:#9a9a9a;">${escapeHtml(label)}</p>
          <p style="margin:0 0 16px;font-size:14px;white-space:pre-wrap;line-height:1.6;color:#f5f5f5;">${escapeHtml(value)}</p>`,
            )
            .join("")}
        </div>`,
    )
    .join("");
  const messageHtml = data.message
    ? `
        <div style="margin-top:20px;padding-top:20px;border-top:1px solid #2a2a2a;">
          <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.18em;text-transform:uppercase;color:#9a9a9a;">Message</p>
          <p style="margin:0;white-space:pre-wrap;line-height:1.6;color:#f5f5f5;">${safeMessage}</p>
        </div>`
    : "";

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#0b0b0b;font-family:Montserrat,Arial,sans-serif;color:#f5f5f5;">
    <div style="max-width:600px;margin:0 auto;background:#141414;border:1px solid #2a2a2a;border-radius:12px;overflow:hidden;">
      <div style="height:4px;background:#ef4444;"></div>
      <div style="padding:24px;">
        <p style="margin:0 0 6px;font-size:12px;letter-spacing:0.18em;text-transform:uppercase;color:#ef4444;">Portfolio contact form</p>
        <h1 style="margin:0 0 20px;font-size:20px;line-height:1.3;color:#ffffff;">${safeReason}</h1>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr>
            <td style="padding:8px 0;color:#9a9a9a;width:110px;">Name</td>
            <td style="padding:8px 0;color:#f5f5f5;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#9a9a9a;">Email</td>
            <td style="padding:8px 0;"><a href="mailto:${safeEmail}" style="color:#ef4444;text-decoration:none;">${safeEmail}</a></td>
          </tr>
        </table>${briefHtml}${sectionsHtml}${messageHtml}
      </div>
      <div style="padding:16px 24px;background:#101010;border-top:1px solid #2a2a2a;color:#777777;font-size:12px;">
        Sent ${escapeHtml(sentAt)}
      </div>
    </div>
  </body>
</html>`;

  const text = [
    "New contact form submission",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Reason: ${reason}`,
    ...(brief
      ? ["", "Project brief:", ...briefRows.map(([label, value]) => `${label}: ${value}`)]
      : []),
    ...(data.sections ? ["", formatSections(data.sections)] : []),
    ...(data.message ? ["", "Message:", data.message] : []),
    "",
    "--",
    `Sent: ${sentAt}`,
    userAgent ? `User agent: ${userAgent}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  // The package name comes from the price list, never from user input.
  const topic = data.sections ? "Website brief" : brief ? `${reason} (${brief.packageName})` : reason;

  return { html, text, topic };
}

export default async function handler(req: ContactRequest, res: ContactResponse): Promise<void> {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ error: "Method not allowed." });
    return;
  }

  if (!isAllowedOrigin(req)) {
    res.status(403).json({ error: "This request is not allowed." });
    return;
  }

  // Requiring JSON forces a CORS preflight for cross-site browser requests
  // (text/plain or form posts would otherwise be "simple" requests).
  if (!isJsonRequest(req)) {
    res.status(415).json({ error: "Unsupported content type." });
    return;
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    res.setHeader("Retry-After", String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)));
    res.status(429).json({ error: "Too many messages sent. Please try again in a few minutes." });
    return;
  }

  const payload = parseBody(req.body);
  if (!payload) {
    res.status(400).json({ error: "Invalid request body." });
    return;
  }

  // Honeypot: real visitors never see or fill this field. Reply with a fake
  // success so bots cannot tell that their submission was discarded.
  // The same fake success applies to submissions sent faster than a human could
  // type them.
  if (
    readString(payload, HONEYPOT_FIELD).trim() !== "" ||
    readNumber(payload, "elapsedMs") < MIN_FILL_TIME_MS
  ) {
    res.status(200).json({ ok: true });
    return;
  }

  const { data, error } = validate(payload);
  if (!data) {
    res.status(400).json({ error: error ?? "Invalid request." });
    return;
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!turnstileSecret) {
    console.error("[contact] Missing TURNSTILE_SECRET_KEY environment variable.");
    res.status(500).json({ error: "The contact form is temporarily unavailable. Please email me directly." });
    return;
  }

  if (!(await verifyTurnstile(readString(payload, "turnstileToken").trim(), turnstileSecret, ip))) {
    res.status(403).json({ error: "Spam check failed. Please refresh the page and try again." });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipients = (process.env.CONTACT_TO_EMAIL ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey || recipients.length === 0) {
    console.error("[contact] Missing RESEND_API_KEY or CONTACT_TO_EMAIL environment variable.");
    res.status(500).json({ error: "The contact form is temporarily unavailable. Please email me directly." });
    return;
  }

  // Strip CR/LF from the configurable prefix as well (header injection).
  const subjectPrefix =
    (process.env.CONTACT_SUBJECT_PREFIX?.trim() || "Portfolio contact").replace(/[\r\n]+/g, " ") ||
    "Portfolio contact";

  const { html, text, topic } = buildEmail(data, {
    userAgent: getHeader(req, "user-agent") ?? "",
  });

  try {
    const resend = new Resend(apiKey);
    const { error: sendError } = await resend.emails.send({
      from,
      to: recipients,
      replyTo: data.email,
      subject: `${subjectPrefix} — ${topic} — ${data.name}`.slice(0, 150),
      html,
      text,
    });

    if (sendError) {
      console.error("[contact] Resend rejected the message:", sendError);
      res.status(502).json({ error: "The message could not be sent. Please try again or email me directly." });
      return;
    }

    res.status(200).json({ ok: true });
  } catch (sendFailure) {
    console.error("[contact] Unexpected failure while sending the message:", sendFailure);
    res.status(500).json({ error: "The message could not be sent. Please try again or email me directly." });
  }
}