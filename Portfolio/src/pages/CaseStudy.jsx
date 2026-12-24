import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// Optional fields (problem, approach, results, learned) render only when present in data/projects.js.
const sections = [
  ["problem", "Problem"],
  ["approach", "Approach"],
  ["results", "Results"],
  ["learned", "What I'd do differently"],
];

function CaseStudy({ project: p }) {
  return (
    <article className="pt-12 pb-20 sm:pt-16">
      <a href="#projects" className="text-sm text-ink-muted hover:text-ink transition-colors">
        ← All projects
      </a>
      <h1 className="font-display font-medium text-ink mt-6 leading-tight" style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)" }}>
        {p.title}
      </h1>
      <p className="mt-5 max-w-2xl text-ink-muted text-body-lg">{p.summary}</p>

      <p className="mt-6 flex gap-6 text-sm">
        <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-terracotta underline underline-offset-4 hover:text-ink transition-colors">
          <FaGithub className="w-4 h-4" /> Source
        </a>
        {p.demo && (
          <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-terracotta underline underline-offset-4 hover:text-ink transition-colors">
            <FaExternalLinkAlt className="w-3.5 h-3.5" /> Live demo
          </a>
        )}
      </p>

      <div className="mt-12 border-t border-edge pt-6">
        <h2 className="font-display text-xl text-ink">Built with</h2>
        <p className="mt-3 text-ink-muted">{p.technologies.join(", ")}</p>
      </div>

      {sections.map(([key, label]) =>
        p[key] ? (
          <div key={key} className="mt-8 border-t border-edge pt-6">
            <h2 className="font-display text-xl text-ink">{label}</h2>
            <p className="mt-3 max-w-2xl text-ink-muted text-body">{p[key]}</p>
          </div>
        ) : null
      )}
    </article>
  );
}

export default CaseStudy;
