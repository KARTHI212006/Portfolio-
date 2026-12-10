/**
 * Input validation shared by the client form and the server (the server result is the one that counts).
 * Hand-written to avoid adding a schema-validation dependency.
 */

export type Result<T> = { ok: true; value: T } | { ok: false; errors: Record<string, string> };

// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function clean(input: unknown): string {
  return typeof input === "string" ? input.replace(CONTROL, "").trim() : "";
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

export const CONTACT_LIMITS = { nameMin: 2, nameMax: 80, messageMin: 10, messageMax: 2000, emailMax: 254 };

export function validateContact(raw: Record<string, unknown>): Result<ContactInput> {
  const name = clean(raw.name);
  const email = clean(raw.email).toLowerCase();
  const message = clean(raw.message);
  const errors: Record<string, string> = {};
  if (name.length < CONTACT_LIMITS.nameMin) errors.name = "Enter your name.";
  else if (name.length > CONTACT_LIMITS.nameMax) errors.name = `Keep your name under ${CONTACT_LIMITS.nameMax} characters.`;
  if (!EMAIL.test(email) || email.length > CONTACT_LIMITS.emailMax) errors.email = "Enter a valid email address.";
  if (message.length < CONTACT_LIMITS.messageMin) errors.message = "Write at least a short message.";
  else if (message.length > CONTACT_LIMITS.messageMax)
    errors.message = `Keep your message under ${CONTACT_LIMITS.messageMax} characters.`;
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value: { name, email, message } };
}

/* ---------- Admin content validation ---------- */

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isHttpUrl(v: string): boolean {
  try {
    const u = new URL(v);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

/** Image/asset reference: a site path like /images/x.jpg, or an https URL. Blocks javascript:, data: and path tricks. */
function isImageRef(v: string): boolean {
  if (v.startsWith("/")) return !v.startsWith("//") && !v.includes("..") && !/[\s\\]/.test(v);
  try {
    return new URL(v).protocol === "https:";
  } catch {
    return false;
  }
}

function lines(v: unknown): string[] {
  return clean(typeof v === "string" ? v.replace(/\r/g, "") : "")
    .split("\n")
    .map((s) => clean(s))
    .filter(Boolean);
}

function text(
  errors: Record<string, string>,
  key: string,
  v: unknown,
  label: string,
  max: number,
  required = true
): string {
  const s = clean(v);
  if (required && !s) errors[key] = `${label} is required.`;
  else if (s.length > max) errors[key] = `${label} must be ${max} characters or fewer.`;
  return s;
}

function list(errors: Record<string, string>, key: string, v: unknown, label: string, requiredCount = 0): string[] {
  const items = lines(v);
  if (items.length < requiredCount) errors[key] = `Add at least ${requiredCount} ${label.toLowerCase()} (one per line).`;
  else if (items.length > 20) errors[key] = `${label}: at most 20 lines.`;
  else if (items.some((i) => i.length > 300)) errors[key] = `${label}: each line must be 300 characters or fewer.`;
  return items;
}

function optionalUrl(errors: Record<string, string>, key: string, v: unknown, label: string): string | null {
  const s = clean(v);
  if (!s) return null;
  if (!isHttpUrl(s) || s.length > 500) errors[key] = `${label} must be a valid http(s) URL.`;
  return s;
}

function imageRef(errors: Record<string, string>, key: string, v: unknown, label: string): string {
  const s = clean(v);
  if (!s) errors[key] = `${label} is required.`;
  else if (!isImageRef(s) || s.length > 500) errors[key] = `${label} must be a site path like /images/photo.jpg or an https URL.`;
  return s;
}

function sortOrder(errors: Record<string, string>, v: unknown): number {
  const n = Number(clean(v) || 0);
  if (!Number.isInteger(n) || n < -1000 || n > 1000) {
    errors.sortOrder = "Sort order must be a whole number between -1000 and 1000.";
    return 0;
  }
  return n;
}

export interface ProjectInput {
  slug: string;
  badge: string;
  title: string;
  category: string;
  shortDesc: string;
  problem: string;
  solution: string;
  features: string[];
  tech: string[];
  architecture: string[];
  screenshots: string[];
  result: string;
  myContribution: string;
  githubUrl: string | null;
  liveUrl: string | null;
  image: string;
  sortOrder: number;
  published: boolean;
}

export function validateProject(form: FormData): Result<ProjectInput> {
  const errors: Record<string, string> = {};
  const slug = clean(form.get("slug")).toLowerCase();
  if (!SLUG.test(slug) || slug.length > 60) errors.slug = "Use lowercase letters, numbers and hyphens only (max 60).";

  const screenshots = list(errors, "screenshots", form.get("screenshots"), "Screenshots");
  if (!errors.screenshots && screenshots.some((s) => !isImageRef(s)))
    errors.screenshots = "Each screenshot must be a site path like /images/x.png or an https URL.";

  const value: ProjectInput = {
    slug,
    badge: text(errors, "badge", form.get("badge"), "Badge", 40),
    title: text(errors, "title", form.get("title"), "Title", 120),
    category: text(errors, "category", form.get("category"), "Category", 60),
    shortDesc: text(errors, "shortDesc", form.get("shortDesc"), "Overview", 400),
    problem: text(errors, "problem", form.get("problem"), "Problem", 1000),
    solution: text(errors, "solution", form.get("solution"), "Solution", 1000),
    features: list(errors, "features", form.get("features"), "Features", 1),
    tech: list(errors, "tech", form.get("tech"), "Technologies", 1),
    architecture: list(errors, "architecture", form.get("architecture"), "Workflow steps"),
    screenshots,
    result: text(errors, "result", form.get("result"), "Result", 500, false),
    myContribution: text(errors, "myContribution", form.get("myContribution"), "Contribution", 1000),
    githubUrl: optionalUrl(errors, "githubUrl", form.get("githubUrl"), "GitHub URL"),
    liveUrl: optionalUrl(errors, "liveUrl", form.get("liveUrl"), "Live demo URL"),
    image: imageRef(errors, "image", form.get("image"), "Cover image"),
    sortOrder: sortOrder(errors, form.get("sortOrder")),
    published: form.get("published") === "on",
  };
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value };
}

export interface CertificateInput {
  slug: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string | null;
  badge: string | null;
  image: string;
  description: string;
  sortOrder: number;
  published: boolean;
}

export function validateCertificate(form: FormData): Result<CertificateInput> {
  const errors: Record<string, string> = {};
  const slug = clean(form.get("slug")).toLowerCase();
  if (!SLUG.test(slug) || slug.length > 60) errors.slug = "Use lowercase letters, numbers and hyphens only (max 60).";
  const value: CertificateInput = {
    slug,
    title: text(errors, "title", form.get("title"), "Title", 160),
    issuer: text(errors, "issuer", form.get("issuer"), "Issuer", 160),
    date: text(errors, "date", form.get("date"), "Date", 80),
    credentialId: text(errors, "credentialId", form.get("credentialId"), "Credential ID", 80, false) || null,
    badge: text(errors, "badge", form.get("badge"), "Badge", 60, false) || null,
    image: imageRef(errors, "image", form.get("image"), "Image"),
    description: text(errors, "description", form.get("description"), "Description", 1000),
    sortOrder: sortOrder(errors, form.get("sortOrder")),
    published: form.get("published") === "on",
  };
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value };
}
