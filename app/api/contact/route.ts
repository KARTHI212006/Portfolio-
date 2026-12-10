import { db, isDbConfigured } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp, hasAuthSecret, hmac, isSameOrigin } from "@/lib/security";
import { validateContact } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 10_000;
const MIN_FILL_MS = 2_500; // humans need a moment; scripts post instantly
const IP_LIMIT = { limit: 5, windowSec: 60 * 60 };
const GLOBAL_LIMIT = { limit: 200, windowSec: 60 * 60 };

function json(status: number, body: Record<string, unknown>, headers?: Record<string, string>) {
  return Response.json(body, { status, headers });
}

export async function POST(req: Request) {
  if (!isDbConfigured() || !hasAuthSecret()) {
    return json(503, { ok: false, code: "not_configured", error: "The contact service is not available right now." });
  }
  if (!isSameOrigin(req.headers)) return json(403, { ok: false, error: "Forbidden." });
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) {
    return json(415, { ok: false, error: "Unsupported content type." });
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return json(413, { ok: false, error: "Message too large." });
  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return json(400, { ok: false, error: "Invalid request." });
  }

  // Spam traps: a filled honeypot or an instant submit gets a fake success and nothing is stored.
  const startedAt = Number(body.startedAt);
  if (!Number.isFinite(startedAt)) return json(400, { ok: false, error: "Invalid request." });
  if ((typeof body.company === "string" && body.company.length > 0) || Date.now() - startedAt < MIN_FILL_MS) {
    return json(201, { ok: true });
  }

  try {
    const ip = hmac(clientIp(req.headers));
    const [perIp, global] = await Promise.all([
      rateLimit(`contact:ip:${ip}`, IP_LIMIT.limit, IP_LIMIT.windowSec),
      rateLimit("contact:global", GLOBAL_LIMIT.limit, GLOBAL_LIMIT.windowSec),
    ]);
    if (!perIp.allowed || !global.allowed) {
      const retryAfter = Math.max(perIp.retryAfter, global.retryAfter);
      return json(
        429,
        { ok: false, error: "Too many messages. Please try again later." },
        { "Retry-After": String(retryAfter) }
      );
    }

    const result = validateContact(body);
    if (!result.ok) return json(422, { ok: false, errors: result.errors });

    await db().contactMessage.create({
      data: {
        ...result.value,
        ipHash: ip,
        userAgent: req.headers.get("user-agent")?.slice(0, 300) ?? null,
      },
    });
    return json(201, { ok: true });
  } catch (err) {
    console.error("[contact] failed to store message:", (err as Error).message);
    return json(500, { ok: false, error: "Something went wrong. Please try again later." });
  }
}
