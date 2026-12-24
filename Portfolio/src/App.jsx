import { useState, useEffect } from "react";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import CaseStudy from "./pages/CaseStudy";
import { findProject } from "./data/projects";

// Dependency-free routing: "#/projects/<slug>" shows a case study; any other hash is a home-page anchor.
const caseSlug = (hash) => hash.match(/^#\/projects\/([\w-]+)$/)?.[1] ?? null;

function App() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const project = findProject(caseSlug(hash));

  // After a route change, scroll to the anchor (home) or the top (case study).
  useEffect(() => {
    if (project) return window.scrollTo(0, 0);
    const id = hash.startsWith("#/") ? "" : hash.slice(1);
    document.getElementById(id)?.scrollIntoView();
    if (!id) window.scrollTo(0, 0);
  }, [hash, project]);

  return (
    <div id="top">
      <NavBar />
      <main className="mx-auto max-w-[56rem] px-4 sm:px-6">
        {project ? (
          <CaseStudy project={project} />
        ) : (
          <>
            <Hero />
            <Projects />
            <Experience />
            <Contact />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
