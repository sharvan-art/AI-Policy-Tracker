import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingUp } from "lucide-react";

function ImpactTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="rounded-lg border border-dark-500/50 bg-dark-800 px-3 py-2 shadow-xl">
        <p className="text-xs text-gray-400">{data.category}</p>
        <p className="text-sm font-bold text-white">
          Impact: <span className="text-accent-cyan">{data.impact}</span>
        </p>
      </div>
    );
  }

  return null;
}

export default function ImpactChart({ history }) {
  if (!history || history.length < 2) {
    return null;
  }

  const chartData = [...history]
    .reverse()
    .slice(-20)
    .map((item, index) => ({
      name: `#${index + 1}`,
      impact: item.impact_score,
      category: item.category,
    }));

  return (
    <section className="surface-panel p-6 animate-slide-up" id="impact-chart">
      <div className="mb-5 flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-accent-green" />
        <h2 className="section-title">Impact Trends</h2>
      </div>

      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="impactGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis
              dataKey="name"
              stroke="#4b5563"
              tick={{ fill: "#6b7280", fontSize: 11 }}
            />
            <YAxis
              domain={[0, 10]}
              stroke="#4b5563"
              tick={{ fill: "#6b7280", fontSize: 11 }}
            />
            <Tooltip content={<ImpactTooltip />} />
            <Area
              type="monotone"
              dataKey="impact"
              stroke="#06b6d4"
              strokeWidth={2}
              fill="url(#impactGradient)"
              dot={{ fill: "#06b6d4", r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5, fill: "#06b6d4", stroke: "#080b10", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
