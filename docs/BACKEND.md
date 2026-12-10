# Backend setup: Neon + Prisma + admin dashboard

The portfolio now runs as a server-rendered Next.js app on Vercel. The contact form and the private admin
dashboard store data in **Neon PostgreSQL** through **Prisma 7**. Until you configure the variables below, the
public site still works: it shows the built-in content from `lib/data.ts`, the contact form falls back to opening
the visitor's email app, and `/admin/login` explains that the backend is not configured.

## Environment variables

| Variable | Required | Where it is used | How to get it |
| --- | --- | --- | --- |
| `DATABASE_URL` | Yes | The running app (contact API, admin, content) | Neon console → your project → **Connect** → enable **Connection pooling** → copy the string (host contains `-pooler`) |
| `DIRECT_URL` | Yes, for migrations | `npm run db:migrate`, seed and admin scripts (run on your computer) | Same Connect dialog with pooling **off** (host has no `-pooler`) |
| `AUTH_SECRET` | Yes | HMACs IP addresses and emails used by the rate limiter. Contact and login are disabled without it | `openssl rand -base64 48` (32+ characters) |
| `GITHUB_TOKEN` | Optional | Raises the GitHub API limit for the repositories widget from 60 to 5,000 requests/hour | github.com → Settings → Developer settings → fine-grained token with **public repositories, read-only** access and no other permissions |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Only for one command | `npm run admin:create` (run locally; **never set these on Vercel**) | You choose them. The password must be 12 to 128 characters |

Set the first three (and optionally `GITHUB_TOKEN`) in **Vercel → Project → Settings → Environment Variables**.
For a preview deployment, scope them to **Preview** and point them at a separate Neon **branch** so previews never
touch production data. Nothing is read from the browser: none of these variables use the `NEXT_PUBLIC_` prefix, so
none can reach frontend code.

## One-time setup

1. Create a Neon project (a free plan is enough). Copy the pooled and direct connection strings.
2. On your computer, copy `.env.example` to `.env.local` and fill in `DATABASE_URL`, `DIRECT_URL` and `AUTH_SECRET`.
3. Apply the schema: `npm run db:migrate`
4. Copy the built-in projects and certificates into the database so you can edit them: `npm run db:seed`
   (safe to re-run; it never overwrites rows you edited).
5. Create your admin account:
   `ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='a-long-unique-passphrase' npm run admin:create`
   Running it again with the same email resets the password and signs out every session.
6. Add the same `DATABASE_URL` and `AUTH_SECRET` to Vercel and redeploy. Sign in at `/admin/login`.

## How it works

- **Contact form** → `POST /api/contact`. The server re-validates everything, requires a same-origin request,
  caps the body at 10 KB, rejects filled honeypots and instant submits (with a fake success so bots learn nothing),
  and rate limits to 5 messages per IP per hour plus 200 per hour overall. Only an HMAC of the IP is stored.
- **Admin** → `/admin`. A random session token is stored in an `HttpOnly`, `Secure`, `SameSite=Lax` cookie
  (`__Host-` prefixed in production). Only its SHA-256 hash is in the database, so a database leak cannot be
  replayed as a login, and signing out deletes the session server-side. Passwords are hashed with scrypt.
  Login is rate limited per IP and per email, and the error message is the same for unknown emails and wrong passwords.
- **Authorization is checked in three places:** the middleware (cookie present), the protected layout and pages
  (session valid in the database), and **every server action**, because each action is a public HTTP endpoint.
- **Public content** comes from the database when it has rows and from `lib/data.ts` otherwise, so a database
  outage can never blank the public site.
- Images for projects and certificates are referenced by path (for example `/images/photo.webp`). Upload the file
  to `public/` in the repository first; the admin does not upload files.

## Known limits and notes

- A single admin account is supported. There is no signup page by design.
- Rate-limit counters live in Postgres (works across serverless instances), so each contact attempt costs one
  small query.
- The GitHub contribution *graph* needs an authenticated GraphQL call, so the widget shows recent public activity
  from the public events feed (about the last 90 days) and links to your profile for the full graph.
- `npm run build` runs `prisma generate`; it needs network access to download Prisma's engines (available on Vercel).
