import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import TableOfContents from "@/components/table-of-contents";
import About from "@/components/about";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import Experience from "@/components/experience";
import ToolsAndTech from "@/components/tools-and-tech";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import SiteMotion from "@/components/site-motion";
import AmbientDotCanvas from "@/components/ambient-dot-canvas";

export default function Home() {
  return (
    <>
      <AmbientDotCanvas />
      <a
        href="#main"
        className="sr-only z-[80] rounded-full bg-[#252525] px-4 py-2 text-xs font-semibold text-[#F5F3EE] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="relative z-10">
        <Hero />
        <TableOfContents />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <ToolsAndTech />
        <Contact />
      </main>
      <Footer />
      <SiteMotion />
    </>
  );
}
