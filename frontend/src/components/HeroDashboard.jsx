import { BarChart3, Clock, TrendingUp, Activity } from "lucide-react";

/**
 * Hero Dashboard — displays aggregate stats at the top of the page.
 */
export default function HeroDashboard({ stats }) {
  const cards = [
    {
      label: "Total Analyses",
      value: stats.total_analyses ?? 0,
      icon: BarChart3,
      color: "from-blue-500 to-blue-700",
      glow: "shadow-glow-blue",
    },
    {
      label: "Last Category",
      value: stats.last_category ?? "N/A",
      icon: Clock,
      color: "from-purple-500 to-purple-700",
      glow: "shadow-glow-purple",
    },
    {
      label: "Avg Impact Score",
      value: stats.avg_impact_score ?? 0,
      icon: TrendingUp,
      color: "from-cyan-500 to-cyan-700",
      glow: "shadow-glow-cyan",
    },
  ];

  return (
    <section className="animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-accent-blue to-accent-purple">
          <Activity className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold gradient-text">
            AI Policy Tracker
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Intelligent Public Policy Change Analysis & Impact Assessment
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className={`stat-card group hover:scale-[1.02] transition-transform duration-200 ${card.glow}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                {card.label}
              </span>
              <div className={`p-2 rounded-lg bg-gradient-to-br ${card.color}`}>
                <card.icon className="w-4 h-4 text-white" />
              </div>
            </div>
            <span className="text-2xl font-bold text-white mt-1">
              {card.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
