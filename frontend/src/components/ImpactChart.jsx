import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { TrendingUp } from "lucide-react";

/**
 * Impact Chart — displays impact score trends from history.
 */
export default function ImpactChart({ history }) {
  if (!history || history.length < 2) {
    return null; // Don't show chart with less than 2 data points
  }

  // Prepare chart data (reverse to show chronological order)
  const chartData = [...history]
    .reverse()
    .slice(-20) // Last 20 entries
    .map((item, index) => ({
      name: `#${index + 1}`,
      impact: item.impact_score,
      category: item.category,
    }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-dark-800 border border-dark-500/50 rounded-lg px-3 py-2 shadow-xl">
          <p className="text-xs text-gray-400">{data.category}</p>
          <p className="text-sm font-bold text-white">
            Impact: <span className="text-accent-cyan">{data.impact}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <section className="glass-card p-6 animate-slide-up" id="impact-chart">
      <div className="flex items-center gap-2 mb-5">
        <TrendingUp className="w-5 h-5 text-accent-green" />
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
            <Tooltip content={<CustomTooltip />} />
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
