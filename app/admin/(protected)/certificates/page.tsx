import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { deleteCertificate } from "../../actions";
import { ConfirmButton } from "../../_components/buttons";

export const metadata = { title: "Certificates" };

export default async function CertificatesAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  await requireAdmin();
  const { saved, deleted } = await searchParams;
  const items = await db().certificate.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-heading text-3xl font-bold tracking-tight">Certificates</h1>
        <Link href="/admin/certificates/new" className="btn-red">
          New certificate
        </Link>
      </div>

      {(saved || deleted) && (
        <p role="status" className="mt-6 rounded-2xl border border-line bg-panel p-4 text-sm">
          {saved ? "Certificate saved." : "Certificate deleted."}
        </p>
      )}

      {items.length === 0 ? (
        <p className="mt-10 leading-relaxed text-muted">
          No certificates in the database yet, so the public site shows the built-in defaults. Run{" "}
          <code>npm run db:seed</code> to copy them here for editing, or add one.
        </p>
      ) : (
        <ul className="mt-8 divide-y divide-line rounded-2xl border border-line bg-panel">
          {items.map((c) => (
            <li key={c.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div className="min-w-0">
                <p className="break-words font-medium">{c.title}</p>
                <p className="mt-1 text-sm text-muted">
                  {c.issuer} · order {c.sortOrder} · {c.published ? "Published" : "Hidden"}
                </p>
              </div>
              <div className="flex gap-2">
                <Link href={`/admin/certificates/${c.id}`} className="btn-outline !min-h-[40px] !px-4">
                  Edit<span className="sr-only"> {c.title}</span>
                </Link>
                <form action={deleteCertificate}>
                  <input type="hidden" name="id" value={c.id} />
                  <ConfirmButton message={`Delete “${c.title}” permanently?`}>
                    Delete<span className="sr-only"> {c.title}</span>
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
