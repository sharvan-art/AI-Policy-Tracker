import { useEffect, useState } from "react";
import { Brain, Cpu, Layers, CheckCircle } from "lucide-react";
import { fetchModelInfo } from "../services/api";

/**
 * Model Info Section - displays AI model metadata.
 */
export default function ModelInfo() {
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchModelInfo()
      .then((data) => {
        setInfo(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="glass-card p-6 animate-fade-in">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-accent-purple" />
          <h2 className="section-title">Model Information</h2>
        </div>
        <div className="loading-shimmer h-32 rounded-lg" />
      </section>
    );
  }

  if (error) {
    return (
      <section className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-accent-purple" />
          <h2 className="section-title">Model Information</h2>
        </div>
        <p className="text-red-400 text-sm">Failed to load: {error}</p>
      </section>
    );
  }

  return (
    <section className="glass-card p-6 animate-slide-up" id="model-info-section">
      <div className="flex items-center gap-2 mb-5">
        <Brain className="w-5 h-5 text-accent-purple" />
        <h2 className="section-title">Model Information</h2>
      </div>

      {/* Model name */}
      <div className="flex items-center gap-3 mb-5 p-3 rounded-lg bg-gradient-to-r from-accent-blue/10 to-accent-purple/10 border border-accent-blue/20">
        <Cpu className="w-5 h-5 text-accent-blue" />
        <div>
          <p className="text-xs text-gray-400">Active Model</p>
          <p className="text-sm font-semibold text-white">{info.model}</p>
        </div>
      </div>

      {/* Categories */}
      <div className="mb-5">
        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2">
          <Layers className="w-3.5 h-3.5" />
          Supported Categories
        </div>
        <div className="flex flex-wrap gap-2">
          {info.categories?.map((cat) => (
            <span
              key={cat}
              className="px-3 py-1 text-xs rounded-lg bg-dark-600/60 text-gray-300 
                         border border-dark-500/30"
            >
              {cat}
            </span>
          ))}
        </div>
      </div>

      {/* Features */}
      <div>
        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2">
          <CheckCircle className="w-3.5 h-3.5" />
          AI Features
        </div>
        <div className="grid grid-cols-2 gap-2">
          {info.features?.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-2 text-xs text-gray-300 p-2 rounded-lg bg-dark-700/40"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-accent-green" />
              {feature}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
