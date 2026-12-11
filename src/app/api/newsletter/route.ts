import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";

const schema = z.object({
  email: z.email({ error: "Enter a valid email address." }).max(254),
  source: z.string().max(60).optional(),
  // Honeypot field. Real visitors leave it empty.
  website: z.string().max(0).optional(),
});

/**
 * Newsletter signup endpoint.
 *
 * Delivery order:
 *  1. NEWSLETTER_WEBHOOK_URL set  -> POST the signup as JSON to that URL.
 *  2. Running locally             -> append to .data/newsletter.jsonl.
 *  3. Deployed (Vercel) with no webhook -> respond 503 rather than pretend success.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const honeypotTripped = parsed.error.issues.some((issue) => issue.path[0] === "website");
    if (honeypotTripped) {
      // Pretend success so bots learn nothing, and store nothing.
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const record = {
    email: parsed.data.email.toLowerCase(),
    source: parsed.data.source ?? "unknown",
    subscribedAt: new Date().toISOString(),
  };

  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;

  if (webhook) {
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (!response.ok) throw new Error(`Webhook responded with ${response.status}`);
      return NextResponse.json({ ok: true, delivery: "webhook" });
    } catch (error) {
      console.error("[newsletter] webhook delivery failed:", error);
      return NextResponse.json(
        { error: "We could not save your signup right now. Please try again shortly." },
        { status: 502 },
      );
    }
  }

  if (process.env.VERCEL) {
    console.error("[newsletter] NEWSLETTER_WEBHOOK_URL is not configured.");
    return NextResponse.json(
      { error: "Newsletter signup is not available right now. Please try again later." },
      { status: 503 },
    );
  }

  try {
    const directory = path.join(process.cwd(), ".data");
    await mkdir(directory, { recursive: true });
    await appendFile(path.join(directory, "newsletter.jsonl"), `${JSON.stringify(record)}\n`, "utf8");
    return NextResponse.json({ ok: true, delivery: "local-file" });
  } catch (error) {
    console.error("[newsletter] could not write signup:", error);
    return NextResponse.json(
      { error: "We could not save your signup right now. Please try again shortly." },
      { status: 500 },
    );
  }
}
