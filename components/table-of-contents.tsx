import { ArrowUpRight } from "lucide-react";

const tocItems = [
  {
    num: "01",
    label: "About Me",
    desc: "Background, Engineering Philosophy & 8.94 CGPA",
    href: "#about",
    tag: "Profile",
  },
  {
    num: "02",
    label: "Selected Works",
    desc: "Java & MySQL Systems, Console Architectures & IoT Prototype",
    href: "#projects",
    tag: "05 Builds",
  },
  {
    num: "03",
    label: "Technical Expertise",
    desc: "Core Java, OOP Architecture, Relational Schema & MySQL",
    href: "#skills",
    tag: "Stack",
  },
  {
    num: "04",
    label: "Experience & Credentials",
    desc: "ZEN 1 Tech Park 34-Day IoT Internship & B.E. CSE Degree",
    href: "#experience",
    tag: "Verified",
  },
  {
    num: "05",
    label: "Tools & Technologies",
    desc: "Git, Vercel, Arduino Hardware & AI Workflow Acceleration",
    href: "#tools",
    tag: "Workflow",
  },
  {
    num: "06",
    label: "Direct Communication",
    desc: "Internship Inquiries, Code Collaboration & Social Links",
    href: "#contact",
    tag: "Inquiries",
  },
];

export default function TableOfContents() {
  return (
    <section
      id="index"
      aria-label="Table of Contents"
      className="relative scroll-mt-24 border-t border-[#252525]/10 bg-[#F5F3EE] py-20 text-[#252525] sm:py-24"
    >
      <div className="container-x relative z-10">
        <div
          data-reveal
          className="flex flex-col justify-between gap-4 border-b border-[#252525]/12 pb-6 sm:flex-row sm:items-end"
        >
          <div>
            <p className="label text-[11px] tracking-editorial text-[#F07845]">
              00 / Publication Index
            </p>
            <h2 className="display mt-2 text-3xl text-[#252525] sm:text-4xl lg:text-5xl">
              Table of <span className="askane-accent-text">Contents</span>
            </h2>
          </div>
          <p className="max-w-md font-sans text-xs text-[#77766F] sm:text-sm">
            A structured architectural index of software systems, academic milestones, and verified credentials.
          </p>
        </div>

        <nav
          aria-label="Sections index"
          className="mt-8 divide-y divide-[#252525]/10 rounded-2xl border border-[#252525]/10 bg-[#FFFFFF] px-4 shadow-editorial sm:px-7"
        >
          {tocItems.map((item) => (
            <a
              key={item.num}
              href={item.href}
              data-reveal
              className="group flex flex-col justify-between gap-3 py-5 transition-colors hover:bg-[#F5F3EE]/60 sm:flex-row sm:items-center sm:px-3 sm:py-6"
            >
              <div className="flex items-baseline gap-4 sm:gap-6">
                <span className="font-mono text-xs text-[#F07845] transition-transform duration-200 group-hover:translate-x-0.5 sm:text-sm">
                  [{item.num}]
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold tracking-tight text-[#252525] transition-colors group-hover:text-[#F07845] sm:text-xl">
                    {item.label}
                  </h3>
                  <p className="mt-0.5 font-sans text-xs text-[#77766F] sm:text-sm">{item.desc}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pl-9 sm:justify-end sm:pl-0">
                <span className="rounded-full border border-[#252525]/12 bg-[#F5F3EE] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#252525]">
                  {item.tag}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#77766F] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F07845]"
                  aria-hidden="true"
                />
              </div>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
