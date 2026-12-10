"use client";

import { useActionState } from "react";
import Link from "next/link";
import { saveProject, type FormState } from "../../actions";
import { AreaField, CheckField, TextField } from "../../_components/fields";
import { SubmitButton } from "../../_components/buttons";

export interface ProjectFormValues {
  slug: string;
  title: string;
  badge: string;
  category: string;
  shortDesc: string;
  problem: string;
  solution: string;
  features: string;
  tech: string;
  architecture: string;
  screenshots: string;
  result: string;
  myContribution: string;
  githubUrl: string;
  liveUrl: string;
  image: string;
  sortOrder: string;
  published: boolean;
}

export default function ProjectForm({ id, initial }: { id: string; initial: ProjectFormValues }) {
  const [state, action] = useActionState<FormState, FormData>(saveProject, {});
  const e = state.errors ?? {};
  const v = (k: keyof ProjectFormValues): string => state.values?.[k] ?? String(initial[k]);
  const published = state.values ? state.values.published === "on" : initial.published;

  return (
    <form action={action} className="mt-8 space-y-6" aria-label="Project form">
      <input type="hidden" name="id" value={id} />
      {state.message && (
        <p role="alert" className="rounded-2xl border border-red/60 p-4 text-sm text-red">
          {state.message}
        </p>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="title" label="Title" defaultValue={v("title")} error={e.title} required />
        <TextField
          name="slug"
          label="Slug (URL id)"
          defaultValue={v("slug")}
          error={e.slug}
          hint="Lowercase letters, numbers, hyphens. Used in /projects/<slug>."
          required
        />
        <TextField name="badge" label="Badge" defaultValue={v("badge")} error={e.badge} placeholder="JAVA & MYSQL" required />
        <TextField name="category" label="Category" defaultValue={v("category")} error={e.category} required />
      </div>
      <AreaField name="shortDesc" label="Overview" defaultValue={v("shortDesc")} error={e.shortDesc} required />
      <div className="grid gap-6 sm:grid-cols-2">
        <AreaField name="problem" label="Problem statement" defaultValue={v("problem")} error={e.problem} rows={4} required />
        <AreaField name="solution" label="Proposed solution" defaultValue={v("solution")} error={e.solution} rows={4} required />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <AreaField name="features" label="Key features" defaultValue={v("features")} error={e.features} hint="One per line." rows={5} required />
        <AreaField name="tech" label="Technologies" defaultValue={v("tech")} error={e.tech} hint="One per line." rows={5} required />
      </div>
      <AreaField
        name="architecture"
        label="Architecture / workflow steps"
        defaultValue={v("architecture")}
        error={e.architecture}
        hint="One step per line, in order. Only describe what the project really does."
        rows={4}
      />
      <AreaField name="myContribution" label="My contribution" defaultValue={v("myContribution")} error={e.myContribution} rows={3} required />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="githubUrl" label="GitHub URL" defaultValue={v("githubUrl")} error={e.githubUrl} placeholder="https://github.com/…" />
        <TextField name="liveUrl" label="Live demo URL" defaultValue={v("liveUrl")} error={e.liveUrl} placeholder="https://…" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          name="image"
          label="Cover image"
          defaultValue={v("image")}
          error={e.image}
          hint="Site path such as /images/photo.webp (file must exist in the repo's public/ folder) or an https URL."
          required
        />
        <AreaField
          name="screenshots"
          label="Extra screenshots"
          defaultValue={v("screenshots")}
          error={e.screenshots}
          hint="One path or https URL per line. The cover image is always shown first."
          rows={3}
        />
      </div>
      <TextField name="result" label="Result (optional)" defaultValue={v("result")} error={e.result} />
      <div className="grid items-end gap-6 sm:grid-cols-2">
        <TextField name="sortOrder" label="Sort order" defaultValue={v("sortOrder")} error={e.sortOrder} hint="Lower numbers appear first. The first project is shown as the featured card." />
        <CheckField name="published" label="Published (visible on the public site)" defaultChecked={published} />
      </div>
      <div className="flex flex-wrap gap-3 pt-2">
        <SubmitButton>Save project</SubmitButton>
        <Link href="/admin/projects" className="btn-outline">
          Cancel
        </Link>
      </div>
    </form>
  );
}
