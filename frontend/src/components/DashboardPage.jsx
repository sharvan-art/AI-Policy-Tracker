import { ArrowRight, FileSearch } from "lucide-react";
import HeroDashboard from "./HeroDashboard";
import DataInsights from "./DataInsights";
import RecentHistory from "./RecentHistory";

export default function DashboardPage({
  stats,
  history,
  focusResult,
  onOpenAnalysis,
  onOpenResult,
}) {
  return (
    <main className="space-y-6 animate-fade-in">
      <HeroDashboard stats={stats} />

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_18rem]">
        <div className="surface-panel p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-white">Dashboard Overview</h2>
              <p className="mt-1 text-sm text-gray-400">
                Live view of saved policy analyses, impact movement, and model signals.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenAnalysis}
              className="btn-secondary inline-flex items-center justify-center gap-2"
            >
              <FileSearch className="h-4 w-4" />
              New Analysis
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="surface-panel p-5">
          <p className="text-sm font-semibold text-gray-300">Latest Impact</p>
          <div className="mt-3 flex items-end gap-2">
            <span className="text-4xl font-extrabold text-white">
              {stats.latest_impact_score ?? 0}
            </span>
            <span className="mb-1 text-sm text-gray-500">/10</span>
          </div>
          <p className="mt-3 text-xs text-gray-500">
            Last category: {stats.last_category ?? "N/A"}
          </p>
        </div>
      </section>

      <DataInsights history={history} focusResult={focusResult || history[0]} />

      <RecentHistory history={history} onSelect={onOpenResult} />
    </main>
  );
}
