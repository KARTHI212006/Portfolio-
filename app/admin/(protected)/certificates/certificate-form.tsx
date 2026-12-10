"use client";

import { useActionState } from "react";
import Link from "next/link";
import { saveCertificate, type FormState } from "../../actions";
import { AreaField, CheckField, TextField } from "../../_components/fields";
import { SubmitButton } from "../../_components/buttons";

export interface CertificateFormValues {
  slug: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  badge: string;
  image: string;
  description: string;
  sortOrder: string;
  published: boolean;
}

export default function CertificateForm({ id, initial }: { id: string; initial: CertificateFormValues }) {
  const [state, action] = useActionState<FormState, FormData>(saveCertificate, {});
  const e = state.errors ?? {};
  const v = (k: keyof CertificateFormValues): string => state.values?.[k] ?? String(initial[k]);
  const published = state.values ? state.values.published === "on" : initial.published;

  return (
    <form action={action} className="mt-8 space-y-6" aria-label="Certificate form">
      <input type="hidden" name="id" value={id} />
      {state.message && (
        <p role="alert" className="rounded-2xl border border-red/60 p-4 text-sm text-red">
          {state.message}
        </p>
      )}
      <TextField name="title" label="Title" defaultValue={v("title")} error={e.title} required />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="issuer" label="Issuer" defaultValue={v("issuer")} error={e.issuer} required />
        <TextField name="date" label="Date" defaultValue={v("date")} error={e.date} placeholder="10 April 2026" required />
        <TextField name="credentialId" label="Credential ID (optional)" defaultValue={v("credentialId")} error={e.credentialId} />
        <TextField name="badge" label="Badge (optional)" defaultValue={v("badge")} error={e.badge} />
      </div>
      <AreaField name="description" label="Description" defaultValue={v("description")} error={e.description} rows={4} required />
      <TextField
        name="image"
        label="Certificate image"
        defaultValue={v("image")}
        error={e.image}
        hint="Site path such as /certificates/name.webp (file must exist in the repo's public/ folder) or an https URL."
        required
      />
      <TextField
        name="slug"
        label="Slug (id)"
        defaultValue={v("slug")}
        error={e.slug}
        hint="Lowercase letters, numbers and hyphens."
        required
      />
      <div className="grid items-end gap-6 sm:grid-cols-2">
        <TextField name="sortOrder" label="Sort order" defaultValue={v("sortOrder")} error={e.sortOrder} hint="Lower numbers appear first." />
        <CheckField name="published" label="Published (visible on the public site)" defaultChecked={published} />
      </div>
      <div className="flex flex-wrap gap-3 pt-2">
        <SubmitButton>Save certificate</SubmitButton>
        <Link href="/admin/certificates" className="btn-outline">
          Cancel
        </Link>
      </div>
    </form>
  );
}
