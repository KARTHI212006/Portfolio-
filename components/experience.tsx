import SectionHead from "./section-head";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="frame py-24 md:py-36">
      <SectionHead id="experience-title" index="04" label="Experience" title={"Learning on\nreal hardware."} />
      <ol className="border-t border-edge">
        {experience.map((e) => (
          <li key={e.id} data-reveal className="grid gap-6 border-b border-edge py-10 md:grid-cols-12">
            <div className="md:col-span-3">
              <p className="font-mono text-sm text-text">{e.period}</p>
              <p className="tag mt-2">{e.duration} · {e.location}</p>
            </div>
            <div className="md:col-span-9">
              <h3 className="text-3xl font-medium tracking-tight">
                {e.role} <span className="text-dim">at</span> {e.company}
              </h3>
              <ul className="mt-6 grid gap-3 text-dim md:grid-cols-3">
                {e.points.map((pt) => (
                  <li key={pt} className="border-l border-edge-strong pl-4 text-sm leading-relaxed">
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
