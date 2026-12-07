"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Askane-Inspired Motion Orchestrator (GSAP + ScrollTrigger).
 * - Batches [data-reveal] reveals cleanly via GPU transform without hiding elements permanently on mobile.
 * - Attaches subtle bounded pointer parallax to [data-parallax] frames on desktop fine pointers.
 * - Cleans up all triggers/listeners cleanly on unmount and respects prefers-reduced-motion.
 */
export default function SiteMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 92%",
        once: true,
        interval: 0.05,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { y: 18, opacity: 0.9 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              ease: "power3.out",
              stagger: 0.06,
              clearProps: "transform,opacity",
            },
          ),
      });

      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const cleanups = gsap.utils.toArray<HTMLElement>("[data-parallax]").map((frame) => {
          const stage = frame.closest("section");
          if (!stage) return () => {};
          const depth = Number(frame.dataset.depth ?? 1);
          const moveX = gsap.quickTo(frame, "x", { duration: 0.7, ease: "power3.out" });
          const moveY = gsap.quickTo(frame, "y", { duration: 0.7, ease: "power3.out" });

          const onMove = (e: PointerEvent) => {
            const r = stage.getBoundingClientRect();
            moveX(((e.clientX - r.left) / r.width - 0.5) * 12 * depth);
            moveY(((e.clientY - r.top) / r.height - 0.5) * 9 * depth);
          };

          const onLeave = () => {
            moveX(0);
            moveY(0);
          };

          stage.addEventListener("pointermove", onMove, { passive: true });
          stage.addEventListener("pointerleave", onLeave);
          return () => {
            stage.removeEventListener("pointermove", onMove);
            stage.removeEventListener("pointerleave", onLeave);
          };
        });

        return () => cleanups.forEach((cleanup) => cleanup());
      }
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      mm.revert();
    };
  }, []);

  return null;
}
