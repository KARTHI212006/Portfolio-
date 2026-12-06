import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import SectionHead from "./section-head";
import IrrigationDiagram from "./irrigation-diagram";
import { projects, type Project } from "@/lib/data";

function Placeholder({ title }: { title: string }) {
  return (
    <div className="persp relative grid h-full w-full place-items-center overflow-hidden bg-raised">
      <div className="horizon !inset-x-[-10%] !-bottom-[20%] !h-full opacity-70" />
      <p className="tag relative px-6 text-center">{title}<br />— visuals coming soon</p>
    </div>
  );
}

function Card({ p }: { p: Project }) {
  return (
    <article
      data-stack-card
      aria-labelledby={`${p.id}-title`}
      className="grid overflow-hidden rounded-3xl border border-edge bg-raised md:grid-cols-12"
    >
      <div className="flex flex-col p-6 sm:p-8 md:col-span-5 lg:p-10">
        <div className="flex items-center justify-between">
          <span className="font-mono text-sm text-signal">{p.index}</span>
          <span className="tag">{p.kind}</span>
        </div>
        <h3 id={`${p.id}-title`} className="mt-8 text-3xl font-medium leading-tight tracking-tight lg:text-4xl">
          {p.title}
        </h3>
        <p className="mt-4 leading-relaxed text-dim">{p.summary}</p>

        {p.features.length > 0 && (
          <ul className="mt-6 space-y-2 text-sm text-dim">
            {p.features.map((f) => (
              <li key={f} className="flex gap-3">
                <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" />
                {f}
              </li>
            ))}
          </ul>
        )}
        {p.note && <p className="mt-5 border-l border-signal/50 pl-3 text-xs text-faint">{p.note}</p>}

        <div className="mt-auto pt-8">
          <ul className="flex flex-wrap gap-2" aria-label="Technologies">
            {p.tech.map((t) => (
              <li key={t} className="chip">{t}</li>
            ))}
          </ul>
          {(p.githubUrl || p.liveUrl) && (
            <div className="mt-6 flex flex-wrap gap-5 text-sm">
              {p.githubUrl && (
                <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-2">
                  <Github className="h-4 w-4" aria-hidden /> Source code
                </a>
              )}
              {p.liveUrl && (
                <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-2">
                  Live demo <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      <div
        className={`relative border-t border-edge md:col-span-7 md:aspect-auto md:min-h-[28rem] md:border-l md:border-t-0 ${
          p.diagram ? "" : "aspect-[16/10]"
        }`}
      >
        {p.image ? (
          <Image
            src={p.image}
            alt={p.imageAlt}
            fill
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover object-top"
          />
        ) : p.diagram === "irrigation" ? (
          <IrrigationDiagram />
        ) : (
          <Placeholder title={p.title} />
        )}
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="frame py-24 md:py-36">
      <SectionHead id="work-title" index="03" label="Selected work" title={"Things I've\nbuilt."} />
      <ol className="space-y-6 md:space-y-0">
        {projects.map((p, i) => (
          <li key={p.id} className="md:sticky md:pb-10" style={{ top: `${5.5 + i * 0.75}rem` }}>
            <Card p={p} />
          </li>
        ))}
      </ol>
    </section>
  );
}
