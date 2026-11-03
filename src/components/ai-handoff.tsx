"use client";

import { Check, Download, ExternalLink, Package } from "lucide-react";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { buildPackage, handoffUrl, type Target, TARGETS } from "@/lib/handoff";
import type { VaultItem } from "@/lib/types";
import { useT } from "./locale";

const ORDER: Target[] = ["claude", "cursor", "chatgpt", "deepseek"];

/** 把模板打包成构建任务,一键交给各个 AI 工具 */
export function AiHandoff({ item }: { item: VaultItem }) {
  const [status, setStatus] = useState("");
  const { locale, t } = useT();

  function send(target: Target) {
    trackEvent("build_with_ai", { item: item.id, target, lang: locale });
    const { text, url, prefilled } = handoffUrl(item, target, locale);
    // 先在用户手势内发起复制,再同步打开新窗口,避免被拦截;预填失效时用户可直接粘贴
    const copied = navigator.clipboard.writeText(text);
    window.open(url, "_blank", "noopener,noreferrer");
    const name = TARGETS[target].label;
    copied
      .then(() =>
        setStatus(prefilled ? t.handoff.prefilled(name) : t.handoff.paste(name)),
      )
      .catch(() => setStatus(t.handoff.copyFailed(name)));
  }

  function copyAll() {
    navigator.clipboard.writeText(buildPackage(item, undefined, locale)).then(() => setStatus(t.handoff.copied));
  }

  function downloadMd() {
    const blob = new Blob([buildPackage(item, undefined, locale)], { type: "text/markdown;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${item.title}.md`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  const ready = Boolean(item.prompt || item.source);

  return (
    <section className="liquid-glass glass-dark rounded-3xl p-5">
      <h2 className="flex items-center gap-2 text-sm uppercase tracking-wider text-white">
        <Package className="size-4" /> {t.handoff.title}
      </h2>
      <p className="mt-1 text-xs leading-relaxed text-white/60">
        {t.handoff.body}
      </p>

      {ready ? (
        <>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {ORDER.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => send(t)}
                className="flex items-center justify-between gap-2 rounded-2xl bg-white/10 px-4 py-3 text-sm text-white transition-colors hover:bg-white/20"
              >
                {TARGETS[t].label}
                <ExternalLink className="size-3.5 text-white/50" />
              </button>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={copyAll}
              className="rounded-2xl border border-white/10 px-4 py-2.5 text-xs text-white/80 transition-colors hover:bg-white/10"
            >
              {t.handoff.copy}
            </button>
            <button
              type="button"
              onClick={downloadMd}
              className="flex items-center justify-center gap-1.5 rounded-2xl border border-white/10 px-4 py-2.5 text-xs text-white/80 transition-colors hover:bg-white/10"
            >
              <Download className="size-3.5" /> {t.handoff.downloadMd}
            </button>
          </div>
          {status && (
            <p className="mt-3 flex items-start gap-1.5 text-xs text-emerald-300">
              <Check className="mt-0.5 size-3.5 shrink-0" /> {status}
            </p>
          )}
        </>
      ) : (
        <p className="mt-4 text-sm text-white/60">{t.handoff.notReady}</p>
      )}
    </section>
  );
}
