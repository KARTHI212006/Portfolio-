import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import CertificateForm, { type CertificateFormValues } from "../certificate-form";

export const metadata = { title: "Edit certificate" };

export default async function EditCertificatePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;

  let initial: CertificateFormValues;
  if (id === "new") {
    const count = await db().certificate.count();
    initial = {
      slug: "", title: "", issuer: "", date: "", credentialId: "", badge: "", image: "",
      description: "", sortOrder: String(count), published: true,
    };
  } else {
    const c = await db().certificate.findUnique({ where: { id } });
    if (!c) notFound();
    initial = {
      slug: c.slug, title: c.title, issuer: c.issuer, date: c.date, credentialId: c.credentialId ?? "",
      badge: c.badge ?? "", image: c.image, description: c.description, sortOrder: String(c.sortOrder),
      published: c.published,
    };
  }

  return (
    <div className="max-w-3xl">
      <h1 className="font-heading text-3xl font-bold tracking-tight">
        {id === "new" ? "New certificate" : "Edit certificate"}
      </h1>
      <CertificateForm id={id} initial={initial} />
    </div>
  );
}
