import { Suspense } from "react";
import { ArrowUpRight, Github, Star } from "lucide-react";
import { GITHUB_PROFILE_URL, GITHUB_USER, getGithubData, type Repo, type WeekActivity } from "@/lib/github";

const dateFmt = new Intl.DateTimeFormat("en-IN", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const shortFmt = new Intl.DateTimeFormat("en-IN", { month: "short", day: "numeric", timeZone: "UTC" });

function RepoCard({ r }: { r: Repo }) {
  return (
    <li>
      <a
        href={r.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full flex-col rounded-2xl border border-line bg-panel p-5 transition-colors hover:border-fg/40"
      >
        <span className="flex items-start justify-between gap-3">
          <span className="break-words font-heading text-lg font-semibold tracking-tight">{r.name}</span>
          <ArrowUpRight
            className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
        <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
          {r.description ?? "No description provided."}
        </span>
        <span className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 text-xs text-muted">
          {r.language && (
            <span className="inline-flex items-center gap-2 text-fg/90">
              <span className="h-2 w-2 rounded-full bg-red" aria-hidden="true" />
              {r.language}
            </span>
          )}
          {r.stars > 0 && (
            <span className="inline-flex items-center gap-1">
              <Star className="h-3.5 w-3.5" aria-hidden="true" />
              {r.stars}
              <span className="sr-only"> stars</span>
            </span>
          )}
          {r.pushedAt && <span>Updated {dateFmt.format(new Date(r.pushedAt))}</span>}
          <span className="sr-only">(opens in a new tab)</span>
        </span>
      </a>
    </li>
  );
}

function Activity({ weeks }: { weeks: WeekActivity[] }) {
  const total = weeks.reduce((n, w) => n + w.count, 0);
  const max = Math.max(1, ...weeks.map((w) => w.count));
  return (
    <div className="rounded-2xl border border-line bg-panel p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-heading text-lg font-semibold">Recent public activity</h3>
        <p className="text-sm text-muted">
          {total} public event{total === 1 ? "" : "s"} in the last {weeks.length} weeks
        </p>
      </div>
      <div
        role="img"
        aria-label={`Public GitHub events per week, oldest to newest: ${weeks.map((w) => w.count).join(", ")}`}
        className="mt-5 flex h-20 items-end gap-1.5 sm:gap-2"
      >
        {weeks.map((w) => (
          <div
            key={w.start}
            title={`Week of ${shortFmt.format(new Date(w.start))}: ${w.count}`}
            className={`flex-1 rounded-sm ${w.count ? "bg-red-deep" : "bg-line"}`}
            style={{ height: `${w.count ? Math.max(12, (w.count / max) * 100) : 6}%` }}
          />
        ))}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted">
        Built from GitHub&apos;s public events feed, which only covers recent history. For the full contribution
        graph, see my{" "}
        <a href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="text-fg underline underline-offset-4">
          GitHub profile<span className="sr-only"> (opens in a new tab)</span>
        </a>
        .
      </p>
    </div>
  );
}

function Skeleton() {
  return (
    <div aria-busy="true" aria-label="Loading repositories" role="status">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <li key={i} className="h-36 animate-pulse rounded-2xl border border-line bg-panel" />
        ))}
      </ul>
    </div>
  );
}

async function Repos() {
  const result = await getGithubData();

  if (!result.ok) {
    return (
      <div role="status" className="rounded-2xl border border-line bg-panel p-6">
        <p className="font-medium">
          {result.reason === "rate_limited"
            ? "GitHub is limiting requests right now, so the repository list is unavailable."
            : "The repository list could not be loaded right now."}
        </p>
        <p className="mt-2 text-sm text-muted">You can browse everything directly on GitHub.</p>
        <a href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="btn-outline mt-5">
          <Github className="h-4 w-4" aria-hidden="true" />
          Open github.com/{GITHUB_USER}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    );
  }

  const { repos, activity } = result.data;
  return (
    <div className="space-y-6">
      {repos.length === 0 ? (
        <p className="text-muted">No public repositories to show yet.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.slice(0, 9).map((r) => (
            <RepoCard key={r.name} r={r} />
          ))}
        </ul>
      )}
      {activity ? (
        <Activity weeks={activity} />
      ) : (
        <p className="text-sm text-muted">
          Contribution activity is unavailable right now. See the full graph on{" "}
          <a href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="text-fg underline underline-offset-4">
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
      )}
    </div>
  );
}

export default function GithubRepos() {
  return (
    <section id="github" aria-labelledby="github-title" className="relative scroll-mt-24 border-t border-line bg-ink pb-24 pt-24">
      <div className="container-x">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="pill label border-line text-muted">
              <Github className="h-3.5 w-3.5 text-red" aria-hidden="true" />
              GitHub
            </p>
            <h2
              id="github-title"
              className="mt-5 text-[clamp(2.75rem,8vw,5.75rem)] font-bold leading-[0.92] tracking-[-0.04em]"
            >
              Code in the open<span className="text-red">.</span>
            </h2>
            <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">
              My public repositories, pulled live from GitHub.
            </p>
          </div>
          <a href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">
            View profile
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <div data-reveal className="mt-12">
          <Suspense fallback={<Skeleton />}>
            <Repos />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
