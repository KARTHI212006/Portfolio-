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
 * no scroll-scrubbed effects on large layers (they lag on integrated graphics). Skipped entirely for prefers-reduced-motion.
 */
export default function Motion() {
  useGSAP(() => {
    window.__motionReady = true;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ease = "expo.out";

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
    });

    // Fonts can shift layout after load; recalc trigger positions once.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  });

  return null;
}
