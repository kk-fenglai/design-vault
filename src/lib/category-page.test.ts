import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import test, { beforeEach } from "node:test";
import { fileURLToPath } from "node:url";
import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import { categoryFacts, categoryGuide, firstSentence } from "./category-guide.ts";
import { categoryFromSlug, categoryPagePath, indexedCategories } from "./category-slugs.ts";
import { type Locale, messages } from "./i18n.ts";
import { type ItemSummary, type Scope, SCOPE_CATEGORIES, SCOPES } from "./types.ts";

// 分类页给搜索引擎和访客看的东西。渲染真的页面,只换掉登录、数据库和 next 的请求上下文
const world = { locale: "en" as Locale, urlLang: null as Locale | null, items: [] as ItemSummary[] };
(globalThis as Record<string, unknown>).__category = world;

const STUBS: Record<string, string> = {
  "next/headers": `export const headers = async () => new Headers(globalThis.__category.urlLang ? { "x-lang": globalThis.__category.urlLang } : {});`,
  "next/link": `import { createElement } from "react"; export default ({ href, children, className }) => createElement("a", { href, className }, children);`,
  "next/navigation": `export const useRouter = () => ({}); export const useSearchParams = () => new URLSearchParams(); export const notFound = () => { throw new Error("notFound"); };`,
  store: `export const listItems = async ({ scope } = {}) => globalThis.__category.items.filter((i) => !scope || i.scope === scope);
    export const getItem = async () => null;`,
  locale: `export const getLocale = async () => globalThis.__category.locale; export const getMessages = async () => (await import("${new URL("./i18n.ts", import.meta.url).href}")).messages[globalThis.__category.locale];`,
};
const SRC = new URL("../", import.meta.url);
registerHooks({
  resolve(specifier, context, next) {
    const inLib = context.parentURL?.startsWith(new URL("lib/", SRC).href);
    const name = specifier.replace(inLib ? /^(@\/lib|\.)\// : /^@\/lib\//, "");
    if (STUBS[name] && context.parentURL?.startsWith(SRC.href)) return { url: `stub:${name}`, format: "module", shortCircuit: true };
    if (context.parentURL?.startsWith(SRC.href) && /^(@\/|\.)/.test(specifier) && !/\.ts$/.test(specifier)) {
      for (const ext of [".ts", ".tsx"]) {
        const url = specifier.startsWith("@/") ? new URL(specifier.slice(2) + ext, SRC) : new URL(specifier + ext, context.parentURL);
        if (existsSync(url)) return next(url.href, context);
      }
    }
    if (context.parentURL?.startsWith("stub:")) return next(specifier, { ...context, parentURL: import.meta.url });
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url.startsWith("stub:")) return { format: "module", source: STUBS[url.slice(5)], shortCircuit: true };
    if (!url.startsWith(SRC.href)) return next(url, context);
    const { outputText } = ts.transpileModule(readFileSync(fileURLToPath(url), "utf8"), { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX } });
    return { format: "module", source: outputText, shortCircuit: true };
  },
});

const load = (path: string) => import(new URL(path.split("/").map(encodeURIComponent).join("/"), SRC).href);
const { LocaleProvider } = await load("components/locale.tsx");
const { ViewerProvider } = await load("components/viewer.tsx");
type Route = { default: (p: { params: Promise<{ category: string }> }) => ReactElement<{ scope: Scope }>; generateMetadata: (p: { params: Promise<{ category: string }> }) => Promise<Record<string, any>> };
const ROUTES: Record<Scope, Route> = {
  site: await load("app/(site)/sites/[category]/page.tsx"),
  section: await load("app/(site)/sections/[category]/page.tsx"),
  inner: await load("app/(site)/inner/[category]/page.tsx"),
};
const { CategoryPage } = await load("app/(site)/category-page.tsx");
const { ScopePage } = await load("app/(site)/scope-page.tsx");
const sitemap = (await load("app/sitemap.ts")).default as () => Promise<{ url: string; alternates: { languages: Record<string, string> } }[]>;
const { llmsTxt } = await load("lib/llms.ts");

process.env.SITE_URL = "https://site.example";
const LOCKED = "LOCKED PROMPT TEXT";
const item = (n: number, scope: Scope, category: string, over: Partial<ItemSummary> = {}): ItemSummary => ({
  id: `${scope}${SCOPE_CATEGORIES[scope].indexOf(category)}x${n}`, title: `Title ${n}`, titleZh: `标题 ${n}`, description: `First line ${n}. Second line.`, descriptionZh: `第一句 ${n}。第二句。`,
  tags: ["Dark", "Bilingual EN/ZH"], tagsZh: ["暗色", "中英双语"], scope, category, kind: "html", entry: "index.html", cover: "cover.webp", coverType: "image",
  status: "published", featured: false, views: 0, createdAt: "2026-12-01T00:00:00.000Z", hasPrompt: true, hasSource: true, excerpt: LOCKED, ...over,
});
const many = (n: number, scope: Scope, category: string) => Array.from({ length: n }, (_, i) => item(i, scope, category));
const wrap = (el: ReactElement) => renderToStaticMarkup(createElement(LocaleProvider, { locale: world.locale }, createElement(ViewerProvider, { value: null }, el)));
const params = (category: string) => ({ params: Promise.resolve({ category }) });
const page = async (scope: Scope, slug: string) => {
  assert.equal(ROUTES[scope].default(params(slug)).props.scope, scope);
  return wrap(await CategoryPage({ scope, ...params(slug) }));
};
const hrefs = (html: string) => new Set([...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]));

beforeEach(() => Object.assign(world, { locale: "en", urlLang: null, items: [...many(30, "site", "房地产"), ...many(2, "site", "游戏"), ...many(3, "inner", "仪表盘")] }));

test("every category has its own address and its own bilingual text", () => {
  const paths = new Set<string>();
  for (const scope of SCOPES) {
    for (const category of SCOPE_CATEGORIES[scope]) {
      const path = categoryPagePath({ scope, category });
      assert.match(path, /^\/(sites|sections|inner)\/[a-z0-9]+(-[a-z0-9]+)*$/);
      assert.deepEqual(categoryFromSlug(scope, path.split("/")[2]), { scope, category });
      paths.add(path);
    }
  }
  const all = SCOPES.flatMap((scope) => SCOPE_CATEGORIES[scope].map((category) => ({ scope, category })));
  assert.equal(paths.size, all.length);
  for (const locale of ["zh", "en"] as const) {
    for (const key of ["title", "lead", "fit", "choose"] as const) assert.equal(new Set(all.map((ref) => categoryGuide(ref, locale)[key])).size, all.length, `${locale} ${key}`);
  }
  assert.equal(categoryPagePath({ scope: "site", category: "房地产" }), "/sites/real-estate");
});

test("a category page links to every template in it, and to no template outside it", async () => {
  for (const locale of ["en", "zh"] as const) {
    world.locale = locale;
    const html = await page("site", "real-estate");
    const templates = [...hrefs(html)].filter((h) => h.startsWith("/t/"));
    assert.deepEqual(templates.sort(), many(30, "site", "房地产").map((i) => `/t/${i.id}`).sort());
    const guide = categoryGuide({ scope: "site", category: "房地产" }, locale);
    for (const text of [guide.title, guide.lead, guide.fit, guide.choose, locale === "zh" ? "第一句 7。" : "First line 7."]) assert.ok(html.includes(text), text);
    assert.ok(hrefs(html).has("/sites") && hrefs(html).has("/sites/gaming") && !hrefs(html).has("/sites/ai"));
  }
});

test("locked text never reaches a category page, even for a template with no cover", async () => {
  world.items = many(3, "site", "房地产").map((i) => ({ ...i, cover: undefined, entry: undefined }));
  const element = await CategoryPage({ scope: "site", ...params("real-estate") });
  assert.ok(!JSON.stringify(element).includes(LOCKED) && !wrap(element).includes(LOCKED));
});

test("metadata has its own title and canonical, both languages, and noindex only under three templates", async () => {
  const meta = await ROUTES.site.generateMetadata(params("real-estate"));
  assert.equal(meta.title, "Real estate website templates");
  assert.equal(meta.alternates.canonical, "/sites/real-estate");
  assert.deepEqual(meta.alternates.languages, { en: "/sites/real-estate", "zh-CN": "/sites/real-estate?lang=zh", "x-default": "/sites/real-estate" });
  assert.equal(meta.robots, undefined);
  Object.assign(world, { locale: "zh", urlLang: "zh" });
  const zh = await ROUTES.site.generateMetadata(params("real-estate"));
  assert.deepEqual([zh.title, zh.alternates.canonical], ["房地产网站模板", "/sites/real-estate?lang=zh"]);
  assert.deepEqual((await ROUTES.site.generateMetadata(params("gaming"))).robots, { index: false, follow: true });
  world.items.push(item(9, "site", "游戏"));
  assert.equal((await ROUTES.site.generateMetadata(params("gaming"))).robots, undefined);
});

test("structured data lists the templates and the path back to the home page", async () => {
  const html = await page("inner", "dashboard");
  const ld = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));
  const list = ld.find((d) => d["@type"] === "CollectionPage");
  assert.equal(list.url, "https://site.example/inner/dashboard");
  assert.equal(list.mainEntity.numberOfItems, 3);
  assert.deepEqual(ld.find((d) => d["@type"] === "BreadcrumbList").itemListElement.map((e: { item: string }) => e.item), ["https://site.example/", "https://site.example/inner", "https://site.example/inner/dashboard"]);
});

test("an unknown category is a 404, an empty one opens without being indexed", async () => {
  await assert.rejects(page("site", "nope"), /notFound/);
  await assert.rejects(page("site", "pricing"), /notFound/);
  assert.deepEqual(await ROUTES.site.generateMetadata(params("nope")), {});
  assert.ok((await page("site", "ai")).includes(messages.en.gallery.empty));
  assert.deepEqual((await ROUTES.site.generateMetadata(params("ai"))).robots, { index: false, follow: true });
});

test("sitemap and llms.txt list a category once it has three templates", async () => {
  const read = async () => ({ map: await sitemap(), llms: (await llmsTxt()) as string });
  let { map, llms } = await read();
  const entry = map.find((e) => e.url === "https://site.example/sites/real-estate");
  assert.equal(entry?.alternates.languages["zh-CN"], "https://site.example/sites/real-estate?lang=zh");
  assert.ok(llms.includes("https://site.example/sites/real-estate") && llms.includes("https://site.example/inner/dashboard"));
  assert.ok(!map.some((e) => e.url.endsWith("/sites/gaming")) && !llms.includes("/sites/gaming"));
  assert.ok(!map.some((e) => e.url.endsWith("/sites/ai")));
  world.items.push(item(9, "site", "游戏"));
  ({ map, llms } = await read());
  assert.ok(map.some((e) => e.url.endsWith("/sites/gaming")) && llms.includes("/sites/gaming"));
  assert.deepEqual(indexedCategories(world.items).map((c) => c.category), ["房地产", "游戏", "仪表盘"]);
});

test("the category filter on a list page is made of links to the category pages", async () => {
  const html = wrap(await ScopePage({ scope: "site" }));
  for (const category of SCOPE_CATEGORIES.site) assert.ok(hrefs(html).has(categoryPagePath({ scope: "site", category })), category);
});

test("facts are counted from the templates, leaving out tags that say nothing about the category", () => {
  const items = [
    item(1, "section", "页脚", { tags: ["Footer", "Dark", "Bilingual EN/ZH"], createdAt: "2026-12-05T00:00:00.000Z" }),
    item(2, "section", "页脚", { tags: ["footer", "dark", "Yellow"], hasSource: false }),
  ];
  assert.deepEqual(categoryFacts(items, "en"), { count: 2, withPrompt: 2, withSource: 1, newest: "2026-12-05", traits: [{ label: "Dark", count: 2 }] });
  assert.deepEqual(categoryFacts([], "en"), { count: 0, withPrompt: 0, withSource: 0, newest: undefined, traits: [] });
});

test("the list shows the first sentence of a description, without cutting decimals", () => {
  assert.equal(firstSentence("Uses a 1.5px line, e.g. here. Then more."), "Uses a 1.5px line, e.g. here.");
  assert.equal(firstSentence("第一句，有逗号。第二句。"), "第一句，有逗号。");
  assert.equal(firstSentence("No full stop"), "No full stop");
  assert.equal(firstSentence(""), "");
});
