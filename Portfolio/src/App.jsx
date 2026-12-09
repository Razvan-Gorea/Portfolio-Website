import { useState } from "react";
import Toolbar from "./components/Toolbar";
import MainHeader from "./components/MainHeader";
import Technologies from "./components/Technologies";
import Projects from "./components/Projects";
import History from "./components/History";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";

function App() {
  const [filter, setFilter] = useState(null);
  const [runAll, setRunAll] = useState(0); // bump to re-run every cell
  const [busy, setBusy] = useState(false);

  const toggleFilter = (t) => setFilter((f) => (f === t ? null : t));

  const handleRunAll = () => {
    setRunAll((n) => n + 1);
    setBusy(true);
    setTimeout(() => setBusy(false), 900);
  };

  return (
    <>
      {/* Grain overlay */}
      <div className="grain-overlay" aria-hidden="true">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <filter id="grain-filter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="4"
              stitchTiles="stitch"
              result="noise"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain-filter)" />
        </svg>
      </div>

      {/* Ambient terracotta glow — top-left corner, always visible */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(ellipse 55% 35% at 0% 0%, rgba(217, 122, 78, 0.07) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      <CursorGlow />

      <div id="top" className="relative z-10">
        <Toolbar busy={busy} onRunAll={handleRunAll} />
        <main className="mx-auto max-w-[56rem] px-4 sm:px-6 pt-10 pb-16">
          <MainHeader runAll={runAll} />
          <Technologies filter={filter} onFilter={toggleFilter} runAll={runAll} />
          <Projects filter={filter} runAll={runAll} />
          <History runAll={runAll} />
          <Footer runAll={runAll} />
        </main>
      </div>
    </>
  );
}

export default App;
