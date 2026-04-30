import { ArrowRight, Download, FileSearch, ClipboardCheck } from "lucide-react";
import ImpactChart from "./ImpactChart";
import RecentHistory from "./RecentHistory";
import ResultAnalytics from "./ResultAnalytics";
import ResultsPanel from "./ResultsPanel";

export default function ResultsPage({
  result,
  history,
  onExport,
  onOpenAnalysis,
  onOpenResult,
}) {
  if (!result) {
    return (
      <main className="surface-panel flex min-h-[24rem] flex-col items-center justify-center p-8 text-center animate-fade-in">
        <ClipboardCheck className="h-12 w-12 text-gray-600" />
        <h2 className="mt-4 text-2xl font-bold text-white">No Result Yet</h2>
        <button
          type="button"
          onClick={onOpenAnalysis}
          className="btn-primary mt-6 inline-flex items-center justify-center gap-2"
        >
          <FileSearch className="h-4 w-4" />
          Analyze Policy
          <ArrowRight className="h-4 w-4" />
        </button>
      </main>
    );
  }

  return (
    <main className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] animate-fade-in">
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-white">Analysis Result</h2>
            <p className="mt-1 text-sm text-gray-500">
              {result.created_at
                ? new Date(result.created_at).toLocaleString()
                : "Current session"}
            </p>
          </div>

          <button
            id="export-button"
            type="button"
            onClick={onExport}
            className="btn-secondary inline-flex items-center justify-center gap-2"
          >
            <Download className="h-4 w-4" />
            Export JSON
          </button>
        </div>

        <ResultsPanel result={result} />
        <ResultAnalytics result={result} />
      </div>

      <aside className="space-y-6">
        <ImpactChart history={history} />
        <RecentHistory history={history.slice(0, 8)} onSelect={onOpenResult} />
      </aside>
    </main>
  );
}
