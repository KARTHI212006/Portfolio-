import Image from "next/image";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { CGPA, personalInfo } from "@/lib/data";
import HeroSceneLoader from "@/components/hero-scene-loader";

const spotlightProject = {
  src: "/images/gamevault-hero.webp",
  alt: "GameVault project preview",
  badge: "01 · Featured Build",
  title: "GameVault",
  category: "Responsive Web Platform",
  tech: "JavaScript · CSS3 · Vercel",
  summary:
    "Curated gaming directory featuring dynamic category filtering, responsive UI states and production deployment.",
};

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100dvh] items-center overflow-x-clip bg-[#F5F3EE] pb-16 pt-28 text-[#252525] sm:pb-24 sm:pt-32"
    >
      {/* Restored 3D WebGL particle constellation + wireframe core behind hero content */}
      <HeroSceneLoader />

      {/* Subtle warm editorial corner tint (preserved Warm Orange & Soft Pink palette) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(240,120,69,0.09)_0%,rgba(232,93,134,0.04)_48%,transparent_72%)]"
      />

      <div className="container-x relative z-10 w-full">
        {/* Top Editorial Publication Header */}
        <div
          data-reveal
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#252525]/12 pb-4 font-mono text-xs text-[#77766F]"
        >
          <div className="flex items-center gap-3">
            <span className="font-semibold text-[#F07845]">[FOLIO &apos;26]</span>
            <span className="text-[#252525]/25">/</span>
            <span>ISSUE NO. 01</span>
            <span className="text-[#252525]/25">/</span>
            <span className="hidden sm:inline">SALEM, TAMIL NADU (11°39&apos;N 78°09&apos;E)</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[#252525]/10 bg-[#FFFFFF] px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-[#F07845]" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#252525]">
              Available for Opportunities
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
          {/* Left Column: Editorial Introduction */}
          <div className="max-w-2xl">
            <p
              data-reveal
              className="label text-[11px] tracking-editorial text-[#77766F] sm:text-xs"
            >
              Computer Science &amp; Engineering · Class of 2027
            </p>

            <div data-reveal className="mt-4 block max-w-full">
              <h1
                id="hero-title"
                className="display text-[clamp(2.55rem,7.2vw,4.9rem)] leading-[0.94] tracking-[-0.035em] text-[#252525]"
              >
                Karthikeyan S.
              </h1>
              <div className="mt-3.5 flex flex-wrap items-center gap-3">
                <p className="font-heading text-xl font-semibold tracking-tight text-[#252525] sm:text-2xl md:text-3xl">
                  <span className="askane-accent-text">{personalInfo.role}</span>
                </p>
                <span className="hidden text-[#77766F]/60 sm:inline" aria-hidden="true">
                  /
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-[#77766F]">
                  Java · MySQL · Modern Web
                </span>
              </div>
              <div className="askane-accent-line mt-4 h-0.5 w-20 rounded-full" aria-hidden="true" />
            </div>

            {/* Verified Academic & Experience Metadata */}
            <div data-reveal className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#252525]/12 bg-[#FFFFFF] px-4 py-1.5 font-mono text-xs tracking-wider text-[#252525] shadow-editorial">
                <span>B.E. CSE</span>
                <span className="text-[#F07845]" aria-hidden="true">
                  ·
                </span>
                <span>2027</span>
                <span className="text-[#F07845]" aria-hidden="true">
                  ·
                </span>
                <span className="font-semibold">CGPA {CGPA}/10</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#252525]/10 bg-[#FFFFFF] px-3.5 py-1.5 font-mono text-xs text-[#77766F] shadow-editorial">
                <span>34-Day IoT Intern</span>
                <span>·</span>
                <span className="font-medium text-[#252525]">ZEN 1 Tech Park</span>
              </div>
            </div>

            {/* Concise Bio */}
            <p
              data-reveal
              className="mt-6 max-w-[52ch] font-sans text-base leading-relaxed text-[#4D4C46] sm:text-lg"
            >
              I build reliable Java and MySQL backend systems, IoT prototypes, and responsive web
              applications. Final-year Computer Science student in Salem focused on clean architecture
              and practical software.
            </p>

            {/* Action CTAs */}
            <div data-reveal className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="btn-orange group inline-flex items-center gap-2 px-7"
              >
                <span>Explore Projects</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={personalInfo.resumeUrl}
                download
                className="btn-surface inline-flex items-center gap-2 px-6"
              >
                <Download className="h-4 w-4 text-[#F07845]" aria-hidden="true" />
                <span>Download Résumé</span>
              </a>
            </div>
          </div>

          {/* Right Column: Restored Original Architectural Spotlight Card */}
          <div data-reveal className="hidden lg:block">
            <div
              data-parallax
              data-depth="0.7"
              className="relative ml-auto w-full max-w-[350px] xl:max-w-[370px]"
            >
              <a
                href="#projects"
                className="card-editorial group relative block overflow-hidden p-3.5 hover:-translate-y-1 hover:border-[#F07845]/55 hover:shadow-editorial-hover"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#252525]">
                  <Image
                    src={spotlightProject.src}
                    alt={spotlightProject.alt}
                    fill
                    priority
                    sizes="(min-width: 1280px) 350px, 320px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#252525]/80 via-transparent to-transparent" />
                  <span className="label absolute bottom-2.5 left-2.5 rounded-full border border-white/20 bg-[#252525]/85 px-2.5 py-1 font-mono text-[10px] text-[#F5F3EE]">
                    {spotlightProject.badge}
                  </span>
                </div>
                <div className="px-1.5 pb-1 pt-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-heading text-base font-semibold text-[#252525] transition-colors group-hover:text-[#F07845]">
                        {spotlightProject.title}
                      </p>
                      <p className="mt-0.5 font-sans text-xs text-[#77766F]">
                        {spotlightProject.category}
                      </p>
                    </div>
                    <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#252525]/12 text-[#F07845] transition-colors group-hover:border-[#F07845]">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                  </div>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-[#4D4C46]">
                    {spotlightProject.summary}
                  </p>
                  <div className="mt-3.5 flex items-center justify-between border-t border-[#252525]/10 pt-2.5 font-mono text-[11px] text-[#77766F]">
                    <span className="font-medium text-[#F07845]">{spotlightProject.tech}</span>
                    <span className="text-[#252525]/60 transition-colors group-hover:text-[#252525]">
                      Case Study →
                    </span>
                  </div>
                </div>
              </a>

              {/* Subtle glance indicator */}
              <div className="mt-3 flex items-center justify-between px-1 text-xs text-[#77766F]">
                <span className="font-mono text-[11px] tracking-wider text-[#F07845]">
                  01 OF 05 BUILDS
                </span>
                <a
                  href="#projects"
                  className="font-mono text-[11px] text-[#77766F] transition-colors hover:text-[#252525]"
                >
                  View All Work ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#index"
        aria-label="Scroll to the Index section"
        className="absolute bottom-6 left-1/2 hidden h-10 w-10 -translate-x-1/2 place-items-center rounded-full border border-[#252525]/15 bg-[#FFFFFF] text-[#252525] shadow-editorial transition-all hover:border-[#F07845] hover:text-[#F07845] sm:grid"
      >
        <ArrowDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}
