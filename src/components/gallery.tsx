"use client";

import { ChevronRight, UploadCloud } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { categoryLabel } from "@/lib/i18n";
import type { ItemSummary } from "@/lib/types";
import { ItemCard } from "./item-card";
import { useT } from "./locale";

type Sort = "featured" | "popular" | "recent";

/** 每次渲染的卡片数;滚到底部附近再加载下一批 */
const PAGE = 24;

const SORTS: Sort[] = ["featured", "popular", "recent"];

/** 「全部」分类的内部值,不会和真实分类重名 */
const ALL = "";

const byDate = (a: ItemSummary, b: ItemSummary) => b.createdAt.localeCompare(a.createdAt);
const SORTERS: Record<Sort, (a: ItemSummary, b: ItemSummary) => number> = {
  featured: (a, b) => Number(b.featured) - Number(a.featured) || byDate(a, b),
  popular: (a, b) => b.views - a.views || byDate(a, b),
  recent: byDate,
};

const pill = (active: boolean) =>
  `shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${
    active ? "bg-white/15 text-white" : "text-white/60 hover:text-white"
  }`;

/** 模板墙:排序 + 分类胶囊 + 等大卡片网格;categories 为空时不显示分类栏。分类存在地址 ?cat= 里,后退、刷新、分享都能保留 */
export function Gallery({
  items,
  categories,
  emptyHint,
  sortable = true,
}: {
  items: ItemSummary[];
  categories?: readonly string[];
  emptyHint?: string;
  /** false:不显示排序按钮,固定按上传时间从新到旧 */
  sortable?: boolean;
}) {
  const { locale, t } = useT();
  const [sort, setSort] = useState<Sort>(sortable ? "featured" : "recent");
  const cat = useSearchParams().get("cat");
  const category = cat && categories?.includes(cat) ? cat : ALL;
  const scroller = useRef<HTMLDivElement>(null);
  const sentinel = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(PAGE);

  const visible = items
    .filter((i) => category === ALL || i.category === category)
    .sort(SORTERS[sort]);
  const hasMore = shown < visible.length;

  function setCategory(c: string) {
    const url = new URL(window.location.href);
    if (c === ALL) url.searchParams.delete("cat");
    else url.searchParams.set("cat", c);
    // replaceState:切分类不新增历史记录,但打开详情再后退时仍回到这个分类。
    // 第一个参数必须是 null:传 history.state 会被 Next 当成内部调用,useSearchParams 不更新
    window.history.replaceState(null, "", url);
  }

  // 换排序或分类时回到第一批
  useEffect(() => setShown(PAGE), [sort, category]);

  // 底部哨兵进入视口(提前 800px)就再显示一批
  useEffect(() => {
    const el = sentinel.current;
    if (!el || !hasMore) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown((n) => n + PAGE), {
      rootMargin: "800px 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, shown]);

  // 每个分类后面显示数量,没有模板的分类变暗
  const counts = new Map<string, number>();
  for (const i of items) counts.set(i.category, (counts.get(i.category) ?? 0) + 1);

  return (
    <div>
      <div className={`flex flex-wrap items-center gap-3 md:flex-nowrap md:gap-6 ${sortable || categories ? "mb-6" : ""}`}>
        {sortable && (
          <div className="liquid-glass inline-flex shrink-0 items-center rounded-full p-1">
            {SORTS.map((s) => (
              <button key={s} type="button" onClick={() => setSort(s)} className={pill(sort === s)}>
                {t.gallery[s]}
              </button>
            ))}
          </div>
        )}

        {categories && (
          <div className="liquid-glass flex min-w-0 basis-full items-center rounded-full p-1 md:basis-auto md:flex-1">
            <div ref={scroller} className="no-scrollbar flex min-w-0 flex-1 gap-1 overflow-x-auto scroll-smooth pr-10">
              {[ALL, ...categories].map((c) => {
                const count = c === ALL ? items.length : (counts.get(c) ?? 0);
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategory(c)}
                    className={`${pill(category === c)} ${count === 0 && category !== c ? "opacity-50" : ""}`}
                  >
                    {c === ALL ? t.gallery.all : categoryLabel(c, locale)}
                    <span className="ml-1.5 text-[11px] text-white/40">{count}</span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              aria-label={t.gallery.scrollRight}
              onClick={() => scroller.current?.scrollBy({ left: 240 })}
              className="absolute right-1 flex size-8 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        )}
      </div>

      {visible.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.slice(0, shown).map((item, index) => (
              <ItemCard key={item.id} item={item} index={index % PAGE} />
            ))}
          </div>
          {hasMore && <div ref={sentinel} aria-hidden className="h-px" />}
        </>
      ) : (
        <div className="liquid-glass glass-dark flex flex-col items-center rounded-3xl px-6 py-20 text-center">
          <UploadCloud className="size-10 text-white/60" />
          <p className="mt-4 text-lg font-medium text-white">
            {items.length > 0 ? t.gallery.emptyCategory : (emptyHint ?? t.gallery.empty)}
          </p>
          <p className="mt-1 text-sm text-white/60">{t.gallery.comingSoon}</p>
        </div>
      )}
    </div>
  );
}
