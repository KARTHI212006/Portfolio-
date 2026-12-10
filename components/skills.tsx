"use client";

import { useEffect, useRef, useState } from "react";
import { skillCategories } from "@/lib/data";

const bentoGroups = [
  {
    id: "languages",
    label: "01",
    badge: skillCategories[0].badge,
    title: skillCategories[0].title,
    items: skillCategories[0].skills,
  },
  {
    id: "architecture",
    label: "02",
    badge: skillCategories[1].badge,
    title: skillCategories[1].title,
    items: skillCategories[1].skills,
  },
  {
    id: "tools",
    label: "03",
    badge: skillCategories[2].badge,
    title: skillCategories[2].title,
    items: skillCategories[2].skills,
  },
  {
    id: "principles",
    label: "04",
    badge: "ENGINEERING",
    title: "Software & System Practices",
    items: [
      {
        name: "Clean OOP Architecture",
        description: "Modular class hierarchies, role separation, and maintainable business logic",
        icon: "Layers",
      },
      {
        name: "Transactional Data Integrity",
        description: "Foreign-key MySQL constraints and synchronized seat/attendance updates via JDBC",
        icon: "Database",
      },
      {
        name: "Responsive Web Interfaces",
        description: "Mobile-first utility CSS styling with accessible keyboard navigation",
        icon: "Layout",
      },
      {
        name: "Hardware Sensor Integration",
        description: "Analog sensor polling, relay actuation, and automated control workflows",
        icon: "Cpu",
      },
    ],
  },
];

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const leftMarqueeRef = useRef<HTMLDivElement | null>(null);
  const rightMarqueeRef = useRef<HTMLDivElement | null>(null);
  const allSkillNames = skillCategories.flatMap((cat) => cat.skills.map((s) => s.name));
  const reversedSkillNames = [...allSkillNames].reverse();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const setPlayState = (running: boolean) => {
      const state = running ? "" : "paused";
      if (leftMarqueeRef.current) leftMarqueeRef.current.style.animationPlayState = state;
      if (rightMarqueeRef.current) rightMarqueeRef.current.style.animationPlayState = state;
    };

    setPlayState(false);

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = Boolean(entries[0]?.isIntersecting);
        setPlayState(isVisible);
      },
      { threshold: 0.01 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative scroll-mt-24 border-t border-[#252525]/10 bg-[#F5F3EE] py-24 text-[#252525] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#F07845]">
          <span>02 // CAPABILITY MATRIX</span>
          <span className="h-px flex-1 bg-[#252525]/12" />
        </div>

        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-[#252525] sm:text-5xl">
            Technical Stack &amp;{" "}
            <span className="askane-accent-text font-semibold italic">Engineering</span> Craft
          </h2>
          <p className="max-w-md text-sm text-[#4D4C46]">
            Core technologies across Java, Python, MySQL, web engineering, Arduino IoT, and modern
            development tooling.
          </p>
        </div>

        {/* 4-Card 2x2 Bento Grid matching screenshot proportions */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {bentoGroups.map((group) => (
            <div
              key={group.id}
              data-reveal
              className="rounded-3xl border border-[#252525]/10 bg-[#FFFFFF] p-6 shadow-editorial transition-colors duration-200 hover:border-[#F07845]/45 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="askane-accent-text font-mono text-xs font-bold tracking-[0.2em]">
                  {group.label}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#77766F]">
                  {group.badge} · {group.items.length} Modules
                </span>
              </div>

              <h3 className="mt-3 font-heading text-xl font-semibold text-[#252525]">
                {group.title}
              </h3>

              <ul className="mt-5 space-y-3">
                {group.items.map((skill) => {
                  const active = selectedSkill === skill.name;
                  return (
                    <li key={skill.name}>
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          setSelectedSkill((prev) => (prev === skill.name ? null : skill.name))
                        }
                        className={`w-full rounded-2xl border px-4 py-3 text-left transition-colors ${
                          active
                            ? "border-[#F07845] bg-[#F5F3EE]"
                            : "border-[#252525]/10 bg-[#F5F3EE]/55 hover:border-[#F07845]/50"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-heading text-sm font-semibold text-[#252525]">
                            {skill.name}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                              active
                                ? "border-[#F07845] bg-[#F07845] font-semibold text-[#252525]"
                                : "border-[#F07845]/35 bg-[#FFFFFF] text-[#F07845]"
                            }`}
                          >
                            {active ? "Selected" : group.badge}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#77766F]">
                          {skill.description}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Counter-Scrolling Dual-Track Tech Marquee matching screenshot */}
        <div className="mt-12 space-y-3 overflow-hidden rounded-3xl border border-[#252525]/10 bg-[#FFFFFF] py-5 shadow-editorial">
          <div
            ref={leftMarqueeRef}
            className="animate-marquee-left flex w-max items-center gap-8 whitespace-nowrap px-4"
          >
            {[...allSkillNames, ...allSkillNames].map((name, idx) => (
              <span
                key={`left-${name}-${idx}`}
                className="inline-flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-[#252525]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#F07845]" />
                {name}
              </span>
            ))}
          </div>
          <div
            ref={rightMarqueeRef}
            className="animate-marquee-right flex w-max items-center gap-8 whitespace-nowrap px-4"
          >
            {[...reversedSkillNames, ...reversedSkillNames].map((name, idx) => (
              <span
                key={`right-${name}-${idx}`}
                className="inline-flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-[#77766F]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#E85D86]" />
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
