import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ScrollTrigger } from "../lib/gsap";
import { LEGACY_TARGETS } from "../data/portfolio";
import { useSmoothScroll } from "../context/smoothScroll";
import Preloader from "../components/layout/Preloader";
import Navbar from "../components/layout/Navbar";
import CommandPalette from "../components/layout/CommandPalette";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Journey from "../components/sections/Journey";
import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import Milestones from "../components/sections/Milestones";
import Beyond from "../components/sections/Beyond";
import Resume from "../components/sections/Resume";
import Contact from "../components/sections/Contact";

/** Resolve the section a URL points at: /#work, legacy /#projects-section, or legacy /projects. */
function targetFromLocation({ pathname, hash }) {
  if (hash) return LEGACY_TARGETS[hash] ?? hash.slice(1);
  return LEGACY_TARGETS[pathname] ?? null;
}

export default function Home() {
  const [introReady, setIntroReady] = useState(false);
  const location = useLocation();
  const { scrollTo } = useSmoothScroll();

  // Fonts and images change layout; re-measure every scroll trigger once they settle.
  useEffect(() => {
    let cancelled = false;
    const refresh = () => !cancelled && ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      cancelled = true;
      window.removeEventListener("load", refresh);
    };
  }, []);

  // Deep links: jump straight to the section (under the preloader if it is showing).
  useEffect(() => {
    const id = targetFromLocation(location);
    if (!id || id === "home") return undefined;
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      scrollTo(id, { immediate: true });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [location, scrollTo]);

  return (
    <>
      <Preloader onDone={() => setIntroReady(true)} />
      <Navbar />
      <CommandPalette />
      <main id="main" tabIndex={-1}>
        <div className="hero-stack">
          <Hero introReady={introReady} />
          <About />
        </div>
        <Journey />
        <Skills />
        <Projects />
        <Milestones />
        <Beyond />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
