import { useState, useEffect } from "react";
import Cell from "./Cell";

const NAME = "Hey, I'm Razvan";
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Intro({ done }) {
  const [n, setN] = useState(reduce ? NAME.length : 0);

  useEffect(() => {
    if (!done || n >= NAME.length) return;
    const t = setTimeout(() => setN(n + 1), 90);
    return () => clearTimeout(t);
  }, [done, n]);

  return (
    <div className="relative">
      <div className="hero-glow" aria-hidden="true" />
      <div className="relative z-10">
        <span className="section-label">Portfolio · 2026 · Dublin, Ireland</span>

        <h1 className="hero-text mt-4" style={{ fontSize: "clamp(2.5rem, 7vw, 4.75rem)", minHeight: "1.05em" }} aria-label={NAME}>
          {NAME.slice(0, n)}
          {n < NAME.length && <span className="cursor-blink">_</span>}
        </h1>
        <div className="sep-accent my-5" />

        <p
          className="font-display font-semibold uppercase text-[#D97A4E] mb-6"
          style={{ fontSize: "clamp(0.8125rem, 1.8vw, 1.0625rem)", letterSpacing: "0.22em" }}
        >
          Developer
        </p>

        <div className="space-y-4 max-w-2xl">
          <p className="text-[#FFFFFF] text-body-lg leading-relaxed">
            I'm a Computer Science graduate from Dublin City University with a{" "}
            <span className="text-[#F2E9D8] font-medium">Master's in Artificial Intelligence</span>.
            I build full-stack applications and intelligent systems, from React frontends and Python
            APIs to LLM-powered agents and ML pipelines.
          </p>
          <p className="text-[#FFFFFF] text-body-lg leading-relaxed">
            I care about clean well thought out architecture, thoughtful UX, and software that solves real data driven problems.
            Currently seeking graduate roles in{" "}
            <span className="text-[#F2E9D8] font-medium">software engineering</span> or{" "}
            <span className="text-[#F2E9D8] font-medium">applied AI</span>.
          </p>
        </div>
      </div>
    </div>
  );
}

// Cell 1: a markdown cell (no input gutter).
function MainHeader({ runAll }) {
  return (
    <Cell n={1} runAll={runAll}>
      {(done) => <Intro done={done} />}
    </Cell>
  );
}

export default MainHeader;
