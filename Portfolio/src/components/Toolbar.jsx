function Toolbar({ busy, onRunAll }) {
  return (
    <header className="sticky top-0 z-40 glass-dark">
      <div className="mx-auto max-w-[56rem] px-4 sm:px-6 h-12 flex items-center justify-between gap-4">
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.8125rem" }} className="text-[#F2E9D8] truncate">
          razvan_gorea<span className="text-[#9C9285]">.ipynb</span>
        </span>

        <div className="flex items-center gap-4 flex-shrink-0">
          <span className="flex items-center gap-2 section-label" role="status">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: busy ? "#D97A4E" : "#4A453D",
                boxShadow: busy ? "0 0 6px rgba(217,122,78,0.8)" : "none",
              }}
            />
            <span className="hidden sm:inline">Python 3 ·</span> {busy ? "busy" : "idle"}
          </span>
          <button
            type="button"
            onClick={onRunAll}
            className="border border-[#2E2B27] px-2.5 py-1 section-label hover:border-[#D97A4E] hover:text-[#D97A4E] transition-colors"
            style={{ borderRadius: "2px" }}
          >
            ▶▶ Run all
          </button>
        </div>
      </div>
    </header>
  );
}

export default Toolbar;
