import Loader from "@/components/loader";
import Nav from "@/components/nav";
import Hero from "@/components/hero";
import About from "@/components/about";
import Skills from "@/components/skills";
import Work from "@/components/work";
import Experience from "@/components/experience";
import Credentials from "@/components/credentials";
import GitHubStrip from "@/components/github";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import Motion from "@/components/motion";

export default function Home() {
  return (
    <>
      <Loader />
      <a
        href="#main"
        className="sr-only z-[90] rounded-full bg-signal px-4 py-2 text-signal-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Work />
        <Experience />
        <Credentials />
        <GitHubStrip />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
