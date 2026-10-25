import type { Metadata } from "next";
import { Gallery } from "@/components/gallery";
import { JsonLd } from "@/components/json-ld";
import { getLocale, getMessages } from "@/lib/locale";
import { collectionLd, pageMeta } from "@/lib/seo";
import { listItems } from "@/lib/store";
import { categoriesOf, type Scope, SCOPE_PATH, summarize } from "@/lib/types";

function blurb(t: Awaited<ReturnType<typeof getMessages>>, scope: Scope) {
  return scope === "section" ? t.scopePage.sectionBlurb : t.scopePage.siteBlurb;
}

export async function scopeMetadata(scope: Scope): Promise<Metadata> {
  const [t, locale] = await Promise.all([getMessages(), getLocale()]);
  return pageMeta({ title: t.scope[scope], description: blurb(t, scope), path: SCOPE_PATH[scope], locale });
}

/** /sections 与 /sites 共用的列表页 */
export async function ScopePage({ scope, category }: { scope: Scope; category?: string }) {
  const [t, locale] = await Promise.all([getMessages(), getLocale()]);
  const items = (await listItems({ scope })).map(summarize);
  const categories = categoriesOf(scope);

  return (
    <>
      <JsonLd
        data={collectionLd({ name: t.scope[scope], description: blurb(t, scope), path: SCOPE_PATH[scope], items, locale })}
      />
      <header className="pb-10 pt-12 sm:pt-16">
        <h1 className="animate-fade-up text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          {t.scope[scope]}
        </h1>
        <p
          className="mt-4 max-w-2xl animate-fade-up text-white/80 [text-shadow:0_1px_10px_rgb(0_0_0/0.6)]"
          style={{ animationDelay: "80ms" }}
        >
          {blurb(t, scope)}
        </p>
      </header>
      <Gallery
        items={items}
        categories={categories}
        initialCategory={category && categories.includes(category) ? category : undefined}
      />
    </>
  );
}
