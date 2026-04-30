import { BarChart3, ClipboardCheck, FileSearch } from "lucide-react";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "analysis", label: "Analysis", icon: FileSearch },
  { id: "results", label: "Results", icon: ClipboardCheck },
];

export default function PageNavigation({ activePage, hasResult, onChange }) {
  return (
    <header className="sticky top-0 z-20 -mx-4 border-b border-dark-700/50 bg-dark-950/90 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase text-accent-cyan">
            AI Essentials
          </p>
          <h1 className="truncate text-2xl font-extrabold text-white">
            Policy Impact Studio
          </h1>
        </div>

        <nav className="grid grid-cols-3 gap-2 rounded-lg border border-dark-600/60 bg-dark-800/70 p-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;

            return (
              <button
                key={item.id}
                type="button"
                title={item.label}
                aria-current={isActive ? "page" : undefined}
                onClick={() => onChange(item.id)}
                className={`relative flex min-h-10 items-center justify-center gap-2 rounded-md px-3 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-white text-dark-950 shadow-lg"
                    : "text-gray-400 hover:bg-dark-700/70 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
                {item.id === "results" && hasResult && (
                  <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent-green" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
