"use client";

import { useState } from "react";
import { ArrowUpRight, Github, Instagram, Linkedin, Mail, Send } from "lucide-react";
import { personalInfo } from "@/lib/data";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = { state: "idle" | "submitting" | "success" | "error"; feedback?: string };

export default function Contact() {
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const update =
    (k: keyof Fields) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFields((f) => ({ ...f, [k]: e.target.value }));
      if (errors[k]) {
        setErrors((prev) => ({ ...prev, [k]: undefined }));
      }
      if (status.state !== "idle" && status.state !== "submitting") {
        setStatus({ state: "idle" });
      }
    };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status.state === "submitting") return;

    const next: Errors = {};
    if (fields.name.trim().length < 2) next.name = "Please enter your name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (fields.message.trim().length < 10) {
      next.message = "Please write at least a brief message (10+ characters).";
    }
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          subject: fields.subject.trim() || undefined,
          message: fields.message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        message?: string;
      } | null;

      if (!response.ok) {
        setStatus({
          state: "error",
          feedback:
            payload?.error || "Unable to deliver right now. Please try again or email directly.",
        });
        return;
      }

      setStatus({
        state: "success",
        feedback: payload?.message || "Message sent successfully. I will get back to you soon.",
      });
      setFields({ name: "", email: "", subject: "", message: "" });
      setErrors({});
    } catch {
      setStatus({
        state: "error",
        feedback: "Network error while sending. Please try again or email directly.",
      });
    }
  };

  const socials = [
    {
      href: `mailto:${personalInfo.email}`,
      channel: "01",
      label: "Email Dispatch",
      value: personalInfo.email,
      Icon: Mail,
    },
    {
      href: personalInfo.linkedin,
      channel: "02",
      label: "LinkedIn Network",
      value: "karthikeyan-s",
      Icon: Linkedin,
    },
    {
      href: personalInfo.github,
      channel: "03",
      label: "GitHub Repositories",
      value: "KARTHI212006",
      Icon: Github,
    },
    {
      href: personalInfo.instagram,
      channel: "04",
      label: "Instagram Channel",
      value: "@itz_karthi_k_k",
      Icon: Instagram,
    },
  ];

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/10 bg-[#252525] pb-28 pt-20 text-[#F5F3EE]"
    >
      <div className="container-x relative z-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div data-reveal>
            <p className="label text-[11px] tracking-editorial text-[#F07845] sm:text-xs">
              06 / Direct Communication · Inquiries
            </p>
            <div className="mt-3 block">
              <h2 className="display text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] tracking-[-0.035em] text-[#F5F3EE]">
                Initiate
                <span className="askane-accent-text block text-[0.66em]">Collaboration</span>
              </h2>
            </div>
            <p className="mt-5 max-w-[44ch] font-sans text-base leading-relaxed text-[#F5F3EE]/80 sm:text-lg">
              Open to software developer internships, full-stack &amp; backend engineering roles,
              and project collaboration for 2027 graduation.
            </p>

            <ul className="mt-9 divide-y divide-white/10 border-y border-white/10">
              {socials.map(({ href, channel, label, value, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex min-h-[58px] items-center gap-4 px-1 py-3.5 transition-colors hover:bg-white/[0.03]"
                  >
                    <span className="font-mono text-xs text-[#F07845] transition-colors group-hover:text-[#E85D86]">
                      [{channel}]
                    </span>
                    <Icon
                      className="h-4 w-4 text-[#F07845]/85 transition-colors group-hover:text-[#F5F3EE]"
                      aria-hidden="true"
                    />
                    <span className="label w-28 text-[11px] text-[#F5F3EE]/60">{label}</span>
                    <span className="min-w-0 flex-1 truncate font-mono text-xs text-[#F5F3EE]/90 sm:text-sm">
                      {value}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#F5F3EE]/45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F07845]"
                      aria-hidden="true"
                    />
                    {href.startsWith("http") && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-xl border border-white/10 bg-[#2F2F2E] p-4 font-mono text-xs text-[#F5F3EE]/85">
              <div className="flex items-center gap-2 text-[#F07845]">
                <span className="h-2 w-2 rounded-full bg-[#F07845]" aria-hidden="true" />
                <span className="text-[10px] uppercase tracking-widest">Availability Status</span>
              </div>
              <p className="mt-1 text-[11px] text-[#F5F3EE]/70">
                Typical response window: &lt; 24 hours · Salem, Tamil Nadu, India (UTC +05:30)
              </p>
            </div>
          </div>

          <form
            data-reveal
            onSubmit={submit}
            noValidate
            className="card-dark-editorial p-6 sm:p-8"
            aria-label="Direct message dispatch"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="label font-mono text-[10px] uppercase tracking-widest text-[#F07845]">
                  Dispatch Form
                </span>
                <h3 className="mt-1 font-heading text-lg font-semibold text-[#F5F3EE]">
                  Send a Direct Message
                </h3>
              </div>
              <span className="rounded-full border border-white/15 bg-[#252525] px-3 py-1 font-mono text-[10px] text-[#F5F3EE]">
                FOLIO &apos;26
              </span>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="c-name"
                  className="label font-mono text-[11px] uppercase tracking-wider text-[#F5F3EE]/85"
                >
                  Your Name
                </label>
                <input
                  id="c-name"
                  name="name"
                  autoComplete="name"
                  value={fields.name}
                  onChange={update("name")}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "c-name-err" : undefined}
                  className="mt-2 w-full rounded-xl border border-white/15 bg-[#252525] px-4 py-3 text-sm text-[#F5F3EE] transition-colors placeholder:text-[#77766F] focus:border-[#F07845] focus:outline-none"
                  placeholder="Alex Mercer"
                />
                {errors.name && (
                  <p id="c-name-err" role="alert" className="mt-2 text-xs text-[#F07845]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="c-email"
                  className="label font-mono text-[11px] uppercase tracking-wider text-[#F5F3EE]/85"
                >
                  Email Address
                </label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  value={fields.email}
                  onChange={update("email")}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "c-email-err" : undefined}
                  className="mt-2 w-full rounded-xl border border-white/15 bg-[#252525] px-4 py-3 text-sm text-[#F5F3EE] transition-colors placeholder:text-[#77766F] focus:border-[#F07845] focus:outline-none"
                  placeholder="alex@company.com"
                />
                {errors.email && (
                  <p id="c-email-err" role="alert" className="mt-2 text-xs text-[#F07845]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="c-subject"
                className="label font-mono text-[11px] uppercase tracking-wider text-[#F5F3EE]/85"
              >
                Subject (Optional)
              </label>
              <input
                id="c-subject"
                name="subject"
                value={fields.subject}
                onChange={update("subject")}
                className="mt-2 w-full rounded-xl border border-white/15 bg-[#252525] px-4 py-3 text-sm text-[#F5F3EE] transition-colors placeholder:text-[#77766F] focus:border-[#F07845] focus:outline-none"
                placeholder="Software Developer Role / Collaboration"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="c-message"
                className="label font-mono text-[11px] uppercase tracking-wider text-[#F5F3EE]/85"
              >
                Project Scope / Role Details
              </label>
              <textarea
                id="c-message"
                name="message"
                rows={4}
                value={fields.message}
                onChange={update("message")}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "c-message-err" : undefined}
                className="mt-2 w-full resize-y rounded-xl border border-white/15 bg-[#252525] px-4 py-3 text-sm text-[#F5F3EE] transition-colors placeholder:text-[#77766F] focus:border-[#F07845] focus:outline-none"
                placeholder="Outline opportunity, tech stack, or engineering inquiry..."
              />
              {errors.message && (
                <p id="c-message-err" role="alert" className="mt-2 text-xs text-[#F07845]">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status.state === "submitting"}
                className="btn-orange w-full px-6 text-xs tracking-widest sm:w-auto disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{status.state === "submitting" ? "Sending..." : "Dispatch Message"}</span>
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <span className="text-center font-mono text-[10px] text-[#F5F3EE]/60 sm:text-right">
                Direct dispatch via API
              </span>
            </div>

            <p
              className={`mt-4 font-mono text-[11px] leading-relaxed ${
                status.state === "error"
                  ? "text-[#F07845]"
                  : status.state === "success"
                    ? "text-[#A8E6CF]"
                    : "text-[#F5F3EE]/65"
              }`}
              aria-live="polite"
            >
              {status.feedback ?? "Your message will be stored and routed cleanly."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
