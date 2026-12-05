"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { profile } from "@/lib/data";

/**
 * No backend exists for this project, so the form composes an email in the visitor's mail app.
 * Validation runs first; the address is also shown with a copy button as a fallback.
 */
export default function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const next: Record<string, string> = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email.";
    if (message.length < 10) next.message = "A few more words, please (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length) return;
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked — the address is visible anyway */
    }
  };

  const field =
    "mt-2 w-full rounded-xl border border-edge bg-base px-4 py-3 text-text placeholder:text-faint transition-colors focus:border-signal focus:outline-none";

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-void py-24 md:py-36">
      <div aria-hidden className="glow !top-full opacity-70" />
      <div className="frame relative">
        <p className="tag mb-6" data-reveal>
          <span className="text-signal">07</span>
          <span className="mx-2 text-faint">/</span>Contact
        </p>
        <h2 id="contact-title" data-split className="text-[clamp(2.75rem,9vw,8.5rem)] font-semibold leading-[0.9] tracking-tightest">
          <span className="line"><span className="line-inner">Let&apos;s build</span></span>
          <span className="line"><span className="line-inner">something<span className="text-signal">.</span></span></span>
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5" data-reveal>
            <p className="max-w-md text-dim">
              I&apos;m open to internships and entry-level software roles. The quickest way to reach me is email —
              I reply within a day or two.
            </p>
            <div>
              <p className="tag mb-2">Email</p>
              <div className="flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="link-u break-all text-lg">{profile.email}</a>
                <button type="button" onClick={copy} className="chip inline-flex items-center gap-1.5 hover:text-text" aria-live="polite">
                  {copied ? <Check className="h-3 w-3" aria-hidden /> : <Copy className="h-3 w-3" aria-hidden />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
            <ul className="flex flex-wrap gap-3">
              {[
                ["LinkedIn", profile.linkedin],
                ["GitHub", profile.github],
                ["Résumé (PDF)", profile.resumeUrl],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2">
                    {label} <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={submit} noValidate className="grid gap-5 lg:col-span-6 lg:col-start-7" data-reveal>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm">
                Name
                <input name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="err-name" />
                <span id="err-name" className="mt-1 block text-xs text-signal">{errors.name}</span>
              </label>
              <label className="block text-sm">
                Email
                <input name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby="err-email" />
                <span id="err-email" className="mt-1 block text-xs text-signal">{errors.email}</span>
              </label>
            </div>
            <label className="block text-sm">
              Message
              <textarea name="message" rows={5} className={field} aria-invalid={!!errors.message} aria-describedby="err-message" />
              <span id="err-message" className="mt-1 block text-xs text-signal">{errors.message}</span>
            </label>
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-signal">
                Compose email <ArrowUpRight className="h-4 w-4" aria-hidden />
              </button>
              <p className="text-xs text-faint" role="status">
                {sent ? "Your mail app should open with the message ready to send." : "Opens your email app — nothing is stored."}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
