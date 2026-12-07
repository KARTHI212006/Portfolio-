# Karthikeyan S. — Software Developer Portfolio

Personal Software Developer portfolio of **Karthikeyan S.** (`B.E. Computer Science & Engineering`, Class of 2027, CGPA `8.94/10`), built with Next.js 15 App Router, TypeScript, Tailwind CSS, GSAP, and Prisma/PostgreSQL.

- **Production URL:** https://s-karthikeyan-portfolio.vercel.app/
- **Repository:** https://github.com/KARTHI212006/Portfolio-

---

## Visual Direction & Key Features

- **Askane-Inspired Warm Editorial Palette:** Warm White (`#F5F3EE`) & Clean White (`#FFFFFF`) surfaces paired with Charcoal (`#252525`) typography and high-contrast showcase sections (`Selected Works`, `Contact`, `Footer`), accented selectively with Warm Orange (`#F07845`) and Soft Pink (`#E85D86`).
- **Interactive Classical Bust Hero:** Marble Hellenic bust centerpiece featuring `gsap.quickTo` 3D tilt/parallax, anatomical perimeter particle dynamics on `<canvas>`, a desktop circular liquid-glass magnification lens (`feTurbulence` / `feDisplacementMap`), and a lightweight static fallback on mobile/touch & `prefers-reduced-motion`.
- **Interactive Showcase & Credentials:** Filterable project case studies (`Radix Dialog`) with liquid-glass hover preview lens, selectable capability cards, verified certificate modals, and an API-backed contact form (`POST /api/contact`).

---

## Local Development

```bash
npm install
npx prisma generate
npm run dev
```

### Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start Next.js development server |
| `npm run typecheck` | Run strict TypeScript validation (`tsc --noEmit`) |
| `npm run build` | Generate Prisma Client and run `next build` |
| `npm run start` | Serve production Next.js server (`next start`) |

---

## Environment Variables

Configure these variables in `.env` locally and inside **Vercel Project Settings → Environment Variables** (never commit secret values):

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | For Contact persistence | PostgreSQL / Neon pooled connection string used by Prisma |
| `DATABASE_URL_UNPOOLED` | For Prisma migrations | Direct database connection string |
| `UPSTASH_REDIS_REST_URL` | Optional | Upstash Redis REST endpoint for distributed contact rate limiting |
| `UPSTASH_REDIS_REST_TOKEN` | Optional | Upstash Redis REST token (falls back to in-memory per-IP limiter if omitted) |

---

## Deployment Architecture (Vercel)

- Uses standard **Next.js App Router** output (removed legacy `output: "export"` so `/api/contact` and `/api/health` run cleanly as Serverless Functions on Vercel).
- `"build": "prisma generate && next build"` guarantees Prisma Client is generated during CI/Vercel builds even when `lib/generated/prisma` is gitignored.
