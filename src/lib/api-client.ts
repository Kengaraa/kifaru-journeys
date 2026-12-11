export type SubmitResult =
  | { ok: true; reference: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

/** Browser helper: POSTs JSON and turns every outcome into a typed result. */
export async function postJson(url: string, body: unknown): Promise<SubmitResult> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await response.json().catch(() => ({}))) as {
      reference?: string;
      error?: string;
      fieldErrors?: Record<string, string[]>;
    };

    if (response.ok && data.reference) return { ok: true, reference: data.reference };
    return {
      ok: false,
      error: data.error ?? "Something went wrong. Please try again in a moment.",
      fieldErrors: data.fieldErrors,
    };
  } catch {
    return {
      ok: false,
      error: "We could not reach the server. Check your connection and try again.",
    };
  }
}
