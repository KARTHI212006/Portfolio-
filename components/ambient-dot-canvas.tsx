"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight ambient interactive dot-matrix overlay for desktop viewports.
 * Replaces the heavy 240-frame full-HD scroll sequence to eliminate memory/network lag.
 */
export default function AmbientDotCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.innerWidth < 768) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let lastMove = performance.now();

    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    const SPACING = 42;
    const RADIUS = 150;

    const schedule = () => {
      if (!rafId && !document.hidden) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      schedule();
    };

    const draw = (now: number) => {
      rafId = 0;
      if (document.hidden) return;

      pointer.x += (pointer.tx - pointer.x) * 0.2;
      pointer.y += (pointer.ty - pointer.y) * 0.2;

      ctx.clearRect(0, 0, width, height);

      for (let x = SPACING * 0.5; x < width; x += SPACING) {
        for (let y = SPACING * 0.5; y < height; y += SPACING) {
          const dist = Math.hypot(x - pointer.x, y - pointer.y);
          if (dist < RADIUS) {
            const strength = 1 - dist / RADIUS;
            ctx.fillStyle = `rgba(240, 120, 69, ${(0.12 + strength * 0.34).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, 1.1 + strength * 1.4, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = "rgba(37, 37, 37, 0.065)";
            ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
          }
        }
      }

      if (
        Math.abs(pointer.tx - pointer.x) > 0.5 ||
        Math.abs(pointer.ty - pointer.y) > 0.5 ||
        now - lastMove < 500
      ) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      lastMove = performance.now();
      schedule();
    };

    const onLeave = () => {
      pointer.tx = -9999;
      pointer.ty = -9999;
      lastMove = performance.now();
      schedule();
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", schedule);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden md:block"
    />
  );
}
