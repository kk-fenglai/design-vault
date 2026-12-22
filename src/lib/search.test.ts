import assert from "node:assert/strict";
import test from "node:test";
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

test("服装 lists the direct match before the synonym match", () => {
  assert.deepEqual(ids("服装"), ["tryon", "fashion"]);
  assert.deepEqual(ids("服装店"), ["tryon", "fashion"]);
});

test("coffee reaches the café, after the title that literally says coffee", () => {
  assert.deepEqual(ids("coffee").slice(0, 2), ["spa", "cafe"]);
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
