/**
 * Minimal in-memory rate limiter for form endpoints.
 *
 * It slows down casual abuse on a single server instance. On serverless
 * hosting each instance keeps its own counter, so for strong protection add a
 * shared store (Upstash Redis, Vercel KV) or a bot-protection service.
 */
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, limit = 6, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  recent.push(now);
  hits.set(key, recent);

  // Keep the map from growing forever.
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (times.every((time) => now - time >= windowMs)) hits.delete(k);
    }
  }
  return recent.length > limit;
}

export function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}
