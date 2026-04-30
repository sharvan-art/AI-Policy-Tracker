import { ChevronRight, Gauge, History } from "lucide-react";

export default function RecentHistory({ history, onSelect }) {
  if (!history || history.length === 0) {
    return (
      <section className="surface-panel p-6 animate-slide-up">
        <div className="mb-4 flex items-center gap-2">
          <History className="h-5 w-5 text-accent-cyan" />
          <h2 className="section-title">Recent Analyses</h2>
        </div>
        <div className="flex min-h-40 flex-col items-center justify-center text-center text-gray-500">
          <History className="mb-3 h-10 w-10 opacity-30" />
          <p className="text-sm">No analyses yet.</p>
        </div>
      </section>
    );
  }

  const categoryColors = {
    Education: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    Health: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    Economy: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    Technology: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  };

  const getImpactColor = (score) => {
    if (score >= 8) return "text-red-400";
    if (score >= 6) return "text-orange-400";
    if (score >= 4) return "text-yellow-400";
    return "text-green-400";
  };

  return (
    <section className="surface-panel p-6 animate-slide-up">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <History className="h-5 w-5 text-accent-cyan" />
          <h2 className="section-title">Recent Analyses</h2>
        </div>
        <span className="rounded-md bg-dark-700/70 px-2 py-1 text-xs text-gray-500">
          {history.length} records
        </span>
      </div>

      <div className="max-h-[28rem] space-y-2 overflow-y-auto pr-1">
        {history.map((item, index) => {
          const catColor = categoryColors[item.category] || categoryColors.Technology;
          const changeType = item.change ?? item.change_type ?? "Update";

          return (
            <button
              key={item.id || index}
              type="button"
              onClick={() => onSelect?.(item)}
              className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 rounded-lg border border-dark-600/30 bg-dark-800/45 p-3 text-left transition-all duration-200 hover:border-dark-500/60 hover:bg-dark-700/60"
            >
              <span className={`badge text-xs ${catColor}`}>{item.category}</span>

              <span className="min-w-0">
                <span className="block truncate text-xs text-gray-300">
                  {item.summary || item.text}
                </span>
                <span className="mt-1 block truncate text-[11px] text-gray-500">
                  {changeType} / {item.risk_level}
                </span>
              </span>

              <span className="flex items-center gap-1">
                <Gauge className="h-3.5 w-3.5 text-gray-500" />
                <span className={`text-sm font-bold ${getImpactColor(item.impact_score)}`}>
                  {item.impact_score}
                </span>
              </span>

              <ChevronRight className="h-4 w-4 text-gray-600 transition-colors group-hover:text-gray-300" />
            </button>
          );
        })}
      </div>
    </section>
  );
}
