"use client";

import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { ExternalLink, X } from "lucide-react";
import { certificatesList, educationList, experienceList } from "@/lib/data";

const pillById: Record<string, string> = {
  "zen1-cert": "IoT Intern · 34 days",
  "novitech-fullstack-cert": "Full Stack · 30 days",
  "kongu-iot-bootcamp-cert": "IoT Bootcamp",
};

export default function Experience() {
  const internship = experienceList[0];

  return (
    <section
      id="experience"
      className="relative scroll-mt-24 border-t border-[#252525]/10 bg-[#F5F3EE] pb-28 pt-20 text-[#252525]"
    >
      <div className="container-x">
        <div data-reveal className="max-w-3xl">
          <p className="label text-[11px] tracking-editorial text-[#F07845] sm:text-xs">
            04 / Experience &amp; Education · Credentials
          </p>
          <div className="mt-3 block">
            <h2 className="display text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] tracking-[-0.035em] text-[#252525]">
              Experience &amp;
              <span className="askane-accent-text block text-[0.66em]">Education</span>
            </h2>
          </div>
          <p className="mt-5 max-w-[56ch] font-sans text-base leading-relaxed text-[#4D4C46] sm:text-lg">
            {internship.description} Completed a certified 30-day Full Stack MasterClass and an
            Autonomous IoT prototyping bootcamp. Select any credential to inspect the verified
            certificate scan.
          </p>
        </div>

        {/* Certificate Cards */}
        <div
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3"
          aria-label="Experience and certificates"
        >
          {certificatesList.map((c) => (
            <div key={c.id} data-reveal className="group block w-full text-left">
              <Dialog.Root>
                <Dialog.Trigger className="block w-full rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F07845]">
                  <div className="card-editorial p-3.5 group-hover:-translate-y-1 group-hover:border-[#F07845]/55 group-hover:shadow-editorial-hover">
                    <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-[#252525]/8 bg-[#F5F3EE]">
                      <Image
                        src={c.image}
                        alt={`Certificate: ${c.title}`}
                        fill
                        loading="eager"
                        sizes="(min-width: 768px) 380px, 90vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <span className="label absolute left-2.5 top-2.5 rounded-full border border-[#252525]/15 bg-[#FFFFFF]/95 px-2.5 py-1 font-mono text-[10px] text-[#252525] shadow-sm">
                        {pillById[c.id] ?? "Certificate"}
                      </span>
                    </div>
                    <div className="px-1 pb-1 pt-4">
                      <h3 className="font-heading text-lg font-semibold leading-snug tracking-tight text-[#252525] transition-colors group-hover:text-[#F07845]">
                        {c.title}
                      </h3>
                      <p className="mt-1.5 font-sans text-xs text-[#77766F] sm:text-sm">{c.issuer}</p>
                      <div className="mt-3 flex items-center justify-between font-mono text-xs text-[#77766F]">
                        <span className="font-medium text-[#F07845]">{c.date}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#77766F] transition-colors group-hover:text-[#F07845]" />
                      </div>
                    </div>
                  </div>
                </Dialog.Trigger>

                <Dialog.Portal>
                  <Dialog.Overlay className="animate-modal-backdrop fixed inset-0 z-[60] bg-[#252525]/80 backdrop-blur-md" />
                  <Dialog.Content className="animate-modal-panel fixed left-1/2 top-1/2 z-[70] max-h-[92dvh] w-[min(94vw,880px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-[#252525]/15 bg-[#FFFFFF] p-6 text-[#252525] shadow-editorial-hover sm:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Dialog.Title className="font-heading text-xl font-semibold leading-snug text-[#252525] sm:text-2xl">
                          {c.title}
                        </Dialog.Title>
                        <Dialog.Description className="mt-1.5 font-mono text-xs text-[#77766F] sm:text-sm">
                          {c.issuer} · {c.date}
                          {c.credentialId ? ` · Credential ID: ${c.credentialId}` : ""}
                        </Dialog.Description>
                      </div>
                      <Dialog.Close
                        aria-label="Close certificate modal"
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#252525]/15 text-[#77766F] transition-colors hover:border-[#F07845] hover:text-[#252525]"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </Dialog.Close>
                    </div>

                    <div className="relative mt-5 aspect-[3/2] overflow-hidden rounded-xl border border-[#252525]/12 bg-[#F5F3EE]">
                      <Image
                        src={c.image}
                        alt={`Full certificate: ${c.title}`}
                        fill
                        sizes="880px"
                        className="object-contain"
                      />
                    </div>

                    <p className="mt-4 font-sans text-xs leading-relaxed text-[#4D4C46] sm:text-sm">
                      {c.description}
                    </p>
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>
            </div>
          ))}
        </div>

        {/* Education Timeline */}
        <div className="mt-24 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div data-reveal>
            <p className="label text-[11px] tracking-editorial text-[#F07845] sm:text-xs">
              Education · Academic Journey
            </p>
            <h2 className="display mt-3 text-3xl leading-[0.95] text-[#252525] sm:text-4xl lg:text-5xl">
              Where <span className="askane-accent-text">I study</span>
            </h2>
          </div>

          <div className="space-y-4">
            {educationList.map((e, idx) => (
              <div
                key={e.id}
                data-reveal
                className="card-editorial p-6 hover:border-[#F07845]/45 hover:shadow-editorial-hover sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-[#F07845]">
                      <span>[{String(idx + 1).padStart(2, "0")}]</span>
                      <span className="text-[#77766F]">{e.location}</span>
                    </div>
                    <h3 className="mt-1 font-heading text-lg font-semibold tracking-tight text-[#252525] sm:text-xl">
                      {e.institution}
                    </h3>
                    <p className="mt-1 font-sans text-sm font-medium text-[#4D4C46]">{e.degree}</p>
                  </div>
                  <span className="inline-flex items-center rounded-full border border-[#252525]/12 bg-[#F5F3EE] px-3 py-1 font-mono text-xs tracking-wider text-[#252525]">
                    {e.period}
                  </span>
                </div>
                {e.highlights && e.highlights.length > 0 && (
                  <ul className="mt-4 space-y-1.5 border-t border-[#252525]/10 pt-4 font-sans">
                    {e.highlights.map((h) => (
                      <li key={h} className="text-xs leading-relaxed text-[#77766F] sm:text-sm">
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
