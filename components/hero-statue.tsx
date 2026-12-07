"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

interface Particle {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  color: string;
}

const PARTICLE_COLORS = [
  "rgba(245, 243, 238, 0.72)",
  "rgba(240, 120, 69, 0.78)",
  "rgba(232, 93, 134, 0.65)",
  "rgba(255, 255, 255, 0.58)",
  "rgba(119, 118, 111, 0.52)",
];

/**
 * Askane-inspired Interactive Classical Greek Bust Stage.
 * - Sculpture reacts with GSAP quickTo tilt/parallax to pointer movement.
 * - Canvas renders particle silhouette & perimeter aura reacting organically to cursor velocity.
 * - Circular Liquid-Glass Lens displays live 1.28x magnified + SVG-refracted bust details under pointer.
 * - Automatically pauses RAF offscreen/hidden & falls back to lightweight static card on touch/reduced motion.
 */
export default function HeroStatue() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const sculptureRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lensRef = useRef<HTMLDivElement | null>(null);
  const lensZoomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const sculpture = sculptureRef.current;
    const canvas = canvasRef.current;
    const lens = lensRef.current;
    const lensZoom = lensZoomRef.current;

    if (!stage || !sculpture || !canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduced || !finePointer) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = stage.clientWidth || 420;
    let height = stage.clientHeight || 520;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let particles: Particle[] = [];
    let rafId = 0;
    let isVisible = true;
    let lastMoveTs = performance.now();

    const pointer = {
      x: width * 0.5,
      y: height * 0.5,
      vx: 0,
      vy: 0,
      active: false,
    };

    const buildParticles = () => {
      const count = 190;
      const cx = width * 0.5;
      const cy = height * 0.48;
      const next: Particle[] = [];

      for (let i = 0; i < count; i++) {
        // Weighted anatomical distribution: head crown ellipse, bust perimeter & shoulder sweep
        const t = (i / count) * Math.PI * 2;
        const ringBand = i % 3;
        const spread = 0.78 + ((i * 37) % 45) * 0.01;
        let rx = width * 0.24 * spread;
        let ry = height * 0.28 * spread;
        let offsetY = -height * 0.08;

        if (ringBand === 1) {
          rx = width * 0.36 * spread;
          ry = height * 0.22 * spread;
          offsetY = height * 0.14;
        } else if (ringBand === 2) {
          rx = width * 0.42 * spread;
          ry = height * 0.41 * spread;
          offsetY = 0;
        }

        const ox = cx + Math.cos(t) * rx + (((i * 19) % 14) - 7);
        const oy = cy + offsetY + Math.sin(t) * ry + (((i * 23) % 14) - 7);

        next.push({
          ox,
          oy,
          x: ox,
          y: oy,
          vx: 0,
          vy: 0,
          r: i % 5 === 0 ? 2.1 : 1.35,
          phase: i * 0.31,
          color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
        });
      }
      particles = next;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = stage.clientWidth || 420;
      height = stage.clientHeight || 520;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (lensZoom) {
        lensZoom.style.width = `${width}px`;
        lensZoom.style.height = `${height}px`;
      }
      buildParticles();
    };
    resize();

    // GSAP quickTo for silky sculptural 3D tilt + liquid lens tracking (0 React re-renders)
    const rotYTo = gsap.quickTo(sculpture, "rotationY", { duration: 0.45, ease: "power3.out" });
    const rotXTo = gsap.quickTo(sculpture, "rotationX", { duration: 0.45, ease: "power3.out" });
    const moveXTo = gsap.quickTo(sculpture, "x", { duration: 0.5, ease: "power3.out" });
    const moveYTo = gsap.quickTo(sculpture, "y", { duration: 0.5, ease: "power3.out" });

    const lensRadius = 86;
    const zoomScale = 1.3;
    const lensXTo = lens ? gsap.quickTo(lens, "x", { duration: 0.18, ease: "power3.out" }) : null;
    const lensYTo = lens ? gsap.quickTo(lens, "y", { duration: 0.18, ease: "power3.out" }) : null;
    const zoomXTo = lensZoom ? gsap.quickTo(lensZoom, "x", { duration: 0.18, ease: "power3.out" }) : null;
    const zoomYTo = lensZoom ? gsap.quickTo(lensZoom, "y", { duration: 0.18, ease: "power3.out" }) : null;

    const tick = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      const time = now * 0.0012;
      ctx.clearRect(0, 0, width, height);

      let hasKinetic = pointer.active;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Gentle orbital breathing around anatomical contour
        const driftX = p.ox + Math.cos(time + p.phase) * 3.5;
        const driftY = p.oy + Math.sin(time * 0.85 + p.phase) * 3.5;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 135 && dist > 1) {
            const force = (1 - dist / 135) * 3.1;
            p.vx += (dx / dist) * force + pointer.vx * 0.04;
            p.vy += (dy / dist) * force + pointer.vy * 0.04;
            hasKinetic = true;
          }
        }

        // Smooth spring restoration back to statue contour when pointer moves away
        p.vx += (driftX - p.x) * 0.065;
        p.vy += (driftY - p.y) * 0.065;
        p.vx *= 0.84;
        p.vy *= 0.84;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        // Subtle sculptural tether lines near active cursor lens
        if (pointer.active) {
          const distPtr = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (distPtr < 98) {
            ctx.strokeStyle =
              i % 2 === 0 ? "rgba(240, 120, 69, 0.24)" : "rgba(232, 93, 134, 0.2)";
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      pointer.vx *= 0.8;
      pointer.vy *= 0.8;

      // Keep subtle float alive while visible, throttle cleanly when resting long
      if (hasKinetic || now - lastMoveTs < 12000) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;

      pointer.vx = nx - pointer.x;
      pointer.vy = ny - pointer.y;
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
      lastMoveTs = performance.now();

      const rx = (nx / rect.width - 0.5) * 2; // -1..1
      const ry = (ny / rect.height - 0.5) * 2;
      rotYTo(rx * 6.5);
      rotXTo(-ry * 5.5);
      moveXTo(rx * 6);
      moveYTo(ry * 5);

      if (lens && lensXTo && lensYTo && lensZoom && zoomXTo && zoomYTo) {
        lens.style.opacity = "1";
        lensXTo(nx - lensRadius);
        lensYTo(ny - lensRadius);
        // Align zoomed inner sculpture directly under the cursor inside the lens circle (transform-origin: 0 0)
        zoomXTo(lensRadius - nx * zoomScale);
        zoomYTo(lensRadius - ny * zoomScale);
      }

      startLoop();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      lastMoveTs = performance.now();
      rotYTo(0);
      rotXTo(0);
      moveXTo(0);
      moveYTo(0);
      if (lens) {
        lens.style.opacity = "0";
      }
      startLoop();
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) startLoop();
      },
      { threshold: 0.05 },
    );
    io.observe(stage);

    const onVisibility = () => {
      if (!document.hidden && isVisible) startLoop();
    };

    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    startLoop();

    return () => {
      isVisible = false;
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      data-statue-stage
      className="relative mx-auto aspect-[4/5] w-full max-w-[440px] select-none overflow-hidden rounded-[2rem] border border-[#252525]/15 bg-[#252525] shadow-dark-card [perspective:1100px]"
    >
      {/* Inline SVG Liquid Refraction Filter used inside desktop optical lens */}
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
        <defs>
          <filter id="statue-liquid-warp">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.024"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Subtle top-left editorial sculpture index chrome */}
      <div className="pointer-events-none absolute inset-x-4 top-4 z-30 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F3EE]/80">
        <span className="rounded-full border border-white/15 bg-[#252525]/70 px-2.5 py-1 backdrop-blur-sm">
          STUDY 01 · HELLENIC FORM
        </span>
        <span className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-[#252525]/70 px-2.5 py-1 text-[#F07845] backdrop-blur-sm sm:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F07845]" />
          INTERACTIVE LENS
        </span>
      </div>

      {/* Main Marble Bust Sculpture Layer (Reacting smoothly to pointer tilt) */}
      <div
        ref={sculptureRef}
        className="absolute inset-0 will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <Image
          src="/images/greek-statue-bust.jpg"
          alt="Classical marble Greek bust sculpture framed beside Karthikeyan S. introduction"
          fill
          priority
          sizes="(max-width: 1024px) 92vw, 440px"
          className="object-cover object-top"
        />
        {/* Subtle bottom charcoal vignette so badge text remains legible */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#252525]/85 via-transparent to-[#252525]/25"
        />
      </div>

      {/* Sculptural Interactive Particle Layer */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full md:block"
      />

      {/* Desktop Pointer-Tracked Liquid-Glass Magnification & Refraction Lens */}
      <div
        ref={lensRef}
        data-statue-lens
        aria-hidden="true"
        className="liquid-lens-rim pointer-events-none absolute top-0 left-0 z-20 hidden h-[172px] w-[172px] overflow-hidden rounded-full border border-white/55 opacity-0 transition-opacity duration-200 md:block"
        style={{
          backdropFilter: "brightness(1.08) contrast(1.08)",
          WebkitBackdropFilter: "brightness(1.08) contrast(1.08)",
        }}
      >
        {/* Synchronized zoomed bust slice inside the optical lens */}
        <div
          ref={lensZoomRef}
          className="pointer-events-none absolute top-0 left-0 h-full w-full origin-top-left"
          style={{
            transform: "scale(1.3)",
            filter: "url(#statue-liquid-warp)",
          }}
        >
          <Image
            src="/images/greek-statue-bust.jpg"
            alt=""
            fill
            sizes="572px"
            className="object-cover object-top brightness-110 contrast-105"
          />
        </div>
        {/* Specular optical gloss & warm edge sheen */}
        <div
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 28% 25%, rgba(255,255,255,0.34), rgba(240,120,69,0.12) 48%, rgba(232,93,134,0.08) 76%, transparent 100%)",
          }}
        />
      </div>

      {/* Bottom Caption Dock */}
      <div className="pointer-events-none absolute inset-x-4 bottom-4 z-30 flex items-center justify-between rounded-xl border border-white/15 bg-[#252525]/80 px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-[#F5F3EE] backdrop-blur-md">
        <span>Architecture &amp; Craft</span>
        <span className="askane-accent-text font-semibold">Move Cursor Over Bust</span>
      </div>
    </div>
  );
}
