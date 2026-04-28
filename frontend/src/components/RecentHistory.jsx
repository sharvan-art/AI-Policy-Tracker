import { History, Tag, Gauge, ChevronRight } from "lucide-react";

/**
 * Recent History — lists previous analyses.
 */
export default function RecentHistory({ history }) {
  if (!history || history.length === 0) {
    return (
      <section className="glass-card p-6 animate-slide-up">
        <div className="flex items-center gap-2 mb-4">
          <History className="w-5 h-5 text-accent-cyan" />
          <h2 className="section-title">Recent Analyses</h2>
        </div>
        <div className="text-center py-8 text-gray-500">
          <History className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">No analyses yet. Start by analyzing a policy above.</p>
        </div>
      </section>
    );
  }

  const categoryColors = {
    Education: "text-blue-400 bg-blue-500/10",
    Health: "text-emerald-400 bg-emerald-500/10",
    Economy: "text-amber-400 bg-amber-500/10",
    Technology: "text-purple-400 bg-purple-500/10",
  };

  const getImpactColor = (score) => {
    if (score >= 8) return "text-red-400";
    if (score >= 6) return "text-orange-400";
    if (score >= 4) return "text-yellow-400";
    return "text-green-400";
  };

  return (
    <section className="glass-card p-6 animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-accent-cyan" />
          <h2 className="section-title">Recent Analyses</h2>
        </div>
        <span className="text-xs text-gray-500 bg-dark-600/60 px-2 py-1 rounded-lg">
          {history.length} records
        </span>
      </div>

      <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
        {history.map((item, index) => {
          const catColor = categoryColors[item.category] || categoryColors.Technology;
          return (
            <div
              key={item.id || index}
              className="flex items-center gap-3 p-3 rounded-xl bg-dark-700/30 
                         border border-dark-600/20 hover:border-dark-500/40
                         hover:bg-dark-700/50 transition-all duration-200 group"
            >
              {/* Category badge */}
              <span className={`badge text-xs flex-shrink-0 ${catColor}`}>
                {item.category}
              </span>

              {/* Text preview */}
              <p className="text-xs text-gray-400 flex-1 truncate">
                {item.text}
              </p>

              {/* Impact score */}
              <div className="flex items-center gap-1 flex-shrink-0">
                <Gauge className="w-3.5 h-3.5 text-gray-500" />
                <span className={`text-sm font-bold ${getImpactColor(item.impact_score)}`}>
                  {item.impact_score}
                </span>
              </div>

              <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-gray-400 transition-colors flex-shrink-0" />
            </div>
          );
        })}
      </div>
    </section>
  );
}
