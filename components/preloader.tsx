"use client";

/**
 * CinematicPreloader — Three-stage full-screen intro overlay.
 *
 * Stage 1: Metallic percentage counter (0% -> 100%) with orbiting dot and
 *          "INITIALIZING EXPERIENCE" label.
 * Stage 2: Cursive SVG signature ("hello") drawn via strokeDashoffset, then "WELCOME TO MY WORLD".
 * Stage 3: Short hold, then the overlay fades out and the hero is revealed.
 *
 * Reliability model (fail-open at every layer):
 *  1. Normal path    - one GSAP timeline; its onComplete calls exit().
 *  2. SKIP / Escape  - exit(true): kills the timeline, makes the overlay click-through immediately,
 *                      fades it with a plain CSS transition and removes it with a plain setTimeout.
 *                      No GSAP tween has to complete for the site to become usable.
 *  3. Hard cap       - HARD_CAP_MS after hydration a plain setTimeout calls exit(true), even if the
 *                      GSAP ticker is stalled or the timeline was slowed by long frames.
 *                      (The old 4.2s cap was shorter than a lag-smoothed timeline could take, so it
 *                      cut the counter and the signature off mid-animation.)
 *  4. No-JS / failed hydration - globals.css hides `.preloader-portal` after a pure-CSS delay unless
 *                      this component has hydrated and set data-armed on it.
 *
 * Other guarantees:
 *  - Stage 2 is server-rendered hidden, so "hello" never overlaps the counter before hydration.
 *  - Scroll lock is applied only while the overlay is active and is released on every exit path.
 *  - exit() is idempotent; React Strict Mode double-mount is safe (all timers/listeners cleaned up).
 *  - The reveal waits (bounded) for window load + fonts so the hero is not revealed half-painted.
 *  - prefers-reduced-motion: no animation, overlay is dismissed almost immediately.
 */

import { useRef, useState, useCallback, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const RING_RADIUS = 26; // SVG circle radius for orbiting indicator
const PATH_TOTAL_LENGTH = 725; // fallback if getTotalLength() is unavailable
const HARD_CAP_MS = 6000; // absolute wall-clock limit (<= 6s total) before the overlay is force-removed
const READY_WAIT_MS = 800; // max extra wait for window load + fonts before the final reveal
const SKIP_FADE_MS = 200; // CSS fade used by SKIP / Escape / hard cap

/** Resolves when the page has finished loading (and fonts are ready), or after maxMs - whichever is first. */
function whenPageReady(maxMs: number): Promise<void> {
  return new Promise((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("error", done);
      resolve();
    };
    const fontsReady = () => (document.fonts ? document.fonts.ready.catch(() => undefined) : Promise.resolve());
    const onLoad = () => {
      void fontsReady().then(done);
    };
    const timer = window.setTimeout(done, maxMs);
    window.addEventListener("error", done);
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad);
  });
}

export default function Preloader() {
  const [active, setActive] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const stage1Ref = useRef<HTMLDivElement>(null);
  const stage2Ref = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const orbitDotRef = useRef<SVGCircleElement>(null);
  const sigPathRef = useRef<SVGPathElement>(null);
  const welcomeRef = useRef<HTMLParagraphElement>(null);

  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const exitingRef = useRef(false);

  const unlockScroll = useCallback(() => {
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
    document.body.style.removeProperty("overflow");
    document.documentElement.style.removeProperty("overflow");
  }, []);

  // Final, GSAP-independent teardown. Idempotent.
  const finish = useCallback(() => {
    timelineRef.current?.kill();
    timelineRef.current = null;
    unlockScroll();
    setActive(false);

    (window as Window & { __motionReady?: boolean }).__motionReady = true;
    window.dispatchEvent(new Event("motionready"));
    // Recompute trigger positions once the overlay is gone and scrolling is unlocked.
    window.setTimeout(() => {
      try {
        ScrollTrigger.refresh();
      } catch {
        /* non-critical */
      }
    }, 50);
  }, [unlockScroll]);

  // exit(true)  -> fast path: click-through immediately, CSS fade, plain-timer removal.
  // exit(false) -> animation already faded the overlay out; remove right away.
  const exit = useCallback(
    (fast: boolean) => {
      if (exitingRef.current) return;
      exitingRef.current = true;

      timelineRef.current?.kill();
      timelineRef.current = null;

      const overlay = overlayRef.current;
      if (fast && overlay) {
        overlay.style.pointerEvents = "none"; // never block input, even mid-fade
        overlay.style.transition = `opacity ${SKIP_FADE_MS}ms ease-out`;
        overlay.style.opacity = "0";
        window.setTimeout(finish, SKIP_FADE_MS + 30);
      } else {
        finish();
      }
    },
    [finish]
  );

  // Scroll lock + independent safety nets (these do not depend on GSAP).
  useEffect(() => {
    if (!active) return;

    exitingRef.current = false;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    // JS is alive: cancel the pure-CSS no-JS fail-open; the hard cap below takes over.
    containerRef.current?.setAttribute("data-armed", "");

    // Measure from pageStart recorded in layout.tsx inline script to guarantee <= 6s total from initial page load
    const pageStart =
      typeof window !== "undefined" && (window as unknown as { __pageStart?: number }).__pageStart
        ? (window as unknown as { __pageStart: number }).__pageStart
        : Date.now();
    const elapsed = Date.now() - pageStart;
    const remainingCap = Math.max(800, Math.min(HARD_CAP_MS, HARD_CAP_MS - elapsed));

    const cap = window.setTimeout(() => exit(true), remainingCap);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.code === "Escape" || e.keyCode === 27) exit(true);
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        exit(true);
      }
    };
    const onWindowError = () => {
      exit(true);
    };

    window.addEventListener("keydown", onKeyDown, { capture: true });
    document.addEventListener("keydown", onKeyDown, { capture: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("error", onWindowError);

    return () => {
      window.clearTimeout(cap);
      window.removeEventListener("keydown", onKeyDown, { capture: true } as EventListenerOptions);
      document.removeEventListener("keydown", onKeyDown, { capture: true } as EventListenerOptions);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("error", onWindowError);
      unlockScroll();
    };
  }, [active, exit, unlockScroll]);

  // Main GSAP timeline, scoped and reverted by useGSAP (Strict-Mode safe).
  useGSAP(
    () => {
      if (!active) return;

      const overlay = overlayRef.current;
      const stage1 = stage1Ref.current;
      const stage2 = stage2Ref.current;
      const counter = counterRef.current;
      const orbitDot = orbitDotRef.current;
      const sigPath = sigPathRef.current;
      const welcome = welcomeRef.current;

      if (!overlay || !stage1 || !stage2 || !counter || !orbitDot || !sigPath || !welcome) {
        exit(false);
        return;
      }

      // Reduced motion: no animation, leave almost immediately.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const t = window.setTimeout(() => exit(true), 120);
        return () => window.clearTimeout(t);
      }

      // Measure the signature path; fall back to the known length if measuring fails.
      let measuredLen = PATH_TOTAL_LENGTH;
      try {
        const actual = sigPath.getTotalLength();
        if (actual > 0) measuredLen = Math.ceil(actual);
      } catch {
        measuredLen = PATH_TOTAL_LENGTH;
      }
      sigPath.style.strokeDasharray = `${measuredLen}`;
      sigPath.style.strokeDashoffset = `${measuredLen}`;

      gsap.set(stage2, { autoAlpha: 0 });
      gsap.set(welcome, { autoAlpha: 0, y: 8 });

      const state = { count: 0, angle: 0 };

      const tl = gsap.timeline({ onComplete: () => exit(false) });
      timelineRef.current = tl;

      // ─── STAGE 1: counter + orbit (0 -> 100%) ───
      tl.to(state, {
        count: 100,
        angle: Math.PI * 4,
        duration: 1.3,
        ease: "power1.inOut",
        onUpdate: () => {
          counter.textContent = `${Math.min(99, Math.floor(state.count))}%`;
          const rad = state.angle - Math.PI / 2;
          orbitDot.setAttribute("cx", (50 + RING_RADIUS * Math.cos(rad)).toFixed(1));
          orbitDot.setAttribute("cy", (50 + RING_RADIUS * Math.sin(rad)).toFixed(1));
        },
      });

      // Guaranteed 100% frame
      tl.call(() => {
        counter.textContent = "100%";
        orbitDot.setAttribute("cx", "50");
        orbitDot.setAttribute("cy", `${50 - RING_RADIUS}`);
      });
      tl.to({}, { duration: 0.15 });

      // ─── STAGE 1 -> 2 ───
      tl.to(stage1, { autoAlpha: 0, scale: 0.94, duration: 0.25, ease: "power2.in" });
      tl.set(stage2, { autoAlpha: 1 });

      // ─── STAGE 2: draw "hello" ───
      tl.to(sigPath, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" });
      tl.to(welcome, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" }, "-=0.25");

      // ─── STAGE 3: hold, wait (bounded) for the page, fade out ───
      tl.to({}, { duration: 0.3 });
      tl.call(() => {
        if (document.readyState === "complete" && (!document.fonts || document.fonts.status === "loaded")) return;
        tl.pause();
        void whenPageReady(READY_WAIT_MS).then(() => {
          if (timelineRef.current === tl) tl.resume();
        });
      });
      tl.to(overlay, { autoAlpha: 0, duration: 0.4, ease: "power2.inOut" });

      return () => {
        tl.kill();
        if (timelineRef.current === tl) timelineRef.current = null;
      };
    },
    { scope: containerRef, dependencies: [active] }
  );

  if (!active) return null;

  return (
    <div ref={containerRef} className="preloader-portal" role="status" aria-live="polite">
      <span className="sr-only">Loading portfolio introduction</span>
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#080708] select-none overflow-hidden"
      >
        {/* Subtle crimson radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(190, 12, 42, 0.16) 0%, rgba(8, 7, 8, 0) 75%)",
          }}
        />

        {/* Lightweight film grain texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-screen"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          }}
        />

        {/* ─── STAGE 1: METALLIC COUNTER & ORBIT ─── */}
        <div ref={stage1Ref} className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            ref={counterRef}
            aria-hidden="true"
            className="font-heading font-light tracking-tight text-transparent select-none"
            style={{
              fontSize: "clamp(4.25rem, 15vw, 8.5rem)",
              lineHeight: 1,
              letterSpacing: "-0.04em",
              backgroundImage: "linear-gradient(180deg, #FFFFFF 0%, #E6DDD5 40%, #C5A880 75%, #8B7355 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            0%
          </span>

          <svg aria-hidden="true" width="100" height="100" viewBox="0 0 100 100" className="mt-6 overflow-visible">
            <circle cx="50" cy="50" r={RING_RADIUS} fill="none" stroke="rgba(197, 168, 128, 0.22)" strokeWidth="1.2" />
            <circle cx="50" cy="50" r="2" fill="rgba(244, 239, 234, 0.7)" />
            <circle
              ref={orbitDotRef}
              cx="50"
              cy={50 - RING_RADIUS}
              r="3"
              fill="#C5A880"
              style={{ filter: "drop-shadow(0 0 4px rgba(197, 168, 128, 0.6))" }}
            />
          </svg>

          <p
            aria-hidden="true"
            className="mt-6 font-mono text-[11px] font-medium tracking-[0.28em] text-[#A89F97]/75 uppercase"
          >
            Initializing Experience
          </p>
        </div>

        {/* ─── STAGE 2: SIGNATURE REVEAL ("hello") ───
            `invisible` keeps it hidden in the server-rendered HTML; GSAP's autoAlpha takes over once hydrated. */}
        <div
          ref={stage2Ref}
          className="invisible absolute inset-0 flex flex-col items-center justify-center px-6"
        >
          <svg aria-label="hello" viewBox="0 0 320 120" fill="none" className="w-[min(280px,76vw)] h-auto overflow-visible">
            <defs>
              <filter id="sig-halo" x="-20%" y="-40%" width="140%" height="180%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <path
              ref={sigPathRef}
              d="M 32,78 C 44,74 58,40 66,24 C 70,16 75,18 73,26 C 68,44 64,68 63,82 C 65,66 73,53 83,53 C 93,53 96,65 97,76 C 98,82 102,83 108,74 C 114,65 123,55 129,57 C 135,59 133,70 127,76 C 121,82 115,81 117,73 C 120,65 131,56 142,40 C 150,26 158,15 163,17 C 167,19 162,39 157,63 C 155,75 158,81 166,77 C 174,71 184,30 191,18 C 195,14 193,34 188,60 C 186,74 190,80 198,76 C 206,70 215,53 227,53 C 238,53 242,65 238,75 C 233,83 220,83 218,71 C 216,63 224,55 232,57 C 240,59 252,55 268,57"
              stroke="#F4EFEA"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#sig-halo)"
            />
          </svg>

          <p
            ref={welcomeRef}
            aria-hidden="true"
            className="mt-7 font-mono text-[11px] font-medium tracking-[0.26em] text-[#C5A880]/90 uppercase"
          >
            • Welcome to my world
          </p>
        </div>

        {/* ─── SKIP BUTTON (Bottom-Right) ─── */}
        <button
          type="button"
          onClick={() => exit(true)}
          aria-label="Skip introduction"
          className="group absolute bottom-6 right-6 inline-flex items-center gap-1.5 rounded-full border border-[#C5A880]/35 bg-black/40 px-4 py-1.5 font-mono text-[10px] font-medium tracking-[0.18em] text-[#E6DDD5]/80 uppercase backdrop-blur-sm transition-all duration-200 hover:border-[#C5A880]/75 hover:bg-black/60 hover:text-[#F4EFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE0C2A] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <span>Skip Intro</span>
          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
            →
          </span>
        </button>
      </div>
    </div>
  );
}
