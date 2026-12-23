// 搜索的匹配、排序和分类推荐;纯函数,不碰数据库。只用带 .ts 的相对导入,测试由 node --test 直接运行。
import { categoryLabel, LOCALES } from "./i18n.ts";
import { type Concept, CONCEPTS, DEFAULT_TARGETS, FILLER_WORDS, NOISE_WORDS, type Target } from "./search-words.ts";
import { isFreeItem } from "./site-config.ts";
import type { CategoryRef, ItemSummary, NearMiss, Scope, SearchHit, SearchResult } from "./types.ts";

export type Searchable = SearchHit & Pick<ItemSummary, "description" | "descriptionZh">;

/** 小写并去掉重音符号和全角:café → cafe */
const normalize = (s: string) => s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const isAscii = (s: string) => /^[\x00-\x7f]*$/.test(s);
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** 英文按整词匹配(可带复数),免得 tea 命中 team、ai 命中 brain;中文按子串,中间可以有空格 */
function termPattern(term: string) {
  if (!isAscii(term)) return [...term].map(escape).join("\\s*");
  const body = escape(term).replace(/ /g, "\\s+");
  return `\\b${body.endsWith("y") ? `${body.slice(0, -1)}(?:y|ys|ies)` : `${body}(?:e?s)?`}\\b`;
}

/** 只存词表里的词;访客输入的词不进来,免得越存越多 */
const patterns = new Map<string, RegExp>();
function hasTerm(text: string, term: string) {
  let re = patterns.get(term);
  if (!re) patterns.set(term, (re = new RegExp(termPattern(term))));
  return re.test(text);
}

// ── 理解查询 ──

type Word = { text: string; concept?: Concept; filler?: boolean };
/** optional:和认得的词连着写的其余中文(「粉色奶茶店」的「粉色」),命中就靠前,没命中也不排除 */
type Piece = Word & { optional?: boolean };

/** 词表里的每个说法,长的在前:「产品官网」先于「官网」 */
const VOCABULARY = [
  ...CONCEPTS.flatMap((concept) => concept.words.map((text): Word => ({ text, concept, filler: FILLER_WORDS.includes(text) }))),
  ...FILLER_WORDS.map((text): Word => ({ text, filler: true })),
  ...NOISE_WORDS.map((text): Word => ({ text })),
]
  .sort((a, b) => b.text.length - a.text.length)
  .map((word) => ({ word, at: new RegExp(termPattern(word.text), "y") }));

/** 相差几个字母;相邻两个字母写反算一个 */
function typos(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => i || j));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + Number(a[i - 1] !== b[j - 1]));
      if (a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

/** 拼错的英文词认成词表里最接近的词。短词改一个字母就是另一个词(mail / nail),不猜;模板里真有这个词也不猜 */
function correct(text: string, texts: string[]): Word | undefined {
  if (!/^[a-z]{5,}$/.test(text)) return;
  const whole = new RegExp(termPattern(text));
  if (texts.some((t) => whole.test(t))) return;
  let best = text.length >= 8 ? 2 : 1;
  let found: Word | undefined;
  for (const { word } of VOCABULARY) {
    if (word.text[0] !== text[0] || Math.abs(word.text.length - text.length) > best || !/^[a-z]{4,}$/.test(word.text)) continue;
    const n = typos(text, word.text);
    if (n < best || (n === best && !found)) [best, found] = [n, word];
  }
  return found;
}

/** 词表外的连写中文,按模板里出现过的词拆开(「极简蓝色」→ 极简、蓝色);有一段没出现过就不拆 */
function splitUnknown(run: string, texts: string[]): string[] {
  const parts: string[] = [];
  for (let i = 0; i < run.length; ) {
    let end = i + 1;
    while (end < run.length && texts.some((t) => t.includes(run.slice(i, end + 1)))) end++;
    if (end - i < 2) return [run];
    parts.push(run.slice(i, end));
    i = end;
  }
  return parts;
}

function parseQuery(query: string, texts: string[]): Piece[] {
  const q = normalize(query).trim();
  const pieces: (Piece & { start: number; end: number })[] = [];
  const unknown: { text: string; start: number; end: number }[] = [];
  for (let i = 0; i < q.length; ) {
    const known = VOCABULARY.find(({ at }) => ((at.lastIndex = i), at.test(q)));
    if (known) {
      pieces.push({ ...known.word, start: i, end: known.at.lastIndex });
      i = known.at.lastIndex;
      continue;
    }
    // 英文一次取一个词,中文一次取一个字,连着的字合成一段
    const text = /^[\x21-\x7f]+|^[^]/u.exec(q.slice(i))![0];
    const last = unknown.at(-1);
    if (!text.trim()) i++;
    else if (!isAscii(text) && last && last.end === i && !isAscii(last.text)) {
      last.text += text;
      i = last.end += text.length;
    } else unknown.push({ text, start: i, end: (i += text.length) });
  }

  for (const { text, start, end } of unknown) {
    const touchesKnown = !isAscii(text) && pieces.some((p) => p.concept && !isAscii(p.text) && (p.end === start || p.start === end));
    // 「咖啡馆」的「馆」、「页脚的」的「的」不带意思
    if (touchesKnown && [...text].length === 1) continue;
    const words: Word[] = isAscii(text) ? [correct(text, texts) ?? { text }] : splitUnknown(text, texts).map((t) => ({ text: t }));
    for (const w of words) pieces.push({ ...w, optional: touchesKnown, start, end });
  }

  const meaningful = pieces.filter((p) => !NOISE_WORDS.includes(p.text));
  const lettered = meaningful.filter((p) => /[\p{L}\p{N}]/u.test(p.text));
  const words = lettered.length ? lettered : meaningful;
  const specific = words.filter((p) => !p.filler);
  return specific.length ? specific : words;
}

// ── 给模板打分 ──

type Entry = { item: Searchable; label: string; title: string; body: string };

const toEntry = (item: Searchable): Entry => ({
  item,
  label: normalize(LOCALES.map((l) => categoryLabel(item.category, l)).join(" ")),
  title: normalize([item.title, item.titleZh, ...item.tags, ...(item.tagsZh ?? [])].join(" ")),
  body: normalize([item.description, item.descriptionZh].join(" ")),
});
const textOf = (e: Entry) => `${e.label} ${e.title} ${e.body}`;

const isTarget = (target: Target, item: Searchable) =>
  target === "free" ? isFreeItem(item.id) : target.scope === item.scope && (!target.category || target.category === item.category);

/** 类型不对、只是碰巧写到这个词的模板,一律排在类型对的后面 */
const WRONG_TYPE = 1000;
/** 可有可无的词没命中,只影响同一类里的先后 */
const OPTIONAL_MISS = 10;

/** 0 = 说的就是它,数字越大越远,undefined = 没命中 */
function distance({ text: typed, concept }: Piece, entry: Entry): number | undefined {
  const { item, label, title, body } = entry;
  if (!concept) {
    // 可能还没打完,按子串匹配;一两个字母只看词头,不然几乎什么都命中
    const has = (s: string) => (isAscii(typed) && typed.length < 3 ? new RegExp(`(?<![a-z0-9])${escape(typed)}`).test(s) : s.includes(typed));
    return has(label) ? 0 : has(title) ? 1 : has(body) ? 2 : undefined;
  }

  const order = concept.targets.findIndex((t) => isTarget(t, item));
  const rightType = order >= 0;
  // 「免费」说的是样板;别的模板简介里写到 free 不代表它免费
  if (!rightType && concept.targets.includes("free")) return undefined;

  const near = () => {
    const i = (concept.near ?? []).findIndex((t) => hasTerm(textOf(entry), t));
    return i < 0 ? undefined : 5 + i;
  };
  const synonym = (s: string) => concept.words.some((w) => hasTerm(s, w));
  const closeness = () => {
    if (hasTerm(label, typed) || hasTerm(title, typed)) return 0;
    if (rightType && synonym(title)) return 1;
    if (hasTerm(body, typed)) return 2;
    if (rightType && synonym(body)) return 3;
    if (rightType && synonym(label)) return 4;
    // 行业整站靠相近的词命中时必须是对的行业:美容院标题里的颜色「Dark Coffee」不该出现在「奶茶」里
    return rightType || item.scope !== "site" ? near() : undefined;
  };

  const c = rightType && concept.wholeType ? 0 : closeness();
  if (c === undefined) return undefined;
  return rightType ? c + order / 10 : WRONG_TYPE + c;
}

function rankOf(pieces: Piece[], entry: Entry) {
  let rank = 0;
  for (const piece of pieces) {
    const d = distance(piece, entry);
    if (d === undefined && !piece.optional) return undefined;
    rank += d ?? OPTIONAL_MISS;
  }
  return rank;
}

/** 命中的模板,最接近的在前;同样接近的保持传入顺序 */
function rank(entries: Entry[], pieces: Piece[]): Searchable[] {
  const ranked: { item: Searchable; rank: number }[] = [];
  for (const entry of entries) {
    const n = rankOf(pieces, entry);
    if (n !== undefined) ranked.push({ item: entry.item, rank: n });
  }
  return ranked.sort((a, b) => a.rank - b.rank).map((r) => r.item);
}

// ── 行业 + 区块 ──

/** 这个词首先指的是哪个行业(site)或哪种区块(section) */
function primaryCategory({ concept }: { concept?: Concept }, scope: Scope) {
  const target = concept?.targets[0];
  return target && target !== "free" && target.scope === scope ? target.category : undefined;
}

/** 说到这个词就是在说这个行业:面包店属于餐饮;花店只是暂时归在电商,不算 */
const namesIndustry = (concept: Concept, industry: string) =>
  primaryCategory({ concept }, "site") === industry && (concept.wholeType || [...concept.words, ...(concept.near ?? [])].includes(industry));

/** 区块的内容和行业有关:命中访客输入的词,或标题、标签写到同行业的词。简介里碰巧写到的太多(支付图标、fish schools),不算 */
const isAbout = (entry: Entry, industry: string, typed: Piece[]) =>
  typed.some((p) => distance(p, entry) !== undefined) ||
  CONCEPTS.some((c) => namesIndustry(c, industry) && c.words.some((w) => hasTerm(entry.title, w)));

type Matches = { hits: Searchable[]; nearMiss?: NearMiss };

function findMatches(entries: Entry[], pieces: Piece[]): Matches {
  const hits = rank(entries, pieces);
  const first = (scope: Scope) => pieces.map((p) => primaryCategory(p, scope)).find((c) => c !== undefined);
  const [section, industry] = [first("section"), first("site")];
  if (!section || !industry) return { hits };

  const ofIndustry = pieces.filter((p) => primaryCategory(p, "site") === industry);
  const others = pieces.filter((p) => !ofIndustry.includes(p) && primaryCategory(p, "section") !== section);
  const inCategory = (scope: Scope, category: string) => entries.filter(({ item }) => item.scope === scope && item.category === category);
  const sections = inCategory("section", section);

  const exact = sections.filter((e) => isAbout(e, industry, ofIndustry));
  if (exact.length) {
    const isExact = new Set(exact.map((e) => e.item));
    return { hits: [...new Set([...hits.filter((h) => isExact.has(h)), ...rank(exact, others), ...hits])] };
  }

  const otherSections = rank(sections, others);
  const sites = rank(inCategory("site", industry), [...others, ...ofIndustry.map((p) => ({ ...p, optional: true }))]);
  if (!otherSections.length && !sites.length) return { hits: [] };
  const lists = !sites.length ? "section" : !otherSections.length ? "site" : "both";
  return { hits: [...otherSections, ...sites], nearMiss: { section, industry, lists } };
}

// ── 结果 ──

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

/** 查询里认出的分类,没有就用常见行业;只推荐有模板的 */
function suggest(items: Searchable[], pieces: Piece[]): CategoryRef[] {
  const available = (targets: Target[]) => {
    const refs = new Map<string, CategoryRef>();
    for (const t of targets) {
      if (t === "free" || !t.category || !items.some((i) => isTarget(t, i))) continue;
      refs.set(`${t.scope}/${t.category}`, { scope: t.scope, category: t.category });
    }
    return [...refs.values()];
  };
  const matched = available(pieces.flatMap((p) => p.concept?.targets ?? []));
  return matched.length ? matched : available(DEFAULT_TARGETS);
}

const toHit = ({ id, title, titleZh, category, scope, kind, tags, tagsZh }: Searchable): SearchHit => ({ id, title, titleZh, category, scope, kind, tags, tagsZh });

/** 每个词都要命中;类型对的在前。搜「行业 + 区块」没有两样都符合的,就先列这种区块、再列这个行业的整站,并带 nearMiss。空查询返回最前面的几个,不算「还有更多」 */
export function searchTemplates(items: Searchable[], query: string, limit = 8): SearchResult {
  const entries = items.map(toEntry);
  const pieces = parseQuery(query, entries.map(textOf));
  if (!pieces.length) {
    const latest = items.slice(0, limit).map(toHit);
    return { items: latest, total: latest.length, suggestions: [] };
  }

  const { hits, nearMiss } = findMatches(entries, pieces);
  const cut = hits.at(limit);

  return {
    items: hits.slice(0, limit).map(toHit),
    total: hits.length,
    mainCategory: cut && (nearMiss ? { scope: cut.scope, category: cut.category } : mainCategoryOf(hits)),
    ...(nearMiss && { nearMiss }),
    suggestions: hits.length ? [] : suggest(items, pieces),
  };
}
