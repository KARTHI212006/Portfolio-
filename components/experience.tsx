"use client";

import { RotateCw } from "lucide-react";
import { educationList, experienceList } from "@/lib/data";
import FlipCard from "@/components/flip-card";

interface JourneyCard {
  id: string;
  type: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  details: string[];
}

const journeyItems: JourneyCard[] = [
  ...experienceList.map((exp) => ({
    id: exp.id,
    type: "INTERNSHIP",
    period: exp.period,
    title: `${exp.role} · ${exp.duration}`,
    organization: exp.company,
    location: exp.location,
    details: [exp.description, ...exp.achievements],
  })),
  ...educationList.map((edu) => ({
    id: edu.id,
    type: "EDUCATION",
    period: edu.period,
    title: edu.degree,
    organization: edu.institution,
    location: edu.location,
    details: edu.highlights,
  })),
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 border-t border-[#252525]/10 bg-[#F5F3EE] py-24 text-[#252525] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#F07845]">
          <span>04 // JOURNEY</span>
          <span className="h-px flex-1 bg-[#252525]/12" />
        </div>

        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-[#252525] sm:text-5xl">
            Education &amp;{" "}
            <span className="askane-accent-text font-semibold italic">Experience</span>
          </h2>
          <p className="max-w-md text-sm text-[#4D4C46]">
            Click or press Enter on any card to flip for detailed highlights and coursework.
          </p>
        </div>

        {/* 3-Column Bento FlipCard Grid matching screenshot */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {journeyItems.map((entry) => (
            <FlipCard
              key={entry.id}
              className="min-h-[300px]"
              label={`Toggle details for ${entry.title}`}
              front={
                <>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#252525]/12 bg-[#F5F3EE] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F07845]">
                        {entry.type}
                      </span>
                      <span className="font-mono text-[11px] text-[#77766F]">{entry.period}</span>
                    </div>

                    <h3 className="mt-5 font-heading text-xl font-bold leading-snug text-[#252525]">
                      {entry.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4D4C46]">{entry.organization}</p>
                    <p className="mt-1 font-mono text-xs text-[#77766F]">{entry.location}</p>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#F07845]">
                    <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Flip for details</span>
                  </div>
                </>
              }
              back={
                <>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F07845]">
                      {entry.type} · {entry.period}
                    </p>
                    <h3 className="mt-2 font-heading text-base font-semibold text-[#252525]">
                      {entry.title}
                    </h3>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#4D4C46]">
                      {entry.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F07845]"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#77766F]">
                    <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Flip back</span>
                  </div>
                </>
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
