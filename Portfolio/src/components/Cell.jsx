import { useState, useEffect, useRef, useCallback } from "react";
import { useInViewAnimation } from "../hooks/useInViewAnimation";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// One notebook cell. `code` (optional) is the decorative input; `children` is the real
// content (output), or a function receiving `done` (true once the cell has "run").
// `runAll` is a counter: every increment re-runs the cell.
function Cell({ n, code, runAll = 0, delay = 0, children }) {
  const { ref, isVisible } = useInViewAnimation(delay);
  const [status, setStatus] = useState("idle"); // idle | running | done
  const timer = useRef();

  const execute = useCallback(() => {
    clearTimeout(timer.current);
    if (reduce) return setStatus("done");
    setStatus("running");
    timer.current = setTimeout(() => setStatus("done"), 400);
  }, []);

  // Markdown cells (no code) render on their own; code cells wait for a Run click.
  useEffect(() => {
    if (isVisible && !code) execute();
  }, [isVisible, code, execute]);

  useEffect(() => {
    if (runAll) execute();
  }, [runAll, execute]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const done = status === "done";
  const waiting = code && status === "idle"; // code cell not run yet

  return (
    <div ref={ref} className="grid sm:grid-cols-[5rem_1fr] sm:gap-x-4 mb-8">
      {code && (
        <>
          <div className="cell-gutter in">In [{waiting ? " " : status === "running" ? "*" : n}]:</div>
          <div className="cell-input relative">
            <pre className="code" aria-hidden="true">{code}</pre>
            <button
              type="button"
              onClick={execute}
              aria-label={`Re-run cell ${n}`}
              className={`absolute top-2 right-2 section-label border px-2 py-0.5 transition-colors hover:text-[#D97A4E] hover:border-[#D97A4E] ${
                waiting ? "border-[#D97A4E] text-[#D97A4E] animate-pulse" : "border-transparent"
              }`}
              style={{ borderRadius: "2px" }}
            >
              ▶ Run
            </button>
          </div>
        </>
      )}
      {waiting ? (
        <>
          <div className="cell-gutter" />
          <button
            type="button"
            onClick={execute}
            className="py-3 text-left section-label hover:text-[#D97A4E] transition-colors"
            style={{ color: "#4A453D" }}
          >
            Press ▶ Run to see the output
          </button>
        </>
      ) : (
        <>
          <div className="cell-gutter">{code ? `Out[${n}]:` : ""}</div>
          <div
            className={`min-w-0 py-4 transition-all duration-500 ease-out ${
              done ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
            }`}
            aria-busy={status === "running"}
          >
            {typeof children === "function" ? children(done) : children}
          </div>
        </>
      )}
    </div>
  );
}

export default Cell;
