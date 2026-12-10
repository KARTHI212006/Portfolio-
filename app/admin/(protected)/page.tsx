import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatDate } from "../_components/format";

export default async function AdminDashboard() {
  await requireAdmin();
  const [unread, total, projects, certificates, latest] = await Promise.all([
    db().contactMessage.count({ where: { read: false } }),
    db().contactMessage.count(),
    db().project.count(),
    db().certificate.count(),
    db().contactMessage.findMany({ where: { read: false }, orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  const stats = [
    { label: "Unread messages", value: unread, href: "/admin/messages?filter=unread" },
    { label: "All messages", value: total, href: "/admin/messages" },
    { label: "Projects", value: projects, href: "/admin/projects" },
    { label: "Certificates", value: certificates, href: "/admin/certificates" },
  ];

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold tracking-tight">Dashboard</h1>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label}>
            <Link href={s.href} className="block rounded-2xl border border-line bg-panel p-5 transition-colors hover:border-fg/40">
              <p className="label text-muted">{s.label}</p>
              <p className="mt-3 font-heading text-4xl font-bold">{s.value}</p>
            </Link>
          </li>
        ))}
      </ul>

      {(projects === 0 || certificates === 0) && (
        <p role="status" className="mt-8 rounded-2xl border border-line bg-panel p-4 text-sm leading-relaxed text-muted">
          The public site is showing the built-in default {projects === 0 && "projects"}
          {projects === 0 && certificates === 0 && " and "}
          {certificates === 0 && "certificates"} because the database has none yet. Add some here, or run{" "}
          <code>npm run db:seed</code> to copy the defaults into the database so you can edit them.
        </p>
      )}

      <h2 className="mt-12 font-heading text-xl font-semibold">Latest unread messages</h2>
      {latest.length === 0 ? (
        <p className="mt-4 text-muted">You are all caught up.</p>
      ) : (
        <ul className="mt-4 divide-y divide-line rounded-2xl border border-line bg-panel">
          {latest.map((m) => (
            <li key={m.id} className="p-5">
              <p className="font-medium">
                {m.name} <span className="text-sm font-normal text-muted">&lt;{m.email}&gt;</span>
              </p>
              <p className="mt-1 text-xs text-muted">{formatDate(m.createdAt)}</p>
              <p className="mt-3 line-clamp-2 text-muted">{m.message}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
