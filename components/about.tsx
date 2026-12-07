import Image from "next/image";
import { MapPin } from "lucide-react";
import { CGPA, personalInfo, statsList } from "@/lib/data";

const techChips = ["Java", "Python", "C", "C++", "HTML", "CSS", "JavaScript", "MySQL", "AI tools"];

export default function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-x-clip border-t border-[#252525]/10 bg-[#F5F3EE] pb-24 pt-16 text-[#252525] sm:pb-28 sm:pt-24"
    >
      <div className="container-x relative z-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-20">
          {/* Clean Editorial Portrait Frame */}
          <div data-reveal className="mx-auto w-full max-w-[380px] lg:mx-0">
            <div data-parallax data-depth="0.8" className="relative">
              <div className="card-editorial p-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#252525]">
                  <Image
                    src="/images/profile.jpg"
                    alt="Portrait of Karthikeyan S. in formal attire"
                    fill
                    priority
                    sizes="(min-width: 1024px) 380px, 85vw"
                    className="object-cover object-[50%_18%] transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#252525]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg bg-[#252525]/80 px-3 py-2 text-[11px] text-[#F5F3EE] backdrop-blur-sm">
                    <span className="font-mono font-semibold tracking-wider text-[#F07845]">
                      KARTHIKEYAN S.
                    </span>
                    <span className="font-mono text-[#F5F3EE]/85">B.E. CSE · 2027</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div>
            <p data-reveal className="label text-[11px] tracking-editorial text-[#F07845] sm:text-xs">
              01 / About Me · Engineering Philosophy
            </p>

            <div data-reveal className="mt-3 block">
              <h2 className="display text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] tracking-[-0.035em] text-[#252525]">
                Driven by logic
                <span className="askane-accent-text block text-[0.66em]">
                  and practical systems
                </span>
              </h2>
            </div>

            <p data-reveal className="mt-6 text-xl font-semibold tracking-tight text-[#252525] sm:text-2xl">
              I&apos;m Karthikeyan S.
              <span className="mt-1 block font-sans text-base font-normal text-[#77766F] sm:text-lg">
                {personalInfo.role}
              </span>
            </p>

            <p
              data-reveal
              className="mt-5 max-w-[58ch] font-sans text-base leading-relaxed text-[#4D4C46] sm:text-lg"
            >
              {personalInfo.bio}
            </p>

            <p data-reveal className="mt-4 max-w-[58ch] font-sans text-base leading-relaxed text-[#4D4C46]">
              B.E. Computer Science and Engineering at M.P. Nachimuthu M. Jaganathan Engineering
              College, expected graduation 2027, CGPA {CGPA}/10.
            </p>

            <p data-reveal className="mt-4 flex items-center gap-2 font-sans text-sm text-[#77766F]">
              <MapPin className="h-4 w-4 text-[#F07845]" aria-hidden="true" />
              {personalInfo.location}
            </p>

            <ul data-reveal className="mt-8 flex flex-wrap gap-2" aria-label="Technologies I work with">
              {techChips.map((t) => (
                <li
                  key={t}
                  className="inline-flex items-center rounded-full border border-[#252525]/12 bg-[#FFFFFF] px-3.5 py-1.5 font-mono text-xs text-[#252525] shadow-editorial transition-colors hover:border-[#F07845] hover:text-[#F07845]"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Verified Academic & Experience Metrics */}
        <dl className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statsList.map((s) => (
            <div
              key={s.id}
              data-reveal
              className="card-editorial p-5 hover:-translate-y-0.5 hover:border-[#F07845]/50 hover:shadow-editorial-hover sm:p-6"
            >
              <dt className="label text-[10px] tracking-editorial text-[#F07845]">{s.label}</dt>
              <dd className="display mt-3 text-4xl tabular-nums text-[#252525] sm:text-5xl">
                {s.value}
                {s.unit && (
                  <span className="ml-1 font-mono text-lg font-normal text-[#F07845] sm:text-xl">
                    {s.unit}
                  </span>
                )}
                <span className="mt-2 block font-sans text-xs font-normal tracking-normal text-[#77766F]">
                  {s.note}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
