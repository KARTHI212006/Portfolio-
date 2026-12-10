import { learningTimeline } from "@/lib/data";

const statusLabel = { done: "Completed", "in-progress": "In progress", upcoming: "Upcoming" } as const;

/** Learning timeline built from verified dates only. It shows what was studied, never a proficiency score. */
export default function LearningTimeline() {
  return (
    <div className="mt-16 border-t border-line pt-14">
      <div data-reveal className="max-w-2xl">
        <h3 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">Learning timeline</h3>
        <p className="mt-3 text-muted">How my skills have developed, in order, from coursework to a hands-on internship.</p>
      </div>
      <ol className="mt-10 space-y-0 border-l border-line">
        {learningTimeline.map((t) => (
          <li key={t.id} data-reveal className="relative pb-10 pl-7 last:pb-0 sm:pl-10">
            <span
              aria-hidden="true"
              className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-ink ${
                t.status === "upcoming" ? "bg-line" : "bg-red"
              }`}
            />
            <p className="label text-red">
              {t.when}
              <span className="ml-3 text-muted">{statusLabel[t.status]}</span>
            </p>
            <h4 className="mt-2 font-heading text-xl font-semibold tracking-tight">{t.title}</h4>
            <p className="mt-2 max-w-[62ch] leading-relaxed text-muted">{t.detail}</p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Topics">
              {t.tags.map((tag) => (
                <li key={tag} className="chip !px-3 !py-1 !text-[13px]">
                  {tag}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
