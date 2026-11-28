"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Terminal,
  Cpu,
  Layers,
  ArrowUpRight,
  Github,
  ExternalLink,
  ShieldCheck,
  Radio,
  Send,
  Linkedin,
  Copy,
  Check,
  Database,
  Server,
  Sparkles,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                                 DATA MODELS                                */
/* -------------------------------------------------------------------------- */

export interface MetricItem {
  id: string;
  metric: string;
  label: string;
  subtext: string;
  status: "OPTIMAL" | "ACTIVE" | "VERIFIED";
}

export interface ProjectCardData {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  githubUrl?: string;
  liveUrl?: string;
  image: string;
}

const METRICS_DATA: MetricItem[] = [
  {
    id: "m1",
    metric: "8.94",
    label: "ACADEMIC CGPA",
    subtext: "Top percentile · B.E. CSE Class of 2027",
    status: "VERIFIED",
  },
  {
    id: "m2",
    metric: "< 35ms",
    label: "QUERY LATENCY",
    subtext: "Indexed MySQL transactional data layer",
    status: "OPTIMAL",
  },
  {
    id: "m3",
    metric: "34 DAYS",
    label: "HARDWARE IMMERSION",
    subtext: "ZEN 1 Tech Park IoT & telemetry prototyping",
    status: "ACTIVE",
  },
  {
    id: "m4",
    metric: "100%",
    label: "A11Y & UPTIME",
    subtext: "WCAG 2.1 AA compliant static export",
    status: "VERIFIED",
  },
];

const PROJECTS_DATA: ProjectCardData[] = [
  {
    id: "proj-1",
    title: "Bus Booking Architecture",
    category: "JAVA CORE / JDBC / MYSQL",
    description:
      "Enterprise console application featuring transactional seat allocation algorithms, parameterized SQL data access layers, and role-based administrative authentication.",
    tags: ["Java 17", "JDBC", "MySQL Relational Schema", "Concurrency Control"],
    metrics: [
      { label: "MODULES", value: "5 Distinct Core" },
      { label: "INTEGRITY", value: "ACID Guaranteed" },
    ],
    githubUrl: "https://github.com/KARTHI212006/BusbookingSystemManagement",
    image: "/images/bus-booking.webp",
  },
  {
    id: "proj-2",
    title: "Autonomous IoT Irrigation Hub",
    category: "TELEMETRY & EMBEDDED HARDWARE",
    description:
      "Distributed sensor node cluster utilizing soil moisture telemetry and automated relay switching matrices for high-precision water resource optimization.",
    tags: ["Arduino Uno", "Embedded C++", "Analog Telemetry", "Relay Control"],
    metrics: [
      { label: "EFFICIENCY", value: "+40% Conserved" },
      { label: "LOGIC", value: "Sub-second Trigger" },
    ],
    githubUrl: "https://github.com/KARTHI212006",
    image: "/images/smart-irrigation.webp",
  },
  {
    id: "proj-3",
    title: "GameVault Web Platform",
    category: "INTERACTIVE FRONTEND SYSTEM",
    description:
      "High-contrast gaming publication hub with instant multi-facet category querying, trailer media embedding, and edge-deployed asset streaming.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel Edge"],
    metrics: [
      { label: "PERFORMANCE", value: "98 Lighthouse" },
      { label: "DEPLOYMENT", value: "Edge Distributed" },
    ],
    githubUrl: "https://github.com/KARTHI212006",
    liveUrl: "https://next-program-j8j140j9d-kk-5bd7.vercel.app/",
    image: "/images/gamevault-hero.webp",
  },
  {
    id: "proj-4",
    title: "Employee Attendance Engine",
    category: "ENTERPRISE SYSTEMS / JAVA",
    description:
      "Role-partitioned administrative console monitoring employee transit checkpoints, shift logs, leave request pipelines, and custom SQL analytics summaries.",
    tags: ["Java", "OOP Architecture", "MySQL Schema", "Reporting"],
    metrics: [
      { label: "ROLES", value: "Admin & Member" },
      { label: "SECURITY", value: "Session Filtered" },
    ],
    githubUrl: "https://github.com/KARTHI212006/Employee-Attendance-Tracking-System",
    image: "/images/employee_attendance_console.png",
  },
];

/* -------------------------------------------------------------------------- */
/*                         SUB-COMPONENT: METRIC BADGE                        */
/* -------------------------------------------------------------------------- */

export function MetricBadge({ item }: { item: MetricItem }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-purple-500/20 bg-white/[0.02] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:bg-white/[0.04] hover:shadow-[0_0_25px_rgba(168,85,247,0.25)]">
      {/* Corner Bracket Accents */}
      <span className="pointer-events-none absolute left-0 top-0 h-2 w-2 border-l border-t border-fuchsia-400 opacity-60 transition-all group-hover:scale-125 group-hover:opacity-100" />
      <span className="pointer-events-none absolute bottom-0 right-0 h-2 w-2 border-b border-r border-purple-400 opacity-60 transition-all group-hover:scale-125 group-hover:opacity-100" />

      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-widest text-purple-300/80">
          // {item.label}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-950/40 px-2 py-0.5 text-[9px] font-mono tracking-wider text-fuchsia-300">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-fuchsia-400" />
          {item.status}
        </span>
      </div>

      <div className="mt-3 font-mono text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        <span className="bg-gradient-to-r from-white via-purple-100 to-fuchsia-200 bg-clip-text text-transparent">
          {item.metric}
        </span>
      </div>

      <p className="mt-1.5 text-xs text-slate-400 font-sans">{item.subtext}</p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                         SUB-COMPONENT: HERO SECTION                        */
/* -------------------------------------------------------------------------- */

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-32">
      {/* Ambient Neon Backlight Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 h-[420px] w-[min(95vw,820px)] rounded-full bg-gradient-to-tr from-fuchsia-600/20 via-purple-600/20 to-indigo-600/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Holographic Pill Tag */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-purple-500/30 bg-white/[0.03] px-4 py-1.5 text-xs font-mono text-fuchsia-200 shadow-[0_0_20px_rgba(168,85,247,0.2)] backdrop-blur-xl">
            <Radio className="h-3.5 w-3.5 text-fuchsia-400 animate-pulse" />
            <span className="tracking-wider uppercase">NEURAL INTERFACE // DEV RELEASE 2026</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
        </div>

        {/* Signature Dual-Layer Typography Title */}
        <div className="mt-8 text-center select-none">
          <h1 className="flex flex-col items-center justify-center font-sans tracking-tight">
            {/* Top Line: Solid Heavy Sans */}
            <span className="text-4xl font-black uppercase text-white drop-shadow-[0_0_35px_rgba(255,255,255,0.3)] sm:text-7xl lg:text-8xl">
              Karthikeyan S.
            </span>
            {/* Bottom Line: Wireframe / Stroked Text */}
            <span
              className="mt-1 text-3xl font-black uppercase sm:text-6xl lg:text-7xl"
              style={{
                WebkitTextStroke: "1.5px rgba(232, 121, 249, 0.85)",
                color: "transparent",
                filter: "drop-shadow(0 0 18px rgba(168, 85, 247, 0.45))",
              }}
            >
              Systems Architect
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base text-slate-300 font-sans sm:text-lg leading-relaxed">
            Bridging high-throughput <strong className="text-white font-medium">Java &amp; MySQL transactional backends</strong> with
            cybernetic, high-contrast web interfaces and automated IoT telemetry arrays.
          </p>
        </div>

        {/* Action CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(168,85,247,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_35px_rgba(217,70,239,0.6)]"
          >
            <span>Explore Systems</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-purple-500/30 bg-white/[0.03] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-200 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400 hover:bg-white/[0.08] hover:text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]"
          >
            <Terminal className="h-4 w-4 text-purple-400" />
            <span>Initiate Comms</span>
          </a>
        </div>

        {/* Centered 3D / Cyberpunk Asset Frame */}
        <div className="relative mx-auto mt-16 max-w-4xl">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-purple-500/30 bg-[#0B0813]/80 p-2 shadow-[0_0_45px_rgba(168,85,247,0.25)] backdrop-blur-2xl">
            {/* Ambient Interior Glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-fuchsia-600/15 via-transparent to-transparent opacity-80" />

            <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#07050d]">
              <Image
                src="/images/hero-crimson.jpg"
                alt="Cyberpunk VR Hardware Centerpiece"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover object-center opacity-85 transition-transform duration-700 hover:scale-105"
              />

              {/* HUD Overlay Elements */}
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-lg border border-purple-500/30 bg-black/70 px-3 py-1 font-mono text-[10px] text-purple-300 backdrop-blur-md">
                <ShieldCheck className="h-3.5 w-3.5 text-fuchsia-400" />
                <span>TELEMETRY MATRIX // ONLINE</span>
              </div>

              <div className="absolute bottom-4 right-4 flex items-center gap-3 rounded-lg border border-purple-500/30 bg-black/70 px-3 py-1 font-mono text-[10px] text-slate-300 backdrop-blur-md">
                <span>LATENCY: 14MS</span>
                <span className="text-purple-400">/</span>
                <span>FPS: 120</span>
              </div>
            </div>
          </div>
        </div>

        {/* Real-Time Metrics Strip */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS_DATA.map((item) => (
            <MetricBadge key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                         SUB-COMPONENT: PROJECT GRID                        */
/* -------------------------------------------------------------------------- */

export function ProjectGrid() {
  return (
    <section id="projects" className="relative py-24 border-t border-purple-500/15">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-fuchsia-400 uppercase">
            <Layers className="h-4 w-4" />
            <span>DEPLOYED ARCHITECTURES</span>
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Selected Systems &amp; Builds
          </h2>
          <p className="mt-4 text-sm text-slate-400 font-sans sm:text-base leading-relaxed">
            High-integrity software applications built with transactional data layers, distributed IoT sensor nodes, and responsive frontends.
          </p>
        </div>

        {/* 2-Column Responsive Card Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS_DATA.map((proj, idx) => (
            <article
              key={proj.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-purple-500/20 bg-white/[0.02] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:bg-white/[0.04] hover:shadow-[0_0_30px_rgba(168,85,247,0.22)] sm:p-8"
            >
              <div>
                {/* Embedded Image Preview Slot with Purple Ambient Glow */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-purple-500/30 bg-[#0B0813] shadow-[0_0_20px_rgba(168,85,247,0.15)]">
                  <Image
                    src={proj.image}
                    alt={`${proj.title} Preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0813] via-transparent to-transparent opacity-80" />

                  {/* Ref Tag */}
                  <span className="absolute left-3 top-3 rounded-md border border-purple-500/30 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-purple-200">
                    ARCH // 0{idx + 1}
                  </span>
                </div>

                {/* Header Metadata */}
                <div className="mt-6 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tracking-wider text-fuchsia-400">
                    {proj.category}
                  </span>
                </div>

                <h3 className="mt-2 text-2xl font-bold tracking-tight text-white group-hover:text-purple-200 transition-colors">
                  {proj.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300 font-sans">
                  {proj.description}
                </p>

                {/* Architectural Highlights */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-y border-purple-500/15 py-4">
                  {proj.metrics.map((m) => (
                    <div key={m.label}>
                      <span className="font-mono text-[10px] text-purple-400 uppercase tracking-wider block">
                        {m.label}
                      </span>
                      <span className="font-mono text-sm font-bold text-white mt-0.5 block">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tech Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-purple-500/20 bg-purple-950/20 px-3 py-1 font-mono text-[11px] text-purple-200/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex items-center gap-3 pt-2">
                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-purple-500/30 bg-white/[0.04] px-4 font-mono text-xs text-white transition-all hover:border-purple-400 hover:bg-purple-950/40 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                  >
                    <Github className="h-4 w-4 text-purple-400" />
                    <span>Repository</span>
                  </a>
                )}

                {proj.liveUrl && (
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-600 px-4 font-mono text-xs font-semibold text-white shadow-[0_0_15px_rgba(168,85,247,0.35)] transition-all hover:brightness-110"
                  >
                    <span>Live Deploy</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                     SUB-COMPONENT: WIDESCREEN SHOWCASE                     */
/* -------------------------------------------------------------------------- */

export function WidescreenShowcase() {
  return (
    <section className="relative py-20 border-t border-purple-500/15">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-purple-500/30 bg-gradient-to-b from-white/[0.04] to-purple-950/20 p-8 sm:p-12 lg:p-16 backdrop-blur-2xl shadow-[0_0_40px_rgba(168,85,247,0.18)]">
          {/* Ambient Corner Beam */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-[90px]" />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-md border border-purple-500/30 bg-purple-950/40 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-fuchsia-300">
                <Cpu className="h-3.5 w-3.5 text-fuchsia-400" />
                <span>CORE PARADIGM // FULL STACK TELEMETRY</span>
              </div>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Distributed Logic. Transactional Discipline.
              </h2>

              <p className="mt-4 text-sm text-slate-300 font-sans sm:text-base leading-relaxed">
                Whether synchronizing relational ACID records through Java JDBC drivers or polling sensor telemetry across Arduino microcontrollers, systems are built for zero downtime, strict bounds, and deterministic performance.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-purple-500/20 bg-black/40 p-4">
                  <div className="flex items-center gap-2 text-fuchsia-400">
                    <Database className="h-4 w-4" />
                    <span className="font-mono text-xs font-semibold">RELATIONAL DB</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">
                    Normalized 3NF MySQL schemas with indexed foreign keys and sanitized queries.
                  </p>
                </div>

                <div className="rounded-xl border border-purple-500/20 bg-black/40 p-4">
                  <div className="flex items-center gap-2 text-purple-400">
                    <Server className="h-4 w-4" />
                    <span className="font-mono text-xs font-semibold">OBJECT-ORIENTED</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">
                    Clean modular Java OOP paradigms with decoupled domain logic.
                  </p>
                </div>
              </div>
            </div>

            {/* Widescreen Preview Media Container */}
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-purple-500/30 bg-[#0B0813] shadow-2xl">
              <Image
                src="/images/bus-booking.webp"
                alt="Architecture Blueprint Preview"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-slate-300">
                <span className="text-fuchsia-300">TRANSACTIONAL DISPATCH // v2.4</span>
                <span className="text-purple-400">100% RELIABILITY</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                         SUB-COMPONENT: CONTACT FOOTER                      */
/* -------------------------------------------------------------------------- */

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const email = "skarthikeyan212006@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="relative py-24 border-t border-purple-500/20 bg-[#08050e]">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Direct Collaboration Pitch */}
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-fuchsia-400 uppercase">
              <Sparkles className="h-4 w-4" />
              <span>DIRECT DISPATCH CHANNELS</span>
            </div>

            <h2 className="mt-4 text-3xl font-black uppercase text-white sm:text-5xl tracking-tight">
              Initiate Transmission
            </h2>

            <p className="mt-4 max-w-lg text-slate-300 font-sans text-sm sm:text-base leading-relaxed">
              Actively interviewing for 2026/2027 software engineering internships, entry-level Java Full Stack positions, and system architecture roles.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-purple-500/30 bg-white/[0.03] px-5 py-3 font-mono text-xs text-white backdrop-blur-xl transition-all hover:border-purple-400 hover:bg-purple-950/40 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4 text-purple-400" />}
                <span>{copied ? "Address Stored" : email}</span>
              </button>

              <a
                href={`mailto:${email}?subject=Engineering%20Opportunity%20Inquiry`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-600 px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(168,85,247,0.35)] transition-all hover:brightness-110"
              >
                <Send className="h-4 w-4" />
                <span>Launch Mail</span>
              </a>
            </div>
          </div>

          {/* Connect Cards Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <a
              href="https://github.com/KARTHI212006"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-purple-500/20 bg-white/[0.02] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:bg-white/[0.04] hover:shadow-[0_0_25px_rgba(168,85,247,0.2)]"
            >
              <div className="flex items-center justify-between">
                <Github className="h-6 w-6 text-purple-400 transition-colors group-hover:text-fuchsia-300" />
                <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </div>
              <div className="mt-8">
                <span className="font-mono text-[10px] text-purple-400 uppercase tracking-widest block">
                  SOURCE REPOSITORIES
                </span>
                <span className="font-mono text-sm font-bold text-white mt-1 block">
                  github.com/KARTHI212006
                </span>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/karthikeyan-s-212006k"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-purple-500/20 bg-white/[0.02] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:bg-white/[0.04] hover:shadow-[0_0_25px_rgba(168,85,247,0.2)]"
            >
              <div className="flex items-center justify-between">
                <Linkedin className="h-6 w-6 text-purple-400 transition-colors group-hover:text-fuchsia-300" />
                <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </div>
              <div className="mt-8">
                <span className="font-mono text-[10px] text-purple-400 uppercase tracking-widest block">
                  PROFESSIONAL GRAPH
                </span>
                <span className="font-mono text-sm font-bold text-white mt-1 block">
                  linkedin.com/in/karthikeyan-s
                </span>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-purple-500/15 pt-8 text-xs font-mono text-slate-500 sm:flex-row">
          <p>&copy; 2026 Karthikeyan S. All rights reserved.</p>
          <p className="flex items-center gap-2 text-purple-300/80">
            <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
            <span>Cyberpunk VR Theme // Next.js 15 &amp; React 19</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*                    MAIN CONTAINER: CYBERPUNK PORTFOLIO                     */
/* -------------------------------------------------------------------------- */

export default function CyberpunkPortfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0B0813] via-[#0E0A18] to-[#120924] text-white selection:bg-fuchsia-500 selection:text-white">
      <HeroSection />
      <ProjectGrid />
      <WidescreenShowcase />
      <ContactFooter />
    </div>
  );
}

