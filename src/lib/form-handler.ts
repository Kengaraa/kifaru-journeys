import { NextResponse } from "next/server";
import { z } from "zod";
import { DeliveryError, createReference, deliver, type DeliveryPayload } from "./delivery";
import { clientKey, isRateLimited } from "./rate-limit";

interface HandlerOptions<S extends z.ZodType> {
  request: Request;
  schema: S;
  kind: DeliveryPayload["kind"];
  /** Builds the email subject, text body and reply-to from validated data. */
  compose: (data: z.infer<S>, reference: string) => Pick<DeliveryPayload, "subject" | "text" | "replyTo">;
}

const FALLBACK_HELP = "You can also message us on WhatsApp or email us directly.";

/** Shared pipeline for every form endpoint: rate limit, validate, honeypot, deliver. */
export async function handleFormPost<S extends z.ZodType>({
  request,
  schema,
  kind,
  compose,
}: HandlerOptions<S>) {
  if (isRateLimited(`${kind}:${clientKey(request)}`)) {
    return NextResponse.json(
      { error: "Too many submissions from this connection. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "We could not read that request." }, { status: 400 });
  }

  // Honeypot: a filled hidden field means a bot. Report success, store nothing.
  if (typeof body === "object" && body !== null && "website" in body) {
    const trap = (body as { website?: unknown }).website;
    if (typeof trap === "string" && trap.length > 0) {
      return NextResponse.json({ ok: true, reference: createReference() });
    }
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error as z.ZodError<Record<string, unknown>>);
    return NextResponse.json(
      { error: "Please check the highlighted fields and try again.", fieldErrors },
      { status: 400 },
    );
  }

  const reference = createReference();
  const data = parsed.data as Record<string, unknown>;
  delete data.website;
  const message = compose(parsed.data, reference);

  try {
    await deliver({ kind, reference, data, ...message });
    return NextResponse.json({ ok: true, reference });
  } catch (error) {
    if (error instanceof DeliveryError && error.reason === "not-configured") {
      return NextResponse.json(
        { error: `Online submissions are not available right now. ${FALLBACK_HELP}` },
        { status: 503 },
      );
    }
    return NextResponse.json(
      { error: `We could not send that just now. Please try again. ${FALLBACK_HELP}` },
      { status: 502 },
    );
  }
}
