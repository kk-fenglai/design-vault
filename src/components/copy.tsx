"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { copyText, type CopyResult } from "@/lib/clipboard";
import { useT } from "./locale";

/** 复制并记住结果:成功 1.5 秒后恢复,失败一直留着,直到再点一次 */
export function useCopy() {
  const [state, setState] = useState<CopyResult | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy(text: string) {
    clearTimeout(timer.current);
    setState(null);
    const result = await copyText(text);
    setState(result);
    if (result === "copied") timer.current = setTimeout(() => setState(null), 1500);
    return result;
  }
  return { state, copy };
}

/** 选中元素里的文字,方便用户手动复制;可以直接当 ref 用 */
export function selectText(el: HTMLElement | null) {
  if (el instanceof HTMLInputElement) {
    el.focus();
    el.select();
  } else if (el) {
    window.getSelection()?.selectAllChildren(el);
  }
}

export function CopyFailed({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p role="alert" className={`text-xs leading-relaxed text-amber-300 ${className}`}>
      {children}
    </p>
  );
}

export function CopyButton({ copied, label, onClick }: { copied: boolean; label: string; onClick: () => void }) {
  const { t } = useT();
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-3 text-sm transition-colors hover:bg-white/20"
    >
      {copied ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
      {copied ? t.card.copied : label}
    </button>
  );
}
