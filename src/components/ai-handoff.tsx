"use client";

import { Check, Download, ExternalLink, Package } from "lucide-react";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { copyText, type CopyResult } from "@/lib/clipboard";
import { buildPackage, handoffNotes, handoffUrl, modelNote } from "@/lib/handoff";
import { formerNote, type Target, toolName, TOOLS } from "@/lib/tool-names";
import type { VaultItem } from "@/lib/types";
import { CopyFailed } from "./copy";
import { useT } from "./locale";
import { Modal } from "./modal";

const ORDER: Target[] = ["claude", "cursor", "chatgpt", "deepseek"];

interface Pending {
  target: Target;
  url: string;
  prefilled: boolean;
  copy: "copying" | CopyResult;
}

/** 把模板打包成构建任务,一键交给各个 AI 工具 */
export function AiHandoff({ item }: { item: VaultItem }) {
  const [status, setStatus] = useState<CopyResult | null>(null);
  const [pending, setPending] = useState<Pending | null>(null);
  const { locale, t } = useT();

  async function prepare(target: Target) {
    const { text, url, prefilled } = handoffUrl(item, target, locale);
    setStatus(null);
    setPending({ target, url, prefilled, copy: "copying" });
    // 剪贴板不可用(非 https、权限被拒)时也要让确认层说明,不能静默失败
    const copy = await copyText(text);
    setPending((p) => (p?.url === url && p.target === target ? { ...p, copy } : p));
  }

  async function copyAll() {
    setStatus(await copyText(buildPackage(item, undefined, locale)));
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
            {ORDER.map((target) => (
              <button
                key={target}
                type="button"
                onClick={() => prepare(target)}
                className="flex items-center justify-between gap-2 rounded-2xl bg-white/10 px-4 py-3 text-left text-sm text-white transition-colors hover:bg-white/20"
              >
                <span>
                  {TOOLS[target].name}{" "}
                  <span className="block whitespace-nowrap text-xs text-white/60">{formerNote(target, locale)}</span>
                </span>
                <ExternalLink className="size-3.5 shrink-0 text-white/50" />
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
          {status === "copied" && (
            <p className="mt-3 flex items-start gap-1.5 text-xs text-emerald-300">
              <Check className="mt-0.5 size-3.5 shrink-0" /> {t.handoff.copied}
            </p>
          )}
          {status === "copyFailed" && <CopyFailed className="mt-3">{t.handoff.copyFailed}</CopyFailed>}
        </>
      ) : (
        <p className="mt-4 text-sm text-white/60">{t.handoff.notReady}</p>
      )}
      <Modal
        open={pending !== null}
        onClose={() => setPending(null)}
        labelledBy="handoff-title"
        describedBy="handoff-notes"
        className="w-[min(440px,calc(100vw-32px))]"
      >
        {pending && <HandoffConfirm pending={pending} item={item} onClose={() => setPending(null)} />}
      </Modal>
    </section>
  );
}

/** 打开目标工具之前的说明;用真正的链接打开新窗口,不会被浏览器当弹窗拦截 */
function HandoffConfirm({ pending, item, onClose }: { pending: Pending; item: VaultItem; onClose: () => void }) {
  const { locale, t } = useT();
  const c = t.handoff.confirm;
  const { target, url, prefilled, copy } = pending;
  const notes = handoffNotes(target, prefilled, locale);
  const model = modelNote(item, locale);

  function opened() {
    trackEvent("build_with_ai", { item: item.id, target, lang: locale });
    onClose();
  }

  return (
    <div className="max-h-[calc(100dvh-32px)] overflow-y-auto rounded-3xl border border-white/15 bg-neutral-950 p-6 text-white shadow-2xl">
      <h2 id="handoff-title" className="text-lg font-semibold">
        {c.title(toolName(target, locale))}
      </h2>
      <ol id="handoff-notes" className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-white/80">
        <li className={copy === "copyFailed" ? "text-amber-300" : undefined}>
          <span role="status">{c[copy]}</span>
        </li>
        {model && <li>{model}</li>}
        <li>{notes.next}</li>
        <li>{notes.account}</li>
      </ol>
      <div className="mt-6 flex flex-col gap-2 sm:flex-row-reverse">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={opened}
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-black transition-colors hover:bg-white/90"
        >
          {c.open(TOOLS[target].name)} <ExternalLink className="size-3.5" />
        </a>
        <button
          type="button"
          onClick={onClose}
          className="flex-1 rounded-2xl border border-white/20 px-4 py-3 text-sm text-white/80 transition-colors hover:bg-white/10"
        >
          {c.cancel}
        </button>
      </div>
    </div>
  );
}
