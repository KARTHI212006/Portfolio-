import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { deleteProject } from "../../actions";
import { ConfirmButton } from "../../_components/buttons";

export const metadata = { title: "Projects" };

export default async function ProjectsAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  await requireAdmin();
  const { saved, deleted } = await searchParams;
  const projects = await db().project.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-heading text-3xl font-bold tracking-tight">Projects</h1>
        <Link href="/admin/projects/new" className="btn-red">
          New project
        </Link>
      </div>

      {(saved || deleted) && (
        <p role="status" className="mt-6 rounded-2xl border border-line bg-panel p-4 text-sm">
          {saved ? "Project saved." : "Project deleted."}
        </p>
      )}

      {projects.length === 0 ? (
        <p className="mt-10 leading-relaxed text-muted">
          No projects in the database yet, so the public site shows the built-in defaults. Run{" "}
          <code>npm run db:seed</code> to copy them here for editing, or add one.
        </p>
      ) : (
        <ul className="mt-8 divide-y divide-line rounded-2xl border border-line bg-panel">
          {projects.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div className="min-w-0">
                <p className="break-words font-medium">{p.title}</p>
                <p className="mt-1 text-sm text-muted">
                  /projects/{p.slug} · order {p.sortOrder} · {p.published ? "Published" : "Hidden"}
                </p>
              </div>
              <div className="flex gap-2">
                <Link href={`/admin/projects/${p.id}`} className="btn-outline !min-h-[40px] !px-4">
                  Edit<span className="sr-only"> {p.title}</span>
                </Link>
                <form action={deleteProject}>
                  <input type="hidden" name="id" value={p.id} />
                  <ConfirmButton message={`Delete “${p.title}” permanently?`}>
                    Delete<span className="sr-only"> {p.title}</span>
                  </ConfirmButton>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
