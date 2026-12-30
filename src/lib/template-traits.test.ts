import assert from "node:assert/strict";
import test from "node:test";
import { relatedTemplates, templateTraits, traitRows, traitSummary } from "./template-traits.ts";

const item = (over: Partial<Parameters<typeof templateTraits>[0]> = {}) => ({ title: "Brand", description: "", tags: [] as string[], ...over });
const labels = (over: Parameters<typeof item>[0]) => traitRows(item(over), "en").flatMap((r) => r.labels);

test("features are read from the public title, summary and tags, in both languages", () => {
  const kiln = item({ title: "Kiln · Cream Pottery Shop", description: "A serif wordmark, a sticky product grid and an FAQ. Photos drift with scroll parallax.", tags: ["Bento grid", "Bilingual EN/ZH"] });
  assert.deepEqual(traitRows(kiln, "en"), [
    { group: "colour", labels: ["cream"] },
    { group: "type", labels: ["serif type"] },
    { group: "layout", labels: ["card grid", "bento grid"] },
    { group: "motion", labels: ["sticky sections", "parallax"] },
    { group: "parts", labels: ["product cards", "FAQ"] },
  ]);
  assert.deepEqual(traitRows(kiln, "zh").map((r) => r.labels.length), [1, 1, 2, 2, 2]);
  assert.equal(traitSummary(kiln, "zh").slice(0, 6), "配色:米白。");
});

test("words that only look like a feature are not counted", () => {
  const cases: [Parameters<typeof item>[0], string][] = [
    [{ title: "Red Barn · Portfolio" }, "red"],
    [{ description: "The button turns orange on hover." }, "orange"],
    [{ tags: ["Black-and-white photos"] }, "black and white"],
    [{ tags: ["Dark feature cards"] }, "dark background"],
    [{ tags: ["Large sans-serif headline"] }, "serif type"],
    [{ description: "Strictly flat, with no parallax or video." }, "parallax"],
    [{ tags: ["Slider calculator"] }, "carousel or slider"],
    [{ tags: ["Pixel mosaic"] }, "masonry or staggered grid"],
  ];
  for (const [over, label] of cases) assert.ok(!labels(over).includes(label), label);
});

test("a template that says nothing about its look gets no rows and no summary", () => {
  assert.deepEqual(traitRows(item({ title: "chatgpt" }), "en"), []);
  assert.equal(traitSummary(item({ title: "chatgpt" }), "en"), "");
});

test("related templates share the type, prefer the same category, then shared features, then the newest", () => {
  const t = (id: string, category: string, tags: string[], over = {}) => ({ ...item({ tags }), id, scope: "site" as const, category, createdAt: "2026-12-01T00:00:00.000Z", publishedAt: undefined, ...over });
  const own = t("own", "餐饮", ["Dark", "Parallax"]);
  const all = [
    own,
    t("unlike", "教育", ["Yellow"]),
    t("shared", "教育", ["Dark", "Parallax"]),
    t("section", "餐饮", ["Dark", "Parallax"], { scope: "section" }),
    t("same-old", "餐饮", []),
    t("same-new", "餐饮", [], { publishedAt: "2026-12-05T00:00:00.000Z" }),
    t("same-alike", "餐饮", ["Dark"]),
  ];
  assert.deepEqual(relatedTemplates(own, all).map((i) => i.id), ["same-alike", "same-new", "same-old", "shared"]);
  assert.equal(relatedTemplates(own, all, 2).length, 2);
});
