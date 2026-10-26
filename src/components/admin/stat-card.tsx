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
    <div className="liquid-glass glass-dark rounded-3xl p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] uppercase tracking-wider text-white/60 sm:text-xs">{label}</span>
        <Icon className="size-4 shrink-0 text-white/50" />
      </div>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-white sm:mt-3 sm:text-3xl">{value}</p>
      {hint && <p className="mt-1 text-xs text-white/45">{hint}</p>}
    </div>
  );
}
