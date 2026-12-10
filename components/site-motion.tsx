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
      // Effect 3: Kinetic staggered hero typography & UI entrance
      const heroWords = gsap.utils.toArray<HTMLElement>("[data-hero-word]");
      const heroBadge = document.querySelector<HTMLElement>("[data-hero-badge]");
      const heroDesc = document.querySelector<HTMLElement>("[data-hero-desc]");
      const heroCtas = gsap.utils.toArray<HTMLElement>("[data-hero-cta]");
      const heroDock = document.querySelector<HTMLElement>("[data-hero-dock]");

      if (heroWords.length > 0) {
        const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (heroBadge) {
          heroTl.fromTo(
            heroBadge,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.42, clearProps: "transform,opacity" },
            0,
          );
        }
        heroTl.fromTo(
          heroWords,
          { yPercent: 105, opacity: 0.05 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.075,
            clearProps: "transform,opacity",
          },
          0.08,
        );
        if (heroDesc) {
          heroTl.fromTo(
            heroDesc,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.52, clearProps: "transform,opacity" },
            0.3,
          );
        }
        if (heroCtas.length > 0) {
          heroTl.fromTo(
            heroCtas,
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.44,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            0.42,
          );
        }
        if (heroDock) {
          heroTl.fromTo(
            heroDock,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.48, clearProps: "transform,opacity" },
            0.52,
          );
        }
      }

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

      // Effect 1 (Global): Subtle cinematic clip-path reveal for standalone featured image frames
      gsap.utils.toArray<HTMLElement>("[data-image-reveal]").forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: "inset(10% 0% 0% 0% round 1rem)", opacity: 0.72, scale: 1.04 },
          {
            clipPath: "inset(0% 0% 0% 0% round 1rem)",
            opacity: 1,
            scale: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "clipPath,transform,opacity",
            scrollTrigger: {
              trigger: frame,
              start: "top 90%",
              once: true,
            },
          },
        );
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
