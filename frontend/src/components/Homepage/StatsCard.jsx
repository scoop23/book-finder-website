const STATS = [
  { num: "24", suffix: "+", label: "Books read this year", bar: 68 },
  { num: "8,430", suffix: "", label: "Pages turned", bar: 45 },
  { num: "7", suffix: "", label: "Day reading streak", bar: 30 },
];

export function StatsCard() {
  return (
    <div
      className="rounded-[18px] border border-library-border bg-library-surface overflow-hidden flex flex-col p-6"
      style={{ gridColumn: "2", gridRow: "2" }}
    >
      <div className="flex justify-between items-center">
        <span className="text-[11px] font-medium tracking-[1.5px] uppercase text-library-muted">
          Your reading year
        </span>
        <span className="text-[12px] text-library-gold-hover cursor-pointer">View profile</span>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4 flex-1">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="rounded-[12px] border border-library-border bg-library-raised/60 p-4 flex flex-col justify-between"
          >
            <div>
              <div
                className="text-[28px] font-bold text-library-text leading-none"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {s.num}
                {s.suffix && (
                  <span className="text-[18px] text-library-gold-hover">{s.suffix}</span>
                )}
              </div>
              <div className="text-[12px] text-library-muted mt-1.5">
                {s.label}
              </div>
            </div>
            <div className="h-[3px] rounded-sm mt-2.5 overflow-hidden bg-library-border">
              <div
                className="h-full rounded-sm bg-library-gold"
                style={{ width: `${s.bar}%` }}
              />
            </div>
          </div>
        ))}

        {/* Surprise Me tile */}
        <button
          className="rounded-[12px] border border-library-gold/40 bg-library-active p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 text-left hover:border-library-gold"
        >
          <div>
            <div className="text-[22px] mb-1">✨</div>
            <div className="text-[13px] font-medium text-library-gold-hover">
              Surprise me
            </div>
          </div>
          <div className="text-[11px] mt-2 text-library-muted">
            Get a random pick →
          </div>
        </button>
      </div>
    </div>
  );
}

export default StatsCard;