import Cell from "./Cell";
import { FaPython, FaJs, FaJava, FaReact, FaDocker, FaGitAlt } from "react-icons/fa";
import { SiC, SiDjango, SiFastapi, SiExpress } from "react-icons/si";
import { BiData } from "react-icons/bi";
import { MdIntegrationInstructions } from "react-icons/md";

const skills = [
  { name: "Python",     icon: FaPython },
  { name: "JavaScript", icon: FaJs },
  { name: "C",          icon: SiC },
  { name: "Java",       icon: FaJava },
  { name: "SQL",        icon: BiData },
  { name: "React",      icon: FaReact },
  { name: "Django",     icon: SiDjango },
  { name: "FastAPI",    icon: SiFastapi },
  { name: "Express",    icon: SiExpress },
  { name: "Docker",     icon: FaDocker },
  { name: "Git",        icon: FaGitAlt },
  { name: "CI/CD",      icon: MdIntegrationInstructions },
];

// Cell 2: chips are buttons; clicking one sets the filter used by the Projects cell.
function Technologies({ filter, onFilter, runAll }) {
  const code = (
    <>
      <span className="tok-kw">stack</span> = [
      {skills.map((s, i) => (
        <span key={s.name}>
          {i ? ", " : ""}
          <span className="tok-str">"{s.name}"</span>
        </span>
      ))}
      ]
    </>
  );

  return (
    <Cell n={2} code={code} runAll={runAll} delay={100}>
      <div className="flex flex-wrap gap-2">
        {skills.map(({ name, icon }) => {
          const Icon = icon;
          return (
            <button
              type="button"
              key={name}
              aria-pressed={filter === name}
              onClick={() => onFilter(name)}
              className="skill-chip px-3.5 py-2 flex items-center gap-2"
            >
              <Icon className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{name}</span>
            </button>
          );
        })}
      </div>
      <p className="section-label mt-3" style={{ color: "#4A453D" }}>
        click a tool to filter the projects below
      </p>
    </Cell>
  );
}

export default Technologies;
