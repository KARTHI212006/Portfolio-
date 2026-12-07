import { interestsList } from "@/lib/data";
import { Bot, Cpu, GitBranch, Zap } from "lucide-react";

const toolsData = [
  {
    num: "01",
    title: "AI & Prompt Engineering",
    desc: "Leveraging structured LLM prompts, multi-turn context management, and tools like Claude, ChatGPT, and Gemini to accelerate architecture, testing, and debugging.",
    tag: "ACCELERATION",
    Icon: Bot,
    highlights: [
      "Structured prompt frameworks",
      "Rapid prototyping & refactoring",
      "Algorithmic validation",
    ],
  },
  {
    num: "02",
    title: "Version Control & Deployment",
    desc: "Clean Git commit hygiene, GitHub repository management, branch workflows, and reliable production deployments on Vercel.",
    tag: "DEVOPS",
    Icon: GitBranch,
    highlights: [
      "Semantic Git commit history",
      "GitHub repository maintenance",
      "Vercel continuous deployments",
    ],
  },
  {
    num: "03",
    title: "IoT & Embedded Prototyping",
    desc: "Hands-on hardware logic with Arduino Uno microcontrollers, analog soil moisture sensors, 5V relay module switching, and submersible DC pump control.",
    tag: "HARDWARE",
    Icon: Zap,
    highlights: [
      "Arduino Uno microcontrollers",
      "C++ embedded firmware",
      "Relay module circuit control",
    ],
  },
  {
    num: "04",
    title: "Modern Web Toolchain",
    desc: "Building responsive, semantic interfaces using modern HTML5, Tailwind CSS design tokens, JavaScript ES6+ async logic, and Next.js App Router.",
    tag: "WEB STACK",
    Icon: Cpu,
    highlights: [
      "Semantic HTML5 structures",
      "Responsive Tailwind CSS tokens",
      "Async JavaScript & API routes",
    ],
  },
];

export default function ToolsAndTech() {
  return (
    <section
      id="tools"
      className="relative scroll-mt-24 border-t border-[#252525]/10 bg-[#F5F3EE] pb-28 pt-20 text-[#252525]"
    >
      <div className="container-x">
        <div data-reveal className="max-w-3xl">
          <p className="label text-[11px] tracking-editorial text-[#F07845] sm:text-xs">
            05 / Tools &amp; Technologies · Modern Engineering
          </p>
          <div className="mt-3 block">
            <h2 className="display text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] tracking-[-0.035em] text-[#252525]">
              Tools &amp;
              <span className="askane-accent-text block text-[0.66em]">Technologies</span>
            </h2>
          </div>
          <p className="mt-5 max-w-[56ch] font-sans text-base leading-relaxed text-[#4D4C46] sm:text-lg">
            Combining structured prompt engineering with Git version control, embedded Arduino
            hardware, and modern responsive web tooling.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {toolsData.map((t) => {
            const Icon = t.Icon;
            return (
              <div
                key={t.num}
                data-reveal
                className="card-editorial group flex flex-col justify-between p-6 hover:-translate-y-1 hover:border-[#F07845]/50 hover:shadow-editorial-hover sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-[#252525]/10 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-[#F07845]">
                        [{t.num}]
                      </span>
                      <span className="inline-flex items-center rounded-full border border-[#252525]/12 bg-[#F5F3EE] px-3 py-1 font-mono text-[10px] tracking-wider text-[#252525]">
                        {t.tag}
                      </span>
                    </div>
                    <div className="grid h-8 w-8 place-items-center rounded-full border border-[#252525]/12 text-[#77766F] transition-colors group-hover:border-[#F07845] group-hover:text-[#F07845]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-4 font-heading text-xl font-semibold tracking-tight text-[#252525] transition-colors group-hover:text-[#F07845] sm:text-2xl">
                    {t.title}
                  </h3>
                  <p className="mt-3 font-sans text-xs leading-relaxed text-[#4D4C46] sm:text-sm">
                    {t.desc}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-[#252525]/10 pt-4 font-mono text-[11px] text-[#77766F]">
                  {t.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#E85D86]" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Core Technical Focus Areas */}
        <div data-reveal className="card-editorial mt-10 p-6 sm:p-8">
          <p className="label text-[10px] tracking-editorial text-[#F07845]">Engineering Focus Areas</p>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {interestsList.map((item) => (
              <li
                key={item}
                className="rounded-full border border-[#252525]/12 bg-[#F5F3EE] px-3.5 py-1.5 font-mono text-xs text-[#252525] transition-colors hover:border-[#F07845] hover:text-[#F07845]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
