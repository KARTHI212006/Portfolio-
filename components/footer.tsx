import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#252525] py-12 text-[#F5F3EE]">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-editorial text-[#F07845]">
              Colophon · Folio 2026 Edition
            </p>
            <h3 className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#F5F3EE]">
              Karthikeyan S.
            </h3>
            <p className="mt-1 font-sans text-xs text-[#F5F3EE]/75">
              Software Developer · B.E. Computer Science &amp; Engineering (CGPA 8.94)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-[#F5F3EE]/75">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#F07845]" aria-hidden="true" />
              Open for Software Developer Opportunities
            </span>
            <span className="text-white/20">/</span>
            <span>Salem, Tamil Nadu, India</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-[#F5F3EE]/65 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px]">
            &copy; {new Date().getFullYear()} Karthikeyan S. · Built with Next.js, TypeScript &amp; GSAP.
          </p>
          <a
            href="#home"
            className="btn-dark-outline group min-h-[40px] px-4 font-mono text-[11px]"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
