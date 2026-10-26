"use client";

import { Check, ChevronRight, Download, Pencil, Star } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categoryLabel, itemText } from "@/lib/i18n";
import { fileUrl, SCOPE_PATH, type VaultItem } from "@/lib/types";
import { AiHandoff } from "./ai-handoff";
import { CopyButton } from "./item-card";
import { useT } from "./locale";
import { useAdmin } from "./site-shell";
import { TemplatePreview } from "./template-preview";
import { type Lock, UnlockCard } from "./unlock-card";

type Tab = "prompt" | "source" | "html";

/** lock 存在表示没解锁:服务端已去掉提示词和源码,这里显示解锁卡片并隐藏下载 */
export function TemplateDetail({ item: initial, lock, freeUnlocked }: { item: VaultItem; lock?: Lock; freeUnlocked?: boolean }) {
  const { isAdmin } = useAdmin();
  const { locale, t } = useT();
  const [item, setItem] = useState(initial);
  const text = itemText(item, locale);
  const counted = useRef(false);

  useEffect(() => setItem(initial), [initial]);

  // 每次打开详情计一次浏览(开发模式下 effect 会跑两次,用 ref 去重)
  useEffect(() => {
    if (counted.current) return;
    counted.current = true;
    fetch(`/api/items/${initial.id}/view`, { method: "POST" });
  }, [initial.id]);

  const tabs: { key: Tab; label: string }[] = [
    ...(item.prompt ? [{ key: "prompt" as const, label: t.detail.tabPrompt }] : []),
    ...(item.source ? [{ key: "source" as const, label: t.detail.tabSource(item.source.lang) }] : []),
    ...(item.kind === "html" || item.kind === "site" ? [{ key: "html" as const, label: "HTML" }] : []),
  ];
  const [picked, setTab] = useState<Tab | undefined>(lock ? undefined : tabs[0]?.key);
  // 解锁后 router.refresh() 才带来提示词和源码,这时还没选过标签,默认第一个(提示词)
  const tab = tabs.some((t) => t.key === picked) ? picked : tabs[0]?.key;

  async function toggleFeatured() {
    const res = await fetch(`/api/items/${item.id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ featured: !item.featured }),
    });
    if (res.ok) setItem(await res.json());
  }

  const action =
    "flex h-9 items-center gap-1.5 rounded-full border border-white/10 px-3.5 text-sm transition-colors hover:bg-white/10";

  return (
    <article className="mt-8 animate-fade-up">
      <nav className="flex items-center gap-1.5 text-xs text-white/60">
        <Link href={SCOPE_PATH[item.scope]} className="hover:text-white">
          {t.scope[item.scope]}
        </Link>
        <ChevronRight className="size-3" />
        <span>{categoryLabel(item.category, locale)}</span>
        {item.status === "draft" && (
          <span className="ml-2 rounded-full bg-amber-400/20 px-2 py-0.5 text-amber-300">{t.detail.draft}</span>
        )}
      </nav>

      <header className="mt-3 flex flex-wrap items-end gap-4">
        <div className="mr-auto min-w-0">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">{text.title}</h1>
          {text.description && <p className="mt-3 max-w-2xl text-white/70">{text.description}</p>}
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-white/50">
            {text.tags.map((t) => (
              <span key={t} className="liquid-glass rounded-full px-3 py-1 text-white/80">
                #{t}
              </span>
            ))}
            <span>{t.detail.views(item.views)}</span>
          </div>
        </div>

        {isAdmin && (
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={toggleFeatured} className={action}>
              <Star className={`size-4 ${item.featured ? "fill-amber-400 text-amber-400" : ""}`} />
              {item.featured ? t.detail.featured : t.detail.feature}
            </button>
            <Link href={`/admin/templates/${item.id}`} className={action}>
              <Pencil className="size-4" /> {t.detail.edit}
            </Link>
          </div>
        )}
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <TemplatePreview item={item} locked={Boolean(lock)} />

        {/* 交给 AI;没解锁时换成解锁卡片 */}
        <aside className="space-y-6">
          {lock ? (
            <UnlockCard itemId={item.id} lock={lock} />
          ) : (
            <>
              <AiHandoff item={item} />
              {freeUnlocked && (
                <p className="flex items-center gap-1.5 px-2 text-xs text-emerald-300">
                  <Check className="size-3.5" /> {t.unlock.unlockedFree}
                </p>
              )}
            </>
          )}
        </aside>
      </div>

      {tab && !lock && (
        <section className="liquid-glass glass-dark mt-6 rounded-3xl p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <div className="flex rounded-full border border-white/10 p-1">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                    tab === t.key ? "bg-white/15 text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          {tab === "prompt" && item.prompt && <CodeBlock text={item.prompt} copyLabel={t.detail.copyPrompt} filename={`${item.title}-prompt.md`} />}
          {tab === "source" && item.source && (
            <CodeBlock text={item.source.code} copyLabel={t.detail.copySource} filename={`${item.title}.${item.source.lang}`} />
          )}
          {tab === "html" && <HtmlSource item={item} />}
        </section>
      )}

    </article>
  );
}

function download(text: string, filename: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

function CodeBlock({ text, copyLabel, filename }: { text: string; copyLabel: string; filename: string }) {
  const { t } = useT();
  return (
    <div>
      <div className="mb-2 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => download(text, filename)}
          className="flex h-9 items-center gap-1.5 rounded-full bg-white/10 px-3 text-sm transition-colors hover:bg-white/20"
        >
          <Download className="size-4" /> {t.detail.download}
        </button>
        <CopyButton text={text} label={copyLabel} />
      </div>
      <pre className="max-h-[560px] overflow-auto whitespace-pre-wrap break-words rounded-2xl bg-black/50 p-5 font-mono text-[12.5px] leading-relaxed text-white/90">
        {text}
      </pre>
    </div>
  );
}

/** 单页 HTML 直接拉取源码展示;整站 zip 只提供下载 */
function HtmlSource({ item }: { item: VaultItem }) {
  const [html, setHtml] = useState<string | null>(null);
  const { t } = useT();

  useEffect(() => {
    if (item.kind !== "html" || !item.entry) return;
    fetch(fileUrl(item.id, item.entry))
      .then((r) => r.text())
      .then(setHtml)
      .catch(() => setHtml(""));
  }, [item.id, item.kind, item.entry]);

  if (item.kind === "site") {
    return (
      <p className="text-sm text-white/70">{t.detail.siteZip}</p>
    );
  }
  if (html === null) return <p className="text-sm text-white/50">{t.detail.loading}</p>;
  return <CodeBlock text={html} copyLabel={t.detail.copyHtml} filename={`${item.title}.html`} />;
}
