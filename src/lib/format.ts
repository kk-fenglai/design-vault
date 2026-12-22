// 展示用的格式化工具;不带 "use client",服务端组件也能直接调用
import type { Locale } from "./i18n";

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  if (bytes < 1024 ** 3) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function formatCount(n: number, locale: Locale = "zh") {
  if (locale === "en") return n.toLocaleString("en-US");
  return n >= 10000 ? `${(n / 10000).toFixed(1)} 万` : n.toLocaleString("zh-CN");
}

export const ciProbe: number = "故意的类型错误";
