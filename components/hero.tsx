import { Fragment } from "react";
import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { CGPA, personalInfo } from "@/lib/data";
import HeroSceneLoader from "@/components/hero-scene-loader";

export default function Hero() {
  const nameWords = `${personalInfo.name.toUpperCase()}.`.split(" ");
  const roleWords = personalInfo.role.split(" ");

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#F5F3EE] pt-28 pb-10 text-[#252525] sm:pt-32"
    >
      {/* Subtle warm editorial atmospheric radials */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-12%] left-[-8%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(240,120,69,0.12)_0%,transparent_70%)] md:z-[1]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] bottom-[5%] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(232,93,134,0.1)_0%,transparent_70%)] md:z-[1]"
      />

      {/* Centered 3D WebGL Particle Constellation & Wireframe Core behind Hero text */}
      <HeroSceneLoader />

      {/* Centered Monumental Typographic Monolith (Screenshot Layout) */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-center px-4 text-center sm:px-6">
        <div
          data-hero-badge
          className="inline-flex items-center gap-2 rounded-full border border-[#252525]/15 bg-[#FFFFFF]/[0.94] px-4 py-1.5 shadow-editorial"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#F07845]" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#77766F]">
            Available for Opportunities · Salem, India
          </span>
        </div>

        <h1
          id="hero-title"
          aria-label={`${personalInfo.name.toUpperCase()}. ${personalInfo.role}`}
          className="mt-7 font-heading text-[clamp(2.85rem,8vw,6.25rem)] font-bold leading-[0.92] tracking-[-0.045em] text-[#252525]"
        >
          <span className="block">
            {nameWords.map((word, idx) => (
              <Fragment key={`name-${idx}`}>
                <span className="inline-block overflow-hidden align-bottom py-[0.04em]">
                  <span data-hero-word className="inline-block">
                    {word}
                  </span>
                </span>
                {idx < nameWords.length - 1 ? " " : null}
              </Fragment>
            ))}
          </span>{" "}
          <span className="mt-2 block text-[clamp(1.8rem,4.4vw,3.35rem)] font-semibold italic tracking-tight">
            {roleWords.map((word, idx) => (
              <Fragment key={`role-${idx}`}>
                <span className="inline-block overflow-hidden align-bottom py-[0.06em] px-[0.04em] -mx-[0.04em]">
                  <span data-hero-word className="askane-accent-text inline-block pr-[0.04em]">
                    {word}
                  </span>
                </span>
                {idx < roleWords.length - 1 ? " " : null}
              </Fragment>
            ))}
          </span>
        </h1>

        <p
          data-hero-desc
          className="mt-6 max-w-2xl rounded-2xl border border-[#252525]/12 bg-[#FFFFFF]/[0.94] px-5 py-3.5 font-sans text-sm leading-relaxed text-[#4D4C46] shadow-editorial sm:text-base"
        >
          {personalInfo.bio} Engineering responsive web applications, Java and MySQL backend systems,
          and IoT prototypes with practical precision.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a data-hero-cta href="#projects" className="btn-orange group inline-flex items-center gap-2 px-7 md:will-change-transform">
            <span>Explore Projects</span>
            <ArrowDownRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <a data-hero-cta href="#contact" className="btn-surface group inline-flex items-center gap-2 px-7 md:will-change-transform">
            <span>Initiate Contact</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Bottom Telemetry Dock (Screenshot Layout) */}
      <div data-hero-dock className="relative z-10 mx-auto mt-10 w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#252525]/12 bg-[#FFFFFF]/[0.94] px-5 py-3.5 shadow-editorial">
          <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-wider text-[#77766F]">
            <span>
              CLASS OF <strong className="text-[#252525]">2027</strong>
            </span>
            <span className="hidden text-[#252525]/25 sm:inline">/</span>
            <span>
              CGPA <strong className="text-[#F07845]">{CGPA}/10</strong>
            </span>
            <span className="hidden text-[#252525]/25 md:inline">/</span>
            <span className="hidden md:inline">
              INTERNSHIP <strong className="text-[#252525]">ZEN 1 TECH PARK</strong>
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={personalInfo.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#77766F] transition-colors hover:text-[#F07845]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Résumé</span>
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#77766F] transition-colors hover:text-[#F07845]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#77766F] transition-colors hover:text-[#F07845]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#77766F] transition-colors hover:text-[#F07845]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span className="hidden lg:inline">{personalInfo.email}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
