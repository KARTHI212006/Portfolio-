"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { TerminalSquare } from "lucide-react";
import {
  CGPA,
  educationList,
  personalInfo,
  skillCategories,
  type CertificateItem,
  type ProjectItem,
} from "@/lib/data";

type Kind = "cmd" | "out" | "err";
interface Entry {
  id: number;
  kind: Kind;
  text: string;
  shown: number; // characters revealed so far (typing animation)
}

interface Command {
  description: string;
  run: () => string;
}

const BOOT = "Karthikeyan S - interactive portfolio terminal\nType 'help' to see the available commands.";

function buildCommands(projects: ProjectItem[], certificates: CertificateItem[]): Record<string, Command> {
  const commands: Record<string, Command> = {
    about: {
      description: "Developer introduction",
      run: () => `${personalInfo.name} - ${personalInfo.role}\n${personalInfo.bio}\nLocation: ${personalInfo.location}`,
    },
    skills: {
      description: "Technical skills",
      run: () =>
        skillCategories
          .map((c) => `${c.title}\n  ${c.skills.map((s) => s.name).join(", ")}`)
          .join("\n\n"),
    },
    projects: {
      description: "Projects I have built",
      run: () =>
        projects
          .map((p, i) => {
            const links = [p.githubUrl && `GitHub: ${p.githubUrl}`, p.liveUrl && `Live: ${p.liveUrl}`]
              .filter(Boolean)
              .join("\n   ");
            return `${i + 1}. ${p.title}\n   ${p.shortDesc}\n   Tech: ${p.tech.join(", ")}${links ? `\n   ${links}` : ""}`;
          })
          .join("\n\n"),
    },
    education: {
      description: "Education",
      run: () =>
        educationList
          .map(
            (e, i) =>
              `${e.institution}\n  ${e.degree}\n  ${e.period}, ${e.location}${i === 0 ? `\n  CGPA: ${CGPA} / 10` : ""}`
          )
          .join("\n\n"),
    },
    certificates: {
      description: "Certifications",
      run: () =>
        certificates
          .map((c) => `${c.title}\n  ${c.issuer}\n  ${c.date}${c.credentialId ? `\n  ID: ${c.credentialId}` : ""}`)
          .join("\n\n"),
    },
    contact: {
      description: "Contact information",
      run: () =>
        `Email:    ${personalInfo.email}\nLinkedIn: ${personalInfo.linkedin}\nGitHub:   ${personalInfo.github}\nLocation: ${personalInfo.location}`,
    },
    clear: { description: "Clear the terminal", run: () => "" },
  };
  const helpLines = ["Available commands:"];
  const all = { help: { description: "Show available commands", run: () => "" }, ...commands };
  for (const [name, c] of Object.entries(all)) helpLines.push(`  ${name.padEnd(13)}${c.description}`);
  helpLines.push("", "Tips: Up/Down arrows browse history, Tab completes a command.");
  return { help: { description: "Show available commands", run: () => helpLines.join("\n") }, ...commands };
}

export default function Terminal({
  projects,
  certificates,
}: {
  projects: ProjectItem[];
  certificates: CertificateItem[];
}) {
  const commands = useMemo(() => buildCommands(projects, certificates), [projects, certificates]);
  const names = useMemo(() => Object.keys(commands), [commands]);

  const [entries, setEntries] = useState<Entry[]>([{ id: 0, kind: "out", text: BOOT, shown: 0 }]);
  const [value, setValue] = useState("");
  const nextId = useRef(1);
  const history = useRef<string[]>([]);
  const cursor = useRef(-1);
  const reduced = useRef(false);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  // Typing animation: reveal the first unfinished entry a few characters at a time (about one second at most).
  useEffect(() => {
    const idx = entries.findIndex((e) => e.shown < e.text.length);
    if (idx === -1) return;
    const entry = entries[idx];
    const step = reduced.current ? entry.text.length : Math.max(2, Math.ceil(entry.text.length / 60));
    const t = setTimeout(
      () =>
        setEntries((prev) =>
          prev.map((e) => (e.id === entry.id ? { ...e, shown: Math.min(e.text.length, e.shown + step) } : e))
        ),
      reduced.current ? 0 : 16
    );
    return () => clearTimeout(t);
  }, [entries]);

  // Keep the newest output in view inside the terminal only (never scrolls the page).
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  const run = (raw: string) => {
    const input = raw.trim();
    if (!input) return;
    if (history.current[history.current.length - 1] !== input) history.current.push(input);
    cursor.current = -1;

    const name = input.split(/\s+/)[0].toLowerCase();
    if (name === "clear") {
      setEntries([]);
      return;
    }
    const known = commands[name];
    const response: Entry = known
      ? { id: nextId.current++, kind: "out", text: known.run(), shown: 0 }
      : {
          id: nextId.current++,
          kind: "err",
          text: `command not found: ${name}\nType 'help' to see the available commands.`,
          shown: 0,
        };
    const echo: Entry = { id: nextId.current++, kind: "cmd", text: input, shown: input.length };
    // Submitting while an earlier answer is still typing finishes it instantly.
    setEntries((prev) => [...prev.map((e) => ({ ...e, shown: e.text.length })), echo, response]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.current.length) return;
      cursor.current = cursor.current === -1 ? history.current.length - 1 : Math.max(0, cursor.current - 1);
      setValue(history.current[cursor.current]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cursor.current === -1) return;
      if (cursor.current >= history.current.length - 1) {
        cursor.current = -1;
        setValue("");
      } else {
        cursor.current += 1;
        setValue(history.current[cursor.current]);
      }
    } else if (e.key === "Tab" && !e.shiftKey && value.trim()) {
      // Only complete when there is exactly one match, otherwise let Tab move focus as normal (no keyboard trap).
      const matches = names.filter((n) => n.startsWith(value.trim().toLowerCase()));
      if (matches.length === 1) {
        e.preventDefault();
        setValue(matches[0]);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    run(value);
    setValue("");
  };

  return (
    <section
      id="terminal"
      aria-labelledby="terminal-title"
      className="relative scroll-mt-24 border-t border-line bg-ink pb-24 pt-24"
    >
      <div className="container-x">
        <div data-reveal className="max-w-3xl">
          <p className="pill label border-line text-muted">
            <TerminalSquare className="h-3.5 w-3.5 text-red" aria-hidden="true" />
            Terminal
          </p>
          <h2
            id="terminal-title"
            className="mt-5 text-[clamp(2.75rem,8vw,5.75rem)] font-bold leading-[0.92] tracking-[-0.04em]"
          >
            Ask my terminal<span className="text-red">.</span>
          </h2>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">
            A quick way to explore my profile. Type a command, or tap one below. Try <code>help</code>.
          </p>
        </div>

        <div data-reveal className="mt-12 overflow-hidden rounded-3xl border border-line bg-black shadow-card">
          <div className="flex items-center gap-2 border-b border-line bg-panel px-4 py-3" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-red" />
            <span className="h-3 w-3 rounded-full bg-line" />
            <span className="h-3 w-3 rounded-full bg-line" />
            <span className="ml-3 truncate font-mono text-xs text-muted">karthikeyan@portfolio: ~</span>
          </div>

          <div
            ref={logRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-label="Terminal output"
            tabIndex={0}
            onClick={() => {
              if (!window.getSelection()?.toString()) inputRef.current?.focus();
            }}
            className="h-[340px] overflow-y-auto p-4 font-mono text-[13px] leading-relaxed sm:h-[400px] sm:p-6 sm:text-sm"
          >
            {entries.map((e) => (
              <div key={e.id} className="mb-3">
                {/* Full text for screen readers (announced once); the animated copy is hidden from them. */}
                <span className="sr-only">{e.kind === "cmd" ? `Command: ${e.text}` : e.text}</span>
                <pre
                  aria-hidden="true"
                  className={`whitespace-pre-wrap break-words font-mono ${
                    e.kind === "cmd" ? "text-fg" : e.kind === "err" ? "text-red" : "text-fg/80"
                  }`}
                >
                  {e.kind === "cmd" && <span className="text-red">$ </span>}
                  {e.text.slice(0, e.shown)}
                </pre>
              </div>
            ))}
          </div>

          <form onSubmit={submit} className="flex items-center gap-3 border-t border-line px-4 py-3 sm:px-6">
            <span aria-hidden="true" className="font-mono text-red">
              $
            </span>
            <label htmlFor="terminal-input" className="sr-only">
              Terminal command
            </label>
            <input
              id="terminal-input"
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              placeholder="type a command, e.g. help"
              className="min-h-[44px] min-w-0 flex-1 bg-transparent font-mono text-base text-fg placeholder:text-muted/70 focus:outline-none"
            />
            <button type="submit" className="btn-outline !min-h-[40px] !px-4">
              Run
            </button>
          </form>
        </div>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Quick commands">
          {names.map((n) => (
            <li key={n}>
              <button
                type="button"
                onClick={() => {
                  run(n);
                  inputRef.current?.focus({ preventScroll: true });
                }}
                className="chip min-h-[44px] font-mono transition-colors hover:border-fg/60"
              >
                {n}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
