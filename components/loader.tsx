"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Short, session-once intro (≈0.9s). Cannot get stuck:
 *  1. JS removes it after the count finishes;
 *  2. a CSS animation hides it at 2.8s even if JS never runs (see .loader in globals.css);
 *  3. it is skipped entirely on repeat visits and for reduced-motion users.
 */
export default function Loader() {
  const [visible, setVisible] = useState(true);
  const countRef = useRef<HTMLSpanElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("ks-intro") === "1";
      sessionStorage.setItem("ks-intro", "1");
    } catch {
      /* storage unavailable — just play it */
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 700;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      if (countRef.current) countRef.current.textContent = String(Math.round(eased * 100)).padStart(3, "0");
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        rootRef.current?.classList.add("opacity-0");
        window.setTimeout(() => setVisible(false), 450);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="loader fixed inset-0 z-[100] flex items-end justify-between bg-void p-5 transition-opacity duration-500 sm:p-8 lg:p-12"
    >
      <p className="tag">
        Karthikeyan S. <span className="text-faint">— Software Developer</span>
      </p>
      <span ref={countRef} className="font-mono text-[clamp(3rem,12vw,9rem)] font-medium leading-none text-text tabular-nums">
        000
      </span>
    </div>
  );
}
