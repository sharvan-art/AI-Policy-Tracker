import ImpactChart from "./ImpactChart";
import ModelInfo from "./ModelInfo";
import PolicyAnalyzer from "./PolicyAnalyzer";

export default function AnalysisPage({ history, isLoading, onAnalyze }) {
  return (
    <main className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] animate-fade-in">
      <div className="space-y-6">
        <PolicyAnalyzer onAnalyze={onAnalyze} isLoading={isLoading} />

        {isLoading && (
          <section className="surface-panel p-6 space-y-4 animate-fade-in">
            <div className="loading-shimmer h-6 w-48 rounded-lg" />
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="loading-shimmer h-20 rounded-lg" />
              ))}
            </div>
            <div className="loading-shimmer h-24 rounded-lg" />
            <div className="loading-shimmer h-16 rounded-lg" />
          </section>
        )}
      </div>

      <aside className="space-y-6">
        <ModelInfo />
        <ImpactChart history={history} />
      </aside>
    </main>
  );
}
