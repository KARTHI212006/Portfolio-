import "server-only";
import { db } from "@/lib/db";

export interface RateLimitResult {
  allowed: boolean;
  retryAfter: number;
}

/**
 * Atomic fixed-window counter stored in Postgres (so it works across serverless instances).
 * All time maths happen inside SQL using UTC to avoid server time-zone mismatches.
 */
export async function rateLimit(key: string, limit: number, windowSec: number): Promise<RateLimitResult> {
  const rows = await db().$queryRaw<{ count: number; retryAfter: number }[]>`
    INSERT INTO "RateLimit" AS r ("key", "count", "windowStart")
    VALUES (${key}, 1, (NOW() AT TIME ZONE 'UTC'))
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE
        WHEN r."windowStart" < (NOW() AT TIME ZONE 'UTC') - make_interval(secs => ${windowSec}::double precision)
        THEN 1 ELSE r."count" + 1 END,
      "windowStart" = CASE
        WHEN r."windowStart" < (NOW() AT TIME ZONE 'UTC') - make_interval(secs => ${windowSec}::double precision)
        THEN (NOW() AT TIME ZONE 'UTC') ELSE r."windowStart" END
    RETURNING r."count"::int AS "count",
      GREATEST(1, CEIL(EXTRACT(EPOCH FROM (
        r."windowStart" + make_interval(secs => ${windowSec}::double precision) - (NOW() AT TIME ZONE 'UTC')
      ))))::int AS "retryAfter"`;

  // Occasional cleanup of stale counters.
  if (Math.random() < 0.02) {
    void db()
      .$executeRaw`DELETE FROM "RateLimit" WHERE "windowStart" < (NOW() AT TIME ZONE 'UTC') - interval '1 day'`
      .catch(() => {});
  }

  const row = rows[0];
  return { allowed: Number(row.count) <= limit, retryAfter: Number(row.retryAfter) };
}

export async function resetRateLimit(keys: string[]): Promise<void> {
  await db().rateLimit.deleteMany({ where: { key: { in: keys } } });
}
