import { PrismaClient } from "./generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

declare global {
  var __prisma: PrismaClient | undefined;
}

/**
 * Lazily instantiates PrismaClient with the Neon/Postgres pg adapter.
 * Avoids crashing during Next.js build-time route collection when DATABASE_URL is absent.
 */
export function getPrisma(): PrismaClient | null {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;

  if (global.__prisma) return global.__prisma;

  const adapter = new PrismaPg({ connectionString });
  const client = new PrismaClient({ adapter });

  if (process.env.NODE_ENV !== "production") {
    global.__prisma = client;
  }

  return client;
}
