const experience = [
  {
    period: "Apr – Jun 2024",
    title: "Software Developer",
    place: "Insight SFI Research Centre",
    note: "Researched multi-agent systems, prototyped Python solutions with Streamlit, Ollama and pandas, and presented findings in bi-weekly stakeholder meetings.",
  },
];

const education = [
  { period: "2025 – 2026", title: "M.Sc. in Computing (Artificial Intelligence)", place: "Dublin City University" },
  { period: "2021 – 2025", title: "B.Sc. in Computer Science", place: "Dublin City University" },
];

const stack = ["Python", "JavaScript", "C", "Java", "SQL", "React", "Django", "FastAPI", "Express", "Docker", "Git", "CI/CD"];
const certs = ["Claude 101", "Claude Code 101", "Building with the Claude API"];

function Entry({ e }) {
  return (
    <li className="grid sm:grid-cols-[9rem_1fr] gap-x-6 border-t border-edge py-5">
      <p className="text-sm text-ink-muted">{e.period}</p>
      <div>
        <p className="text-ink font-semibold">{e.title}</p>
        <p className="text-sm text-ink-muted mt-0.5">{e.place}</p>
        {e.note && <p className="text-sm text-ink-muted mt-2 max-w-xl leading-relaxed">{e.note}</p>}
      </div>
    </li>
  );
}

function Experience() {
  return (
    <section id="experience" className="pb-20">
      <h2 className="font-display text-2xl text-ink mb-8">Experience</h2>
      <ul>{experience.map((e) => <Entry key={e.title} e={e} />)}</ul>

      <h2 className="font-display text-2xl text-ink mt-14 mb-8">Education</h2>
      <ul>{education.map((e) => <Entry key={e.title} e={e} />)}</ul>

      <dl className="mt-10 border-t border-edge pt-5 space-y-3 text-sm">
        <div className="grid sm:grid-cols-[9rem_1fr] gap-x-6">
          <dt className="text-ink-muted">Tools</dt>
          <dd className="text-ink">{stack.join(", ")}</dd>
        </div>
        <div className="grid sm:grid-cols-[9rem_1fr] gap-x-6">
          <dt className="text-ink-muted">Certifications</dt>
          <dd className="text-ink">{certs.join(", ")} (Anthropic)</dd>
        </div>
      </dl>
    </section>
  );
}

export default Experience;
