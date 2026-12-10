import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth";
import { isDbConfigured } from "@/lib/db";
import { hasAuthSecret } from "@/lib/security";
import LoginForm from "./login-form";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const configured = isDbConfigured() && hasAuthSecret();
  if (configured && (await getAdmin())) redirect("/admin");

  return (
    <main className="grid min-h-[100dvh] place-items-center bg-ink px-5 py-16">
      <div className="w-full max-w-md rounded-3xl border border-line bg-panel p-7 shadow-card sm:p-9">
        <p className="label text-red">Private area</p>
        <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight">Admin sign in</h1>
        {configured ? (
          <LoginForm />
        ) : (
          <div role="status" className="mt-6 rounded-2xl border border-line bg-ink p-4 text-sm leading-relaxed text-muted">
            The admin backend is not configured on this deployment yet. Set <code>DATABASE_URL</code> and{" "}
            <code>AUTH_SECRET</code>, run the database migration, then create the admin account (see{" "}
            <code>docs/BACKEND.md</code>).
          </div>
        )}
      </div>
    </main>
  );
}
