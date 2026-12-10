/**
 * Creates (or resets the password of) the single admin account.
 * The email and password come from environment variables at run time and are never stored or printed;
 * only a scrypt hash is written to the database.
 *
 * Usage (locally, never on Vercel):
 *   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='a-long-unique-passphrase' npm run admin:create
 */
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import { hashPassword } from "../lib/password";

const url = process.env.DIRECT_URL ?? process.env.DATABASE_URL;
const email = (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD ?? "";

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

if (!url) fail("Set DIRECT_URL or DATABASE_URL (see .env.example).");
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail("ADMIN_EMAIL must be a valid email address.");
if (password.length < 12) fail("ADMIN_PASSWORD must be at least 12 characters.");
if (password.length > 128) fail("ADMIN_PASSWORD must be at most 128 characters.");

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });

async function main() {
  const passwordHash = await hashPassword(password);
  const existing = await prisma.adminUser.findUnique({ where: { email } });
  if (existing) {
    await prisma.adminUser.update({ where: { email }, data: { passwordHash } });
    await prisma.adminSession.deleteMany({ where: { userId: existing.id } }); // sign out everywhere
    console.log(`Updated the password for ${email} and signed out its existing sessions.`);
  } else {
    await prisma.adminUser.create({ data: { email, passwordHash } });
    console.log(`Created admin account for ${email}.`);
  }
}

main()
  .catch((err) => {
    console.error("Failed:", err.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
