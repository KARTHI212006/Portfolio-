import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import ProjectForm, { type ProjectFormValues } from "../project-form";

export const metadata = { title: "Edit project" };

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;

  let initial: ProjectFormValues;
  if (id === "new") {
    const count = await db().project.count();
    initial = {
      slug: "", title: "", badge: "", category: "", shortDesc: "", problem: "", solution: "",
      features: "", tech: "", architecture: "", screenshots: "", result: "", myContribution: "",
      githubUrl: "", liveUrl: "", image: "", sortOrder: String(count), published: true,
    };
  } else {
    const p = await db().project.findUnique({ where: { id } });
    if (!p) notFound();
    initial = {
      slug: p.slug, title: p.title, badge: p.badge, category: p.category, shortDesc: p.shortDesc,
      problem: p.problem, solution: p.solution, features: p.features.join("\n"), tech: p.tech.join("\n"),
      architecture: p.architecture.join("\n"), screenshots: p.screenshots.join("\n"), result: p.result,
      myContribution: p.myContribution, githubUrl: p.githubUrl ?? "", liveUrl: p.liveUrl ?? "",
      image: p.image, sortOrder: String(p.sortOrder), published: p.published,
    };
  }

  return (
    <div className="max-w-3xl">
      <h1 className="font-heading text-3xl font-bold tracking-tight">{id === "new" ? "New project" : "Edit project"}</h1>
      <ProjectForm id={id} initial={initial} />
    </div>
  );
}
