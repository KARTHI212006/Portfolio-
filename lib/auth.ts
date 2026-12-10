import "server-only";
import { randomBytes } from "node:crypto";
import { cache } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { db, isDbConfigured } from "@/lib/db";
import { SESSION_COOKIE, SESSION_MAX_AGE_SEC } from "@/lib/auth-constants";
import { getDummyHash, verifyPassword } from "@/lib/password";
import { clientIp, hasAuthSecret, hmac, sha256 } from "@/lib/security";
import { rateLimit, resetRateLimit } from "@/lib/rate-limit";

export interface Admin {
  id: string;
  email: string;
}

/** Current admin from the session cookie, or null. Memoised per request. */
export const getAdmin = cache(async (): Promise<Admin | null> => {
  if (!isDbConfigured()) return null;
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || token.length > 128) return null;
  try {
    const session = await db().adminSession.findUnique({
      where: { tokenHash: sha256(token) },
      include: { user: { select: { id: true, email: true } } },
    });
    if (!session || session.expiresAt.getTime() <= Date.now()) return null;
    return session.user;
  } catch {
    return null;
  }
});

/** Authorization gate for pages, layouts and server actions: redirects to the login page when not signed in. */
export async function requireAdmin(): Promise<Admin> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

async function startSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE_SEC * 1000);
  const userAgent = (await headers()).get("user-agent")?.slice(0, 300) ?? null;
  await db().adminSession.deleteMany({ where: { expiresAt: { lt: new Date() } } });
  await db().adminSession.create({ data: { tokenHash: sha256(token), userId, expiresAt, userAgent } });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function endSession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await db().adminSession.deleteMany({ where: { tokenHash: sha256(token) } });
  jar.delete(SESSION_COOKIE);
}

export type LoginResult = { ok: true } | { ok: false; error: string };

const LOGIN_LIMIT_IP = { limit: 8, windowSec: 15 * 60 };
const LOGIN_LIMIT_EMAIL = { limit: 5, windowSec: 15 * 60 };

/**
 * Verifies credentials and starts a session. Rate limited per IP and per email; always performs a hash
 * comparison (against a dummy hash for unknown emails) and returns one generic error for every failure.
 */
export async function login(email: string, password: string): Promise<LoginResult> {
  if (!isDbConfigured() || !hasAuthSecret()) {
    return { ok: false, error: "Admin sign-in is not configured on this deployment yet." };
  }
  const normalized = email.trim().toLowerCase();
  const ipKey = `login:ip:${hmac(clientIp(await headers()))}`;
  const emailKey = `login:email:${hmac(normalized)}`;

  const [byIp, byEmail] = await Promise.all([
    rateLimit(ipKey, LOGIN_LIMIT_IP.limit, LOGIN_LIMIT_IP.windowSec),
    rateLimit(emailKey, LOGIN_LIMIT_EMAIL.limit, LOGIN_LIMIT_EMAIL.windowSec),
  ]);
  if (!byIp.allowed || !byEmail.allowed) {
    const wait = Math.ceil(Math.max(byIp.retryAfter, byEmail.retryAfter) / 60);
    return { ok: false, error: `Too many attempts. Try again in about ${wait} minute${wait === 1 ? "" : "s"}.` };
  }

  const user = await db().adminUser.findUnique({ where: { email: normalized } });
  const valid = await verifyPassword(password, user ? user.passwordHash : await getDummyHash());
  if (!user || !valid) return { ok: false, error: "Incorrect email or password." };

  await resetRateLimit([emailKey]);
  await startSession(user.id);
  return { ok: true };
}
