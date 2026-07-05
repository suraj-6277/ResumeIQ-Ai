import { ArrowUpRight } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string;
  detail: string;
  trend: string;
}

export function MetricCard({ label, value, detail, trend }: MetricCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/70 p-5 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.45)] backdrop-blur-xl dark:bg-zinc-950/70">
      <div className="flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-400">
        <span>{label}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-emerald-600 dark:text-emerald-300">
          <ArrowUpRight className="h-3.5 w-3.5" />
          {trend}
        </span>
      </div>
      <div className="mt-4 text-3xl font-semibold text-zinc-950 dark:text-white">{value}</div>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{detail}</p>
    </div>
  );
}
