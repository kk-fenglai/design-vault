import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CommunityCard } from "@/components/community-card";
import { Gallery } from "@/components/gallery";
import { JsonLd } from "@/components/json-ld";
import { SCOPE_ICON } from "@/components/scope-icon";
import { currentUser } from "@/lib/auth";
import { categoryLabel, itemText, messages } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { collectionLd, faqLd, pageMeta } from "@/lib/seo";
import { isFreeItem } from "@/lib/site-config";
import { listItems } from "@/lib/store";
import { type Scope, SCOPE_CATEGORIES, SCOPE_PATH, summarize } from "@/lib/types";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = messages[locale];
  return pageMeta({ title: t.nav.explore, description: [t.explore.body, ...ENTRIES.map((s) => t.explore.blurb[s])].join(" "), path: "/explore", locale });
}

// 入口卡片的顺序:先单个区块,再整站,最后内页
const ENTRIES: Scope[] = ["section", "site", "inner"];

/** 内容区首页:从落地页「开始进入」后来到这里 */
export default async function ExplorePage() {
  const [items, locale, user] = await Promise.all([listItems(), getLocale(), currentUser()]);
  const { explore: t, scope: scopeLabel, faq, nav, community } = messages[locale];
  // 下方只放最新的 30 套行业整站模板(先在上面三张卡片里选类型)
  const latestSites = items
    .filter((i) => i.scope === "site")
    .slice(0, 30)
    .map(summarize);
  const mustUnlock = !user?.unlockedAll;
  // items 只有已发布的模板,样板下架后这里就没有,入口跟着消失
  const sample = mustUnlock ? items.find((i) => isFreeItem(i.id)) : undefined;

  return (
    <>
      <JsonLd data={collectionLd({ name: nav.explore, description: t.body, path: "/explore", items, locale })} />
      <JsonLd data={faqLd(faq.items)} />
      <header className="pb-10 pt-12 sm:pt-16">
        <h1 className="animate-fade-up text-4xl font-semibold tracking-tight text-white sm:text-6xl">{t.title}</h1>
        <p className="mt-4 max-w-2xl animate-fade-up text-white/70" style={{ animationDelay: "80ms" }}>
          {t.body}
        </p>
        {mustUnlock && (
          <p className="mt-3 max-w-2xl animate-fade-up text-sm text-white/70" style={{ animationDelay: "80ms" }}>
            {t.unlockRule}
          </p>
        )}
        {sample && (
          <Link
            href={`/t/${sample.id}`}
            className="mt-5 inline-flex max-w-full animate-fade-up items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-400/15 px-4 py-2.5 text-sm font-medium text-emerald-200 transition-colors hover:bg-emerald-400/25"
            style={{ animationDelay: "120ms" }}
          >
            <span className="min-w-0">{t.trySample(itemText(sample, locale).title)}</span>
            <ArrowRight className="size-4 shrink-0" />
          </Link>
        )}
      </header>

      <section className="grid animate-fade-up gap-4 md:grid-cols-3" style={{ animationDelay: "160ms" }}>
        {ENTRIES.map((scope) => {
          const Icon = SCOPE_ICON[scope];
          const count = items.filter((i) => i.scope === scope).length;
          return (
            <Link
              key={scope}
              href={SCOPE_PATH[scope]}
              className="liquid-glass glass-dark card-lift group flex flex-col rounded-3xl p-6 md:p-8"
            >
              <div className="flex items-center justify-between">
                <Icon className="size-7 text-white" />
                <span className="text-[10px] uppercase tracking-widest text-white/50">{t.count(count)}</span>
              </div>
              <h2 className="mt-6 text-2xl font-semibold text-white">{scopeLabel[scope]}</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{t.blurb[scope]}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {SCOPE_CATEGORIES[scope]
                  .slice(0, 6)
                  .map((c) => (
                    <span key={c} className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-white/70">
                      {categoryLabel(c, locale)}
                    </span>
                  ))}
              </div>
              <span className="mt-6 flex items-center gap-1.5 text-sm text-white">
                {t.browse} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          );
        })}
      </section>

      <section className="mt-16">
        <h2 className="mb-6 text-sm uppercase tracking-widest text-white/60">{t.latestSites}</h2>
        <Gallery items={latestSites} sortable={false} emptyHint={t.empty} />
      </section>

      {/* FAQ:服务端渲染的问答,给搜索引擎和 AI 直接引用(同时输出 FAQPage 结构化数据) */}
      <section className="mt-20" aria-labelledby="faq-title">
        <h2 id="faq-title" className="mb-6 text-sm uppercase tracking-widest text-white/60">
          {faq.title}
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {faq.items.map(({ id, q, a }) => (
            <div key={q} id={id} className="scroll-mt-32 liquid-glass glass-dark rounded-3xl p-6">
              <h3 className="text-base font-semibold text-white">{q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <CommunityCard title={community.title} body={community.body} join={community.join} className="mt-10" />
    </>
  );
}
