"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Eye, X } from "lucide-react";

/** The PDF is only requested after the dialog opens (Radix unmounts closed content), so it costs nothing on load. */
export default function ResumePreview({ url }: { url: string }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="btn-outline">
        <Eye className="h-4 w-4" aria-hidden="true" />
        Preview résumé
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay fixed inset-0 z-[60] bg-black/80" />
        <Dialog.Content className="dialog-content fixed left-1/2 top-1/2 z-[70] flex max-h-[94dvh] w-[min(96vw,900px)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-3xl border border-line bg-ink p-4 shadow-card sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="font-heading text-xl font-bold tracking-tight">Résumé preview</Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-muted">
                If the preview does not load on your device,{" "}
                <a href={url} target="_blank" rel="noopener noreferrer" className="text-fg underline underline-offset-4">
                  open the PDF in a new tab<span className="sr-only"> (opens in a new tab)</span>
                </a>
                .
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Close résumé preview"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <iframe
            title="Résumé (PDF)"
            src={`${url}#view=FitH`}
            className="mt-4 h-[72dvh] w-full rounded-xl border border-line bg-white"
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
