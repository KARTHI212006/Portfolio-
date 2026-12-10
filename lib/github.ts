import "server-only";

/**
 * GitHub data for the repositories widget, fetched on the server with GitHub's public REST API.
 * - Cached for an hour through Next's fetch cache (so visitors never hit GitHub's rate limit themselves).
 * - An optional GITHUB_TOKEN (server-only, read-only public access is enough) raises the limit from 60 to 5,000/h.
 * - Rate limits and outages degrade to the last good response, or to an explicit error state.
 * - Contribution activity: GitHub's contribution graph needs an authenticated GraphQL call, so instead this uses
 *   the public events feed (GitHub only exposes roughly the last 90 days) and says so in the UI.
 */

export const GITHUB_USER = "KARTHI212006";
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USER}`;

export interface Repo {
  name: string;
  description: string | null;
  language: string | null;
  url: string;
  stars: number;
  pushedAt: string;
  homepage: string | null;
}

export interface WeekActivity {
  /** ISO date (UTC Monday) of the week start. */
  start: string;
  count: number;
}

export interface GithubData {
  repos: Repo[];
  activity: WeekActivity[] | null;
  fetchedAt: string;
}

export type GithubResult =
  | { ok: true; data: GithubData; stale: boolean }
  | { ok: false; reason: "rate_limited" | "unavailable" };

const asString = (v: unknown): string | null => (typeof v === "string" && v ? v : null);

export function parseRepos(raw: unknown): Repo[] {
  if (!Array.isArray(raw)) return [];
  const repos: Repo[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const r = item as Record<string, unknown>;
    const name = asString(r.name);
    const url = asString(r.html_url);
    if (!name || !url || r.fork === true || r.private === true) continue;
    repos.push({
      name,
      url,
      description: asString(r.description),
      language: asString(r.language),
      stars: typeof r.stargazers_count === "number" ? r.stargazers_count : 0,
      pushedAt: asString(r.pushed_at) ?? "",
      homepage: asString(r.homepage),
    });
  }
  return repos.sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));
}

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

function weekStartUtc(d: Date): number {
  const dayFromMonday = (d.getUTCDay() + 6) % 7;
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - dayFromMonday);
}

/** Buckets public events into the last `weeks` calendar weeks (UTC, Monday start). */
export function weeklyActivity(raw: unknown, now: Date = new Date(), weeks = 12): WeekActivity[] {
  const first = weekStartUtc(now) - (weeks - 1) * WEEK_MS;
  const buckets: WeekActivity[] = Array.from({ length: weeks }, (_, i) => ({
    start: new Date(first + i * WEEK_MS).toISOString().slice(0, 10),
    count: 0,
  }));
  if (!Array.isArray(raw)) return buckets;
  for (const ev of raw) {
    const created = ev && typeof ev === "object" ? asString((ev as Record<string, unknown>).created_at) : null;
    const t = created ? Date.parse(created) : NaN;
    if (!Number.isFinite(t) || t < first) continue;
    const idx = Math.floor((t - first) / WEEK_MS);
    if (idx >= 0 && idx < weeks) buckets[idx].count++;
  }
  return buckets;
}

function request(path: string): Promise<Response> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "karthikeyan-portfolio",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return fetch(`https://api.github.com${path}`, {
    headers,
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(8000),
  });
}

let lastGood: GithubData | undefined;

export async function getGithubData(): Promise<GithubResult> {
  const fallback = (reason: "rate_limited" | "unavailable"): GithubResult =>
    lastGood ? { ok: true, data: lastGood, stale: true } : { ok: false, reason };

  try {
    const [reposRes, eventsRes] = await Promise.all([
      request(`/users/${GITHUB_USER}/repos?per_page=100&sort=pushed&type=owner`),
      request(`/users/${GITHUB_USER}/events/public?per_page=100`),
    ]);

    if (!reposRes.ok) {
      const limited =
        reposRes.status === 429 ||
        (reposRes.status === 403 && reposRes.headers.get("x-ratelimit-remaining") === "0");
      return fallback(limited ? "rate_limited" : "unavailable");
    }

    const repos = parseRepos(await reposRes.json());
    let activity: WeekActivity[] | null = null;
    if (eventsRes.ok) {
      try {
        activity = weeklyActivity(await eventsRes.json());
      } catch {
        activity = null;
      }
    }
    lastGood = { repos, activity, fetchedAt: new Date().toISOString() };
    return { ok: true, data: lastGood, stale: false };
  } catch (err) {
    console.error("[github] fetch failed:", (err as Error).message);
    return fallback("unavailable");
  }
}
