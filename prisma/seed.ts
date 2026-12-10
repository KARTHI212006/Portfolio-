/**
 * Copies the portfolio content that currently lives in lib/data.ts into the database so it can be edited
 * from the admin dashboard. Safe to re-run: existing rows are never overwritten (admin edits are kept).
 *
 * Usage:  npm run db:seed        (needs DATABASE_URL or DIRECT_URL, e.g. in .env.local)
 */
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import { certificatesList, projectsList } from "../lib/data";

const url = process.env.DIRECT_URL ?? process.env.DATABASE_URL;
if (!url) {
  console.error("Set DIRECT_URL or DATABASE_URL (see .env.example).");
  process.exit(1);
}

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });

async function main() {
  let projects = 0;
  for (const [i, p] of projectsList.entries()) {
    const existing = await prisma.project.findUnique({ where: { slug: p.id } });
    if (existing) continue;
    await prisma.project.create({
      data: {
        slug: p.id,
        badge: p.badge,
        title: p.title,
        category: p.category,
        shortDesc: p.shortDesc,
        problem: p.problem,
        solution: p.solution,
        features: p.features,
        tech: p.tech,
        architecture: p.architecture ?? [],
        screenshots: p.screenshots ?? [],
        result: p.result,
        myContribution: p.myContribution,
        githubUrl: p.githubUrl,
        liveUrl: p.liveUrl,
        image: p.image,
        sortOrder: i,
      },
    });
    projects++;
  }

  let certificates = 0;
  for (const [i, c] of certificatesList.entries()) {
    const existing = await prisma.certificate.findUnique({ where: { slug: c.id } });
    if (existing) continue;
    await prisma.certificate.create({
      data: {
        slug: c.id,
        title: c.title,
        issuer: c.issuer,
        date: c.date,
        credentialId: c.credentialId ?? null,
        badge: c.badge ?? null,
        image: c.image,
        description: c.description,
        sortOrder: i,
      },
    });
    certificates++;
  }

  console.log(`Seed complete: ${projects} project(s) and ${certificates} certificate(s) added.`);
}

main()
  .catch((err) => {
    console.error("Seed failed:", err.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
