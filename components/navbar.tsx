"use client";

import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { id: "index", label: "Index" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Expertise" },
  { id: "experience", label: "Experience" },
  { id: "tools", label: "Tools" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = ["home", ...links.map((l) => l.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));

    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-5 sm:px-5">
      <nav
        aria-label="Primary"
        className={cn(
          "flex w-full max-w-[980px] items-center justify-between gap-2 rounded-full border bg-[#FFFFFF]/90 py-2 pl-3 pr-2.5 text-[#252525] backdrop-blur-md transition-all duration-300",
          scrolled
            ? "border-[#252525]/15 shadow-editorial-hover"
            : "border-[#252525]/10 shadow-editorial",
        )}
      >
        <a
          href="#home"
          className="group flex items-center gap-2.5 rounded-full pr-2"
          aria-label="Karthikeyan S., back to top"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#252525] font-heading text-xs font-bold text-[#F5F3EE] transition-transform duration-200 group-hover:scale-105">
            KS
          </span>
          <span className="hidden font-heading text-xs font-bold uppercase tracking-wider text-[#252525] sm:inline">
            Karthikeyan S.
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors",
                    isActive
                      ? "bg-[#F5F3EE] font-semibold text-[#252525]"
                      : "text-[#77766F] hover:text-[#252525]",
                  )}
                >
                  {l.label}
                  {isActive && (
                    <span
                      className="askane-accent-line absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="btn-orange group inline-flex min-h-[36px] items-center justify-center gap-1.5 px-4 text-[10px] tracking-widest"
          >
            <span>Connect</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
              aria-label="Open menu"
              className="grid h-9 w-9 place-items-center rounded-full border border-[#252525]/15 bg-[#F5F3EE] text-[#252525] transition-colors hover:border-[#F07845] md:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="animate-modal-backdrop fixed inset-0 z-[60] bg-[#252525]/55 backdrop-blur-sm" />
              <Dialog.Content className="animate-modal-panel fixed inset-x-3 top-3 z-[70] rounded-3xl border border-[#252525]/12 bg-[#FFFFFF] p-6 text-[#252525] shadow-editorial-hover">
                <div className="mb-4 flex items-center justify-between border-b border-[#252525]/10 pb-4">
                  <Dialog.Title className="font-mono text-[10px] uppercase tracking-editorial text-[#F07845]">
                    Portfolio Index
                  </Dialog.Title>
                  <Dialog.Description className="sr-only">Site navigation</Dialog.Description>
                  <Dialog.Close
                    aria-label="Close menu"
                    className="grid h-9 w-9 place-items-center rounded-full border border-[#252525]/15 text-[#77766F] transition-colors hover:border-[#F07845] hover:text-[#252525]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </Dialog.Close>
                </div>
                <ul className="flex flex-col">
                  {links.map((l) => (
                    <li key={l.id} className="border-t border-[#252525]/10 first:border-t-0">
                      <a
                        href={`#${l.id}`}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex min-h-[52px] items-center justify-between font-heading text-lg font-semibold tracking-tight transition-colors",
                          active === l.id
                            ? "text-[#F07845]"
                            : "text-[#252525] hover:text-[#F07845]",
                        )}
                      >
                        <span>{l.label}</span>
                        <span className="font-mono text-xs text-[#77766F]">
                          #0{links.indexOf(l) + 1}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </nav>
    </header>
  );
}
