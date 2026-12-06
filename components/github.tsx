import { ArrowUpRight } from "lucide-react";
import { profile, repos } from "@/lib/data";

/** Static list of verified public repositories — no runtime API calls, no rate limits, no invented stats. */
export default function GitHubStrip() {
  return (
    <section aria-labelledby="gh-title" className="frame pb-24 md:pb-36">
      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-edge pt-6">
        <h2 id="gh-title" className="tag">
          <span className="text-signal">06</span>
          <span className="mx-2 text-faint">/</span>Open source on GitHub
        </h2>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link-u font-mono text-sm">
          @{profile.githubHandle} ↗
        </a>
      </div>
      <ul className="mt-8 divide-y divide-edge border-y border-edge">
        {repos.map((r) => (
          <li key={r.name} data-reveal>
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-signal"
            >
              <span className="min-w-0">
                <span className="block truncate font-mono text-sm sm:text-base">{r.name}</span>
                <span className="text-sm text-dim">{r.label}</span>
              </span>
              <span className="flex shrink-0 items-center gap-4">
                <span className="chip hidden sm:inline">{r.lang}</span>
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
