import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Gallery } from "@/components/gallery";
import { JsonLd } from "@/components/json-ld";
import { categoryFacts, categoryGuide, firstSentence } from "@/lib/category-guide";
import { categoryFromSlug, categoryPagePath, isIndexed } from "@/lib/category-slugs";
import { categoryLabel, itemText, messages } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { breadcrumbLd, collectionLd, pageMeta } from "@/lib/seo";
import { listItems } from "@/lib/store";
import { type Scope, SCOPE_CATEGORIES, SCOPE_PATH } from "@/lib/types";

export type CategoryProps = { params: Promise<{ category: string }> };

// 元数据和页面都要数模板,同一次请求只查一次库
const publishedIn = cache((scope: Scope) => listItems({ scope }));

async function readCategory(scope: Scope, { params }: CategoryProps) {
  const ref = categoryFromSlug(scope, (await params).category);
  if (!ref) return null;
  const inScope = await publishedIn(scope);
  // excerpt 是提示词或源码的开头,不能随页面发出去
  const items = inScope.filter((i) => i.category === ref.category).map(({ excerpt: _, ...item }) => item);
  return { ref, inScope, items };
}

export async function categoryMetadata(scope: Scope, props: CategoryProps): Promise<Metadata> {
  const [data, locale] = await Promise.all([readCategory(scope, props), getLocale()]);
  if (!data) return {};
  const guide = categoryGuide(data.ref, locale);
  const meta = await pageMeta({ title: guide.title, description: guide.lead, path: categoryPagePath(data.ref), locale });
  return { ...meta, robots: isIndexed(data.items.length) ? undefined : { index: false, follow: true } };
}

/** /sites/<行业>、/sections/<功能区>、/inner/<内页类型> 共用 */
export async function CategoryPage({ scope, ...props }: CategoryProps & { scope: Scope }) {
  const [data, locale] = await Promise.all([readCategory(scope, props), getLocale()]);
  if (!data) notFound();
  const { ref, inScope, items } = data;
  const copy = messages[locale];
  const t = copy.categoryPage;
  const guide = categoryGuide(ref, locale);
  const facts = categoryFacts(items, locale);
  const path = categoryPagePath(ref);
  const scopeName = copy.scope[scope];
  const siblings = SCOPE_CATEGORIES[scope].filter((c) => c !== ref.category && inScope.some((i) => i.category === c));

  return (
    <>
      <JsonLd data={collectionLd({ name: guide.title, description: guide.lead, path, items, locale })} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Design Vault", path: "/" },
          { name: scopeName, path: SCOPE_PATH[scope] },
          { name: categoryLabel(ref.category, locale), path },
        ])}
      />
      <header className="pb-10 pt-12 sm:pt-16">
        <nav className="flex items-center gap-1.5 text-xs text-white/70">
          <Link href={SCOPE_PATH[scope]} className="hover:text-white">
            {scopeName}
          </Link>
          <ChevronRight className="size-3" />
          <span>{categoryLabel(ref.category, locale)}</span>
        </nav>
        <h1 className="mt-3 animate-fade-up text-4xl font-semibold tracking-tight text-white sm:text-6xl">{guide.title}</h1>
        <p
          className="mt-4 max-w-2xl animate-fade-up text-white/80 [text-shadow:0_1px_10px_rgb(0_0_0/0.6)]"
          style={{ animationDelay: "80ms" }}
        >
          {guide.lead}
        </p>
      </header>

      <Gallery items={items} showAll />

      <section className="liquid-glass glass-dark mt-12 rounded-3xl p-6 sm:p-8" aria-labelledby="category-about">
        <h2 id="category-about" className="text-xl font-semibold text-white">
          {t.aboutTitle}
        </h2>
        <div className="mt-5 grid gap-6 text-sm leading-relaxed text-white/75 md:grid-cols-3">
          <div>
            <h3 className="font-semibold text-white">{t.fitTitle}</h3>
            <p className="mt-2">{guide.fit}</p>
          </div>
          <div>
            <h3 className="font-semibold text-white">{t.chooseTitle}</h3>
            <p className="mt-2">{guide.choose}</p>
          </div>
          {facts.newest && (
            <div>
              <h3 className="font-semibold text-white">{t.factsTitle}</h3>
              <p className="mt-2">{t.facts(facts.count, facts.withPrompt, facts.withSource, facts.newest)}</p>
              {facts.traits.length > 0 && (
                <p className="mt-2">
                  {t.traits} {facts.traits.map(({ label, count }) => t.trait(label, count)).join(locale === "zh" ? "、" : ", ")}
                </p>
              )}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <>
            <h2 className="mt-10 text-xl font-semibold text-white">{t.listTitle}</h2>
            <ul className="mt-5 grid gap-x-8 gap-y-5 text-sm leading-relaxed md:grid-cols-2">
              {items.map((item) => {
                const text = itemText(item, locale);
                return (
                  <li key={item.id}>
                    <Link href={`/t/${item.id}`} className="font-medium text-white underline-offset-4 hover:underline">
                      {text.title}
                    </Link>
                    {text.description && <p className="mt-1 text-white/70">{firstSentence(text.description)}</p>}
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </section>

      {siblings.length > 0 && (
        <nav className="mt-10" aria-labelledby="category-siblings">
          <h2 id="category-siblings" className="mb-4 text-sm uppercase tracking-widest text-white/70">
            {t.siblings[scope]}
          </h2>
          <ul className="flex flex-wrap gap-2">
            {siblings.map((category) => (
              <li key={category}>
                <Link
                  href={categoryPagePath({ scope, category })}
                  className="inline-block rounded-full border border-white/15 bg-black/40 px-4 py-2 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {categoryLabel(category, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
