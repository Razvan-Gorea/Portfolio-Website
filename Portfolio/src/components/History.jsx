import Cell from "./Cell";

// Cell 4: education, experience and certifications as one table, newest first.
const rows = [
  { kind: "education", period: "2025 — 2026", title: "M.Sc. in Computing", accent: "Artificial Intelligence", place: "Dublin City University" },
  {
    kind: "experience",
    period: "Apr — Jun 2024",
    title: "Software Developer",
    place: "Insight SFI Research Centre",
    note: "Researched multi-agent systems, prototyped Python solutions with Streamlit, Ollama, and pandas, and presented findings in bi-weekly stakeholder meetings.",
  },
  { kind: "education", period: "2021 — 2025", title: "B.Sc. in Computer Science", place: "Dublin City University" },
  { kind: "certification", period: "—", title: "Claude 101", place: "Anthropic" },
  { kind: "certification", period: "—", title: "Claude Code 101", place: "Anthropic" },
  { kind: "certification", period: "—", title: "Building with the Claude API", place: "Anthropic" },
];

function History({ runAll }) {
  const code = (
    <>
      history = [<span className="tok-str">education</span>, <span className="tok-str">experience</span>,{" "}
      <span className="tok-str">certifications</span>]
    </>
  );

  return (
    <Cell n={4} code={code} runAll={runAll} delay={100}>
      <table className="out-table">
        <thead>
          <tr>
            <th className="hidden sm:table-cell">kind</th>
            <th>period</th>
            <th>title</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.title} className="border-b border-[#2E2B27] align-top">
              <td className="hidden sm:table-cell section-label whitespace-nowrap">{r.kind}</td>
              <td className="section-label whitespace-nowrap">{r.period}</td>
              <td>
                <p className="text-[#F2E9D8] text-body font-semibold leading-snug">{r.title}</p>
                {r.accent && (
                  <p className="text-[#D97A4E] font-medium mt-0.5" style={{ fontSize: "0.8125rem", letterSpacing: "0.1em" }}>
                    {r.accent}
                  </p>
                )}
                <p className="text-[#9C9285] mt-0.5" style={{ fontSize: "0.875rem" }}>{r.place}</p>
                {r.note && (
                  <p className="text-[#9C9285] mt-1.5 max-w-xl" style={{ fontSize: "0.875rem", lineHeight: "1.6" }}>
                    {r.note}
                  </p>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Cell>
  );
}

export default History;
