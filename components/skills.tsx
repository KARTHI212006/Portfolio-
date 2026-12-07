"use client";

import { useState } from "react";
import { skillCategories } from "@/lib/data";

export default function TechnicalExpertise() {
  const technicalCategories = skillCategories.slice(0, 2);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 border-t border-[#252525]/10 bg-[#F5F3EE] pb-24 pt-20 text-[#252525]"
    >
      <div className="container-x">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="label text-[11px] tracking-editorial text-[#F07845] sm:text-xs">
              03 / Technical Expertise · Systems &amp; Logic
            </p>
            <h2 className="display mt-3 text-3xl leading-[0.95] text-[#252525] sm:text-4xl lg:text-5xl">
              Technical
              <span className="askane-accent-text block">Expertise</span>
            </h2>
            <p className="mt-5 max-w-[42ch] font-sans text-sm leading-relaxed text-[#4D4C46] sm:text-base">
              Object-oriented design with Java, relational database schemas with MySQL, and clean
              responsive interfaces. Select any capability card to highlight it.
            </p>
            <div className="mt-8 hidden border-l-2 border-[#F07845] pl-4 font-mono text-xs text-[#77766F] lg:block">
              <span className="font-semibold text-[#F07845]">FOCUS:</span>
              <p className="mt-1">
                Data integrity, transactional logic, and maintainable modular architectures.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {technicalCategories.map((cat, idx) => (
              <div
                key={cat.title}
                data-reveal
                className="card-editorial p-6 hover:border-[#F07845]/45 hover:shadow-editorial-hover sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#252525]/10 pb-5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[#F07845]">
                      [{String(idx + 1).padStart(2, "0")}]
                    </span>
                    <h3 className="font-heading text-xl font-semibold tracking-tight text-[#252525]">
                      {cat.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center rounded-full border border-[#252525]/12 bg-[#F5F3EE] px-3 py-1 font-mono text-[11px] tracking-wider text-[#252525]">
                    {cat.badge}
                  </span>
                </div>

                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {cat.skills.map((s) => {
                    const active = selectedSkill === s.name;
                    return (
                      <li key={s.name}>
                        <button
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setSelectedSkill((prev) => (prev === s.name ? null : s.name))
                          }
                          className={`group w-full rounded-xl border p-3.5 text-left transition-all duration-200 ${
                            active
                              ? "border-[#F07845] bg-[#F5F3EE] shadow-editorial"
                              : "border-[#252525]/8 bg-[#F5F3EE]/45 hover:border-[#F07845]/50 hover:bg-[#F5F3EE]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p
                              className={`font-medium transition-colors ${
                                active ? "text-[#F07845]" : "text-[#252525] group-hover:text-[#F07845]"
                              }`}
                            >
                              {s.name}
                            </p>
                            <span
                              className={`h-2 w-2 rounded-full transition-colors ${
                                active ? "bg-[#F07845]" : "bg-[#252525]/20 group-hover:bg-[#E85D86]"
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                          <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#77766F] sm:text-sm">
                            {s.description}
                          </p>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
