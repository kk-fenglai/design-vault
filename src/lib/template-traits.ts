// 模板的设计特点(配色、字体、版式、动效、区块),从公开的标题、简介、标签按词表认出来,新模板上传后自动就有。
// 参数类型里没有提示词和源码:要解锁的内容不能从这里流到公开页面。只用带扩展名的相对导入
import { type Locale, messages } from "./i18n.ts";
import { byNewest } from "./publish.ts";
import type { ItemSummary } from "./types.ts";

export const TRAIT_GROUPS = ["colour", "type", "layout", "motion", "parts"] as const;
export type TraitGroup = (typeof TRAIT_GROUPS)[number];
/** 只认英文版文字(中英文都必填,英文更好匹配),两种语言的名称都从表里来,所以中英文页面说的一定一致 */
type Trait = { en: string; zh: string; match: RegExp };

const word = (pattern: string) => new RegExp(`\\b(?:${pattern})\\b`, "i");
const trait = (en: string, zh: string, pattern: string): Trait => ({ en, zh, match: word(pattern) });

/** 顺序就是页面上的顺序 */
const TRAITS: Record<TraitGroup, Trait[]> = {
  // 只在标签和标题里认:简介里的颜色常常是某个按钮或悬停时的颜色,不代表整体配色
  colour: [
    trait("dark background", "深色背景", "dark|near-black|pure black|black canvas|charcoal"),
    trait("light background", "浅色背景", "light|off-white|warm white|white background|paper white|paper-white|pale gr[ae]y"),
    trait("black and white", "黑白", "monochrome|black & white|black and white|black-and-white"),
    trait("cream", "米白", "cream|oat"),
    trait("red", "红色", "red|rouge|oxblood|wine-red|crimson"),
    trait("orange", "橙色", "orange|amber|marigold"),
    trait("yellow", "黄色", "yellow"),
    trait("green", "绿色", "green|sage|moss|olive|lime"),
    trait("mint", "薄荷绿", "mint"),
    trait("blue", "蓝色", "blue|navy|cobalt|indigo|cyan"),
    trait("purple", "紫色", "violet|purple|lilac|lavender|aubergine"),
    trait("pink", "粉色", "pink|blush|magenta"),
    trait("peach and coral", "桃色与珊瑚色", "peach|coral|apricot"),
    trait("brown", "棕色", "brown|sand|chocolate"),
    trait("pastel colours", "粉彩色", "pastel"),
    trait("gradients", "渐变色", "gradients?"),
  ],
  type: [
    trait("serif type", "衬线字体", "(?<!sans[- ])serif"),
    trait("monospace type", "等宽字体", "monospaced?|mono"),
    trait("condensed type", "窄体字", "condensed"),
    trait("script lettering", "手写体", "script (?:wordmark|accents?|marquee|subheads?|line|call-to-actions)|handwriting|marker-style"),
    trait("pixel type", "像素字", "pixel (?:display )?(?:type|serif|wordmark|block wordmark)|dot wordmark|pixel-cut"),
    trait("oversized headlines or wordmark", "超大标题或字标", "(?:giant|oversized|huge)(?: [\\w-]+){0,3} (?:wordmark|headlines?|type|title|lettering|words?|text|numbers?)|full-width [a-z ]*wordmark"),
    trait("uppercase text", "大写字母文字", "uppercase|small-caps"),
    trait("italic accents", "斜体点缀", "italic"),
  ],
  layout: [
    trait("single screen", "单屏", "one[- ]screen|single[- ]screen"),
    trait("full-bleed photos or video", "满版图片或视频", "full-(?:bleed|screen|width)(?: [a-z-]+){0,2} (?:photos?|video|photography)"),
    trait("split layout", "左右分栏", "split[- ](?:screen|layout|card|banner|panel|style)|splits? at \\d+/\\d+|two-panel|two-column (?!grid|marquee)|left half"),
    trait("card grid", "卡片网格", "(?:card|project|product|work|image) (?:card )?grid|(?:three|four|six|ten)-card|cards? wall"),
    trait("bento grid", "便当网格", "bento"),
    trait("masonry or staggered grid", "瀑布流或错落网格", "masonry|staggered (?!fade|entry|entrance|reveal|pairs)|(?<!pixel )mosaic"),
    trait("hairline rules", "细线分隔", "hairlines?|hairline-\\w+|ruled"),
    trait("colour blocks", "大色块分区", "colou?r[- ]blocks?|colou?r panels|colou?r-block\\w*"),
    trait("sidebar or side rail", "侧栏", "sidebar|side rail|side-rail"),
    trait("rounded panels", "圆角面板", "rounded (?:panels?|colou?r panels|card|split card|frame|sections?)|\\d+px-rounded"),
    trait("glass panels", "玻璃面板", "liquid[- ]glass|frosted[- ]glass|glass (?:panels?|cards?|nav|pills?)|glassmorphism"),
  ],
  motion: [
    trait("scroll-driven animation", "滚动驱动动画", "scroll(?:-|\\s)(?:driven|linked|scrubbed|orbit|story|storytelling|reveal|flipped|pinned)|pinned (?:scroll|scenes?|hero|chapters?)|on scroll|as you scroll"),
    trait("sticky sections", "滚动吸顶", "sticky"),
    trait("parallax", "视差", "parallax"),
    trait("marquee strips", "走马灯", "marquees?|tickers?"),
    trait("carousel or slider", "轮播", "carousels?|(?<!before/after |range )sliders?(?! calculator)"),
    trait("video", "视频", "videos?(?! (?:production|studio|editor))"),
    trait("3D elements", "三维元素", "three\\.js|3D"),
    trait("WebGL effects", "WebGL 效果", "shaders?|webgl"),
    trait("canvas animation", "Canvas 动画", "canvas (?:animation|ribbon|dot|halftone)|(?:on|drawn live on) a canvas|animated background"),
    trait("count-up numbers", "数字滚动计数", "count-up|counts? up|rolling-digit"),
    trait("draggable elements", "可拖动", "drag(?:gable|ging)?|throw(?:able)?"),
    trait("cursor-following effects", "跟随光标", "(?:trails|toward|follows?|from) the (?:cursor|mouse|pointer)|(?:mouse|cursor)[- ](?:parallax|scrubbed|spotlight|swirl|light|interaction)|custom cursor|pointer-driven"),
    trait("physics simulation", "物理效果", "physics"),
    trait("hover effects", "悬停效果", "hover(?:ing)?"),
    trait("text reveal", "文字逐步显现", "typewriter|letter-by-letter|word[- ]by[- ]word|text decode|decod(?:es|ing)|character scroll reveal"),
  ],
  parts: [
    trait("navigation bar", "导航栏", "nav|navbar|navigation(?: bar)?|(?:transparent|sticky|fixed|white|two-tier|orange-button|top) header|(?:olive )?top bar"),
    trait("hero", "首屏", "hero"),
    trait("product cards", "商品卡片", "product (?:price )?cards?|product (?:grid|carousel|rail)|drink cards"),
    trait("service or feature cards", "服务或功能卡片", "(?:service|feature|services|features) (?:cards?|grid|list|block|accordion)"),
    trait("case studies or work gallery", "案例或作品展示", "case[- ]stud(?:y|ies)|work (?:grid|gallery|cards|wall)|project (?:cards?|grid|slider|gallery|panels|images)"),
    trait("stats", "数据展示", "stats?|key[- ]figures?|KPI"),
    trait("charts", "图表", "charts?"),
    trait("testimonials", "用户评价", "testimonials?|reviews|review (?:rail|cards?)|quote cards?|quote (?:carousel|slider)"),
    trait("pricing", "价格表", "pricing|price (?:cards?|tiers?|list)|monthly and yearly plans"),
    trait("FAQ", "常见问题", "FAQ"),
    trait("team", "团队介绍", "team (?:portraits?|list|slider|intro|section)|member grid"),
    trait("partner or client logos", "合作方标识", "partner (?:ticker|logos?|wordmarks?|tiles?|tile grid|carousel|list)|client (?:strip|wordmarks|names|row)|logo marquees?"),
    trait("process steps", "步骤说明", "step-by-step|four-step|sticky steps?|eleven-step"),
    trait("booking or contact form", "预约或联系表单", "(?:booking|contact|quote|inquiry|commission|signup|sign-up) form|book-a-demo"),
    trait("newsletter sign-up", "邮件订阅", "newsletter|email (?:field|form|bar)"),
    trait("shopping bag", "购物袋", "bag|buying drawer|product drawer"),
    trait("search", "搜索", "search(?:able)?"),
    trait("footer", "页脚", "footer"),
  ],
};

type Described = Pick<ItemSummary, "title" | "description" | "tags">;
export type Traits = Record<TraitGroup, Trait[]>;

/** 「No letters」「without a backend」这类说的是没有什么,先去掉再认 */
const withoutNegations = (text: string) => text.replace(/\b(?:no|not|without|never)\b[^,.;:]*/gi, " ");

export function templateTraits({ title, description, tags }: Described): Traits {
  // 「品牌 · 说明」形式的标题只看说明,品牌名里的颜色不算
  const named = withoutNegations([title.split(" · ").slice(1).join(" "), ...tags].join(" ; "));
  // 这些说的是照片、字重、光线或局部的卡片,不是整体配色
  const palette = named.replace(/black-and-white (?:photos?|photography|\w+ photography)|light-weight|light \/ dark|dark (?:mode|on light|feature cards|cards|section|product section)|red new badges|cursor light|day-night light|ribbon of light|light ribbon/gi, " ");
  const everything = `${named} ; ${withoutNegations(description)}`;
  const find = (group: TraitGroup, text: string) => TRAITS[group].filter((t) => t.match.test(text));
  return { colour: find("colour", palette), type: find("type", everything), layout: find("layout", everything), motion: find("motion", everything), parts: find("parts", everything) };
}

export type TraitRow = { group: TraitGroup; labels: string[] };

/** 有内容的几组,名称按语言取 */
export function traitRows(item: Described, locale: Locale): TraitRow[] {
  const traits = templateTraits(item);
  return TRAIT_GROUPS.map((group) => ({ group, labels: traits[group].map((t) => t[locale]) })).filter((r) => r.labels.length > 0);
}

/** 一段话版本,给结构化数据和 llms-full.txt */
export function traitSummary(item: Described, locale: Locale) {
  const { design, about } = messages[locale];
  return traitRows(item, locale).map(({ group, labels }) => design.row(design.groups[group], about.join(labels))).join(locale === "zh" ? "" : " ");
}

/** 相关模板:同类型里,先看同分类,再看相同的特点有多少,一样多时新的在前。没有共同点的不凑数 */
export function relatedTemplates<T extends Described & Pick<ItemSummary, "id" | "scope" | "category" | "createdAt" | "publishedAt">>(item: Described & Pick<ItemSummary, "id" | "scope" | "category">, all: T[], limit = 4): T[] {
  const keys = (t: Described) => Object.values(templateTraits(t)).flat();
  const own = new Set(keys(item));
  return all
    .filter((other) => other.id !== item.id && other.scope === item.scope)
    .map((other) => ({ other, score: (other.category === item.category ? 100 : 0) + keys(other).filter((k) => own.has(k)).length }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || byNewest(a.other, b.other))
    .slice(0, limit)
    .map(({ other }) => other);
}
