"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

declare global {
  interface Window { __motionReady?: boolean }
}

/**
 * All site motion in one place. Transform/opacity only, no continuous loops,
 * no scroll hijacking. Skipped entirely for prefers-reduced-motion.
 */
export default function Motion() {
  useGSAP(() => {
    window.__motionReady = true;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ease = "expo.out";

      // Hero entrance — waits for the loader (if it's showing).
      const delay = document.querySelector(".loader") ? 0.95 : 0.1;
      gsap.set("[data-hero-meta]", { y: 16 });
      gsap
        .timeline({ delay, defaults: { ease } })
        .from("[data-hero-bg]", { opacity: 0, scale: 1.08, duration: 1.8 }, 0)
        .to("[data-hero-title] .line-inner", { y: 0, duration: 1.3, stagger: 0.1 }, 0.1)
        .to("[data-hero-meta]", { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.4);

      // Hero depth: the horizon tilts and the title drifts as you scroll away.
      gsap.to("[data-hero-bg] .horizon", {
        rotateX: 72,
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-title]", {
        yPercent: -18,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true },
      });

      // Section title line reveals.
      gsap.utils.toArray<HTMLElement>("main [data-split]").forEach((el) => {
        gsap.to(el.querySelectorAll(".line-inner"), {
          y: 0,
          duration: 1.1,
          ease,
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      // Generic reveals, batched for performance.
      gsap.set("main [data-reveal]", { y: 24 });
      ScrollTrigger.batch("main [data-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease, stagger: 0.06 }),
      });

      // Project stack: earlier cards recede as the next one slides over (desktop only).
      mm.add("(min-width: 768px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
        cards.forEach((card, i) => {
          if (i === cards.length - 1) return;
          gsap.to(card, {
            scale: 0.94,
            opacity: 0.35,
            ease: "none",
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top bottom",
              end: "top 20%",
              scrub: true,
            },
          });
        });
      });
    });

    // Fonts can shift layout after load; recalc trigger positions once.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  });

  return null;
}
