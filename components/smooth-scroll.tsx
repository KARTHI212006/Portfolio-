"use client";

import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
  stop: () => void;
  start: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

/**
 * Global Lenis Smooth Scroll Provider synchronized with GSAP's ticker and ScrollTrigger.
 * - Preserves native scrolling when prefers-reduced-motion is enabled and on mobile touch gestures.
 * - Syncs overlay/modal locking cleanly via Radix body lock attributes + manual controls.
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, offset = -96) => {
      const instance = lenisRef.current;
      if (instance) {
        instance.scrollTo(target, { offset, force: true });
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({ top: target });
      } else if (typeof target === "string") {
        document.querySelector(target)?.scrollIntoView();
      } else {
        target.scrollIntoView();
      }
    },
    [],
  );

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cleanupCurrent: (() => void) | null = null;

    const mountLenis = () => {
      if (cleanupCurrent || motionQuery.matches || lenisRef.current) return;

      const lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1,
        autoRaf: false,
        anchors: {
          offset: -96,
          force: true,
        },
        prevent: (node) => Boolean(node.closest("[data-lenis-prevent]")),
      });

      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      const update = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(update);

      const syncOverlayLock = () => {
        const isLocked =
          document.body.hasAttribute("data-scroll-locked") ||
          document.body.style.overflow === "hidden";
        if (isLocked) {
          lenis.stop();
        } else {
          lenis.start();
        }
      };

      const bodyObserver = new MutationObserver(syncOverlayLock);
      bodyObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ["data-scroll-locked", "style"],
      });
      syncOverlayLock();

      // Ensure ScrollTrigger aligns with Lenis once mounted
      ScrollTrigger.refresh();

      cleanupCurrent = () => {
        bodyObserver.disconnect();
        gsap.ticker.remove(update);
        lenis.off("scroll", ScrollTrigger.update);
        lenis.destroy();
        if (lenisRef.current === lenis) {
          lenisRef.current = null;
        }
        cleanupCurrent = null;
      };
    };

    const handleMotionChange = () => {
      if (motionQuery.matches) {
        cleanupCurrent?.();
      } else {
        mountLenis();
      }
    };

    if (!motionQuery.matches) {
      mountLenis();
    }

    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      motionQuery.removeEventListener("change", handleMotionChange);
      cleanupCurrent?.();
    };
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, stop, start }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
