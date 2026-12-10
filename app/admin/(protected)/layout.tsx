import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { db, isDbConfigured } from "@/lib/db";
import { logoutAction } from "../actions";

export const dynamic = "force-dynamic";

const nav = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/certificates", label: "Certificates" },
];

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  if (!isDbConfigured()) redirect("/admin/login");
  const admin = await requireAdmin();
  const unread = await db().contactMessage.count({ where: { read: false } });

  return (
    <div className="min-h-[100dvh] bg-ink text-fg">
      <header className="border-b border-line bg-black/60">
        <div className="container-x flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
          <nav aria-label="Admin" className="flex flex-wrap items-center gap-1">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full px-3.5 text-sm text-muted transition-colors hover:text-fg"
              >
                {n.label}
                {n.href === "/admin/messages" && unread > 0 && (
                  <span className="rounded-full bg-red-deep px-2 py-0.5 text-xs font-semibold text-white">
                    {unread}
                    <span className="sr-only"> unread</span>
                  </span>
                )}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3 text-sm">
            <Link href="/" className="text-muted hover:text-fg">
              View site
            </Link>
            <span className="hidden text-muted sm:inline" title="Signed in as">
              {admin.email}
            </span>
            <form action={logoutAction}>
              <button type="submit" className="btn-outline !min-h-[40px] !px-4">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="container-x py-10">{children}</main>
    </div>
  );
}
