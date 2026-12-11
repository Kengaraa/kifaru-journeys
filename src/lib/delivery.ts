import { appendFile, mkdir } from "node:fs/promises";
import { randomBytes } from "node:crypto";
import path from "node:path";

/**
 * Server-side delivery of form submissions. Import from API routes only.
 *
 * Channels (any combination can be enabled; success means at least one worked):
 *   1. Email through Resend  -> RESEND_API_KEY + ENQUIRY_TO_EMAIL (+ ENQUIRY_FROM_EMAIL)
 *   2. Webhook (JSON POST)   -> FORM_WEBHOOK_URL
 *
 * If neither is configured:
 *   - local development writes to .data/<kind>.jsonl so nothing is lost;
 *   - a deployed site (Vercel) refuses honestly instead of pretending to send.
 */

export interface DeliveryPayload {
  kind: "enquiry" | "contact";
  reference: string;
  data: Record<string, unknown>;
  subject: string;
  /** Plain-text email body. Never HTML, so visitor input cannot inject markup. */
  text: string;
  replyTo?: string;
}

export class DeliveryError extends Error {
  constructor(
    public readonly reason: "not-configured" | "failed",
    message: string,
  ) {
    super(message);
  }
}

const REFERENCE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function createReference() {
  const bytes = randomBytes(6);
  let code = "";
  for (const byte of bytes) code += REFERENCE_ALPHABET[byte % REFERENCE_ALPHABET.length];
  return `KJ-${code}`;
}

async function sendWithResend(payload: DeliveryPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!apiKey || !to) return null;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL ?? "Kifaru Journeys <onboarding@resend.dev>",
      to: to.split(",").map((address) => address.trim()),
      subject: payload.subject,
      text: payload.text,
      ...(payload.replyTo ? { reply_to: payload.replyTo } : {}),
    }),
  });
  if (!response.ok) throw new Error(`Resend responded with ${response.status}`);
  return "email";
}

async function sendToWebhook(payload: DeliveryPayload) {
  const url = process.env.FORM_WEBHOOK_URL;
  if (!url) return null;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      kind: payload.kind,
      reference: payload.reference,
      submittedAt: new Date().toISOString(),
      ...payload.data,
    }),
  });
  if (!response.ok) throw new Error(`Webhook responded with ${response.status}`);
  return "webhook";
}

export async function deliver(payload: DeliveryPayload): Promise<string[]> {
  const configured = [
    Boolean(process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL),
    Boolean(process.env.FORM_WEBHOOK_URL),
  ];

  if (configured.some(Boolean)) {
    const results = await Promise.allSettled([sendWithResend(payload), sendToWebhook(payload)]);
    const delivered: string[] = [];
    for (const result of results) {
      if (result.status === "fulfilled" && result.value) delivered.push(result.value);
      if (result.status === "rejected") console.error(`[${payload.kind}] delivery error:`, result.reason);
    }
    if (delivered.length === 0) {
      throw new DeliveryError("failed", "Every configured delivery channel failed.");
    }
    return delivered;
  }

  if (process.env.VERCEL) {
    console.error(
      `[${payload.kind}] No delivery channel configured. Set RESEND_API_KEY + ENQUIRY_TO_EMAIL or FORM_WEBHOOK_URL.`,
    );
    throw new DeliveryError("not-configured", "No delivery channel is configured.");
  }

  try {
    const directory = path.join(process.cwd(), ".data");
    await mkdir(directory, { recursive: true });
    const record = { reference: payload.reference, submittedAt: new Date().toISOString(), ...payload.data };
    await appendFile(path.join(directory, `${payload.kind}.jsonl`), `${JSON.stringify(record)}\n`, "utf8");
    return ["local-file"];
  } catch (error) {
    console.error(`[${payload.kind}] could not write local file:`, error);
    throw new DeliveryError("failed", "Could not save the submission locally.");
  }
}
