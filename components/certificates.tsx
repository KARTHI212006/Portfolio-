"use client";

import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { Maximize2, RotateCw, X } from "lucide-react";
import { certificatesList } from "@/lib/data";
import FlipCard from "@/components/flip-card";

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="relative scroll-mt-24 border-t border-[#252525]/10 bg-[#F5F3EE] py-24 text-[#252525] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#F07845]">
          <span>05 // CREDENTIALS</span>
          <span className="h-px flex-1 bg-[#252525]/12" />
        </div>

        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-[#252525] sm:text-5xl">
            Verified{" "}
            <span className="askane-accent-text font-semibold italic">Certificates</span>
          </h2>
          <p className="max-w-md text-sm text-[#4D4C46]">
            Flip any credential card for summary details or inspect the verified certificate scan.
          </p>
        </div>

        {/* 3-Column Certificate Bento Gallery matching screenshot bottom */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificatesList.map((cert) => (
            <div key={cert.id} className="flex flex-col">
              <FlipCard
                className="min-h-[340px]"
                label={`Toggle details for ${cert.title}`}
                front={
                  <>
                    <div>
                      <div className="relative mb-4 aspect-[16/9] overflow-hidden rounded-2xl border border-[#252525]/10 bg-[#F5F3EE]">
                        <div data-image-reveal className="relative h-full w-full">
                          <Image
                            src={cert.image}
                            alt={`Certificate: ${cert.title}`}
                            fill
                            loading="eager"
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                      </div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F07845]">
                        {cert.issuer}
                      </p>
                      <h3 className="mt-1.5 font-heading text-lg font-bold leading-snug text-[#252525]">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#77766F]">
                      <span>{cert.date}</span>
                      <span className="inline-flex items-center gap-1.5 text-[#F07845]">
                        <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                        Flip
                      </span>
                    </div>
                  </>
                }
                back={
                  <>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F07845]">
                        {cert.issuer}
                      </p>
                      <h3 className="mt-2 font-heading text-lg font-bold text-[#252525]">
                        {cert.title}
                      </h3>
                      <p className="mt-3 text-xs leading-relaxed text-[#4D4C46] sm:text-sm">
                        {cert.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <Dialog.Root>
                        <Dialog.Trigger
                          onClick={(e) => e.stopPropagation()}
                          className="btn-orange min-h-[36px] px-4 font-mono text-[11px] font-semibold"
                        >
                          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View Scan</span>
                        </Dialog.Trigger>
                        <Dialog.Portal>
                          <Dialog.Overlay className="animate-modal-backdrop fixed inset-0 z-[70] bg-[#252525]/80 backdrop-blur-md" />
                          <Dialog.Content
                            data-lenis-prevent
                            onClick={(e) => e.stopPropagation()}
                            className="animate-modal-panel-centered fixed left-1/2 top-1/2 z-[80] max-h-[92dvh] w-[min(94vw,860px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-[#252525]/15 bg-[#FFFFFF] p-5 text-[#252525] shadow-editorial-hover sm:p-6"
                          >
                            <div className="mb-4 flex items-center justify-between gap-4">
                              <div>
                                <Dialog.Title className="font-heading text-lg font-bold text-[#252525]">
                                  {cert.title}
                                </Dialog.Title>
                                <Dialog.Description className="font-mono text-[11px] uppercase tracking-wider text-[#F07845]">
                                  {cert.issuer} · {cert.date}
                                </Dialog.Description>
                              </div>
                              <Dialog.Close
                                aria-label="Close certificate preview"
                                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#252525]/15 bg-[#F5F3EE] text-[#252525] hover:border-[#F07845]"
                              >
                                <X className="h-4 w-4" aria-hidden="true" />
                              </Dialog.Close>
                            </div>

                            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-[#F5F3EE]">
                              <Image
                                src={cert.image}
                                alt={`Full scan of ${cert.title}`}
                                fill
                                sizes="(max-width: 768px) 100vw, 768px"
                                className="object-contain"
                              />
                            </div>
                          </Dialog.Content>
                        </Dialog.Portal>
                      </Dialog.Root>

                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#77766F]">
                        <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                        Back
                      </span>
                    </div>
                  </>
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
