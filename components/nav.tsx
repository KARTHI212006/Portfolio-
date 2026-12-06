"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500",
        scrolled || open ? "border-b border-edge bg-base/90 backdrop-blur-sm" : "border-b border-transparent",
      )}
    >
      <nav aria-label="Primary" className="frame flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-3 text-sm font-medium" onClick={() => setOpen(false)}>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-signal font-mono text-[11px] font-semibold text-signal-ink">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={cn(
                  "rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-tag transition-colors",
                  active === id ? "text-signal" : "text-dim hover:text-text",
                )}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a href={profile.resumeUrl} target="_blank" rel="noopener" className="btn-ghost hidden !py-2 lg:inline-flex">
          Résumé
        </a>

        <button
          type="button"
          className="relative h-10 w-10 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={cn("absolute left-2 right-2 top-[15px] h-px bg-text transition-transform", open && "translate-y-[5px] rotate-45")} />
          <span className={cn("absolute left-2 right-2 top-[25px] h-px bg-text transition-transform", open && "-translate-y-[5px] -rotate-45")} />
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="frame h-[calc(100dvh-4rem)] border-t border-edge pb-10 pt-8 lg:hidden"
      >
        <ul className="space-y-1">
          {navLinks.map(({ id, label }, i) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 py-2 text-4xl font-medium tracking-tightest"
              >
                <span className="font-mono text-xs text-signal">0{i + 1}</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a href={profile.resumeUrl} target="_blank" rel="noopener" className="btn-signal mt-10">
          Download résumé
        </a>
      </div>
    </header>
  );
}
