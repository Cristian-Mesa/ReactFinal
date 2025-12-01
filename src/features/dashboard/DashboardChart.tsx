import { Activity } from "lucide-react";

interface DashboardChartProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color?: string;
}

export function DashboardChart({
  title,
  value,
  icon,
  color = "text-blue-400",
}: DashboardChartProps) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-blue-600/50 transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-white">{value}</h3>
        </div>
        <div className={`${color} bg-current/10 p-3 rounded-lg`}>{icon}</div>
      </div>
      <div className="w-full h-1 bg-slate-700 rounded-full overflow-hidden">
        <div className={`h-full ${color.replace("text-", "bg-")} w-3/4`} />
      </div>
    </div>
  );
}
