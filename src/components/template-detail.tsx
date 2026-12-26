"use client";

import { Check, ChevronRight, Download, Pencil, RefreshCw, Star } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { type FetchedText, fetchText } from "@/lib/fetch-text";
import { categoryLabel, itemText } from "@/lib/i18n";
import { codeWithLicense, licenseException, promptWithLicense } from "@/lib/license";
import { addedAt } from "@/lib/publish";
import { categoryPagePath } from "@/lib/category-slugs";
import { fileUrl, hasPreview, htmlFilename, SCOPE_PATH, type VaultItem } from "@/lib/types";
import { AiHandoff } from "./ai-handoff";
import { CopyButton, CopyFailed, selectText, useCopy } from "./copy";
import { LicenseBadge, LicenseNotice } from "./license-notice";
import { useT } from "./locale";
import { type DeviceKey, TemplatePreview } from "./template-preview";
import { type Lock, UnlockCard } from "./unlock-card";
import { useAdmin } from "./viewer";

type Tab = "prompt" | "source" | "html";

/** lock 存在表示没解锁:服务端已去掉提示词和源码,这里显示解锁卡片并隐藏下载 */
export function TemplateDetail({
  item: initial,
  lock,
  freeUnlocked,
  freeSample = false,
  initialDevice,
  design,
}: {
  item: VaultItem;
  lock?: Lock;
  freeUnlocked?: boolean;
  /** 免注册样板:显示徽章,不提示「已用免费次数」 */
  freeSample?: boolean;
  initialDevice?: DeviceKey;
  /** 「设计特点」,由页面在服务端渲染好传进来 */
  design?: ReactNode;
}) {
  const { isAdmin } = useAdmin();
  const { locale, t } = useT();
  const [item, setItem] = useState(initial);
  const text = itemText(item, locale);
  const counted = useRef(false);
  // 许可例外(如仅限个人学习使用):详情页提示,复制 / 下载的提示词和源码也附上限制与署名
  const hasException = Boolean(licenseException(item.id));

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
        <Link href={categoryPagePath(item)} className="hover:text-white">
          {categoryLabel(item.category, locale)}
        </Link>
        {item.status === "draft" && (
          <span className="ml-2 rounded-full bg-amber-400/20 px-2 py-0.5 text-amber-300">{t.detail.draft}</span>
        )}
      </nav>

      <header className="mt-3 flex flex-wrap items-end gap-4">
        <div className="mr-auto min-w-0">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">{text.title}</h1>
          {(freeSample || hasException) && (
            <p className="mt-3 flex flex-wrap gap-2">
              {freeSample && (
                <span className="inline-flex items-center rounded-full border border-emerald-300/40 bg-emerald-400/15 px-3 py-1 text-xs font-medium text-emerald-200">
                  {t.freeSample}
                </span>
              )}
              <LicenseBadge itemId={item.id} />
            </p>
          )}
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
        <TemplatePreview item={item} locked={Boolean(lock)} initialDevice={initialDevice} />

        {/* 交给 AI;没解锁时换成解锁卡片 */}
        <aside className="space-y-6">
          <LicenseNotice itemId={item.id} />
          {lock ? (
            <UnlockCard itemId={item.id} lock={lock} />
          ) : (
            <>
              <AiHandoff item={item} />
              {freeUnlocked && !freeSample && (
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
          {tab === "prompt" && item.prompt && (
            <CodeBlock
              text={promptWithLicense(item.id, item.prompt, locale)}
              copyLabel={t.detail.copyPrompt}
              filename={`${item.title}-prompt.md`}
              onCopy={() => trackEvent("copy_prompt", { item: item.id, lang: locale })}
            />
          )}
          {tab === "source" && item.source && (
            <CodeBlock
              text={codeWithLicense(item.id, item.source.code, item.source.lang)}
              copyLabel={t.detail.copySource}
              filename={`${item.title}.${item.source.lang}`}
              onDownload={() => trackEvent("source_download", { item: item.id, kind: "source", lang: locale })}
            />
          )}
          {tab === "html" && <HtmlSource item={item} />}
        </section>
      )}

      {design}

      <AboutTemplate item={item} lock={lock} freeSample={freeSample} />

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

function CodeBlock({
  text,
  copyLabel,
  filename,
  onCopy,
  onDownload,
}: {
  text: string;
  copyLabel: string;
  filename: string;
  onCopy?: () => void;
  onDownload?: () => void;
}) {
  const { t } = useT();
  const { state, copy } = useCopy();
  const pre = useRef<HTMLPreElement>(null);

  async function onClick() {
    if ((await copy(text)) === "copied") onCopy?.();
    else selectText(pre.current);
  }

  return (
    <div>
      <div className="mb-2 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => {
            download(text, filename);
            onDownload?.();
          }}
          className="flex h-9 items-center gap-1.5 rounded-full bg-white/10 px-3 text-sm transition-colors hover:bg-white/20"
        >
          <Download className="size-4" /> {t.detail.download}
        </button>
        <CopyButton copied={state === "copied"} label={copyLabel} onClick={onClick} />
      </div>
      {state === "copyFailed" && <CopyFailed className="mb-2 sm:text-right">{t.detail.copyFailed}</CopyFailed>}
      <pre ref={pre} className="max-h-[560px] overflow-auto whitespace-pre-wrap break-words rounded-2xl bg-black/50 p-5 font-mono text-[12.5px] leading-relaxed text-white/90">
        {text}
      </pre>
    </div>
  );
}

/** 单页 HTML 直接拉取源码展示;整站 zip 只提供下载 */
function HtmlSource({ item }: { item: VaultItem }) {
  const [html, setHtml] = useState<FetchedText | null>(null);
  const [attempt, setAttempt] = useState(0);
  const { locale, t } = useT();

  useEffect(() => {
    if (item.kind !== "html" || !item.entry) return;
    let stale = false;
    setHtml(null);
    fetchText(fileUrl(item.id, item.entry)).then((result) => {
      if (!stale) setHtml(result);
    });
    return () => {
      stale = true;
    };
  }, [item.id, item.kind, item.entry, attempt]);

  if (item.kind === "site") {
    return (
      <p className="text-sm text-white/70">{t.detail.siteZip}</p>
    );
  }
  if (html === null) return <p className="text-sm text-white/50">{t.detail.loading}</p>;
  if (html.status !== "ok") {
    return (
      <div role="alert" className="flex flex-wrap items-center gap-3 text-sm text-amber-200">
        <p>{html.status === "missing" ? t.detail.htmlMissing : t.detail.htmlFailed}</p>
        <button type="button" onClick={() => setAttempt((n) => n + 1)} className="flex h-9 items-center gap-1.5 rounded-full bg-white/10 px-3 text-white transition-colors hover:bg-white/20">
          <RefreshCw className="size-4" /> {t.detail.htmlRetry}
        </button>
      </div>
    );
  }
  return (
    <CodeBlock
      text={codeWithLicense(item.id, html.text, "html")}
      copyLabel={t.detail.copyHtml}
      filename={htmlFilename(item)}
      onDownload={() => trackEvent("source_download", { item: item.id, kind: "html", lang: locale })}
    />
  );
}

const STACK: Record<string, string> = {
  tsx: "React + TypeScript + Tailwind CSS",
  jsx: "React + Tailwind CSS",
  vue: "Vue",
  html: "HTML + CSS",
};

/** 模板概要:一段可被直接引用的说明 + 事实列表 + 使用步骤(服务端渲染,给搜索引擎和 AI 读,也给访客看) */
function AboutTemplate({ item, lock, freeSample }: { item: VaultItem; lock?: Lock; freeSample?: boolean }) {
  const { locale, t } = useT();
  const a = t.about;
  const text = itemText(item, locale);
  const scope = t.scope[item.scope];
  const category = categoryLabel(item.category, locale);
  // 锁定时提示词和源码没下发,用 lock 里的标记
  const lang = item.source?.lang ?? lock?.sourceLang;
  const parts = [
    item.kind !== "snippet" && a.parts.preview,
    (item.prompt || lock?.hasPrompt) && a.parts.prompt,
    (item.source || lock?.hasSource) && a.parts.source,
    item.kind === "html" && a.parts.html,
    item.kind === "site" && a.parts.zip,
    item.model && a.parts.model,
  ].filter((p): p is string => Boolean(p));
  const hasHtml = item.kind === "html";
  const help = hasHtml ? [...a.goLiveHelpHtml, ...a.goLiveHelp] : a.goLiveHelp;
  const use = hasHtml ? (freeSample ? a.howFreeHtml : a.howHtml) : freeSample ? a.howFree : a.how;
  const how = hasPreview(item) ? [a.howPreview, ...use] : use;
  const facts: [string, string][] = [
    [a.type, scope],
    [a.category, category],
    ...(lang ? [[a.stack, STACK[lang] ?? lang] as [string, string]] : []),
    [a.includes, a.join(parts)],
    [a.added, addedAt(item).slice(0, 10)],
  ];

  return (
    <section className="liquid-glass glass-dark mt-6 grid gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-[1fr_360px]" aria-labelledby="about-title">
      <div>
        <h2 id="about-title" className="text-xl font-semibold text-white">
          {a.title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75">
          {a.summary(text.title, scope, category, a.join(parts))}
        </p>
        <h3 className="mt-6 text-sm font-semibold text-white">{a.howTitle}</h3>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-white/70">
          {how.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <h3 className="mt-6 text-sm font-semibold text-white">{a.goLiveTitle}</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">{hasHtml ? a.goLiveIntroHtml : a.goLiveIntro}</p>
        <ol className="mt-2 max-w-2xl list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-white/70">
          {lock && (
            <li>
              {a.goLiveUnlock}
              {lock.sampleId && (
                <>
                  {" "}
                  <Link href={`/t/${lock.sampleId}`} className="text-white underline underline-offset-4">
                    {a.goLiveSample}
                  </Link>
                </>
              )}
            </li>
          )}
          {[...(hasHtml ? a.goLiveDirect : a.goLiveBuild), ...a.goLivePublish].map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        {hasHtml && (
          <>
            <h4 className="mt-4 text-sm font-medium text-white">{a.goLiveRebuildTitle}</h4>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-white/75">{a.goLiveRebuildIntro}</p>
            <ol className="mt-2 max-w-2xl list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-white/70">
              {a.goLiveBuild.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </>
        )}
        <div className="mt-4 max-w-2xl divide-y divide-white/10 border-y border-white/10 text-sm leading-relaxed">
          {help.map(({ q, a: answer }) => (
            <details key={q} className="group">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-2 font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-white/60 [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronRight className="size-4 shrink-0 text-white/60 transition-transform group-open:rotate-90 motion-reduce:transition-none" aria-hidden="true" />
              </summary>
              <p className="pb-3 text-white/70">{answer}</p>
            </details>
          ))}
        </div>
        <p className="mt-3 max-w-2xl text-xs leading-relaxed text-white/60">{a.goLiveNote}</p>
      </div>
      <dl className="grid grid-cols-[auto_1fr] content-start gap-x-6 gap-y-2.5 text-sm">
        {facts.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-white/50">{k}</dt>
            <dd className="text-white/85">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
