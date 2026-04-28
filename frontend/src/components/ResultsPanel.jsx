import {
  Tag, MessageSquare, RefreshCw, Gauge, Shield,
  Hash, FileText, Sparkles
} from "lucide-react";
import CategoryConfidence from "./CategoryConfidence";

/**
 * Results Panel — displays full analysis results.
 */
export default function ResultsPanel({ result }) {
  if (!result) return null;

  const {
    category, confidence, sentiment, change,
    impact_score, risk_level, keywords, summary,
  } = result;

  // Impact score color coding
  const getImpactColor = (score) => {
    if (score >= 8) return { text: "text-red-400", bg: "bg-red-500/20", border: "border-red-500/40" };
    if (score >= 6) return { text: "text-orange-400", bg: "bg-orange-500/20", border: "border-orange-500/40" };
    if (score >= 4) return { text: "text-yellow-400", bg: "bg-yellow-500/20", border: "border-yellow-500/40" };
    return { text: "text-green-400", bg: "bg-green-500/20", border: "border-green-500/40" };
  };

  // Sentiment styling
  const sentimentStyles = {
    Positive: { color: "text-emerald-400", bg: "bg-emerald-500/15", border: "border-emerald-500/30" },
    Negative: { color: "text-red-400", bg: "bg-red-500/15", border: "border-red-500/30" },
    Neutral: { color: "text-gray-400", bg: "bg-gray-500/15", border: "border-gray-500/30" },
  };

  // Risk level styling
  const riskStyles = {
    Critical: { color: "text-red-400", bg: "bg-red-500/15", border: "border-red-500/30" },
    High: { color: "text-orange-400", bg: "bg-orange-500/15", border: "border-orange-500/30" },
    Medium: { color: "text-yellow-400", bg: "bg-yellow-500/15", border: "border-yellow-500/30" },
    Low: { color: "text-blue-400", bg: "bg-blue-500/15", border: "border-blue-500/30" },
    Minimal: { color: "text-green-400", bg: "bg-green-500/15", border: "border-green-500/30" },
  };

  // Category colors
  const categoryColors = {
    Education: "text-blue-400 bg-blue-500/15 border-blue-500/30",
    Health: "text-emerald-400 bg-emerald-500/15 border-emerald-500/30",
    Economy: "text-amber-400 bg-amber-500/15 border-amber-500/30",
    Technology: "text-purple-400 bg-purple-500/15 border-purple-500/30",
  };

  const impactColor = getImpactColor(impact_score);
  const sentimentStyle = sentimentStyles[sentiment] || sentimentStyles.Neutral;
  const riskStyle = riskStyles[risk_level] || riskStyles.Medium;
  const categoryColor = categoryColors[category] || categoryColors.Technology;

  return (
    <section className="glass-card p-6 animate-scale-in" id="results-panel">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-5 h-5 text-accent-purple" />
        <h2 className="section-title">Analysis Results</h2>
      </div>

      {/* Main metrics grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {/* Category */}
        <div className="glass-card p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <Tag className="w-3.5 h-3.5" />
            Category
          </div>
          <span className={`badge ${categoryColor}`}>
            {category}
          </span>
        </div>

        {/* Sentiment */}
        <div className="glass-card p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <MessageSquare className="w-3.5 h-3.5" />
            Sentiment
          </div>
          <span className={`badge ${sentimentStyle.color} ${sentimentStyle.bg} ${sentimentStyle.border}`}>
            {sentiment}
          </span>
        </div>

        {/* Change Type */}
        <div className="glass-card p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <RefreshCw className="w-3.5 h-3.5" />
            Change Type
          </div>
          <span className="badge text-cyan-400 bg-cyan-500/15 border-cyan-500/30">
            {change}
          </span>
        </div>

        {/* Risk Level */}
        <div className="glass-card p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <Shield className="w-3.5 h-3.5" />
            Risk Level
          </div>
          <span className={`badge ${riskStyle.color} ${riskStyle.bg} ${riskStyle.border}`}>
            {risk_level}
          </span>
        </div>
      </div>

      {/* Impact Score */}
      <div className={`rounded-xl p-5 mb-6 border ${impactColor.bg} ${impactColor.border}`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Gauge className="w-5 h-5 text-gray-400" />
            <span className="text-sm font-medium text-gray-300">Impact Score</span>
          </div>
          <span className={`text-3xl font-extrabold ${impactColor.text}`}>
            {impact_score}
            <span className="text-lg text-gray-500">/10</span>
          </span>
        </div>
        {/* Impact bar */}
        <div className="w-full h-2 bg-dark-700 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full progress-animate transition-all duration-1000 ${
              impact_score >= 8 ? "bg-red-500" :
              impact_score >= 6 ? "bg-orange-500" :
              impact_score >= 4 ? "bg-yellow-500" : "bg-green-500"
            }`}
            style={{ width: `${(impact_score / 10) * 100}%` }}
          />
        </div>
      </div>

      {/* Confidence */}
      <div className="mb-6">
        <CategoryConfidence category={category} confidence={confidence} />
      </div>

      {/* Keywords */}
      <div className="mb-6">
        <div className="flex items-center gap-1.5 text-sm text-gray-400 mb-3">
          <Hash className="w-4 h-4" />
          Key Topics
        </div>
        <div className="flex flex-wrap gap-2">
          {keywords?.map((keyword) => (
            <span
              key={keyword}
              className="px-3 py-1.5 text-xs font-medium rounded-lg 
                         bg-gradient-to-r from-dark-600/80 to-dark-700/80
                         border border-dark-500/40 text-gray-300
                         hover:border-accent-blue/40 hover:text-white
                         transition-all duration-200 cursor-default"
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div>
        <div className="flex items-center gap-1.5 text-sm text-gray-400 mb-3">
          <FileText className="w-4 h-4" />
          AI Summary
        </div>
        <div className="p-4 rounded-xl bg-dark-700/40 border border-dark-600/30">
          <p className="text-sm text-gray-300 leading-relaxed">{summary}</p>
        </div>
      </div>
    </section>
  );
}
