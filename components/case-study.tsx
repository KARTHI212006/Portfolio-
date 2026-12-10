import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import type { ProjectItem } from "@/lib/data";

export function ProjectLinks({ p }: { p: ProjectItem }) {
  if (!p.githubUrl && !p.liveUrl) return null;
  return (
    <div className="flex flex-wrap gap-3">
      {p.githubUrl && (
        <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-outline !min-h-[40px] !px-4">
          <Github className="h-4 w-4" aria-hidden="true" />
          GitHub
          <span className="sr-only"> repository for {p.title} (opens in a new tab)</span>
        </a>
      )}
      {p.liveUrl && (
        <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-red !min-h-[40px] !px-4">
          Live demo
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only"> of {p.title} (opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}

/**
 * The full case study: used inside the dialog on the home page and on the dedicated /projects/[slug] page.
 * Everything shown comes from the project record (database or lib/data.ts); nothing is generated.
 */
export function CaseStudyBody({ p, level = 3 }: { p: ProjectItem; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  const shots = Array.from(new Set([p.image, ...(p.screenshots ?? [])]));
  const steps = p.architecture ?? [];

  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <H className="label text-muted">Problem</H>
          <p className="mt-2 leading-relaxed">{p.problem}</p>
        </div>
        <div>
          <H className="label text-muted">Proposed solution</H>
          <p className="mt-2 leading-relaxed">{p.solution}</p>
        </div>
      </div>

      {steps.length > 0 && (
        <>
          <H className="label mt-8 text-muted">Architecture / workflow</H>
          <ol className="mt-4 space-y-3">
            {steps.map((step, i) => (
              <li key={step} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-red text-xs font-semibold text-red"
                >
                  {i + 1}
                </span>
                <span className="pt-0.5 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </>
      )}

      <H className="label mt-8 text-muted">Key features</H>
      <ul className="mt-3 space-y-2">
        {p.features.map((f) => (
          <li key={f} className="flex gap-3 leading-relaxed">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>

      <H className="label mt-8 text-muted">My contribution</H>
      <p className="mt-2 leading-relaxed">{p.myContribution}</p>

      <H className="label mt-8 text-muted">Technologies used</H>
      <ul className="mt-3 flex flex-wrap gap-2">
        {p.tech.map((t) => (
          <li key={t} className="chip">
            {t}
          </li>
        ))}
      </ul>

      <H className="label mt-8 text-muted">Screenshots</H>
      <ul className="mt-3 grid gap-4 sm:grid-cols-2">
        {shots.map((src, i) => (
          <li key={src} className={shots.length === 1 ? "sm:col-span-2" : ""}>
            <figure className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-panel">
              <Image
                src={src}
                alt={i === 0 ? `${p.title} project preview` : `${p.title} screenshot ${i + 1}`}
                fill
                loading="lazy"
                sizes="(min-width: 768px) 420px, 90vw"
                className="object-cover"
              />
            </figure>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <ProjectLinks p={p} />
      </div>
    </div>
  );
}
