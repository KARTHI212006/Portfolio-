"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { endSession, requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { validateCertificate, validateProject } from "@/lib/validation";

/**
 * Every exported function here is a public HTTP endpoint (that is how Server Actions work), so each one
 * starts with requireAdmin(). Never rely only on the layout or the middleware for authorization.
 */

export interface FormState {
  errors?: Record<string, string>;
  values?: Record<string, string>;
  message?: string;
}

const refreshSite = () => revalidatePath("/", "layout");

function echo(form: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of form.entries()) if (typeof v === "string") out[k] = v;
  return out;
}

function errorCode(e: unknown): string | undefined {
  return (e as { code?: string })?.code;
}

function idOf(form: FormData): string {
  const id = form.get("id");
  return typeof id === "string" && id.length > 0 && id.length <= 64 ? id : "";
}

export async function logoutAction() {
  await endSession();
  redirect("/admin/login");
}

/* ---------- Messages ---------- */

export async function setMessageRead(form: FormData) {
  await requireAdmin();
  const id = idOf(form);
  if (!id) return;
  await db().contactMessage.updateMany({ where: { id }, data: { read: form.get("read") === "1" } });
  revalidatePath("/admin", "layout");
}

export async function markAllMessagesRead() {
  await requireAdmin();
  await db().contactMessage.updateMany({ where: { read: false }, data: { read: true } });
  revalidatePath("/admin", "layout");
}

export async function deleteMessage(form: FormData) {
  await requireAdmin();
  const id = idOf(form);
  if (!id) return;
  await db().contactMessage.deleteMany({ where: { id } });
  revalidatePath("/admin", "layout");
}

/* ---------- Projects ---------- */

export async function saveProject(_prev: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const id = idOf(form);
  const result = validateProject(form);
  if (!result.ok) return { errors: result.errors, values: echo(form) };
  try {
    if (id && id !== "new") await db().project.update({ where: { id }, data: result.value });
    else await db().project.create({ data: result.value });
  } catch (e) {
    if (errorCode(e) === "P2002") return { errors: { slug: "That slug is already used." }, values: echo(form) };
    if (errorCode(e) === "P2025") return { message: "This project no longer exists.", values: echo(form) };
    console.error("[admin] saveProject failed:", (e as Error).message);
    return { message: "Could not save the project. Please try again.", values: echo(form) };
  }
  refreshSite();
  redirect("/admin/projects?saved=1");
}

export async function deleteProject(form: FormData) {
  await requireAdmin();
  const id = idOf(form);
  if (!id) return;
  await db().project.deleteMany({ where: { id } });
  refreshSite();
  redirect("/admin/projects?deleted=1");
}

/* ---------- Certificates ---------- */

export async function saveCertificate(_prev: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const id = idOf(form);
  const result = validateCertificate(form);
  if (!result.ok) return { errors: result.errors, values: echo(form) };
  try {
    if (id && id !== "new") await db().certificate.update({ where: { id }, data: result.value });
    else await db().certificate.create({ data: result.value });
  } catch (e) {
    if (errorCode(e) === "P2002") return { errors: { slug: "That slug is already used." }, values: echo(form) };
    if (errorCode(e) === "P2025") return { message: "This certificate no longer exists.", values: echo(form) };
    console.error("[admin] saveCertificate failed:", (e as Error).message);
    return { message: "Could not save the certificate. Please try again.", values: echo(form) };
  }
  refreshSite();
  redirect("/admin/certificates?saved=1");
}

export async function deleteCertificate(form: FormData) {
  await requireAdmin();
  const id = idOf(form);
  if (!id) return;
  await db().certificate.deleteMany({ where: { id } });
  refreshSite();
  redirect("/admin/certificates?deleted=1");
}
