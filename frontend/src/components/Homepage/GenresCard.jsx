const GENRES = [
  { icon: "📖", name: "Fiction", count: "84k titles" },
  { icon: "🔍", name: "Mystery", count: "31k titles" },
  { icon: "🚀", name: "Sci-Fi", count: "47k titles" },
  { icon: "🌹", name: "Romance", count: "62k titles" },
  { icon: "🧠", name: "Non-fiction", count: "55k titles" },
  { icon: "⚔️", name: "Fantasy", count: "39k titles" },
];

export function GenresCard() {
  return (
    <div
      className="rounded-[18px] border border-library-border bg-library-surface overflow-hidden flex flex-col p-6"
      style={{ gridColumn: "1", gridRow: "2" }}
    >
      <span className="text-[11px] font-medium tracking-[1.5px] uppercase text-library-muted">
        Browse by genre
      </span>

      <div className="grid grid-cols-3 gap-2 mt-4 flex-1">
        {GENRES.map((g) => (
          <button
            key={g.name}
            className="rounded-[10px] p-3 flex flex-col gap-1 cursor-pointer border border-library-border bg-library-raised/50 text-left transition-all duration-200 hover:border-library-gold hover:bg-library-raised"
          >
            <span className="text-[18px] mb-0.5">{g.icon}</span>
            <span className="text-[12px] font-medium text-library-text">
              {g.name}
            </span>
            <span className="text-[11px] text-library-muted">{g.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default GenresCard;
