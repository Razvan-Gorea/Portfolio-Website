// Single source of truth for projects. `featured` projects get a case-study page.
// Optional case-study fields (problem, approach, results) render only when filled in.
export const projects = [
  {
    slug: "multi-agent-rag",
    featured: true,
    title: "Full Stack Multi-Agent Application",
    summary:
      "A multi-agent RAG system that pulls fragmented data sources into one vector database, so a single query can search SQL databases, APIs and document stores.",
    technologies: ["Python", "JavaScript", "FastAPI", "LangGraph", "React", "SQL", "Docker", "GitLab CI"],
    github: "https://github.com/Razvan-Gorea/LangGraph-Multi-Agent-System",
  },
  {
    slug: "ai-image-detection",
    featured: true,
    title: "AI Image Detection Pipeline",
    summary:
      "A multi-phase ML pipeline that classifies images as real or AI-generated. It fuses 81 hand-crafted signal-processing features with EfficientNet-B3 embeddings through an MLP fusion head.",
    technologies: ["Python", "PyTorch", "XGBoost", "Scikit-Learn"],
    github: "https://github.com/Razvan-Gorea/AI-Image-Detection-Project",
  },
  {
    slug: "nasa-risk-dashboard",
    featured: true,
    title: "NASA Risk Dashboard",
    summary:
      "An interactive dashboard on NASA's Near Earth Objects API that visualises asteroid risk, with filtering and search.",
    technologies: ["JavaScript", "React", "Tailwind CSS", "Node.js", "Express", "Git"],
    github: "https://github.com/Razvan-Gorea/Asteroid-Risk-Assessment-Dashboard",
    demo: "https://asteroid-risk-assessment-dashboard.onrender.com/",
  },
  {
    slug: "unix-shell",
    title: "Custom Unix Shell",
    summary: "A bash-like shell in C for Linux with pipelines, I/O redirection and background processes.",
    technologies: ["C"],
    github: "https://github.com/Razvan-Gorea/Shell-Project",
  },
  {
    slug: "waste-classification",
    title: "Waste Type Classification",
    summary:
      "Compares four CNN architectures on six waste categories, evaluating preprocessing pipelines and data balancing with SMOTE and DeepSMOTE.",
    technologies: ["Python", "PyTorch", "Fastai", "Scikit-Learn"],
    github: "https://github.com/Razvan-Gorea/Waste-Classification-Project",
  },
  {
    slug: "bitcoin-forecasting",
    title: "Bitcoin Price Forecasting",
    summary:
      "Forecasts Bitcoin closing prices with SARIMAX, XGBoost and Random Forest, using lag features and rolling walk-forward evaluation.",
    technologies: ["Python", "Scikit-Learn", "Pandas", "Matplotlib"],
    github: "https://github.com/Razvan-Gorea/Forecasting-Bitcoin",
  },
];

export const featured = projects.filter((p) => p.featured);
export const others = projects.filter((p) => !p.featured);
export const findProject = (slug) => projects.find((p) => p.slug === slug && p.featured);
