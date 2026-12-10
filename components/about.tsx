"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, GraduationCap, Layers } from "lucide-react";
import { CGPA, personalInfo } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_TEXT =
  "I design and build dependable software where clean Java object-oriented foundations, MySQL data modeling, responsive web interfaces, and practical IoT systems come together.";

const strengths = [
  "Java & OOP",
  "MySQL & JDBC",
  "Python",
  "C & C++",
  "HTML5 / CSS3",
  "JavaScript",
  "Arduino IoT",
  "Prompt Engineering",
];

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const words = MANIFESTO_TEXT.split(" ");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-scrub-word",
        { opacity: 0.5 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-manifesto",
            start: "top 90%",
            end: "bottom 62%",
            scrub: 0.4,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative scroll-mt-24 border-t border-[#252525]/10 bg-[#F5F3EE] py-24 text-[#252525] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#F07845]">
          <span>01 // SPATIAL IDENTITY</span>
          <span className="h-px flex-1 bg-[#252525]/12" />
        </div>

        {/* 4-Tile Asymmetric Spatial Bento matching screenshot layout */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Tile 1: Manifesto */}
          <div className="rounded-3xl border border-[#252525]/10 bg-[#FFFFFF] p-7 shadow-editorial sm:p-10 lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F07845]">
              Engineering Philosophy
            </p>
            <p className="about-manifesto mt-4 font-heading text-[clamp(1.6rem,3.2vw,2.55rem)] font-semibold leading-[1.2] tracking-tight text-[#252525]">
              {words.map((word, idx) => (
                <span key={`${word}-${idx}`} className="about-scrub-word mr-[0.28em] inline-block">
                  {word}
                </span>
              ))}
            </p>
          </div>

          {/* Tile 2: Tall Framed Portrait */}
          <div className="flex flex-col rounded-3xl border border-[#252525]/12 bg-[#FFFFFF] p-3 shadow-editorial lg:col-span-4 lg:row-span-2">
            <div
              data-image-reveal
              className="relative aspect-[4/5] w-full flex-1 overflow-hidden rounded-2xl bg-[#252525] lg:aspect-auto lg:min-h-[420px]"
            >
              <Image
                src="/images/profile.jpg"
                alt="Portrait of Karthikeyan S."
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-[50%_18%] transition-transform duration-500 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#252525]/80 via-transparent to-transparent"
              />
              <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between rounded-xl border border-white/15 bg-[#252525]/85 px-3.5 py-2 backdrop-blur-md">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#F5F3EE]">
                  {personalInfo.name}
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#F07845]">
                  {CGPA} / 10
                </span>
              </div>
            </div>
          </div>

          {/* Tile 3: Academic Telemetry */}
          <div className="rounded-3xl border border-[#252525]/10 bg-[#FFFFFF] p-6 shadow-editorial sm:p-7 lg:col-span-4">
            <div className="flex items-center gap-2.5 text-[#F07845]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                Academic Telemetry
              </span>
            </div>
            <h3 className="mt-4 font-heading text-lg font-bold text-[#252525]">
              B.E. Computer Science &amp; Engineering
            </h3>
            <p className="mt-2 text-sm text-[#4D4C46]">
              M.P. Nachimuthu M. Jaganathan Engineering College · {personalInfo.location}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-[#252525]/10 pt-3 font-mono text-xs text-[#77766F]">
              <span>2023 – 2027</span>
              <span className="font-semibold text-[#F07845]">CGPA {CGPA}/10</span>
            </div>
          </div>

          {/* Tile 4: Core Strengths */}
          <div className="rounded-3xl border border-[#252525]/10 bg-[#FFFFFF] p-6 shadow-editorial sm:p-7 lg:col-span-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-[#F07845]">
                <Cpu className="h-5 w-5" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                  Core Strengths
                </span>
              </div>
              <Layers className="h-4 w-4 text-[#77766F]" aria-hidden="true" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {strengths.map((strength) => (
                <span
                  key={strength}
                  className="rounded-full border border-[#252525]/12 bg-[#F5F3EE] px-3 py-1 font-mono text-[11px] text-[#252525] transition-colors hover:border-[#F07845] hover:text-[#F07845]"
                >
                  {strength}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
