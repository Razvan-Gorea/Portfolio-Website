import { useState } from "react";
import Cell from "./Cell";
import { FaGithub, FaExternalLinkAlt, FaChevronRight } from "react-icons/fa";

const projects = [
  {
    title: "Full Stack Multi-Agent Application",
    description:
      "An intelligent multi-agent RAG system that unifies fragmented data sources into a centralized vector database, enabling smart information retrieval across SQL databases, APIs, and document stores.",
    technologies: ["Python", "JavaScript", "FastAPI", "LangGraph", "React", "SQL", "Docker", "GitLab CI"],
    github: "https://github.com/Razvan-Gorea/LangGraph-Multi-Agent-System",
  },
  {
    title: "NASA Risk Dashboard",
    description:
      "An interactive dashboard leveraging NASA's Near Earth Objects API to visualize asteroid risk assessments with advanced filtering, search capabilities, and real-time data visualization.",
    technologies: ["JavaScript", "HTML", "Tailwind CSS", "React", "Node.js", "Express", "Git"],
    github: "https://github.com/Razvan-Gorea/Asteroid-Risk-Assessment-Dashboard",
    demo: "https://asteroid-risk-assessment-dashboard.onrender.com/",
  },
  {
    title: "Custom Unix Shell",
    description:
      "A custom shell implementation in C that emulates bash functionality on Linux, providing a full-featured CLI with pipelines, I/O redirection, and background process execution.",
    technologies: ["C"],
    github: "https://github.com/Razvan-Gorea/Shell-Project",
  },
  {
    title: "AI Image Detection Pipeline",
    description:
      "A multi-phase machine learning pipeline that classifies images as Real or AI-Generated, fusing 81 hand-crafted signal-processing features with deep EfficientNet-B3 CNN embeddings through an MLP fusion head.",
    technologies: ["Python", "PyTorch", "XGBoost", "Scikit-Learn"],
    github: "https://github.com/Razvan-Gorea/AI-Image-Detection-Project",
  },
  {
    title: "Waste Type Classification",
    description:
      "A deep learning project comparing four CNN architectures for classifying waste images into six categories, with systematic evaluation of preprocessing pipelines and data balancing strategies including SMOTE and DeepSMOTE.",
    technologies: ["Python", "PyTorch", "Fastai", "Scikit-Learn"],
    github: "https://github.com/Razvan-Gorea/Waste-Classification-Project",
  },
  {
    title: "Bitcoin Price Forecasting",
    description:
      "A time-series machine learning project forecasting Bitcoin closing prices using SARIMAX, XGBoost, and Random Forest models with lag-based feature engineering and a rolling walk-forward evaluation strategy.",
    technologies: ["Python", "Scikit-Learn", "Pandas", "Matplotlib"],
    github: "https://github.com/Razvan-Gorea/Forecasting-Bitcoin",
  },
];

// The "CI/CD" chip also covers "GitLab CI".
const uses = (p, t) => p.technologies.includes(t) || (t === "CI/CD" && p.technologies.includes("GitLab CI"));

// Cell 3: the input line always matches the filter the table applies.
function Projects({ filter, runAll }) {
  const [open, setOpen] = useState(null);
  const rows = projects.map((p, i) => ({ ...p, i })).filter((p) => !filter || uses(p, filter));

  const code = filter ? (
    <>
      projects.<span className="tok-fn">query</span>(<span className="tok-str">"'{filter}' in tech"</span>)
    </>
  ) : (
    <>
      projects <span className="tok-com"># 6 rows</span>
    </>
  );

  return (
    <Cell n={3} code={code} runAll={runAll} delay={100}>
      {rows.length === 0 ? (
        <p className="code text-[#9C9285]">
          Empty DataFrame{"\n"}Columns: [title, tech, links]{"\n"}Index: []
        </p>
      ) : (
        <table className="out-table">
          <thead>
            <tr>
              <th className="w-8"></th>
              <th>title</th>
              <th className="hidden sm:table-cell">tech</th>
              <th className="text-right">links</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => {
              const isOpen = open === p.title;
              return (
                <FragmentRow key={p.title} p={p} isOpen={isOpen} onToggle={() => setOpen(isOpen ? null : p.title)} />
              );
            })}
          </tbody>
        </table>
      )}
      <p className="section-label mt-3" style={{ color: "#4A453D" }}>
        {rows.length} {rows.length === 1 ? "row" : "rows"} × 3 columns
      </p>
    </Cell>
  );
}

function FragmentRow({ p, isOpen, onToggle }) {
  return (
    <>
      <tr className="border-b border-[#2E2B27]">
        <td className="section-label">{p.i}</td>
        <td>
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            className="flex items-center gap-2 text-left font-display font-bold text-[#F2E9D8] hover:text-[#D97A4E] transition-colors"
          >
            <FaChevronRight
              className="w-2.5 h-2.5 flex-shrink-0 transition-transform duration-200"
              style={{ transform: isOpen ? "rotate(90deg)" : "none" }}
              aria-hidden="true"
            />
            {p.title}
          </button>
        </td>
        <td className="hidden sm:table-cell">
          <span className="flex gap-1.5">
            {p.technologies.slice(0, 2).map((t) => (
              <span key={t} className="tech-tag px-2 py-0.5 text-[#9C9285] border border-[#2E2B27]" style={{ borderRadius: "2px" }}>
                {t}
              </span>
            ))}
          </span>
        </td>
        <td>
          <span className="flex justify-end gap-3">
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="accent-link" aria-label={`${p.title} on GitHub`}>
              <FaGithub className="w-4 h-4" />
            </a>
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noopener noreferrer" className="accent-link" aria-label={`${p.title} live demo`}>
                <FaExternalLinkAlt className="w-3.5 h-3.5" />
              </a>
            )}
          </span>
        </td>
      </tr>
      {isOpen && (
        <tr className="border-b border-[#2E2B27]">
          <td></td>
          <td colSpan={3} className="pb-5">
            <p className="text-[#9C9285] text-body leading-relaxed mb-3 max-w-2xl">{p.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {p.technologies.map((t) => (
                <span key={t} className="tech-tag px-2.5 py-1 text-[#9C9285] border border-[#2E2B27]" style={{ borderRadius: "2px" }}>
                  {t}
                </span>
              ))}
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

export default Projects;
