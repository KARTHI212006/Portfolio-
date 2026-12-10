import { defineConfig } from "prisma/config";

/**
 * Prisma 7 CLI configuration.
 * - Migrations use DIRECT_URL (Neon's non-pooled connection string); falls back to DATABASE_URL.
 * - `prisma generate` never connects, so an empty URL is fine at install/build time.
 * - Prisma does not read .env files itself; the npm scripts load .env.local via `node --env-file-if-exists`.
 */
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL ?? "",
  },
});
