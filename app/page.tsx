import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Skills from "@/components/skills";
import Experience from "@/components/experience";
import Projects from "@/components/projects";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import Curve from "@/components/curve";
import SiteMotion from "@/components/site-motion";
import CinematicIntro from "@/components/cinematic-intro";
import Terminal from "@/components/terminal";
import Resume from "@/components/resume";
import GithubRepos from "@/components/github-repos";
import { getCertificates, getProjects } from "@/lib/content";

// Content comes from the database (with a built-in fallback); refresh the cached page at most once a minute.
export const revalidate = 60;

export default async function Home() {
  const [projects, certificates] = await Promise.all([getProjects(), getCertificates()]);
  return (
    <>
      <CinematicIntro />
      <a
        href="#main"
        className="sr-only z-[80] rounded-full bg-fg px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        {/* red -> dark */}
        <Curve topClass="text-red-deep" bottomClass="bg-ink" />
        <About />
        <Skills />
        {/* dark -> light */}
        <Curve topClass="text-ink" bottomClass="bg-paper" />
        <Experience certificates={certificates} />
        {/* light -> dark */}
        <Curve topClass="text-paper" bottomClass="bg-ink" />
        <Projects projects={projects} />
        <GithubRepos />
        <Terminal projects={projects} certificates={certificates} />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <SiteMotion />
    </>
  );
}
