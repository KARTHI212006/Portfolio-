"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { X, Maximize2, Cpu, PenTool, BrainCircuit, type LucideIcon } from "lucide-react";
import SectionHead from "./section-head";
import { credentials, type Credential } from "@/lib/data";

const topicIcon: Record<string, LucideIcon> = { "kit-ai": Cpu, coreldraw: PenTool, "ai-for-everyone": BrainCircuit };

export default function Credentials() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<Credential | null>(null);

  const open = (c: Credential) => {
    setCurrent(c);
    dialogRef.current?.showModal();
  };

  return (
    <section id="credentials" aria-labelledby="credentials-title" className="frame py-24 md:py-36">
      <SectionHead id="credentials-title" index="05" label="Credentials" title={"Certificates &\ntraining."} />

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {credentials.filter((c) => c.image).map((c) => (
          <li key={c.id} data-reveal>
            <article className="flex h-full flex-col rounded-2xl border border-edge bg-raised p-3">
              {c.image ? (
                <button
                  type="button"
                  onClick={() => open(c)}
                  className="group relative aspect-[3/2] overflow-hidden rounded-xl bg-base"
                  aria-label={`View certificate: ${c.title}`}
                >
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover opacity-80 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                  <span className="absolute bottom-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-void/80 text-text">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </button>
              ) : (
                <div className="grid aspect-[3/2] place-items-center rounded-xl border border-dashed border-edge-strong">
                  <span className="tag">Certificate image pending</span>
                </div>
              )}
              <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                <h3 className="font-medium leading-snug">{c.title}</h3>
                {c.issuer && <p className="mt-1 text-sm text-dim">{c.issuer}</p>}
                <div className="mt-auto flex flex-wrap gap-2 pt-4">
                  {c.date && <span className="chip">{c.date}</span>}
                  {c.credentialId && <span className="chip">ID {c.credentialId}</span>}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <div className="mt-10 grid gap-6 border-t border-edge pt-8 md:grid-cols-12" data-reveal>
        <h3 className="tag md:col-span-3">Also completed</h3>
        <ul className="divide-y divide-edge md:col-span-9">
          {credentials
            .filter((c) => !c.image)
            .map((c) => (
              <li key={c.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                <span className="flex items-center gap-3 text-lg font-medium">
                  {(() => {
                    const Icon = topicIcon[c.id] ?? Cpu;
                    return (
                      <span className="grid h-9 w-9 place-items-center rounded-lg border border-edge-strong bg-raised text-signal">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                    );
                  })()}
                  {c.title}
                </span>
                <span className="text-sm text-dim">{c.issuer ?? "Certificate scan to be added"}</span>
              </li>
            ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        className="m-auto w-[min(64rem,calc(100vw-2rem))] max-w-none rounded-2xl border border-edge bg-raised p-0 text-text"
        aria-label={current ? current.title : "Certificate"}
      >
        {current?.image && (
          <div>
            <div className="flex items-center justify-between gap-4 border-b border-edge px-5 py-3">
              <p className="truncate text-sm">{current.title}</p>
              <form method="dialog">
                <button className="grid h-9 w-9 place-items-center rounded-full hover:bg-edge" aria-label="Close">
                  <X className="h-4 w-4" />
                </button>
              </form>
            </div>
            <div className="relative aspect-[3/2] w-full bg-void">
              <Image src={current.image} alt={`${current.title} certificate`} fill sizes="64rem" className="object-contain" />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
