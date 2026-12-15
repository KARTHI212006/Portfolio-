import { NextResponse } from "next/server";
import { z } from "zod";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
import { getPrisma } from "@/lib/prisma";

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  subject: z.string().trim().max(200).optional(),
  message: z.string().trim().min(10, "Please write at least a brief message.").max(5000),
});

let cachedRatelimit: Ratelimit | null | undefined;
const localHits = new Map<string, { count: number; resetAt: number }>();

function getRatelimit(): Ratelimit | null {
  if (cachedRatelimit !== undefined) return cachedRatelimit;

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    cachedRatelimit = null;
    return null;
  }

  const redis = new Redis({ url, token });
  cachedRatelimit = new Ratelimit({
    redis,
    limiter: Ratelimit.fixedWindow(10, "60 s"),
    prefix: "rl:contact",
  });
  return cachedRatelimit;
}

async function checkRateLimit(ip: string): Promise<{ success: boolean }> {
  const limiter = getRatelimit();
  if (limiter) {
    try {
      const result = await limiter.limit(ip);
      return { success: result.success };
    } catch (error) {
      console.error("Upstash rate limit check failed:", error);
      // Fallback safely to in-memory limiter if Upstash temporarily unreachable in preview
    }
  }

  const now = Date.now();
  const entry = localHits.get(ip);
  if (!entry || entry.resetAt <= now) {
    localHits.set(ip, { count: 1, resetAt: now + 60_000 });
    return { success: true };
  }

  if (entry.count >= 10) {
    return { success: false };
  }

  entry.count += 1;
  return { success: true };
}

export async function POST(request: Request): Promise<Response> {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "anonymous";

    const rateResult = await checkRateLimit(ip);
    if (!rateResult.success) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please wait a minute and try again." },
        { status: 429 },
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
    }

    const validated = ContactSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check your inputs before submitting.",
          details: validated.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const prisma = getPrisma();
    if (!prisma) {
      return NextResponse.json(
        {
          ok: false,
          error: "Database persistence is not configured on this preview deployment.",
        },
        { status: 503 },
      );
    }

    const { name, email, subject, message } = validated.data;
    const saved = await prisma.contactMessage.create({
      data: { name, email, subject: subject || "Portfolio Inquiry", message },
      select: { id: true, createdAt: true },
    });

    return NextResponse.json(
      {
        ok: true,
        id: saved.id,
        createdAt: saved.createdAt,
        message: "Message sent successfully. Thank you for reaching out!",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Contact form error:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json(
      { ok: false, error: "Unable to send message right now. Please try emailing directly." },
      { status: 500 },
    );
  }
}
