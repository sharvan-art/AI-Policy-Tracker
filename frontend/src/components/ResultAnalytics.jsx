import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  Radar,
  RadarChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Activity, BarChart3, Gauge, Radar as RadarIcon } from "lucide-react";

const CATEGORY_COLORS = {
  Education: "#3b82f6",
  Health: "#10b981",
  Economy: "#f59e0b",
  Technology: "#8b5cf6",
};

const CATEGORY_TERMS = {
  Education: ["education", "school", "student", "teacher", "curriculum", "learning", "literacy"],
  Health: ["health", "healthcare", "hospital", "patient", "medical", "insurance", "telemedicine"],
  Economy: ["economy", "inflation", "monetary", "budget", "tax", "market", "funding", "interest"],
  Technology: ["technology", "digital", "data", "privacy", "ai", "cyber", "automation", "software"],
};

const RISK_SCORE = {
  Minimal: 18,
  Low: 34,
  Medium: 56,
  High: 78,
  Critical: 94,
};

const CHANGE_SCORE = {
  Update: 46,
  Amendment: 62,
  Repeal: 82,
  "New Policy": 88,
};

const SENTIMENT_SCORE = {
  Positive: 66,
  Neutral: 50,
  Negative: 76,
};

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function getResultText(result) {
  return `${result.input_text ?? ""} ${result.text ?? ""} ${result.summary ?? ""}`.toLowerCase();
}

function getCategoryFocus(result) {
  const activeCategory = result.category ?? "Technology";
  const confidence = clamp((Number(result.confidence) || 0.45) * 100);
  const text = getResultText(result);
  const keywords = Array.isArray(result.keywords)
    ? result.keywords.map((keyword) => keyword.toLowerCase())
    : [];

  return Object.entries(CATEGORY_TERMS).map(([category, terms]) => {
    const matches = terms.reduce((score, term) => {
      const textHit = text.includes(term) ? 1 : 0;
      const keywordHit = keywords.some((keyword) => keyword.includes(term)) ? 1 : 0;
      return score + textHit + keywordHit;
    }, 0);

    const baseScore = category === activeCategory ? confidence : 12 + matches * 12;
    return {
      name: category,
      score: Math.round(clamp(baseScore, 8, 100)),
      fill: CATEGORY_COLORS[category],
    };
  });
}

function getSignalProfile(result) {
  const confidence = clamp((Number(result.confidence) || 0.45) * 100);
  const impact = clamp((Number(result.impact_score) || 0) * 10);
  const risk = RISK_SCORE[result.risk_level] ?? RISK_SCORE.Medium;
  const change = CHANGE_SCORE[result.change ?? result.change_type] ?? CHANGE_SCORE.Update;
  const sentiment = SENTIMENT_SCORE[result.sentiment] ?? SENTIMENT_SCORE.Neutral;
  const keywordCoverage = clamp(((result.keywords?.length ?? 0) / 8) * 100);

  return [
    { signal: "Impact", value: Math.round(impact) },
    { signal: "Confidence", value: Math.round(confidence) },
    { signal: "Risk", value: risk },
    { signal: "Change", value: change },
    { signal: "Sentiment", value: sentiment },
    { signal: "Keywords", value: Math.round(keywordCoverage) },
  ];
}

function getKeywordData(result) {
  const impact = Number(result.impact_score) || 5;
  const confidence = Number(result.confidence) || 0.5;
  const text = getResultText(result);
  const keywords = Array.isArray(result.keywords) ? result.keywords.slice(0, 6) : [];

  return keywords.map((keyword, index) => {
    const clean = keyword.toLowerCase();
    const occurrences = text.split(clean).length - 1;
    const score = 28 + clean.length * 3 + occurrences * 10 + impact * 3 + confidence * 18 - index * 4;

    return {
      name: keyword,
      value: Math.round(clamp(score, 18, 100)),
    };
  });
}

function getPolicyBalance(result) {
  const impact = clamp((Number(result.impact_score) || 0) * 10);
  const risk = RISK_SCORE[result.risk_level] ?? RISK_SCORE.Medium;
  const confidence = clamp((Number(result.confidence) || 0.45) * 100);
  const change = CHANGE_SCORE[result.change ?? result.change_type] ?? CHANGE_SCORE.Update;

  return [
    { name: "Impact", value: Math.round(impact), fill: "#10b981" },
    { name: "Risk", value: risk, fill: "#f43f5e" },
    { name: "Readiness", value: Math.round((confidence + (100 - risk)) / 2), fill: "#3b82f6" },
    { name: "Change", value: change, fill: "#f59e0b" },
  ];
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-dark-500/50 bg-dark-800 px-3 py-2 shadow-xl">
      <p className="text-xs text-gray-400">{payload[0].payload?.name ?? label}</p>
      <p className="text-sm font-bold text-white">
        {payload[0].name}: <span className="text-accent-cyan">{payload[0].value}</span>
      </p>
    </div>
  );
}

function ChartPanel({ title, icon: Icon, children }) {
  return (
    <section className="surface-panel p-5">
      <div className="mb-4 flex items-center gap-2">
        <Icon className="h-5 w-5 text-accent-cyan" />
        <h2 className="section-title text-base">{title}</h2>
      </div>
      {children}
    </section>
  );
}

export default function ResultAnalytics({ result }) {
  if (!result) return null;

  const categoryFocus = getCategoryFocus(result);
  const signalProfile = getSignalProfile(result);
  const keywordData = getKeywordData(result);
  const policyBalance = getPolicyBalance(result);
  const activeColor = CATEGORY_COLORS[result.category] ?? CATEGORY_COLORS.Technology;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-white">Current Analysis Graphs</h2>
          <p className="mt-1 text-sm text-gray-500">
            {result.category ?? "Policy"} / {result.risk_level ?? "Risk"} / {result.change ?? result.change_type ?? "Update"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <ChartPanel title="Policy Signal Profile" icon={RadarIcon}>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={signalProfile} outerRadius={92}>
                <PolarGrid stroke="#1f2937" />
                <PolarAngleAxis dataKey="signal" tick={{ fill: "#9ca3af", fontSize: 11 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: "#6b7280", fontSize: 10 }} />
                <Radar
                  dataKey="value"
                  name="Score"
                  stroke={activeColor}
                  fill={activeColor}
                  fillOpacity={0.28}
                  strokeWidth={2}
                />
                <Tooltip content={<ChartTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </ChartPanel>

        <ChartPanel title="Category Focus" icon={BarChart3}>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryFocus}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="name" stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 11 }} />
                <YAxis domain={[0, 100]} stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 11 }} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="score" name="Focus" radius={[6, 6, 0, 0]}>
                  {categoryFocus.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartPanel>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]">
        <ChartPanel title="Keyword Weight" icon={Activity}>
          {keywordData.length === 0 ? (
            <div className="flex h-72 items-center justify-center rounded-lg border border-dashed border-dark-600/70 text-sm text-gray-500">
              No keyword graph available
            </div>
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={keywordData} layout="vertical" margin={{ left: 16, right: 24 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis type="number" domain={[0, 100]} stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 11 }} />
                  <YAxis
                    dataKey="name"
                    type="category"
                    width={96}
                    stroke="#6b7280"
                    tick={{ fill: "#9ca3af", fontSize: 11 }}
                  />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="value" name="Weight" fill={activeColor} radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </ChartPanel>

        <ChartPanel title="Policy Balance" icon={Gauge}>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={policyBalance}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={58}
                  outerRadius={96}
                  paddingAngle={4}
                >
                  {policyBalance.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartPanel>
      </div>
    </section>
  );
}
