"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Eye, Github, X } from "lucide-react";
import { projectsList, type ProjectItem } from "@/lib/data";

function ProjectLinks({ p }: { p: ProjectItem }) {
  if (!p.githubUrl && !p.liveUrl) return null;
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {p.githubUrl && (
        <a
          href={p.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 font-mono text-xs text-[#F5F3EE] transition-all hover:border-[#F07845] hover:text-[#F07845]"
        >
          <Github className="h-3.5 w-3.5 text-[#F07845]" aria-hidden="true" />
          GitHub
          <span className="sr-only"> repository for {p.title} (opens in a new tab)</span>
        </a>
      )}
      {p.liveUrl && (
        <a
          href={p.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-orange inline-flex min-h-[38px] items-center gap-1.5 px-4 text-xs"
        >
          Live Demo
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only"> of {p.title} (opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}

function CaseStudy({ p }: { p: ProjectItem }) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="animate-modal-backdrop fixed inset-0 z-[60] bg-[#252525]/85 backdrop-blur-md" />
      <Dialog.Content className="animate-modal-panel-centered fixed left-1/2 top-1/2 z-[70] max-h-[92dvh] w-[min(94vw,840px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-white/15 bg-[#252525] p-6 text-[#F5F3EE] shadow-dark-card sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#F07845]/40 bg-[#2F2F2E] px-3 py-1 font-mono text-[11px] tracking-wider text-[#F07845]">
              {p.badge}
            </span>
            <Dialog.Title className="mt-3 font-heading text-2xl font-semibold tracking-tight text-[#F5F3EE] sm:text-3xl">
              {p.title}
            </Dialog.Title>
          </div>
          <Dialog.Close
            aria-label="Close case study"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-[#F5F3EE]/70 transition-colors hover:border-[#F07845] hover:text-[#F07845]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </Dialog.Close>
        </div>

        <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-[#2F2F2E]">
          <Image
            src={p.image}
            alt={`${p.title} visual showcase`}
            fill
            sizes="(max-width: 768px) 92vw, 780px"
            className="object-cover"
          />
        </div>

        <Dialog.Description className="mt-5 font-sans text-sm leading-relaxed text-[#F5F3EE]/85 sm:text-base">
          {p.shortDesc}
        </Dialog.Description>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#2F2F2E] p-5">
            <h3 className="label text-[10px] tracking-editorial text-[#F07845]">
              Problem Specification
            </h3>
            <p className="mt-2 font-sans text-xs leading-relaxed text-[#F5F3EE]/80 sm:text-sm">
              {p.problem}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#2F2F2E] p-5">
            <h3 className="label text-[10px] tracking-editorial text-[#F07845]">
              Architecture &amp; Approach
            </h3>
            <p className="mt-2 font-sans text-xs leading-relaxed text-[#F5F3EE]/80 sm:text-sm">
              {p.solution}
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-white/10 bg-[#2F2F2E] p-5">
          <h3 className="label text-[10px] tracking-editorial text-[#F07845]">
            Key Architectural Features
          </h3>
          <ul className="mt-3 space-y-2 font-sans">
            {p.features.map((f) => (
              <li key={f} className="flex gap-2.5 text-xs leading-relaxed text-[#F5F3EE]/85 sm:text-sm">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F07845]"
                  aria-hidden="true"
                />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#2F2F2E] p-5">
            <h3 className="label text-[10px] tracking-editorial text-[#F07845]">
              Engineering Contribution
            </h3>
            <p className="mt-2 font-sans text-xs leading-relaxed text-[#F5F3EE]/80 sm:text-sm">
              {p.myContribution}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#2F2F2E] p-5">
            <h3 className="label text-[10px] tracking-editorial text-[#F07845]">Technology Stack</h3>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#F5F3EE]"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 border-t border-white/10 pt-5">
          <ProjectLinks p={p} />
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

const filters = ["All", ...Array.from(new Set(projectsList.map((p) => p.category)))];

export default function Projects() {
  const [active, setActive] = useState("All");
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const lensRef = useRef<HTMLDivElement | null>(null);

  const shown = active === "All" ? projectsList : projectsList.filter((p) => p.category === active);

  // Desktop Liquid-Glass Project Hover Lens (GSAP quickTo, zero scroll lag)
  useEffect(() => {
    const wrap = gridRef.current;
    const lens = lensRef.current;
    if (!wrap || !lens) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const xTo = gsap.quickTo(lens, "x", { duration: 0.25, ease: "power3.out" });
    const yTo = gsap.quickTo(lens, "y", { duration: 0.25, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      xTo(e.clientX - rect.left - 84);
      yTo(e.clientY - rect.top - 84);
    };

    wrap.addEventListener("pointermove", onMove, { passive: true });
    return () => wrap.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 border-t border-[#252525]/15 bg-[#252525] py-24 text-[#F5F3EE] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#F07845]">
          <span>03 // SELECTED SYSTEMS</span>
          <span className="h-px flex-1 bg-white/12" />
        </div>

        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#F5F3EE] sm:text-5xl">
              Featured{" "}
              <span className="askane-accent-text font-semibold italic">Project</span> Showcase
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#F5F3EE]/75">
              Hover any project card for the liquid preview lens, filter by track, or open detailed
              architectural case studies.
            </p>
          </div>

          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const selected = active === f;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActive(f)}
                  className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                    selected
                      ? "border-[#F07845] bg-[#F07845] font-semibold text-[#252525]"
                      : "border-white/15 bg-[#2F2F2E] text-[#F5F3EE]/75 hover:border-[#F07845] hover:text-[#F5F3EE]"
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Editorial Card Grid matching screenshot layout (zero mobile pin gap) */}
        <div ref={gridRef} className="relative grid grid-cols-1 gap-7 md:grid-cols-2">
          <div
            ref={lensRef}
            aria-hidden="true"
            className={`liquid-lens-rim pointer-events-none absolute top-0 left-0 z-30 hidden h-[168px] w-[168px] overflow-hidden rounded-full border border-white/45 bg-[#252525] transition-opacity duration-200 md:block ${
              hoveredProject ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backdropFilter: "brightness(1.06) contrast(1.05)",
              WebkitBackdropFilter: "brightness(1.06) contrast(1.05)",
            }}
          >
            {hoveredProject && (
              <div className="relative h-full w-full">
                <Image
                  src={hoveredProject.image}
                  alt=""
                  fill
                  sizes="168px"
                  loading="eager"
                  className="scale-110 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#252525]/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-3 text-center">
                  <span className="rounded-full border border-[#F07845]/45 bg-[#252525]/85 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#F5F3EE]">
                    {hoveredProject.badge}
                  </span>
                </div>
              </div>
            )}
          </div>

          {shown.map((p, i) => {
            const num = String(i + 1).padStart(2, "0");
            const total = String(projectsList.length).padStart(2, "0");
            return (
              <article
                key={p.id}
                data-reveal
                onMouseEnter={() => setHoveredProject(p)}
                onMouseLeave={() => setHoveredProject(null)}
                className="card-dark-editorial group flex flex-col justify-between rounded-3xl p-5 hover:border-[#F07845]/50 sm:p-6"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-[#252525]">
                    <Image
                      src={p.image}
                      alt={`${p.title} project preview`}
                      fill
                      loading="eager"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
                    <span className="askane-accent-text font-bold">
                      PROJECT {num} / {total}
                    </span>
                    <span className="text-white/30">·</span>
                    <span className="text-[#F5F3EE]/80">{p.category}</span>
                    <span className="rounded-full border border-[#F07845]/35 bg-[#F07845]/10 px-2.5 py-0.5 text-[10px] text-[#F07845]">
                      {p.badge}
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-xl font-bold tracking-tight text-[#F5F3EE] sm:text-2xl">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F5F3EE]/80">{p.shortDesc}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#F5F3EE]/85"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Dialog.Root>
                    <Dialog.Trigger className="btn-orange min-h-[38px] px-4 font-mono text-xs font-semibold">
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Detailed Case Study</span>
                      <span className="sr-only"> for {p.title}</span>
                    </Dialog.Trigger>
                    <CaseStudy p={p} />
                  </Dialog.Root>
                  <ProjectLinks p={p} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
