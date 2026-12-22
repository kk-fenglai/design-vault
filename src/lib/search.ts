// 搜索的匹配、排序和分类推荐;纯函数,不碰数据库。只用带 .ts 的相对导入,测试由 node --test 直接运行。
import { categoryLabel, LOCALES } from "./i18n.ts";
import { type Concept, CONCEPTS, DEFAULT_CATEGORIES, FILLER_WORDS } from "./search-words.ts";
import type { CategoryRef, ItemSummary, SearchHit, SearchResult } from "./types.ts";

export type Searchable = SearchHit & Pick<ItemSummary, "description" | "descriptionZh">;

/** 小写并去掉重音符号和全角:café → cafe */
const normalize = (s: string) => s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** 英文按整词匹配(可带复数),免得 tea 命中 team、spa 命中 space;中文按子串 */
function hasTerm(text: string, term: string) {
  if (/[^\x00-\x7f]/.test(term)) return text.includes(term);
  return new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(e?s)?\\b`).test(text);
}

const conceptOf = (text: string): Concept | undefined => CONCEPTS.find((c) => c.words.some((w) => hasTerm(text, w)));

function parseWords(query: string) {
  const all = normalize(query).split(/\s+/).filter(Boolean);
  const specific = all.filter((w) => !FILLER_WORDS.includes(w));
  return (specific.length ? specific : all).map((word) => {
    const concept = conceptOf(word);
    if (!concept) return { word };
    // 查询「服装店」里的「服装」比同组其他说法更接近
    const typed = concept.words.filter((w) => hasTerm(word, w));
    return { word, concept, terms: [...new Set([...typed, ...concept.words, ...concept.near])] };
  });
}

/** 0 = 直接命中,数字越大越远,undefined = 没命中 */
function distance({ word, concept, terms }: ReturnType<typeof parseWords>[number], item: Searchable, text: string) {
  // 词表外的词可能还没打完,按子串匹配
  if (concept ? hasTerm(text, word) : text.includes(word)) return 0;
  // 美容院标题里的颜色「Dark Coffee」不该让它出现在「奶茶」的结果里
  if (!concept || (item.scope === "site" && !concept.categories.some((c) => c === item.category))) return undefined;
  const index = terms.findIndex((t) => hasTerm(text, t));
  return index < 0 ? undefined : index + 1;
}

function textOf(i: Searchable) {
  const labels = LOCALES.map((l) => categoryLabel(i.category, l));
  return normalize([i.title, i.titleZh, i.description, i.descriptionZh, ...labels, ...i.tags, ...(i.tagsZh ?? [])].join(" "));
}

/** 超过一半结果所在的分类 */
function mainCategoryOf(hits: Searchable[]): CategoryRef | undefined {
  const counts = new Map<string, number>();
  for (const { scope, category } of hits) {
    const key = `${scope}/${category}`;
    const n = (counts.get(key) ?? 0) + 1;
    if (n > hits.length / 2) return { scope, category };
    counts.set(key, n);
  }
}

function suggest(items: Searchable[], query: string): CategoryRef[] {
  const available = (categories: readonly string[]) =>
    categories.filter((c) => items.some((i) => i.scope === "site" && i.category === c)).map((category) => ({ scope: "site" as const, category }));
  const matched = available(conceptOf(normalize(query))?.categories ?? []);
  return matched.length ? matched : available(DEFAULT_CATEGORIES);
}

const toHit = ({ id, title, titleZh, category, scope, kind, tags, tagsZh }: Searchable): SearchHit => ({ id, title, titleZh, category, scope, kind, tags, tagsZh });

/** 每个词都要命中(本身或近义词);直接命中的在前,同样接近的保持传入顺序。空查询返回最前面的几个,不算「还有更多」 */
export function searchTemplates(items: Searchable[], query: string, limit = 8): SearchResult {
  const words = parseWords(query);
  if (!words.length) {
    const latest = items.slice(0, limit).map(toHit);
    return { items: latest, total: latest.length, suggestions: [] };
  }

  const ranked: { item: Searchable; rank: number }[] = [];
  for (const item of items) {
    const text = textOf(item);
    let rank = 0;
    for (const w of words) rank += distance(w, item, text) ?? Infinity;
    if (rank < Infinity) ranked.push({ item, rank });
  }
  const hits = ranked.sort((a, b) => a.rank - b.rank).map((r) => r.item);

  return {
    items: hits.slice(0, limit).map(toHit),
    total: hits.length,
    mainCategory: hits.length > limit ? mainCategoryOf(hits) : undefined,
    suggestions: hits.length ? [] : suggest(items, query),
  };
}
