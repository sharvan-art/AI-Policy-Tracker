import { useState, useEffect, useCallback } from "react";
import { Download } from "lucide-react";
import HeroDashboard from "./components/HeroDashboard";
import PolicyAnalyzer from "./components/PolicyAnalyzer";
import ResultsPanel from "./components/ResultsPanel";
import RecentHistory from "./components/RecentHistory";
import ModelInfo from "./components/ModelInfo";
import ImpactChart from "./components/ImpactChart";
import { analyzePolicy, fetchHistory } from "./services/api";

export default function App() {
  // State
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({
    total_analyses: 0,
    last_category: "N/A",
    avg_impact_score: 0,
  });
  const [isLoading, setIsLoading] = useState(false);

  // Load history and stats on mount
  const loadHistory = useCallback(async () => {
    try {
      const data = await fetchHistory();
      setHistory(data.history || []);
      setStats(data.stats || stats);
    } catch (err) {
      console.error("Failed to load history:", err);
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  // Handle policy analysis
  const handleAnalyze = async (text) => {
    setIsLoading(true);
    try {
      const data = await analyzePolicy(text);
      setResult(data);
      // Refresh history after new analysis
      await loadHistory();
    } catch (err) {
      throw err; // Re-throw so PolicyAnalyzer can show the error
    } finally {
      setIsLoading(false);
    }
  };

  // Export result as JSON
  const handleExport = () => {
    if (!result) return;
    const blob = new Blob([JSON.stringify(result, null, 2)], {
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
    <div className="min-h-screen bg-dark-950">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent-cyan/3 rounded-full blur-3xl" />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Hero / Stats */}
        <HeroDashboard stats={stats} />

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column — Analyzer + Results */}
          <div className="lg:col-span-2 space-y-6">
            <PolicyAnalyzer onAnalyze={handleAnalyze} isLoading={isLoading} />

            {/* Loading skeleton */}
            {isLoading && (
              <div className="glass-card p-6 space-y-4 animate-fade-in">
                <div className="loading-shimmer h-6 w-48 rounded-lg" />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="loading-shimmer h-20 rounded-xl" />
                  ))}
                </div>
                <div className="loading-shimmer h-24 rounded-xl" />
                <div className="loading-shimmer h-16 rounded-xl" />
              </div>
            )}

            {/* Results */}
            {result && !isLoading && (
              <>
                <ResultsPanel result={result} />

                {/* Export button */}
                <div className="flex justify-end">
                  <button
                    id="export-button"
                    onClick={handleExport}
                    className="flex items-center gap-2 px-4 py-2 text-sm
                               bg-dark-600/60 text-gray-300 rounded-xl
                               border border-dark-500/30 hover:border-accent-blue/40
                               hover:text-white transition-all duration-200"
                  >
                    <Download className="w-4 h-4" />
                    Export JSON
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Right Column — Sidebar */}
          <div className="space-y-6">
            <ModelInfo />
            <ImpactChart history={history} />
            <RecentHistory history={history} />
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center py-6 text-xs text-gray-600 border-t border-dark-700/30">
          <p>AI Public Policy Change Tracker & Impact Analyzer • Powered by BERT + ML Models</p>
        </footer>
      </div>
    </div>
  );
}
