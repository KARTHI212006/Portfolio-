/**
 * Dependency-free unit tests (node:assert). Run with: npm run test:unit
 * The GitHub fixtures follow the documented REST response shape; they are NOT real data from the live API.
 */
import assert from "node:assert/strict";
import { parseRepos, weeklyActivity } from "../lib/github";
import { hashPassword, verifyPassword } from "../lib/password";
import { clean, validateCertificate, validateContact, validateProject } from "../lib/validation";

let passed = 0;
async function test(name: string, fn: () => void | Promise<void>) {
  try {
    await fn();
    passed++;
    console.log("PASS", name);
  } catch (e) {
    console.error("FAIL", name, "\n ", (e as Error).message);
    process.exitCode = 1;
  }
}

const form = (o: Record<string, string>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(o)) f.set(k, v);
  return f;
};

async function main() {
  await test("github: parseRepos keeps public originals, drops forks/private, sorts by push date", () => {
    const repos = parseRepos([
      { name: "old", html_url: "https://github.com/u/old", pushed_at: "2025-01-01T00:00:00Z", fork: false },
      { name: "fork", html_url: "https://github.com/u/fork", pushed_at: "2026-01-01T00:00:00Z", fork: true },
      { name: "priv", html_url: "https://github.com/u/priv", pushed_at: "2026-01-01T00:00:00Z", private: true },
      { name: "new", html_url: "https://github.com/u/new", description: "d", language: "Java", stargazers_count: 3, pushed_at: "2026-06-01T00:00:00Z" },
      { name: "broken" },
      null,
      "junk",
    ]);
    assert.deepEqual(repos.map((r) => r.name), ["new", "old"]);
    assert.equal(repos[0].language, "Java");
    assert.equal(repos[0].stars, 3);
    assert.equal(repos[1].description, null);
  });

  await test("github: parseRepos tolerates non-array payloads (e.g. an error object)", () => {
    assert.deepEqual(parseRepos({ message: "rate limited" }), []);
    assert.deepEqual(parseRepos(null), []);
  });

  await test("github: weeklyActivity buckets events into 12 UTC weeks and ignores old/invalid ones", () => {
    const now = new Date("2026-12-09T10:00:00Z"); // Wednesday; week starts Mon 2026-12-07
    const weeks = weeklyActivity(
      [
        { created_at: "2026-12-08T01:00:00Z" },
        { created_at: "2026-12-07T00:00:00Z" },
        { created_at: "2026-12-01T12:00:00Z" },
        { created_at: "2025-01-01T00:00:00Z" },
        { created_at: "not-a-date" },
        {},
      ],
      now
    );
    assert.equal(weeks.length, 12);
    assert.equal(weeks[11].start, "2026-12-07");
    assert.equal(weeks[11].count, 2);
    assert.equal(weeks[10].start, "2026-11-30");
    assert.equal(weeks[10].count, 1);
    assert.equal(weeks.reduce((n, w) => n + w.count, 0), 3);
    assert.equal(weeklyActivity("garbage", now).every((w) => w.count === 0), true);
  });

  await test("password: hash verifies, wrong password and malformed hashes fail", async () => {
    const h = await hashPassword("correct horse battery staple");
    assert.ok(h.startsWith("scrypt$"));
    assert.equal(await verifyPassword("correct horse battery staple", h), true);
    assert.equal(await verifyPassword("wrong", h), false);
    assert.equal(await verifyPassword("x", "not-a-hash"), false);
    assert.equal(await verifyPassword("x", "scrypt$1$1$1$AAAA$AAAA"), false);
    assert.notEqual(h, await hashPassword("correct horse battery staple")); // unique salt
  });

  await test("validation: contact accepts good input and normalises email", () => {
    const r = validateContact({ name: "  Asha ", email: " ASHA@Example.COM ", message: "Hello there, nice portfolio!" });
    assert.ok(r.ok);
    if (r.ok) assert.deepEqual(r.value, { name: "Asha", email: "asha@example.com", message: "Hello there, nice portfolio!" });
  });

  await test("validation: contact rejects bad, missing, oversize and non-string input", () => {
    const r = validateContact({ name: "A", email: "nope", message: "short" });
    assert.ok(!r.ok);
    if (!r.ok) assert.deepEqual(Object.keys(r.errors).sort(), ["email", "message", "name"]);
    assert.ok(!validateContact({ name: "Asha", email: "a@b.co", message: "x".repeat(2001) }).ok);
    assert.ok(!validateContact({ name: { a: 1 }, email: ["a@b.co"], message: 42 }).ok);
  });

  await test("validation: control characters are stripped", () => {
    assert.equal(clean("a\u0000b\u0007c"), "abc");
  });

  const goodProject = {
    slug: "my-project", badge: "JAVA", title: "T", category: "C", shortDesc: "s", problem: "p", solution: "s",
    features: "one\ntwo", tech: "Java", architecture: "a\nb", screenshots: "/images/x.png", result: "",
    myContribution: "m", githubUrl: "https://github.com/u/r", liveUrl: "", image: "/images/x.png", sortOrder: "3", published: "on",
  };

  await test("validation: project accepts good input", () => {
    const r = validateProject(form(goodProject));
    assert.ok(r.ok);
    if (r.ok) {
      assert.deepEqual(r.value.features, ["one", "two"]);
      assert.equal(r.value.liveUrl, null);
      assert.equal(r.value.published, true);
      assert.equal(r.value.sortOrder, 3);
    }
  });

  await test("validation: project blocks javascript:/data:/protocol-relative URLs and path traversal", () => {
    for (const image of ["javascript:alert(1)", "data:image/png;base64,AAAA", "//evil.example/x.png", "/../secret.png", "http://insecure.example/x.png"]) {
      const r = validateProject(form({ ...goodProject, image }));
      assert.ok(!r.ok, `image accepted: ${image}`);
    }
    for (const githubUrl of ["javascript:alert(1)", "ftp://x.example/y"]) {
      assert.ok(!validateProject(form({ ...goodProject, githubUrl })).ok, `url accepted: ${githubUrl}`);
    }
    assert.ok(!validateProject(form({ ...goodProject, slug: "Bad Slug" })).ok);
    assert.ok(!validateProject(form({ ...goodProject, sortOrder: "abc" })).ok);
  });

  await test("validation: certificate accepts good input and rejects bad image", () => {
    const base = { slug: "c-1", title: "T", issuer: "I", date: "1 Jan 2026", description: "d", image: "/certificates/a.webp", sortOrder: "0" };
    assert.ok(validateCertificate(form(base)).ok);
    assert.ok(!validateCertificate(form({ ...base, image: "javascript:1" })).ok);
  });

  console.log(`\n${passed} tests passed${process.exitCode ? " (with failures)" : ""}`);
}

main();
