"use client";

export function StatCard({
  title,
  value,
  change,
  changeType,
  icon,
  color = "cpcs",
}: {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: React.ReactNode;
  color?: string;
}) {
  const colorClasses: Record<string, string> = {
    cpcs: "text-cpcs-600 bg-cpcs-50 dark:bg-cpcs-900/20 border-cpcs-100 dark:border-cpcs-900/30",
    blue: "text-blue-600 bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-900/30",
    green: "text-green-600 bg-green-50 dark:bg-green-900/20 border-green-100 dark:border-green-900/30",
    amber: "text-amber-600 bg-amber-50 dark:bg-amber-900/20 border-amber-100 dark:border-amber-900/30",
    red: "text-red-600 bg-red-50 dark:bg-red-900/20 border-red-100 dark:border-red-900/30",
  };

  const changeColors: Record<string, string> = {
    positive: "text-green-600 dark:text-green-400",
    negative: "text-red-600 dark:text-red-400",
    neutral: "text-gray-500 dark:text-gray-400",
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 hover:shadow-xl transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClasses[color]}`}>
          {icon}
        </div>
        {change && (
          <span className={`text-xs font-semibold ${changeColors[changeType || "neutral"]}`}>
            {changeType === "positive" ? "↑ " : changeType === "negative" ? "↓ " : ""}{change}
          </span>
        )}
      </div>
      <div className="text-3xl font-black text-gray-900 dark:text-white mb-1">{value}</div>
      <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold">{title}</div>
    </div>
  );
}
