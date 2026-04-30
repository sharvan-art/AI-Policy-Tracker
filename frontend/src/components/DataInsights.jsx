import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  BarChart3,
  Gauge,
  Layers,
  PieChart as PieChartIcon,
  TrendingUp,
} from "lucide-react";
import ResultAnalytics from "./ResultAnalytics";

const CHART_COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#f43f5e", "#06b6d4", "#8b5cf6"];

function countBy(history, key) {
  const counts = history.reduce((acc, item) => {
    const value =
      key === "change"
        ? item.change ?? item.change_type ?? "Update"
        : item[key] ?? "Unknown";
    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

function buildImpactTrend(history) {
  return [...history]
    .reverse()
    .slice(-16)
    .map((item, index) => ({
      name: `#${index + 1}`,
      impact: Number(item.impact_score) || 0,
      category: item.category ?? "Unknown",
      risk: item.risk_level ?? "N/A",
    }));
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  const data = payload[0].payload;
  return (
    <div className="rounded-lg border border-dark-500/50 bg-dark-800 px-3 py-2 shadow-xl">
      <p className="text-xs text-gray-400">{data.name ?? label}</p>
      <p className="text-sm font-bold text-white">
        {payload[0].name}:{" "}
        <span className="text-accent-cyan">{payload[0].value}</span>
      </p>
      {data.category && (
        <p className="mt-1 text-xs text-gray-500">
          {data.category} / {data.risk}
        </p>
      )}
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

function EmptyChart() {
  return (
    <div className="flex h-64 items-center justify-center rounded-lg border border-dashed border-dark-600/70 text-sm text-gray-500">
      No data available
    </div>
  );
}

export default function DataInsights({ history, focusResult }) {
  const hasData = history && history.length > 0;
  const impactTrend = hasData ? buildImpactTrend(history) : [];
  const categoryData = hasData ? countBy(history, "category") : [];
  const riskData = hasData ? countBy(history, "risk_level") : [];
  const sentimentData = hasData ? countBy(history, "sentiment") : [];
  const changeData = hasData ? countBy(history, "change") : [];

  const averageImpact = hasData
    ? (
        history.reduce((sum, item) => sum + (Number(item.impact_score) || 0), 0) /
        history.length
      ).toFixed(1)
    : "0.0";

  const highestImpact = hasData
    ? Math.max(...history.map((item) => Number(item.impact_score) || 0)).toFixed(1)
    : "0.0";

  return (
    <div className="space-y-4">
      <ResultAnalytics result={focusResult} />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <section className="surface-panel p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-gray-300">Average Impact</p>
            <Gauge className="h-5 w-5 text-accent-amber" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-white">{averageImpact}</p>
        </section>

        <section className="surface-panel p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-gray-300">Highest Impact</p>
            <TrendingUp className="h-5 w-5 text-accent-rose" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-white">{highestImpact}</p>
        </section>

        <section className="surface-panel p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-gray-300">Data Points</p>
            <Activity className="h-5 w-5 text-accent-green" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-white">
            {history?.length ?? 0}
          </p>
        </section>
      </div>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.25fr)_minmax(20rem,0.75fr)]">
        <ChartPanel title="Impact Trend" icon={Activity}>
          {!hasData ? (
            <EmptyChart />
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={impactTrend}>
                  <defs>
                    <linearGradient id="dashboardImpact" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="name" stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 11 }} />
                  <YAxis domain={[0, 10]} stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 11 }} />
                  <Tooltip content={<ChartTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="impact"
                    name="Impact"
                    stroke="#10b981"
                    strokeWidth={3}
                    fill="url(#dashboardImpact)"
                    dot={{ fill: "#10b981", r: 3, strokeWidth: 0 }}
                    activeDot={{ r: 5, fill: "#10b981", stroke: "#040608", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </ChartPanel>

        <ChartPanel title="Risk Mix" icon={PieChartIcon}>
          {!hasData ? (
            <EmptyChart />
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={riskData}
                    dataKey="count"
                    nameKey="name"
                    innerRadius={58}
                    outerRadius={96}
                    paddingAngle={3}
                  >
                    {riskData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={CHART_COLORS[index % CHART_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </ChartPanel>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartPanel title="Category Split" icon={BarChart3}>
          {!hasData ? (
            <EmptyChart />
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="name" stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 11 }} />
                  <YAxis allowDecimals={false} stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 11 }} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="count" name="Count" radius={[6, 6, 0, 0]}>
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={CHART_COLORS[index % CHART_COLORS.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </ChartPanel>

        <ChartPanel title="Sentiment Mix" icon={Layers}>
          {!hasData ? (
            <EmptyChart />
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sentimentData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="name" stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 11 }} />
                  <YAxis allowDecimals={false} stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 11 }} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="count" name="Count" fill="#06b6d4" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </ChartPanel>

        <ChartPanel title="Change Types" icon={TrendingUp}>
          {!hasData ? (
            <EmptyChart />
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={changeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="name" stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 11 }} />
                  <YAxis allowDecimals={false} stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 11 }} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="count" name="Count" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </ChartPanel>
      </section>
    </div>
  );
}
