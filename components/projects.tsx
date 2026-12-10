"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Eye, Github, X } from "lucide-react";
import { projectsList, type ProjectItem } from "@/lib/data";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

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
      <Dialog.Content
        data-lenis-prevent
        className="animate-modal-panel-centered fixed left-1/2 top-1/2 z-[70] max-h-[92dvh] w-[min(94vw,840px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-white/15 bg-[#252525] p-6 text-[#F5F3EE] shadow-dark-card sm:p-8"
      >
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

const LENS_SIZE = 136;
const LENS_HALF = LENS_SIZE / 2;

type CapabilityListener = () => void;

const hoverCapabilityListeners = new Set<CapabilityListener>();
let hoverMediaQuery: MediaQueryList | null = null;
let reducedMotionQuery: MediaQueryList | null = null;
let cachedHoverCapability = false;

function readHoverCapability(): boolean {
  if (typeof window === "undefined") return false;
  if (!hoverMediaQuery) hoverMediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!reducedMotionQuery) reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  return hoverMediaQuery.matches && !reducedMotionQuery.matches;
}

function notifyHoverCapabilityChange() {
  const next = readHoverCapability();
  if (next === cachedHoverCapability) return;
  cachedHoverCapability = next;
  hoverCapabilityListeners.forEach((listener) => listener());
}

function subscribeHoverCapability(listener: CapabilityListener): () => void {
  if (typeof window === "undefined") return () => {};
  if (hoverCapabilityListeners.size === 0) {
    cachedHoverCapability = readHoverCapability();
    hoverMediaQuery?.addEventListener("change", notifyHoverCapabilityChange);
    reducedMotionQuery?.addEventListener("change", notifyHoverCapabilityChange);
  }
  hoverCapabilityListeners.add(listener);
  return () => {
    hoverCapabilityListeners.delete(listener);
    if (hoverCapabilityListeners.size === 0) {
      hoverMediaQuery?.removeEventListener("change", notifyHoverCapabilityChange);
      reducedMotionQuery?.removeEventListener("change", notifyHoverCapabilityChange);
    }
  };
}

function getHoverCapabilityServerSnapshot(): boolean {
  return false;
}

function useFineHoverCapability(): boolean {
  return useSyncExternalStore(
    subscribeHoverCapability,
    readHoverCapability,
    getHoverCapabilityServerSnapshot,
  );
}

interface ViewportSnapshot {
  scrollX: number;
  scrollY: number;
  width: number;
  height: number;
}

interface RectCache {
  rect: DOMRect;
  scrollX: number;
  scrollY: number;
  width: number;
  height: number;
}

interface HoverFrameTask {
  measure: (vp: ViewportSnapshot) => void;
  mutate: () => void;
}

const pendingHoverTasks = new Set<HoverFrameTask>();
let hoverBatchRafId: number | null = null;

function flushHoverTasks() {
  hoverBatchRafId = null;
  if (pendingHoverTasks.size === 0) return;

  const tasks = Array.from(pendingHoverTasks);
  pendingHoverTasks.clear();

  const vp: ViewportSnapshot = {
    scrollX: window.scrollX,
    scrollY: window.scrollY,
    width: window.innerWidth,
    height: window.innerHeight,
  };

  // Read/refresh any stale cached rects BEFORE writing styles or GSAP quickTo transforms
  for (let i = 0; i < tasks.length; i += 1) {
    tasks[i].measure(vp);
  }

  for (let i = 0; i < tasks.length; i += 1) {
    tasks[i].mutate();
  }
}

function scheduleHoverTask(task: HoverFrameTask) {
  pendingHoverTasks.add(task);
  if (hoverBatchRafId === null) {
    hoverBatchRafId = window.requestAnimationFrame(flushHoverTasks);
  }
}

function cancelHoverTask(task: HoverFrameTask) {
  pendingHoverTasks.delete(task);
  if (pendingHoverTasks.size === 0 && hoverBatchRafId !== null) {
    window.cancelAnimationFrame(hoverBatchRafId);
    hoverBatchRafId = null;
  }
}

function refreshCachedRect(
  el: HTMLElement | null,
  cache: RectCache | null,
  vp: ViewportSnapshot,
): RectCache | null {
  if (!el) return null;
  if (
    cache &&
    cache.scrollX === vp.scrollX &&
    cache.scrollY === vp.scrollY &&
    cache.width === vp.width &&
    cache.height === vp.height
  ) {
    return cache;
  }
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  return {
    rect,
    scrollX: vp.scrollX,
    scrollY: vp.scrollY,
    width: vp.width,
    height: vp.height,
  };
}

function ProjectMedia({ project, priority }: { project: ProjectItem; priority: boolean }) {
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const lensRef = useRef<HTMLDivElement | null>(null);
  const quickRef = useRef<{
    xTo: gsap.QuickToFunc;
    yTo: gsap.QuickToFunc;
  } | null>(null);
  const rectCacheRef = useRef<RectCache | null>(null);
  const pointerPosRef = useRef<{ x: number; y: number } | null>(null);
  const isHoveringRef = useRef(false);
  const taskRef = useRef<HoverFrameTask | null>(null);
  const canHover = useFineHoverCapability();

  useEffect(() => {
    const lens = lensRef.current;
    if (!canHover || !lens) {
      if (taskRef.current) {
        cancelHoverTask(taskRef.current);
        taskRef.current = null;
      }
      isHoveringRef.current = false;
      rectCacheRef.current = null;
      pointerPosRef.current = null;
      quickRef.current = null;
      if (lens) lens.style.opacity = "";
      return;
    }

    quickRef.current = {
      xTo: gsap.quickTo(lens, "x", { duration: 0.22, ease: "power3.out" }),
      yTo: gsap.quickTo(lens, "y", { duration: 0.22, ease: "power3.out" }),
    };

    const task: HoverFrameTask = {
      measure: (vp) => {
        rectCacheRef.current = refreshCachedRect(mediaRef.current, rectCacheRef.current, vp);
      },
      mutate: () => {
        const cache = rectCacheRef.current;
        const pos = pointerPosRef.current;
        const quick = quickRef.current;
        if (!isHoveringRef.current || !cache || !pos || !quick) return;

        const { rect } = cache;
        const clampedX = Math.max(LENS_HALF, Math.min(rect.width - LENS_HALF, pos.x - rect.left));
        const clampedY = Math.max(LENS_HALF, Math.min(rect.height - LENS_HALF, pos.y - rect.top));
        if (lens.style.opacity !== "1") {
          lens.style.opacity = "1";
        }
        quick.xTo(clampedX - LENS_HALF);
        quick.yTo(clampedY - LENS_HALF);
      },
    };
    taskRef.current = task;

    return () => {
      cancelHoverTask(task);
      taskRef.current = null;
      isHoveringRef.current = false;
      rectCacheRef.current = null;
      pointerPosRef.current = null;
      quickRef.current = null;
      lens.style.opacity = "";
    };
  }, [canHover]);

  const moveLens = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canHover || e.pointerType !== "mouse" || !taskRef.current) return;
    isHoveringRef.current = true;
    pointerPosRef.current = { x: e.clientX, y: e.clientY };
    scheduleHoverTask(taskRef.current);
  };

  const hideLens = () => {
    isHoveringRef.current = false;
    pointerPosRef.current = null;
    rectCacheRef.current = null;
    if (taskRef.current) cancelHoverTask(taskRef.current);
    if (lensRef.current) lensRef.current.style.opacity = "";
  };

  return (
    <div
      ref={mediaRef}
      data-project-media
      onPointerEnter={(e) => {
        if (!canHover || e.pointerType !== "mouse") return;
        rectCacheRef.current = null;
        if (lensRef.current) lensRef.current.style.opacity = "1";
        moveLens(e);
      }}
      onPointerMove={moveLens}
      onPointerLeave={hideLens}
      onPointerCancel={hideLens}
      className="group/media relative aspect-[16/10] isolate overflow-hidden rounded-2xl border border-white/10 bg-[#252525]"
    >
      {/* Effect 1: Cinematic clip-path + subtle scale reveal wrapper */}
      <div data-project-image-reveal className="relative h-full w-full">
        <Image
          src={project.image}
          alt={`${project.title} project preview`}
          fill
          loading={priority ? "eager" : "lazy"}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 ease-out group-hover/media:scale-[1.03]"
        />
      </div>

      {canHover && (
        <div
          ref={lensRef}
          data-project-lens
          aria-hidden="true"
          className="liquid-lens-rim pointer-events-none absolute top-0 left-0 z-10 hidden h-[136px] w-[136px] overflow-hidden rounded-full border border-white/45 bg-[#252525] opacity-0 transition-opacity duration-200 md:block"
        >
          <div className="relative h-full w-full">
            <Image
              src={project.image}
              alt=""
              fill
              sizes="136px"
              loading={priority ? "eager" : "lazy"}
              className="scale-125 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#252525]/80 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-2.5 text-center">
              <span className="rounded-full border border-[#F07845]/45 bg-[#252525]/85 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#F5F3EE]">
                {project.badge}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({
  p,
  index,
  total,
}: {
  p: ProjectItem;
  index: number;
  total: string;
}) {
  const cardRef = useRef<HTMLElement | null>(null);
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const spotGlowRef = useRef<HTMLDivElement | null>(null);
  const rectCacheRef = useRef<RectCache | null>(null);
  const pointerPosRef = useRef<{ x: number; y: number } | null>(null);
  const isHoveringRef = useRef(false);
  const taskRef = useRef<HoverFrameTask | null>(null);
  const tiltQuickRef = useRef<{
    rx: gsap.QuickToFunc;
    ry: gsap.QuickToFunc;
    y: gsap.QuickToFunc;
  } | null>(null);
  const canInteract = useFineHoverCapability();

  // Effects 2 & 4: Enable 3D tilt + spotlight strictly for desktop fine mouse pointers without reduced motion
  useEffect(() => {
    const cardEl = tiltRef.current;
    const spotlightEl = spotlightRef.current;
    if (!canInteract || !cardEl) {
      if (taskRef.current) {
        cancelHoverTask(taskRef.current);
        taskRef.current = null;
      }
      isHoveringRef.current = false;
      rectCacheRef.current = null;
      pointerPosRef.current = null;
      tiltQuickRef.current = null;
      if (spotlightEl) spotlightEl.style.opacity = "";
      return;
    }

    gsap.set(cardEl, { transformPerspective: 1100, transformOrigin: "center center" });
    tiltQuickRef.current = {
      rx: gsap.quickTo(cardEl, "rotationX", { duration: 0.35, ease: "power3.out" }),
      ry: gsap.quickTo(cardEl, "rotationY", { duration: 0.35, ease: "power3.out" }),
      y: gsap.quickTo(cardEl, "y", { duration: 0.35, ease: "power3.out" }),
    };

    const task: HoverFrameTask = {
      measure: (vp) => {
        rectCacheRef.current = refreshCachedRect(cardRef.current, rectCacheRef.current, vp);
      },
      mutate: () => {
        const cache = rectCacheRef.current;
        const pos = pointerPosRef.current;
        if (!isHoveringRef.current || !cache || !pos) return;

        const { rect } = cache;
        const px = Math.max(0, Math.min(rect.width, pos.x - rect.left));
        const py = Math.max(0, Math.min(rect.height, pos.y - rect.top));
        const normX = px / rect.width - 0.5;
        const normY = py / rect.height - 0.5;

        if (spotlightRef.current && spotlightRef.current.style.opacity !== "1") {
          spotlightRef.current.style.opacity = "1";
        }

        // Effect 4: Translate GPU-composited radial spotlight layer without repainting radial-gradient
        if (spotGlowRef.current) {
          spotGlowRef.current.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
        }

        // Effect 2: Subtle controlled 3D perspective tilt (±3.2deg max)
        tiltQuickRef.current?.rx(-normY * 6.4);
        tiltQuickRef.current?.ry(normX * 6.4);
        tiltQuickRef.current?.y(-3);
      },
    };
    taskRef.current = task;

    return () => {
      cancelHoverTask(task);
      taskRef.current = null;
      isHoveringRef.current = false;
      rectCacheRef.current = null;
      pointerPosRef.current = null;
      if (spotlightEl) spotlightEl.style.opacity = "";
      gsap.set(cardEl, { clearProps: "rotationX,rotationY,y,transformPerspective,transformOrigin" });
      tiltQuickRef.current = null;
    };
  }, [canInteract]);

  const onCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canInteract || e.pointerType !== "mouse" || !taskRef.current) return;
    isHoveringRef.current = true;
    pointerPosRef.current = { x: e.clientX, y: e.clientY };
    scheduleHoverTask(taskRef.current);
  };

  const resetCard = () => {
    isHoveringRef.current = false;
    pointerPosRef.current = null;
    rectCacheRef.current = null;
    if (taskRef.current) cancelHoverTask(taskRef.current);
    if (spotlightRef.current) spotlightRef.current.style.opacity = "";
    tiltQuickRef.current?.rx(0);
    tiltQuickRef.current?.ry(0);
    tiltQuickRef.current?.y(0);
  };

  const num = String(index + 1).padStart(2, "0");

  return (
    <article
      ref={cardRef}
      data-project-card
      style={{ zIndex: index + 1 }}
      className="relative"
    >
      <div data-project-depth className="h-full">
        <div
          ref={tiltRef}
          data-project-tilt
          onPointerEnter={(e) => {
            if (!canInteract || e.pointerType !== "mouse") return;
            rectCacheRef.current = null;
            if (spotlightRef.current) spotlightRef.current.style.opacity = "1";
            onCardPointerMove(e);
          }}
          onPointerMove={onCardPointerMove}
          onPointerLeave={resetCard}
          onPointerCancel={resetCard}
          className="card-dark-editorial group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-5 transition-[border-color] duration-200 hover:border-[#F07845]/50 hover:will-change-transform sm:p-6"
        >
          {/* Effect 4: Cursor-following subtle radial spotlight (strictly behind z-10 content) */}
          <div
            ref={spotlightRef}
            aria-hidden="true"
            data-project-spotlight
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-0 transition-opacity duration-300"
          >
            {canInteract && (
              <div
                ref={spotGlowRef}
                className="pointer-events-none absolute left-0 top-0 -ml-[360px] -mt-[360px] h-[720px] w-[720px] rounded-full group-hover:will-change-transform"
                style={{
                  background:
                    "radial-gradient(360px circle at center, rgba(240, 120, 69, 0.14) 0%, rgba(232, 93, 134, 0.05) 42%, transparent 72%)",
                }}
              />
            )}
          </div>

        <div className="relative z-10">
          <ProjectMedia project={p} priority={index < 2} />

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

        <div className="relative z-10 mt-6 flex flex-wrap items-center gap-3">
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
        </div>
      </div>
    </article>
  );
}

const filters = ["All", ...Array.from(new Set(projectsList.map((p) => p.category)))];

export default function Projects() {
  const [active, setActive] = useState("All");
  const sectionRef = useRef<HTMLElement | null>(null);
  const isFirstFilterRender = useRef(true);

  const shown = active === "All" ? projectsList : projectsList.filter((p) => p.category === active);
  const totalLabel = String(projectsList.length).padStart(2, "0");

  // Effects 1 & 5: GSAP ScrollTrigger cinematic image clip-path reveal + layered stacking cards synced with Lenis
  useEffect(() => {
    const scope = sectionRef.current;
    if (!scope) return;

    const mm = gsap.matchMedia(scope);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const imageReveals = gsap.utils.toArray<HTMLElement>("[data-project-image-reveal]", scope);

      // Effect 1: Cinematic image reveal via lightweight GPU clipPath + subtle scale
      imageReveals.forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(10% 0% 0% 0% round 1rem)", opacity: 0.72, scale: 1.06 },
          {
            clipPath: "inset(0% 0% 0% 0% round 1rem)",
            opacity: 1,
            scale: 1,
            duration: 0.68,
            ease: "power3.out",
            clearProps: "clipPath,transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
          },
        );
      });
    });

    // Effect 5: Desktop 2-column layered stacking depth vs mobile simple vertical reveal
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]", scope);
      const rowCount = Math.ceil(cards.length / 2);

      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 28, scale: 0.965, opacity: 0.86 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: card,
              start: "top 94%",
              once: true,
            },
          },
        );

        // Subtle layered stack recede for rows before the final row (keeps entire last row at full focus)
        if (Math.floor(i / 2) < rowCount - 1) {
          const depthEl = card.querySelector<HTMLElement>("[data-project-depth]");
          if (depthEl) {
            gsap.fromTo(
              depthEl,
              { scale: 1, opacity: 1 },
              {
                scale: 0.975,
                opacity: 0.92,
                ease: "none",
                immediateRender: false,
                scrollTrigger: {
                  trigger: card,
                  start: "bottom 58%",
                  end: "bottom 12%",
                  scrub: 0.35,
                },
              },
            );
          }
        }
      });
    });

    mm.add("(prefers-reduced-motion: no-preference) and (max-width: 767px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]", scope);

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 18, scale: 0.985, opacity: 0.88 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.48,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: card,
              start: "top 94%",
              once: true,
            },
          },
        );
      });
    });

    if (isFirstFilterRender.current) {
      isFirstFilterRender.current = false;
    } else {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }

    return () => mm.revert();
  }, [active]);

  return (
    <section
      ref={sectionRef}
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
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {shown.map((p, i) => (
            <ProjectCard key={p.id} p={p} index={i} total={totalLabel} />
          ))}
        </div>
      </div>
    </section>
  );
}
