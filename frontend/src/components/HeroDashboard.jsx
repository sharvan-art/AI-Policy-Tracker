import { Activity, BarChart3, Clock, ShieldAlert, TrendingUp } from "lucide-react";
import heroImage from "../assets/hero.png";

export default function HeroDashboard({ stats }) {
  const cards = [
    {
      label: "Total Analyses",
      value: stats.total_analyses ?? 0,
      icon: BarChart3,
      color: "text-accent-blue bg-blue-500/10 border-blue-500/30",
    },
    {
      label: "Avg Impact",
      value: stats.avg_impact_score ?? 0,
      icon: TrendingUp,
      color: "text-accent-green bg-emerald-500/10 border-emerald-500/30",
    },
    {
      label: "High Risk",
      value: stats.high_risk_count ?? 0,
      icon: ShieldAlert,
      color: "text-accent-rose bg-rose-500/10 border-rose-500/30",
    },
    {
      label: "Last Category",
      value: stats.last_category ?? "N/A",
      icon: Clock,
      color: "text-accent-amber bg-amber-500/10 border-amber-500/30",
    },
  ];

  return (
    <section className="surface-panel overflow-hidden animate-fade-in">
      <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-[minmax(0,1fr)_14rem] lg:items-center">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <div className="rounded-lg border border-accent-cyan/30 bg-accent-cyan/10 p-3">
              <Activity className="h-7 w-7 text-accent-cyan" />
            </div>
            <div className="min-w-0">
              <h2 className="text-3xl font-extrabold text-white md:text-4xl">
                AI Policy Tracker
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-gray-400">
                Track policy categories, risk movement, sentiment, and impact across every saved analysis.
              </p>
            </div>
          </div>
        </div>

        <div className="hidden justify-end lg:flex">
          <img
            src={heroImage}
            alt=""
            className="h-36 w-36 object-contain opacity-90"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 border-t border-dark-700/50 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="flex min-h-28 items-center justify-between gap-4 border-b border-dark-700/50 p-5 sm:border-r lg:border-b-0"
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-500">{card.label}</p>
              <p className="mt-2 truncate text-2xl font-extrabold text-white">
                {card.value}
              </p>
            </div>
            <div className={`rounded-lg border p-3 ${card.color}`}>
              <card.icon className="h-5 w-5" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
