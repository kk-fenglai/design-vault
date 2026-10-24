import type { LucideIcon } from "lucide-react";

/** 概览页的统计卡片;纯展示,服务端渲染 */
export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon: LucideIcon;
}) {
  return (
    <div className="liquid-glass glass-dark rounded-3xl p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-wider text-white/60">{label}</span>
        <Icon className="size-4 text-white/50" />
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-white">{value}</p>
      {hint && <p className="mt-1 text-xs text-white/45">{hint}</p>}
    </div>
  );
}
