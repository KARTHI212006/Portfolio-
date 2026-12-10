import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

export class DbNotConfiguredError extends Error {
  constructor() {
    super("DATABASE_URL is not set");
    this.name = "DbNotConfiguredError";
  }
}

const globalForPrisma = globalThis as unknown as { __prisma?: PrismaClient };

/** True when a database connection string is present in the server environment. */
export function isDbConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

/**
 * Lazily creates one PrismaClient per server instance. Use Neon's *pooled* connection string
 * for DATABASE_URL so serverless functions do not exhaust Postgres connections.
 */
export function db(): PrismaClient {
  const url = process.env.DATABASE_URL;
  if (!url) throw new DbNotConfiguredError();
  if (!globalForPrisma.__prisma) {
    globalForPrisma.__prisma = new PrismaClient({
      adapter: new PrismaPg({ connectionString: url, max: 3 }),
    });
  }
  return globalForPrisma.__prisma;
}
