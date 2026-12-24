import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { featured, others } from "../data/projects";

function Tags({ list }) {
  return (
    <p className="text-sm text-ink-muted">{list.join(" · ")}</p>
  );
}

function Links({ p }) {
  return (
    <span className="flex gap-3">
      <a href={p.github} target="_blank" rel="noopener noreferrer" className="accent-link" aria-label={`${p.title} on GitHub`}>
        <FaGithub className="w-4 h-4" />
      </a>
      {p.demo && (
        <a href={p.demo} target="_blank" rel="noopener noreferrer" className="accent-link" aria-label={`${p.title} live demo`}>
          <FaExternalLinkAlt className="w-3.5 h-3.5" />
        </a>
      )}
    </span>
  );
}

function Featured({ p, lead }) {
  return (
    <article className={`border-t border-edge py-8 ${lead ? "sm:py-12" : ""}`}>
      <div className="flex items-start justify-between gap-4">
        <h3 className={`font-display font-bold text-ink ${lead ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"}`}>
          <a href={`#/projects/${p.slug}`} className="hover:text-terracotta transition-colors">
            {p.title}
          </a>
        </h3>
        <Links p={p} />
      </div>
      <p className={`mt-3 text-ink-muted ${lead ? "text-body-lg max-w-2xl" : "text-body max-w-xl"}`}>{p.summary}</p>
      <div className="mt-4">
        <Tags list={lead ? p.technologies : p.technologies.slice(0, 4)} />
      </div>
      <a href={`#/projects/${p.slug}`} className="inline-block mt-4 text-sm text-terracotta underline underline-offset-4 hover:text-ink transition-colors">
        Read more
      </a>
    </article>
  );
}

function Projects() {
  const [lead, ...rest] = featured;
  return (
    <section id="projects" className="pb-20">
      <h2 className="font-display text-2xl text-ink mb-8">Projects</h2>
      <Featured p={lead} lead />
      <div className="grid sm:grid-cols-2 sm:gap-x-10">
        {rest.map((p) => (
          <Featured key={p.slug} p={p} />
        ))}
      </div>

      <h3 className="mt-12 mb-2 text-sm text-ink-muted">More projects</h3>
      <ul>
        {others.map((p) => (
          <li key={p.slug} className="flex items-start justify-between gap-4 border-t border-edge py-4">
            <div>
              <p className="font-medium text-ink">{p.title}</p>
              <p className="mt-1 text-sm text-ink-muted max-w-xl">{p.summary}</p>
            </div>
            <Links p={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Projects;
