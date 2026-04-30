import { useState, useEffect, useCallback, useMemo } from "react";
import PageNavigation from "./components/PageNavigation";
import DashboardPage from "./components/DashboardPage";
import AnalysisPage from "./components/AnalysisPage";
import ResultsPage from "./components/ResultsPage";
import { analyzePolicy, fetchHistory } from "./services/api";

const DEFAULT_STATS = {
  total_analyses: 0,
  last_category: "N/A",
  avg_impact_score: 0,
};

function normalizeResult(entry) {
  if (!entry) return null;

  return {
    ...entry,
    change: entry.change ?? entry.change_type ?? "Update",
    input_text: entry.input_text ?? entry.text ?? "",
  };
}

function deriveDashboardStats(stats, history) {
  const highRiskCount = history.filter((item) =>
    ["High", "Critical"].includes(item.risk_level),
  ).length;

  const avgConfidence =
    history.length > 0
      ? history.reduce((sum, item) => sum + (Number(item.confidence) || 0), 0) /
        history.length
      : 0;

  return {
    ...DEFAULT_STATS,
    ...stats,
    total_analyses: stats.total_analyses ?? history.length,
    high_risk_count: highRiskCount,
    avg_confidence: Math.round(avgConfidence * 100),
    latest_impact_score: history[0]?.impact_score ?? 0,
  };
}

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [selectedResult, setSelectedResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState(DEFAULT_STATS);
  const [isLoading, setIsLoading] = useState(false);

  const dashboardStats = useMemo(
    () => deriveDashboardStats(stats, history),
    [stats, history],
  );

  const loadHistory = useCallback(async () => {
    try {
      const data = await fetchHistory(100);
      setHistory(data.history || []);
      setStats(data.stats || DEFAULT_STATS);
    } catch (err) {
      console.error("Failed to load history:", err);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    fetchHistory(100)
      .then((data) => {
        if (!isMounted) return;
        setHistory(data.history || []);
        setStats(data.stats || DEFAULT_STATS);
      })
      .catch((err) => {
        console.error("Failed to load history:", err);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const currentResult = useMemo(
    () => selectedResult || normalizeResult(history[0]),
    [selectedResult, history],
  );

  const handleAnalyze = async (text) => {
    setIsLoading(true);
    try {
      const data = await analyzePolicy(text);
      const enrichedResult = normalizeResult({
        ...data,
        input_text: text,
        created_at: new Date().toISOString(),
      });

      setSelectedResult(enrichedResult);
      setActivePage("results");
      await loadHistory();
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectHistory = (item) => {
    setSelectedResult(normalizeResult(item));
    setActivePage("results");
  };

  const handleExport = () => {
    if (!currentResult) return;

    const blob = new Blob([JSON.stringify(currentResult, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `policy-analysis-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-dark-950 text-gray-100">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <PageNavigation
          activePage={activePage}
          hasResult={Boolean(currentResult)}
          onChange={setActivePage}
        />

        {activePage === "dashboard" && (
          <DashboardPage
            stats={dashboardStats}
            history={history}
            focusResult={currentResult}
            onOpenAnalysis={() => setActivePage("analysis")}
            onOpenResult={handleSelectHistory}
          />
        )}

        {activePage === "analysis" && (
          <AnalysisPage
            history={history}
            isLoading={isLoading}
            onAnalyze={handleAnalyze}
          />
        )}

        {activePage === "results" && (
          <ResultsPage
            result={currentResult}
            history={history}
            onExport={handleExport}
            onOpenAnalysis={() => setActivePage("analysis")}
            onOpenResult={handleSelectHistory}
          />
        )}

        <footer className="text-center py-6 text-xs text-gray-600 border-t border-dark-700/40">
          <p>AI Public Policy Change Tracker and Impact Analyzer</p>
        </footer>
      </div>
    </div>
  );
}
