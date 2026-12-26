import { type Locale, messages } from "@/lib/i18n";
import type { TraitRow } from "@/lib/template-traits";
import type { ItemSummary } from "@/lib/types";
import { ItemCard } from "./item-card";

/** 一项特点都认不出时不显示。只收算好的 rows,不收整个模板:提示词和源码不经过这里 */
export function DesignTraits({ rows, locale }: { rows: TraitRow[]; locale: Locale }) {
  const { design: t, about } = messages[locale];
  if (!rows.length) return null;
  return (
    <section className="liquid-glass glass-dark mt-6 rounded-3xl p-6 sm:p-8" aria-labelledby="design-title">
      <h2 id="design-title" className="text-xl font-semibold text-white">
        {t.title}
      </h2>
      <dl className="mt-4 grid gap-x-8 gap-y-4 text-sm leading-relaxed sm:grid-cols-2 lg:grid-cols-3">
        {rows.map(({ group, labels }) => (
          <div key={group}>
            <dt className="text-white/60">{t.groups[group]}</dt>
            <dd className="mt-0.5 text-white/85">{about.join(labels)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function RelatedTemplates({ items, locale }: { items: ItemSummary[]; locale: Locale }) {
  if (!items.length) return null;
  return (
    <section className="mt-12" aria-labelledby="related-title">
      <h2 id="related-title" className="mb-6 text-sm uppercase tracking-widest text-white/70">
        {messages[locale].design.related}
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((item, index) => (
          <ItemCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}
