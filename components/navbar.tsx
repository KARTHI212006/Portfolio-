"use client";

import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Journey" },
  { id: "certificates", label: "Certificates" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = ["home", ...links.map((l) => l.id), "contact"]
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
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary"
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full border bg-[#FFFFFF]/95 px-4 py-2.5 text-[#252525] transition-[border-color,box-shadow] duration-200 sm:px-6",
          scrolled
            ? "border-[#252525]/15 shadow-editorial-hover"
            : "border-[#252525]/10 shadow-editorial",
        )}
      >
        <a
          href="#home"
          className="group flex items-center gap-2.5 font-heading text-sm font-bold tracking-tight text-[#252525] sm:text-base"
          aria-label="Karthikeyan S., back to top"
        >
          <span className="askane-accent-line inline-block h-2.5 w-2.5 rounded-full transition-transform duration-300 group-hover:scale-125" />
          <span>KARTHIKEYAN.</span>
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
                    "relative rounded-full px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors",
                    isActive
                      ? "bg-[#F5F3EE] font-semibold text-[#252525]"
                      : "text-[#77766F] hover:bg-[#F5F3EE]/60 hover:text-[#252525]",
                  )}
                >
                  {l.label}
                  {isActive && (
                    <span
                      className="askane-accent-line absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full"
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
            className="btn-orange group hidden min-h-[36px] items-center gap-1.5 px-4 text-xs sm:inline-flex"
          >
            <span>Contact</span>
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
              <Dialog.Content
                data-lenis-prevent
                className="animate-modal-panel fixed inset-x-3 top-3 z-[70] max-h-[90dvh] overflow-y-auto rounded-3xl border border-[#252525]/12 bg-[#FFFFFF] p-6 text-[#252525] shadow-editorial-hover"
              >
                <div className="mb-4 flex items-center justify-between border-b border-[#252525]/10 pb-4">
                  <Dialog.Title className="font-mono text-[10px] uppercase tracking-editorial text-[#F07845]">
                    Navigation Menu
                  </Dialog.Title>
                  <Dialog.Description className="sr-only">Site navigation</Dialog.Description>
                  <Dialog.Close
                    aria-label="Close menu"
                    className="grid h-9 w-9 place-items-center rounded-full border border-[#252525]/15 text-[#77766F] transition-colors hover:border-[#F07845] hover:text-[#252525]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </Dialog.Close>
                </div>
                <ul className="flex flex-col gap-2">
                  {links.map((l) => (
                    <li key={l.id}>
                      <a
                        href={`#${l.id}`}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "block rounded-xl px-4 py-3 font-mono text-sm uppercase tracking-wider transition-colors",
                          active === l.id
                            ? "bg-[#F5F3EE] font-semibold text-[#F07845]"
                            : "text-[#252525] hover:bg-[#F5F3EE] hover:text-[#F07845]",
                        )}
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                  <li className="pt-2">
                    <a
                      href="#contact"
                      onClick={() => setOpen(false)}
                      className="btn-orange flex w-full items-center justify-center gap-2 rounded-xl"
                    >
                      <span>Start a Conversation</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </li>
                </ul>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </nav>
    </header>
  );
}
