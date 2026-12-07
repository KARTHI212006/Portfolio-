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
      <Dialog.Content className="animate-modal-panel fixed left-1/2 top-1/2 z-[70] max-h-[92dvh] w-[min(94vw,840px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-white/15 bg-[#252525] p-6 text-[#F5F3EE] shadow-dark-card sm:p-8">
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

function ProjectRow({
  p,
  flip,
  index,
  onHoverChange,
}: {
  p: ProjectItem;
  flip: boolean;
  index: number;
  onHoverChange: (item: ProjectItem | null) => void;
}) {
  const indexStr = String(index + 1).padStart(2, "0");

  return (
    <article
      onMouseEnter={() => onHoverChange(p)}
      onMouseLeave={() => onHoverChange(null)}
      className="grid gap-6 lg:grid-cols-2 lg:gap-8"
    >
      {/* Photo Card */}
      <div
        className={`group relative aspect-[16/10] w-full min-w-0 self-start overflow-hidden rounded-2xl border border-white/12 bg-[#2F2F2E] shadow-dark-card transition-all duration-300 hover:border-[#F07845]/60 ${
          flip ? "lg:order-2" : ""
        }`}
      >
        <Image
          src={p.image}
          alt={`${p.title} project preview`}
          fill
          loading="eager"
          sizes="(min-width: 1024px) 580px, 94vw"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#252525]/85 via-[#252525]/15 to-transparent" />
        <span className="label absolute left-3.5 top-3.5 rounded-full border border-white/20 bg-[#252525]/85 px-3 py-1 font-mono text-[10px] text-[#F5F3EE] backdrop-blur-sm">
          FOLIO REF. {indexStr} · {p.badge}
        </span>
      </div>

      {/* Details Card */}
      <div className="card-dark-editorial flex flex-col justify-between p-6 hover:border-[#F07845]/45 sm:p-8">
        <div>
          <div className="flex items-center justify-between gap-3 font-mono text-xs text-[#F07845]">
            <span>{p.category.toUpperCase()}</span>
            <span className="text-[#F5F3EE]/60">[{indexStr} / 05]</span>
          </div>
          <h3 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-[#F5F3EE] sm:text-3xl">
            {p.title}
          </h3>
          <p className="mt-3 font-sans text-sm leading-relaxed text-[#F5F3EE]/80 sm:text-base">
            {p.shortDesc}
          </p>

          <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-white/10 py-5">
            {p.highlights.map((h) => (
              <div key={h.label}>
                <dd className="font-heading text-lg font-semibold text-[#F5F3EE] sm:text-2xl">
                  {h.value}
                </dd>
                <dt className="mt-1 font-mono text-[10px] leading-snug text-[#F5F3EE]/60 sm:text-[11px]">
                  {h.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-6">
          <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
            {p.tech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#F5F3EE]/90"
              >
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Dialog.Root>
              <Dialog.Trigger className="btn-dark-outline min-h-[38px] px-4 font-mono text-xs font-medium">
                <Eye className="h-3.5 w-3.5 text-[#F07845]" aria-hidden="true" />
                <span>Detailed Case Study</span>
                <span className="sr-only"> for {p.title}</span>
              </Dialog.Trigger>
              <CaseStudy p={p} />
            </Dialog.Root>
            <ProjectLinks p={p} />
          </div>
        </div>
      </div>
    </article>
  );
}

const filters = ["All", ...Array.from(new Set(projectsList.map((p) => p.category)))];

export default function Projects() {
  const [active, setActive] = useState("All");
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const listWrapRef = useRef<HTMLDivElement | null>(null);
  const lensRef = useRef<HTMLDivElement | null>(null);

  const shown = active === "All" ? projectsList : projectsList.filter((p) => p.category === active);

  // Desktop Liquid-Glass Project Hover Lens driven via GSAP quickTo (zero scroll lag)
  useEffect(() => {
    const wrap = listWrapRef.current;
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
      className="relative scroll-mt-24 border-t border-[#252525]/15 bg-[#252525] pb-28 pt-20 text-[#F5F3EE]"
    >
      <div className="container-x relative z-10">
        <div data-reveal className="max-w-3xl">
          <p className="label text-[11px] tracking-editorial text-[#F07845] sm:text-xs">
            02 / Selected Works · Portfolio Catalog
          </p>
          <div className="mt-3 block">
            <h2 className="display text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] tracking-[-0.035em] text-[#F5F3EE]">
              Selected
              <span className="askane-accent-text block text-[0.66em]">
                Architectures &amp; Builds
              </span>
            </h2>
          </div>
          <p className="mt-5 max-w-[56ch] font-sans text-base leading-relaxed text-[#F5F3EE]/80 sm:text-lg">
            Software systems spanning Java and MySQL architectures, IoT sensor automation, and
            responsive web platforms. Hover to preview with the liquid-glass lens or inspect any
            case study.
          </p>
        </div>

        {/* Category Filters */}
        <div
          data-reveal
          role="group"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {filters.map((f) => {
            const isSelected = active === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActive(f)}
                className={`min-h-[40px] rounded-full border px-4 font-mono text-xs transition-all ${
                  isSelected
                    ? "border-[#F07845] bg-[#F07845] font-semibold text-[#252525] shadow-editorial"
                    : "border-white/15 bg-[#2F2F2E] text-[#F5F3EE]/75 hover:border-[#F07845] hover:text-[#F5F3EE]"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
        </p>

        {/* Project List + Floating Liquid-Glass Preview Lens */}
        <div ref={listWrapRef} className="relative mt-10 space-y-8">
          <div
            ref={lensRef}
            aria-hidden="true"
            className={`liquid-lens-rim pointer-events-none fixed top-0 left-0 z-30 hidden h-[168px] w-[168px] overflow-hidden rounded-full border border-white/45 bg-[#252525] transition-opacity duration-200 md:block ${
              hoveredProject ? "opacity-100" : "opacity-0"
            }`}
            style={{
              position: "absolute",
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

          {shown.map((p, i) => (
            <ProjectRow
              key={p.id}
              p={p}
              flip={i % 2 === 1}
              index={i}
              onHoverChange={setHoveredProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
