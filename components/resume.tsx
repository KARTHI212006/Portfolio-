import { Download, FileText } from "lucide-react";
import { personalInfo } from "@/lib/data";
import ResumePreview from "@/components/resume-preview";

/** Résumé section. Uses the real PDF from /public/resume; the facts shown come from the verified site data. */
export default function Resume() {
  return (
    <section id="resume" aria-labelledby="resume-title" className="relative scroll-mt-24 border-t border-line bg-ink pb-24 pt-24">
      <div className="container-x">
        <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-line bg-panel p-6 shadow-card sm:p-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14">
          <div data-reveal>
            <p className="pill label border-line text-muted">
              <FileText className="h-3.5 w-3.5 text-red" aria-hidden="true" />
              Résumé
            </p>
            <h2 id="resume-title" className="mt-5 text-4xl font-bold leading-[0.95] tracking-[-0.035em] sm:text-6xl">
              The short version<span className="text-red">.</span>
            </h2>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-muted">
              My one-page résumé with education, internship, projects and certificates. Preview it here or download
              the PDF.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={personalInfo.resumeUrl} download data-magnetic className="btn-red">
                <Download className="h-4 w-4" aria-hidden="true" />
                Download PDF
              </a>
              <ResumePreview url={personalInfo.resumeUrl} />
            </div>
          </div>

          <dl data-reveal className="grid grid-cols-2 gap-4">
            {personalInfo.identityPills.map((p) => (
              <div key={p.label} className="rounded-2xl border border-line bg-ink p-4">
                <dt className="label text-muted">{p.label}</dt>
                <dd className="mt-2 font-heading text-lg font-semibold">{p.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
