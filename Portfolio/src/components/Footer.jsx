import { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import Cell from "./Cell";

const EMAIL = "razvangorea7@gmail.com";
const mono = { fontSize: "0.8125rem", letterSpacing: "0.04em", fontFamily: "'JetBrains Mono', monospace" };
const linkCls = "flex items-center gap-1.5 text-[#9C9285] hover:text-[#D97A4E] transition-colors duration-200";

// Cells 5 (contact) and 6 (markdown footer).
function Footer({ runAll }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <>
      <Cell n={5} code={<><span className="tok-fn">contact</span>()</>} runAll={runAll} delay={100}>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <a href="https://github.com/Razvan-Gorea" target="_blank" rel="noopener noreferrer" className={linkCls} style={mono}>
            <FaGithub className="w-3.5 h-3.5" /> GitHub
          </a>
          <span className="text-[#4A453D]" aria-hidden="true">/</span>
          <a href="https://www.linkedin.com/in/razvan-gorea-2a7219296/" target="_blank" rel="noopener noreferrer" className={linkCls} style={mono}>
            <FaLinkedin className="w-3.5 h-3.5" /> LinkedIn
          </a>
          <span className="text-[#4A453D]" aria-hidden="true">/</span>
          <button type="button" onClick={copyEmail} className={linkCls} style={mono} aria-live="polite">
            <FaEnvelope className="w-3.5 h-3.5" /> {copied ? "Copied!" : EMAIL}
          </button>
        </div>
      </Cell>

      <Cell n={6} runAll={runAll} delay={100}>
        <div className="sep mb-6" />
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="font-display font-bold text-[#F2E9D8] uppercase tracking-widest" style={{ fontSize: "0.9375rem" }}>
              Razvan Gorea
            </p>
            <p className="text-[#9C9285] mt-1" style={{ fontSize: "0.8125rem", letterSpacing: "0.1em" }}>
              Full-Stack Developer · Dublin, Ireland
            </p>
          </div>
          <p className="section-label" style={{ color: "#9C9285" }}>Built with React &amp; Tailwind CSS · © 2026</p>
        </div>
      </Cell>
    </>
  );
}

export default Footer;
