/**
 * Category Confidence — progress bar display.
 */
export default function CategoryConfidence({ category, confidence }) {
  const percentage = Math.round((confidence || 0) * 100);

  const categoryColors = {
    Education: { bar: "from-blue-500 to-blue-400", bg: "bg-blue-500/10" },
    Health: { bar: "from-green-500 to-emerald-400", bg: "bg-green-500/10" },
    Economy: { bar: "from-amber-500 to-yellow-400", bg: "bg-amber-500/10" },
    Technology: { bar: "from-purple-500 to-violet-400", bg: "bg-purple-500/10" },
  };

  const colors = categoryColors[category] || categoryColors.Technology;

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-400">Confidence</span>
        <span className="text-sm font-bold text-white">{percentage}%</span>
      </div>
      <div className={`w-full h-3 rounded-full ${colors.bg} overflow-hidden`}>
        <div
          className={`h-full rounded-full bg-gradient-to-r ${colors.bar} progress-animate transition-all duration-1000`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
