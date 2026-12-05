import SectionHead from "./section-head";
import { skills, type Skill } from "@/lib/data";
import { cn } from "@/lib/utils";

const groups: Skill["group"][] = ["Languages", "Web", "AI"];

const levelTone: Record<Skill["level"], string> = {
  "Daily use": "text-signal border-signal/40",
  "Working knowledge": "text-text border-edge-strong",
  Learning: "text-dim border-edge-strong",
  Foundations: "text-dim border-edge",
};

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="frame py-24 md:py-36">
      <SectionHead id="skills-title" index="02" label="Skills" title={"An honest\ntoolkit."} />

      <p data-reveal className="mb-12 max-w-2xl text-dim">
        Nine things I actually use, each with the level I&apos;d stand behind in an interview. No progress bars —
        they never mean anything.
      </p>

      <div className="grid gap-px overflow-hidden rounded-2xl border border-edge bg-edge md:grid-cols-3">
        {groups.map((g) => (
          <div key={g} className="bg-base p-6 md:p-8">
            <h3 className="tag mb-8">{g}</h3>
            <ul className="space-y-6">
              {skills
                .filter((s) => s.group === g)
                .map((s) => (
                  <li key={s.name} data-reveal className="group">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                      <span className="text-2xl font-medium tracking-tight transition-colors group-hover:text-signal">
                        {s.name}
                      </span>
                      <span className={cn("chip", levelTone[s.level])}>{s.level}</span>
                    </div>
                    <p className="mt-1.5 text-sm text-dim">{s.note}</p>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
