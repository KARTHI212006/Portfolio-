# Karthikeyan S. — Software Developer Portfolio

Personal portfolio of **Karthikeyan S.**, Software Developer and final-year B.E. Computer Science & Engineering student (2027) from Salem, Tamil Nadu.

**Live:** https://s-karthikeyan-portfolio.vercel.app

## Stack

| Area | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 15 (App Router, static export) | Fast static HTML, no server needed |
| UI | React 19, TypeScript, Tailwind CSS 3 | Typed components, single token system |
| Motion | GSAP + ScrollTrigger | One animation library; transform/opacity only |
| Type | Geist Sans / Geist Mono, self-hosted Latin subsets in `app/fonts` | ~43 kB total, no external requests |
| Icons | lucide-react | Tree-shaken SVG icons |

## Structure

```
app/            layout (metadata, JSON-LD), page, global styles
components/     one file per section + loader, nav, motion
lib/data.ts     ALL content — edit text here, not in components
public/         images (WebP), certificates, résumé PDF, OG image
```

## Content rules

Every claim in `lib/data.ts` is backed by the résumé, a certificate image, a public repository, or the owner's confirmation. Missing details are labelled as such — never invented.

## Scripts

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to /out
```

## Contact form

There is no backend. The form validates input and opens the visitor's email app with a pre-filled message. To add stored submissions later, add a serverless route or a form service and keep credentials in Vercel environment variables (never in client code).

## Design

"Graphite / Signal": graphite neutrals with a single lime signal accent, oversized Geist display type, a static CSS perspective grid in the hero, line-reveal headings, and a scroll-stacked project showcase. The hero entrance is pure CSS so content paints on the first frame; the load indicator is a 2px CSS bar that never covers content. Motion is skipped for `prefers-reduced-motion`.
