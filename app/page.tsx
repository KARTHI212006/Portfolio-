import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Experience from "@/components/experience";
import Certificates from "@/components/certificates";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import SiteMotion from "@/components/site-motion";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[80] rounded-full bg-[#252525] px-4 py-2 text-xs font-semibold text-[#F5F3EE] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certificates />
        <Contact />
      </main>
      <Footer />
      <SiteMotion />
    </>
  );
}
