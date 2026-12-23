import assert from "node:assert/strict";
import test from "node:test";
import { messages } from "./i18n.ts";
import { type Searchable, searchTemplates } from "./search.ts";

const item = (id: string, category: string, title: string, titleZh: string, more: Partial<Searchable> = {}): Searchable => ({
  id, title, titleZh, category, description: "", descriptionZh: "", scope: "site", kind: "html", tags: [], tagsZh: [], ...more,
});

const catalog = [
  item("sauce", "餐饮", "Hot Sauce Brand Page", "辣酱品牌单页"),
  item("spa", "医疗健康", "Beauty Spa Website in Apricot and Dark Coffee", "杏色深咖啡交替的美容 SPA 整站"),
  item("cafe", "餐饮", "Cold Brew Café Site", "冷萃咖啡馆官网"),
  item("bakery", "餐饮", "French Bakery Site", "法式面包店官网"),
  item("fashion", "电商", "Scroll-Orbit Fashion Landing", "滚动环绕时装落地页"),
  item("tryon", "Hero 首屏", "Spatial Try-On Hero", "空间试衣首屏", { scope: "section", descriptionZh: "服装试衣单屏首屏" }),
  item("candle", "电商", "Candle Shop", "香氛蜡烛商店"),
  item("studio", "作品集", "Design Studio for Creative Teams", "设计工作室官网"),
  item("bee", "教育", "3D Honeybee Landing", "3D 蜜蜂落地页", { tags: ["Parallax flowers"] }),
];
const search = (q: string, limit?: number) => searchTemplates(catalog, q, limit);
const ids = (q: string) => search(q).items.map((i) => i.id);

test("奶茶店 finds the café first, then other food templates, and not the coffee-coloured spa", () => {
  assert.deepEqual(ids("奶茶店"), ["cafe", "sauce", "bakery"]);
  assert.deepEqual(ids("奶茶"), ids("奶茶店"));
});

test("理发 finds the beauty salon site", () => {
  assert.deepEqual(ids("理发"), ["spa"]);
  assert.deepEqual(ids("理发店"), ["spa"]);
});

test("服装 lists the clothing shop before a hero section that mentions clothes", () => {
  assert.deepEqual(ids("服装"), ["fashion", "tryon"]);
  assert.deepEqual(ids("服装店"), ["fashion", "tryon"]);
});

test("coffee finds the café first and the coffee-coloured spa last", () => {
  assert.equal(ids("coffee")[0], "cafe");
  assert.equal(ids("coffee").at(-1), "spa");
  assert.deepEqual(ids("coffee shop"), ids("coffee"));
});

test("cafe matches café without the accent", () => {
  assert.equal(ids("cafe")[0], "cafe");
});

test("蛋糕, 超市 and 小店 all lead somewhere useful", () => {
  assert.equal(ids("蛋糕")[0], "bakery");
  assert.deepEqual(ids("小店"), ["candle", "fashion"]);
  assert.deepEqual(search("超市").suggestions, [{ scope: "site", category: "电商" }, { scope: "site", category: "餐饮" }]);
});

test("花店 has no template, so it suggests e-commerce instead of an unrelated page with flowers", () => {
  assert.deepEqual(search("花店"), { items: [], total: 0, mainCategory: undefined, suggestions: [{ scope: "site", category: "电商" }] });
});

test("an unknown word suggests common industries that have templates", () => {
  const { total, suggestions } = search("量子力学");
  assert.equal(total, 0);
  assert.deepEqual(suggestions.map((s) => s.category), ["电商", "餐饮", "教育", "作品集"]);
});

test("known English words match whole words, unknown ones match while still being typed", () => {
  assert.ok(!ids("tea").includes("studio"));
  assert.deepEqual(ids("honeyb"), ["bee"]);
});

test("category names match in both languages", () => {
  assert.deepEqual(ids("food & drink"), ["sauce", "cafe", "bakery"]);
  assert.deepEqual(ids("portfolio"), ["studio"]);
});

test("every word must match", () => {
  assert.deepEqual(ids("candle apricot"), []);
  assert.deepEqual(ids("beauty apricot"), ["spa"]);
});

test("total counts every match and mainCategory points at the category holding most of them", () => {
  const r = search("餐饮", 2);
  assert.equal(r.items.length, 2);
  assert.equal(r.total, 3);
  assert.deepEqual(r.mainCategory, { scope: "site", category: "餐饮" });
  assert.equal(search("餐饮").mainCategory, undefined);
  assert.equal(search("官网", 1).total, 3);
  assert.equal(search("landing", 1).mainCategory, undefined);
});

test("an empty query returns the latest templates and never claims there are more", () => {
  const r = search("  ", 3);
  assert.deepEqual(r.items.map((i) => i.id), ["sauce", "spa", "cafe"]);
  assert.equal(r.total, 3);
});

test("regex characters in a query are treated as text", () => {
  for (const q of ["tea(", "coffee[", "c++", "*"]) assert.doesNotThrow(() => search(q));
});

// 仿照线上的标题、简介、分类;新的在前。每个词都有「碰巧写到它、但类型不对」的干扰项
const FREE = "eb0afc7c2317";
const vault = [
  item("bead", "SaaS", "Braidline · Bead-Helix 3D Data-Sync SaaS Landing", "Braidline · 串珠数据同步 SaaS 落地页", { description: "Hero, pricing cards and a giant footer.", descriptionZh: "首屏、价格卡和巨型页脚。" }),
  item("spa", "医疗健康", "Solenne · Beauty Spa Website in Apricot and Dark Coffee", "Solenne · 杏色深咖啡美容 SPA 整站", { description: "Main hero, plain captions, footer with pricing.", descriptionZh: "页脚带价格和登录入口。" }),
  item("mail", "SaaS", "Quell · Dark AI Mail Client Landing", "Quell · 暗色 AI 邮件客户端落地页", { descriptionZh: "产品介绍、定价和页脚。" }),
  item("wine", "餐饮", "Fernglass · Natural Wine Club Site", "Fernglass · 自然酒俱乐部官网", { description: "Restaurant-style menu, free tasting, footer." }),
  item("grill", "餐饮", "Olivewood · Wood-fired Restaurant Homepage", "Olivewood · 柴火餐厅官网首页", { description: "Coffee and bread to finish." }),
  item(FREE, "餐饮", "Kumo · Sky-Blue Cold Brew Café Site", "Kumo · 蓝天冷萃咖啡馆官网"),
  item("security", "AI", "Lanternloop · Terminal AI Security Landing Page", "Lanternloop · 终端风 AI 安全落地页"),
  item("chat", "AI 对话", "Banana Burst · AI Chat Empty State", "Banana Burst · AI 对话空状态", { scope: "inner" }),
  item("board", "仪表盘", "Keel · Business Banking Dashboard", "Keel · 企业银行仪表盘", { scope: "inner" }),
  item("bank", "金融科技", "Keel · Business Banking Landing Page", "Keel · 企业银行账户落地页"),
  item("fashion", "电商", "Novu · Scroll-Orbit Fashion Landing", "Novu · 滚动环绕时装落地页"),
  item("candle", "电商", "Noon Ritual · Red & Cream Candle Shop", "Noon Ritual · 香氛蜡烛商店", { description: "Free shipping bar." }),
  item("tryon", "Hero 首屏", "VirtualFit · Spatial Try-On Hero", "VirtualFit · 空间试衣首屏", { scope: "section", descriptionZh: "服装试衣单屏首屏" }),
  item("phone", "页脚", "Panetto's · Extruded Phone Footer", "Panetto's · 立体电话页脚", { scope: "section", description: "Footer for a bakery." }),
  item("deck", "页脚", "Ohmfield · Hardware Deck Footer", "Ohmfield · 硬件面板页脚", { scope: "section" }),
  item("dial", "价格表", "Ohmfield · Rate Dial Pricing", "Ohmfield · 旋钮报价价格表", { scope: "section" }),
  item("folio", "作品集", "Jack · Dark 3D Creator Portfolio", "Jack · 暗色 3D 创作者作品集"),
  item("bee", "教育", "Melli · 3D Honeybee Landing", "Melli · 3D 蜜蜂落地页", { tags: ["Parallax flowers"] }),
];
const inVault = (q: string) => searchTemplates(vault, q);

/** 查询 → 前几名依次该是什么类型(大类/分类) */
const LEADING: [query: string, ...types: string[]][] = [
  ["产品官网", "site/SaaS", "site/SaaS", "site/AI"],
  ["产品 官网", "site/SaaS", "site/SaaS", "site/AI"],
  ["企业官网", "site/SaaS", "site/SaaS", "site/金融科技", "site/AI"],
  ["定价", "section/价格表"],
  ["开发者工具", "site/SaaS", "site/SaaS", "site/AI"],
  ["创业", "site/SaaS"],
  ["sass", "site/SaaS", "site/SaaS"],
  ["portfoilo", "site/作品集"],
  ["coffee", "site/餐饮", "site/餐饮"],
  ["coffee shop", "site/餐饮", "site/餐饮"],
  ["cafe", "site/餐饮"],
  ["restaurant", "site/餐饮", "site/餐饮", "site/餐饮"],
  ["bakery", "site/餐饮", "site/餐饮", "site/餐饮", "section/页脚"],
  ["页脚", "section/页脚", "section/页脚"],
  ["footer", "section/页脚", "section/页脚"],
  ["AI", "site/AI", "inner/AI 对话"],
  ["奶茶店", "site/餐饮", "site/餐饮", "site/餐饮"],
  ["服装", "site/电商", "section/Hero 首屏"],
  ["电商", "site/电商", "site/电商"],
  ["仪表盘", "inner/仪表盘"],
];
for (const [query, ...types] of LEADING) {
  test(`${query} leads with the type it names`, () => {
    assert.deepEqual(inVault(query).items.slice(0, types.length).map((i) => `${i.scope}/${i.category}`), types);
  });
}

test("the best single template comes first", () => {
  for (const [query, id] of [["coffee", FREE], ["coffee shop", FREE], ["cafe", FREE], ["奶茶店", FREE], ["cofee", FREE], ["restaurant", "grill"], ["AI", "security"]]) {
    assert.equal(inVault(query).items[0].id, id, query);
  }
});

test("免费 and free return only the free sample, not templates whose text says free", () => {
  for (const query of ["免费", "free", "免费网站模板", "free coffee template"]) assert.deepEqual(inVault(query).items.map((i) => i.id), [FREE], query);
});

test("花店 has no template and suggests e-commerce", () => {
  assert.equal(inVault("花店").total, 0);
  assert.deepEqual(inVault("花店").suggestions, [{ scope: "site", category: "电商" }]);
});

test("AI does not match English words that merely contain ai", () => {
  assert.ok(!inVault("ai").items.some((i) => i.id === "spa"));
});

test("Chinese written without spaces is split, and extra words only refine the order", () => {
  assert.deepEqual(inVault("粉色奶茶店官网").items, inVault("奶茶店").items);
  assert.equal(inVault("硬件页脚").items[0].id, "deck");
  assert.deepEqual(inVault("蜜蜂滚动").items, []);
  assert.deepEqual(inVault("时装环绕").items.map((i) => i.id), ["fashion"]);
});

test("a short real word is not corrected into another word", () => {
  assert.deepEqual(inVault("mail").items.map((i) => i.id), ["mail"]);
});

test("no result: unknown words also get SaaS and AI, known words get their own categories in any scope", () => {
  const categories = (q: string) => inVault(q).suggestions.map((s) => s.category);
  assert.ok(categories("量子力学").includes("SaaS") && categories("量子力学").includes("AI"));
  assert.deepEqual(inVault("香水仪表盘").suggestions, [{ scope: "site", category: "电商" }, { scope: "inner", category: "仪表盘" }]);
});

test("a long unknown query stays fast", () => {
  const start = performance.now();
  inVault("滚动环绕时装落地页".repeat(11));
  assert.ok(performance.now() - start < 500);
});

test("a limit of Infinity returns every match", () => {
  const r = searchTemplates(vault, "页脚", Infinity);
  assert.equal(r.items.length, r.total);
});

// ── 行业 + 区块 ──

const withoutBakeryFooter = vault.filter((i) => i.id !== "phone");

test("咖啡店价格表 has no exact match: other pricing tables, then food sites with the café first, marked as a near miss", () => {
  for (const query of ["咖啡店价格表", "咖啡店 价格表", "coffee shop pricing", "餐饮价格表", "餐饮的价格表", "food & drink pricing"]) {
    const r = inVault(query);
    assert.deepEqual(r.nearMiss, { section: "价格表", industry: "餐饮", lists: "both" }, query);
    assert.equal(r.items[0].id, "dial", query);
    assert.deepEqual(r.items.slice(1).map((i) => i.id).sort(), [FREE, "grill", "wine"].sort(), query);
    assert.deepEqual([r.total, r.suggestions], [4, []], query);
  }
  assert.equal(inVault("咖啡店价格表").items[1].id, FREE);
});

test("餐厅页脚: a restaurant site that merely mentions its footer is not an exact match", () => {
  const r = searchTemplates(withoutBakeryFooter, "餐厅页脚");
  assert.deepEqual(r.nearMiss, { section: "页脚", industry: "餐饮", lists: "both" });
  assert.deepEqual(r.items.map((i) => i.id), ["deck", "grill", "wine", FREE]);
});

test("餐厅页脚 with a bakery footer in the library is an exact match and comes first without a note", () => {
  const tagged = vault.map((i) => (i.id === "phone" ? { ...i, description: "", tags: ["Bakery"] } : i));
  for (const query of ["餐厅页脚", "restaurant footer", "bakery footer", "餐饮页脚"]) {
    const r = searchTemplates(tagged, query);
    assert.equal(r.nearMiss, undefined, query);
    assert.equal(r.items[0].id, "phone", query);
    assert.ok(!r.items.some((i) => i.id === "deck"), query);
  }
});

test("服装首屏 matches the try-on hero on both counts and has no note", () => {
  const r = inVault("服装首屏");
  assert.equal(r.nearMiss, undefined);
  assert.deepEqual(r.items.map((i) => i.id), ["tryon"]);
});

test("a stray word in a section's description does not make it about an industry", () => {
  const hero = item("fish", "Hero 首屏", "Pixel Shark Hero", "像素鲨鱼首屏", { scope: "section", description: "Fish schools swim past a row of payment tiles." });
  for (const query of ["教育首屏", "金融科技首屏"]) assert.ok(searchTemplates([...vault, hero], query).nearMiss, query);
});

test("one kind of thing alone is never a near miss", () => {
  for (const query of ["价格表", "咖啡店", "餐饮", "AI", "硬件页脚", "免费页脚", "", "量子力学"]) assert.equal(inVault(query).nearMiss, undefined, query);
});

test("in a near miss every other word still has to match", () => {
  const r = inVault("free coffee pricing");
  assert.deepEqual(r.items.map((i) => i.id), [FREE]);
  assert.deepEqual(r.nearMiss, { section: "价格表", industry: "餐饮", lists: "site" });
  assert.equal(inVault("quantum coffee pricing").total, 0);
  assert.equal(inVault("quantum coffee pricing").nearMiss, undefined);
});

test("a near miss names only the lists it has", () => {
  assert.deepEqual(inVault("旅行页脚").nearMiss, { section: "页脚", industry: "旅行", lists: "section" });
  assert.deepEqual(inVault("餐厅FAQ").nearMiss, { section: "FAQ", industry: "餐饮", lists: "site" });
});

test("a near miss that is cut short counts everything and links to the category that was cut", () => {
  const cut = (limit: number) => searchTemplates(withoutBakeryFooter.concat(vault.filter((i) => i.id === "phone").map((i) => ({ ...i, id: "plain", description: "" }))), "餐厅页脚", limit);
  assert.deepEqual([cut(1).items.length, cut(1).total], [1, 5]);
  assert.deepEqual(cut(1).mainCategory, { scope: "section", category: "页脚" });
  assert.deepEqual(cut(2).mainCategory, { scope: "site", category: "餐饮" });
  assert.equal(cut(2).nearMiss?.lists, "both");
  const all = cut(Infinity);
  assert.deepEqual([all.items.length, all.mainCategory, all.nearMiss?.lists], [5, undefined, "both"]);
});

test("the note says in both languages that nothing fits exactly, and what is listed instead", () => {
  const note = inVault("咖啡店价格表").nearMiss!;
  assert.equal(messages.zh.search.nearMiss(note), "还没有「餐饮」类的「价格表」。下面不是完全匹配：先列其他「价格表」，再列「餐饮」类的整站。");
  assert.equal(
    messages.en.search.nearMiss(note),
    "No “Pricing” section for “Food & drink” yet. These aren't exact matches: other “Pricing” sections first, then “Food & drink” sites.",
  );
  assert.equal(messages.zh.search.nearMiss({ ...note, lists: "section" }), "还没有「餐饮」类的「价格表」。下面不是完全匹配，是其他「价格表」。");
  assert.equal(messages.en.search.nearMiss({ ...note, lists: "section" }), "No “Pricing” section for “Food & drink” yet. These aren't exact matches, just other “Pricing” sections.");
  assert.equal(messages.zh.search.nearMiss({ ...note, lists: "site" }), "还没有「餐饮」类的「价格表」。下面不是完全匹配，是「餐饮」类的整站。");
  assert.equal(messages.en.search.nearMiss({ ...note, lists: "site" }), "No “Pricing” section for “Food & drink” yet. These aren't exact matches, just “Food & drink” sites.");
});
