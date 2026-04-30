import {
  FileText,
  Gauge,
  Hash,
  MessageSquare,
  RefreshCw,
  Shield,
  Sparkles,
  Tag,
} from "lucide-react";
import CategoryConfidence from "./CategoryConfidence";

const CATEGORY_PURPOSES = {
  Education: "improve learning quality, curriculum planning, and institutional implementation",
  Health: "expand healthcare access, coverage, and provider responsibilities",
  Economy: "support financial stability, workplace behavior, market confidence, and economic decisions",
  Technology: "guide digital systems, data use, innovation, and technology safeguards",
};

const CHANGE_EXPLANATIONS = {
  "New Policy": "introduces a new public rule or operating framework",
  Repeal: "removes or rolls back an existing rule",
  Amendment: "changes an existing rule or framework",
  Update: "updates how an existing policy area should work",
};

const GENERIC_TERMS = new Set([
  "policy",
  "government",
  "public",
  "national",
  "state",
  "federal",
  "regulation",
  "regulations",
  "framework",
  "new",
  "include",
  "introduced",
  "announced",
  "amended",
  "increase",
  "increased",
  "decrease",
  "decreased",
  "expand",
  "expanded",
  "reduce",
  "reduced",
  "provide",
  "provided",
  "support",
]);

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function summaryCopiesSource(summary, sourceText) {
  const cleanSummary = normalizeText(summary);
  const cleanSource = normalizeText(sourceText);

  if (!cleanSummary || !cleanSource) return false;
  return cleanSummary === cleanSource || cleanSource.startsWith(cleanSummary);
}

function inferPolicyAction(sourceText, category) {
  const text = sourceText.toLowerCase();

  if (
    text.includes("scholarship") ||
    text.includes("financial aid") ||
    (text.includes("student") && (text.includes("low-income") || text.includes("income")))
  ) {
    return "increase financial support for students, especially low-income families, and make education more affordable";
  }
  if (text.includes("inflation") && (text.includes("interest rate") || text.includes("monetary"))) {
    return "control inflation and guide interest-rate decisions during economic stress";
  }
  if (text.includes("telemedicine") || text.includes("virtual consultation")) {
    return "make virtual healthcare consultations easier to access and cover";
  }
  if ((text.includes("coding") || text.includes("ai literacy")) && text.includes("school")) {
    return "bring coding and AI literacy into school-level learning";
  }
  if (text.includes("privacy") || text.includes("data")) {
    return "set clearer rules for data use, privacy, and digital accountability";
  }
  if (text.includes("tax") || text.includes("budget") || text.includes("funding")) {
    return "direct money, taxes, or funding toward the stated public objective";
  }

  const fallbackActions = {
    Education: "set learning requirements, resources, or school responsibilities",
    Health: "define healthcare access, coverage, or provider obligations",
    Economy: "shape fiscal, monetary, trade, or market-related decisions",
    Technology: "define digital rules, technology use, or data safeguards",
  };

  return fallbackActions[category] || "turn the policy goal into practical rules and responsibilities";
}

function buildExplainedSummary({
  category,
  changeType,
  keywords,
  sourceText,
  impactScore,
  riskLevel,
}) {
  const topics = keywords
    .map((keyword) => keyword.toLowerCase())
    .filter((keyword) => keyword && !GENERIC_TERMS.has(keyword))
    .slice(0, 4);

  const topicText = topics.length ? topics.join(", ") : "the stated policy issue";
  const changeText = CHANGE_EXPLANATIONS[changeType] || "sets or updates policy direction";
  const purpose = CATEGORY_PURPOSES[category] || "clarify implementation and public impact";
  const action = inferPolicyAction(sourceText, category);

  return (
    `This ${category.toLowerCase()} policy ${changeText} around ${topicText}. ` +
    `Its main purpose is to ${action} and help ${purpose}. ` +
    `With an impact score of ${impactScore}/10 and ${riskLevel.toLowerCase()} risk, ` +
    `it should be reviewed for rollout, compliance, and how it affects people or institutions.`
  );
}

export default function ResultsPanel({ result }) {
  if (!result) return null;

  const category = result.category ?? "Technology";
  const confidence = Number(result.confidence) || 0;
  const sentiment = result.sentiment ?? "Neutral";
  const changeType = result.change ?? result.change_type ?? "Update";
  const impactScore = Number(result.impact_score) || 0;
  const riskLevel = result.risk_level ?? "Medium";
  const keywords = Array.isArray(result.keywords) ? result.keywords : [];
  const rawSummary = result.summary ?? "No summary available.";
  const sourceText = result.input_text ?? result.text ?? "";
  const summary = summaryCopiesSource(rawSummary, sourceText)
    ? buildExplainedSummary({
        category,
        changeType,
        keywords,
        sourceText,
        impactScore,
        riskLevel,
      })
    : rawSummary;

  const getImpactColor = (score) => {
    if (score >= 8) return { text: "text-red-400", bg: "bg-red-500/15", border: "border-red-500/35" };
    if (score >= 6) return { text: "text-orange-400", bg: "bg-orange-500/15", border: "border-orange-500/35" };
    if (score >= 4) return { text: "text-yellow-400", bg: "bg-yellow-500/15", border: "border-yellow-500/35" };
    return { text: "text-green-400", bg: "bg-green-500/15", border: "border-green-500/35" };
  };

  const sentimentStyles = {
    Positive: "text-emerald-400 bg-emerald-500/15 border-emerald-500/30",
    Negative: "text-red-400 bg-red-500/15 border-red-500/30",
    Neutral: "text-gray-300 bg-gray-500/15 border-gray-500/30",
  };

  const riskStyles = {
    Critical: "text-red-400 bg-red-500/15 border-red-500/30",
    High: "text-orange-400 bg-orange-500/15 border-orange-500/30",
    Medium: "text-yellow-400 bg-yellow-500/15 border-yellow-500/30",
    Low: "text-blue-400 bg-blue-500/15 border-blue-500/30",
    Minimal: "text-green-400 bg-green-500/15 border-green-500/30",
  };

  const categoryColors = {
    Education: "text-blue-400 bg-blue-500/15 border-blue-500/30",
    Health: "text-emerald-400 bg-emerald-500/15 border-emerald-500/30",
    Economy: "text-amber-400 bg-amber-500/15 border-amber-500/30",
    Technology: "text-purple-400 bg-purple-500/15 border-purple-500/30",
  };

  const impactColor = getImpactColor(impactScore);

  const metrics = [
    {
      label: "Category",
      value: category,
      icon: Tag,
      style: categoryColors[category] || categoryColors.Technology,
    },
    {
      label: "Sentiment",
      value: sentiment,
      icon: MessageSquare,
      style: sentimentStyles[sentiment] || sentimentStyles.Neutral,
    },
    {
      label: "Change Type",
      value: changeType,
      icon: RefreshCw,
      style: "text-cyan-400 bg-cyan-500/15 border-cyan-500/30",
    },
    {
      label: "Risk Level",
      value: riskLevel,
      icon: Shield,
      style: riskStyles[riskLevel] || riskStyles.Medium,
    },
  ];

  return (
    <section className="surface-panel p-6 animate-scale-in" id="results-panel">
      <div className="mb-6 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-accent-green" />
        <h2 className="section-title">Result Details</h2>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.label} className="metric-tile">
              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                <Icon className="h-3.5 w-3.5" />
                {metric.label}
              </div>
              <span className={`badge mt-3 ${metric.style}`}>{metric.value}</span>
            </div>
          );
        })}
      </div>

      <div className={`mb-6 rounded-lg border p-5 ${impactColor.bg} ${impactColor.border}`}>
        <div className="mb-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Gauge className="h-5 w-5 text-gray-400" />
            <span className="text-sm font-medium text-gray-300">Impact Score</span>
          </div>
          <span className={`text-3xl font-extrabold ${impactColor.text}`}>
            {impactScore}
            <span className="text-lg text-gray-500">/10</span>
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-dark-700">
          <div
            className={`h-full rounded-full progress-animate transition-all duration-1000 ${
              impactScore >= 8
                ? "bg-red-500"
                : impactScore >= 6
                  ? "bg-orange-500"
                  : impactScore >= 4
                    ? "bg-yellow-500"
                    : "bg-green-500"
            }`}
            style={{ width: `${Math.min(100, Math.max(0, impactScore * 10))}%` }}
          />
        </div>
      </div>

      <div className="mb-6">
        <CategoryConfidence category={category} confidence={confidence} />
      </div>

      <div className="mb-6">
        <div className="mb-3 flex items-center gap-1.5 text-sm text-gray-400">
          <Hash className="h-4 w-4" />
          Key Topics
        </div>
        <div className="flex flex-wrap gap-2">
          {keywords.length === 0 ? (
            <span className="text-sm text-gray-500">No keywords found.</span>
          ) : (
            keywords.map((keyword) => (
              <span
                key={keyword}
                className="rounded-md border border-dark-500/40 bg-dark-700/60 px-3 py-1.5 text-xs font-medium text-gray-300"
              >
                {keyword}
              </span>
            ))
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <section className="rounded-lg border border-dark-600/40 bg-dark-800/45 p-4">
          <div className="mb-3 flex items-center gap-1.5 text-sm text-gray-400">
            <FileText className="h-4 w-4" />
            AI Summary
          </div>
          <p className="text-sm leading-relaxed text-gray-300">{summary}</p>
        </section>

        <section className="rounded-lg border border-dark-600/40 bg-dark-800/45 p-4">
          <div className="mb-3 flex items-center gap-1.5 text-sm text-gray-400">
            <FileText className="h-4 w-4" />
            Source Text
          </div>
          <p className="line-clamp-6 text-sm leading-relaxed text-gray-400">
            {sourceText || "Source text unavailable."}
          </p>
        </section>
      </div>
    </section>
  );
}
