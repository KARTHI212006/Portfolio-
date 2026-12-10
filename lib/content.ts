import "server-only";
import {
  certificatesList,
  projectsList,
  type CertificateItem,
  type ProjectItem,
} from "@/lib/data";
import { db, isDbConfigured } from "@/lib/db";

/**
 * Public content loaders. The database (edited from the admin dashboard) is the source of truth once it
 * has rows; `lib/data.ts` is the fallback used when the database is not configured, unreachable, or empty,
 * so the live portfolio can never render blank because of a backend problem.
 */

export async function getProjects(): Promise<ProjectItem[]> {
  if (!isDbConfigured()) return projectsList;
  try {
    const rows = await db().project.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    if (rows.length === 0) return projectsList;
    return rows.map((r) => ({
      id: r.slug,
      badge: r.badge,
      title: r.title,
      category: r.category,
      shortDesc: r.shortDesc,
      problem: r.problem,
      solution: r.solution,
      features: r.features,
      tech: r.tech,
      architecture: r.architecture,
      screenshots: r.screenshots,
      result: r.result,
      myContribution: r.myContribution,
      githubUrl: r.githubUrl,
      liveUrl: r.liveUrl,
      image: r.image,
    }));
  } catch (err) {
    console.error("[content] getProjects fell back to static data:", (err as Error).message);
    return projectsList;
  }
}

export async function getProject(slug: string): Promise<ProjectItem | undefined> {
  return (await getProjects()).find((p) => p.id === slug);
}

export async function getCertificates(): Promise<CertificateItem[]> {
  if (!isDbConfigured()) return certificatesList;
  try {
    const rows = await db().certificate.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    if (rows.length === 0) return certificatesList;
    return rows.map((r) => ({
      id: r.slug,
      title: r.title,
      issuer: r.issuer,
      date: r.date,
      credentialId: r.credentialId ?? undefined,
      badge: r.badge ?? undefined,
      image: r.image,
      description: r.description,
    }));
  } catch (err) {
    console.error("[content] getCertificates fell back to static data:", (err as Error).message);
    return certificatesList;
  }
}
