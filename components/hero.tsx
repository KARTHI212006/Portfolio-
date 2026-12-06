import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/data";

const readout = [
  ["role", profile.title],
  ["study", "B.E. Computer Science & Engineering"],
  ["class_of", profile.graduation],
  ["cgpa", `${profile.cgpa} / 10`],
  ["location", profile.location],
  ["status", profile.status],
];

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-void pt-16">
      <div aria-hidden="true" className="absolute inset-0 -z-10" data-hero-bg>
        <div className="glow" />
        <div className="horizon" />
      </div>

      <div className="frame flex min-h-[calc(100svh-4rem)] flex-col justify-between gap-8 pb-8 pt-8 md:pt-12">
        <div className="flex flex-wrap items-center justify-between gap-3" data-hero-meta>
          <p className="tag">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-signal align-middle" />
            {profile.status}
          </p>
          <p className="tag hidden sm:block">Salem, Tamil Nadu</p>
        </div>

        <div>
          <p className="tag mb-6 caret" data-hero-meta>
            Hi, I&apos;m
          </p>
          <h1
            id="hero-title"
            data-hero-title
            className="text-[clamp(3.25rem,min(12vw,17vh),11.5rem)] font-semibold uppercase leading-[0.84] tracking-tightest"
          >
            <span className="line">
              <span className="line-inner">Karthikeyan</span>
            </span>
            <span className="line">
              <span className="line-inner">
                S<span className="text-signal">.</span>
              </span>
            </span>
          </h1>
          <p
            data-hero-meta
            className="mt-6 max-w-xl text-[clamp(1.25rem,2.4vw,1.85rem)] font-light leading-snug text-dim"
          >
            I&apos;m a <span className="text-text">Software Developer</span> and final-year CS student. I like building
            things that work end to end, and I&apos;m learning something new with every project.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-wrap gap-3 lg:col-span-5" data-hero-meta>
            <a href="#work" className="btn-signal">
              View my work <ArrowDownRight className="h-4 w-4" aria-hidden />
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              GitHub <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>

          <dl
            data-hero-meta
            className="rounded-2xl border border-edge bg-base/70 p-5 font-mono text-[12px] leading-7 lg:col-span-6 lg:col-start-7"
          >
            {readout.map(([k, v]) => (
              <div key={k} className="flex gap-4">
                <dt className="w-20 shrink-0 text-faint">{k}</dt>
                <dd className="min-w-0 break-words text-text">
                  <span className="text-signal">&quot;</span>
                  {v}
                  <span className="text-signal">&quot;</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
