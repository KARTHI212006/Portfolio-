import "server-only";
import { createHash, createHmac } from "node:crypto";

/** AUTH_SECRET must be a long random string. Used only to HMAC identifiers (IPs, emails) for rate limiting. */
export function hasAuthSecret(): boolean {
  return (process.env.AUTH_SECRET ?? "").length >= 32;
}

export function hmac(value: string): string {
  const secret = process.env.AUTH_SECRET ?? "";
  if (secret.length < 32) throw new Error("AUTH_SECRET must be set to at least 32 characters");
  return createHmac("sha256", secret).update(value).digest("hex");
}

export function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

/** Vercel overwrites x-forwarded-for with the real client address, so the first entry is trustworthy there. */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return headers.get("x-real-ip")?.trim() || "unknown";
}

/** Browsers always send Origin on cross-origin and same-origin POSTs; require it to match this host. */
export function isSameOrigin(headers: Headers): boolean {
  const origin = headers.get("origin");
  const host = headers.get("x-forwarded-host") ?? headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
