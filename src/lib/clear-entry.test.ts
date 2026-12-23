import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import test, { beforeEach } from "node:test";
import { fileURLToPath } from "node:url";
import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import { modelNote } from "./handoff.ts";
import { type Locale, messages } from "./i18n.ts";
import { freeItemIds, licenseException, licenseExceptions, siteConfig } from "./site-config.ts";

// 访客点进去之前就要知道代价:锁、免费样板入口、教程第一步、预览尺寸。渲染真的页面和组件,只换掉登录、数据库和 next 的请求上下文
const SAMPLE = freeItemIds[0];
const OTHER = "aaaaaaaaaaaa";
const RESTRICTED = Object.keys(licenseExceptions)[0];
const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 Version/26.0 Mobile/15E148 Safari/604.1";
type SiteUser = { isAdmin: boolean; unlockedAll: boolean; freeItemId: string | null };
const world = { locale: "en" as Locale, user: null as SiteUser | null, items: [] as { id: string }[], headers: {} as Record<string, string>, listed: 0 };
(globalThis as Record<string, unknown>).__clear = world;

const STUBS: Record<string, string> = {
  "next/headers": `export const headers = async () => new Headers(globalThis.__clear.headers); export const cookies = async () => ({ get: () => undefined });`,
  "next/link": `import { createElement } from "react"; export default ({ href, children, className }) => createElement("a", { href, className }, children);`,
  "next/navigation": `export const useRouter = () => ({}); export const usePathname = () => "/"; export const useSearchParams = () => new URLSearchParams();
    export const notFound = () => { throw new Error("notFound"); };`,
  "@vercel/analytics": `export const track = () => {};`,
  auth: `export { canAccess } from "${new URL("./item-access.ts", import.meta.url).href}";
    export const currentUser = async () => globalThis.__clear.user; export const isAdmin = async () => false;`,
  store: `const w = globalThis.__clear;
    export const listItems = async () => (w.listed++, w.items);
    export const getItem = async (id) => w.items.find((i) => i.id === id) ?? null;
    export const itemStatus = async (id) => (w.items.some((i) => i.id === id) ? "published" : null);
    export const publishedIds = async (ids) => new Set(ids.filter((id) => w.items.some((i) => i.id === id)));`,
  locale: `export const getLocale = async () => globalThis.__clear.locale;`,
};
const SRC = new URL("../", import.meta.url);
registerHooks({
  resolve(specifier, context, next) {
    const name = specifier.replace(/^@\/lib\//, "");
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
const { ItemCard } = await load("components/item-card.tsx");
const { TemplatePreview } = await load("components/template-preview.tsx");
const { isPhone } = await load("lib/device.ts");
const ExplorePage = (await load("app/(site)/explore/page.tsx")).default as () => Promise<ReactElement>;
const TemplatePage = (await load("app/(site)/t/[id]/page.tsx")).default as (props: { params: Promise<{ id: string }> }) => Promise<ReactElement>;

const locales: Locale[] = ["zh", "en"];
const item = (id: string) => ({
  id, title: `Title ${id}`, titleZh: `标题 ${id}`, description: "", tags: [], scope: "site", category: "餐饮", kind: "html", entry: "index.html", cover: "cover.webp", coverType: "image",
  status: "published", featured: false, views: 0, createdAt: "2026-12-01T00:00:00.000Z", prompt: "p", source: { code: "s", lang: "tsx" }, hasPrompt: true, hasSource: true,
});
const member = (over: Partial<SiteUser> = {}): SiteUser => ({ isAdmin: false, unlockedAll: false, freeItemId: null, ...over });
const render = (el: ReactElement, locale: Locale) =>
  renderToStaticMarkup(createElement(LocaleProvider, { locale }, createElement(ViewerProvider, { value: world.user }, el)))
    .replaceAll("&#x27;", "'").replaceAll("&quot;", '"').replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");

beforeEach(() => Object.assign(world, { locale: "en", user: null, items: [item(SAMPLE), item(OTHER)], headers: {}, listed: 0 }));

async function page(kind: "explore" | string, locale: Locale) {
  world.locale = locale;
  return render(await (kind === "explore" ? ExplorePage() : TemplatePage({ params: Promise.resolve({ id: kind }) })), locale);
}

test("a card shows a lock exactly when this visitor cannot open the template", () => {
  const cases: [string, SiteUser | null, string, boolean][] = [
    ["guest", null, OTHER, true],
    ["guest on the sample", null, SAMPLE, false],
    ["member with an unused unlock", member(), OTHER, true],
    ["member who unlocked this one", member({ freeItemId: OTHER }), OTHER, false],
    ["member who unlocked another one", member({ freeItemId: "bbbbbbbbbbbb" }), OTHER, true],
    ["member who unlocked everything", member({ unlockedAll: true }), OTHER, false],
  ];
  for (const locale of locales) {
    const t = messages[locale];
    for (const [who, user, id, locked] of cases) {
      world.user = user;
      const html = render(createElement(ItemCard, { item: item(id), index: 0 }), locale);
      assert.equal(html.includes(t.card.locked), locked, `${locale} ${who}`);
      assert.equal(html.includes(t.freeSample), id === SAMPLE, `${locale} ${who}`);
    }
  }
});

test("a card shows the usage restriction of any template with a license exception", () => {
  for (const locale of locales) {
    const text = licenseException(RESTRICTED)!.restriction[locale];
    assert.ok(render(createElement(ItemCard, { item: item(RESTRICTED), index: 0 }), locale).includes(text), locale);
    assert.ok(!render(createElement(ItemCard, { item: item(OTHER), index: 0 }), locale).includes(text), locale);
  }
});

test("Explore states the unlock rule and links to the free sample above the template types", async () => {
  for (const locale of locales) {
    const t = messages[locale].explore;
    const html = await page("explore", locale);
    const top = html.slice(html.indexOf("<header"), html.indexOf("</header>"));
    assert.ok(top.includes(t.unlockRule) && top.includes(`href="/t/${SAMPLE}"`), locale);
    assert.ok(top.includes(t.trySample(locale === "zh" ? `标题 ${SAMPLE}` : `Title ${SAMPLE}`)), locale);
  }
  assert.equal(world.listed, locales.length, "one list query per page, however many cards");
});

test("the free sample links disappear everywhere once the sample is withdrawn", async () => {
  world.items = [item(OTHER)];
  for (const locale of locales) {
    assert.ok(!(await page("explore", locale)).includes(`/t/${SAMPLE}`), locale);
    assert.ok(!(await page(OTHER, locale)).includes(`/t/${SAMPLE}`), locale);
  }
});

test("someone who unlocked everything sees no rule, no sample link and no locks on Explore", async () => {
  world.user = member({ unlockedAll: true });
  const t = messages.en;
  const html = await page("explore", "en");
  assert.ok(!html.includes(t.explore.unlockRule) && !html.includes(t.card.locked));
});

test("the go-live steps start with unlocking only while the template is locked", async () => {
  for (const locale of locales) {
    const a = messages[locale].about;
    world.user = null;
    const locked = await page(OTHER, locale);
    assert.ok(locked.indexOf(a.goLiveUnlock) > 0 && locked.indexOf(a.goLiveUnlock) < locked.indexOf(a.goLiveDirect[0]), locale);
    assert.ok(locked.includes(a.goLiveSample), locale);
    world.user = member({ freeItemId: OTHER });
    const open = await page(OTHER, locale);
    assert.ok(open.includes(a.goLiveDirect[0]) && !open.includes(a.goLiveUnlock) && !open.includes(a.goLiveSample), locale);
    world.user = null;
    assert.ok(!(await page(SAMPLE, locale)).includes(a.goLiveUnlock), locale);
  }
});

test("the unlock step and the paste tip name controls that exist on the page", () => {
  for (const locale of locales) {
    const t = messages[locale];
    assert.ok(t.about.goLiveUnlock.includes(t.unlock.title) && t.about.goLiveUnlock.includes(t.handoff.title), locale);
    const help = t.about.goLiveHelp.map((h) => h.a).join("\n");
    assert.ok(help.includes(t.detail.copyPrompt) && help.includes(t.detail.tabPrompt), locale);
  }
});

test("the go-live help covers forms, bad results, long content and phones in both languages", async () => {
  const facts = ['data-netlify="true"', "Enable form detection", "Submission notifications", "index.html"];
  for (const locale of locales) {
    const { goLiveHelp } = messages[locale].about;
    const html = await page(OTHER, locale);
    for (const { q, a } of goLiveHelp) assert.ok(html.includes(q) && html.includes(a), q);
    for (const fact of facts) assert.ok(goLiveHelp.some((h) => h.a.includes(fact)), `${locale}: ${fact}`);
  }
});

const KINDS = ["html", "site", "media", "snippet"] as const;
const filesOf = { html: "index-1.html", site: "source-1.zip", media: "media-1.png", snippet: undefined };
const onSample = (kind: (typeof KINDS)[number]) => {
  world.items = [{ ...item(SAMPLE), kind, file: filesOf[kind] } as { id: string }];
};

test("templates with a single HTML file teach editing it first, others never mention downloading one", async () => {
  for (const locale of locales) {
    const a = messages[locale].about;
    for (const kind of KINDS) {
      onSample(kind);
      const html = await page(SAMPLE, locale);
      const at = (text: string) => html.indexOf(text);
      const label = `${locale} ${kind}`;
      if (kind === "html") {
        const order = [a.goLiveIntroHtml, ...a.goLiveDirect, ...a.goLivePublish, a.goLiveRebuildTitle, ...a.goLiveBuild].map(at);
        assert.ok(order.every((pos, i) => pos > (order[i - 1] ?? 0)), `${label}: ${order}`);
        for (const { q } of a.goLiveHelpHtml) assert.ok(at(q) > 0, `${label}: ${q}`);
      } else {
        const order = [a.goLiveIntro, ...a.goLiveBuild, ...a.goLivePublish].map(at);
        assert.ok(order.every((pos, i) => pos > (order[i - 1] ?? 0)), `${label}: ${order}`);
        for (const text of [a.goLiveIntroHtml, ...a.goLiveDirect, a.goLiveRebuildTitle, ...a.goLiveHelpHtml.map((h) => h.q)]) assert.equal(at(text), -1, `${label}: ${text}`);
      }
    }
  }
});

test("each question starts collapsed with its answer in the page, and the steps and Netlify limits stay visible", async () => {
  for (const locale of locales) {
    const a = messages[locale].about;
    onSample("html");
    const html = await page(SAMPLE, locale);
    const blocks = html.match(/<details[^>]*>.*?<\/details>/gs) ?? [];
    const questions = [...a.goLiveHelpHtml, ...a.goLiveHelp];
    assert.equal(blocks.length, questions.length, locale);
    questions.forEach(({ q, a: answer }, i) => {
      assert.doesNotMatch(blocks[i], /^<details[^>]*\sopen/, q);
      assert.ok(blocks[i].slice(0, blocks[i].indexOf("</summary>")).includes(q), q);
      assert.ok(blocks[i].slice(blocks[i].indexOf("</summary>")).includes(answer), q);
    });
    const visible = blocks.reduce((rest, block) => rest.replace(block, () => ""), html);
    for (const text of [...a.goLiveDirect, ...a.goLivePublish, a.goLiveRebuildTitle, ...a.goLiveBuild, a.goLiveNote]) assert.ok(visible.includes(text), `${locale}: ${text}`);
  }
});

test("the how-to steps offer the HTML file before the AI rebuild only when there is one", async () => {
  const download = { zh: "下载做好的 HTML 文件", en: /download the finished HTML file/i };
  const rebuild = { zh: "交给 AI 构建", en: "Build with AI" };
  for (const locale of locales) {
    const a = messages[locale].about;
    for (const id of [SAMPLE, OTHER]) {
      for (const kind of KINDS) {
        world.items = [{ ...item(id), kind, file: filesOf[kind] } as { id: string }];
        const html = await page(id, locale);
        const how = html.slice(html.indexOf(a.howTitle), html.indexOf(a.goLiveTitle, html.indexOf("</ol>", html.indexOf(a.howTitle))));
        const label = `${locale} ${kind} ${id}`;
        assert.ok(how.includes(rebuild[locale]), label);
        if (kind === "html") {
          assert.ok(how.search(download[locale]) > 0 && how.search(download[locale]) < how.indexOf(rebuild[locale]), label);
          assert.ok(how.includes(a.goLiveTitle), `${label}: points to the full steps`);
        } else {
          assert.doesNotMatch(how, /HTML/, label);
        }
      }
    }
  }
});

/** 「怎么用」的每一步,去掉标签 */
const howSteps = (html: string, locale: Locale) => {
  const from = html.indexOf("<ol", html.indexOf(messages[locale].about.howTitle));
  return [...html.slice(from, html.indexOf("</ol>", from)).matchAll(/<li>(.*?)<\/li>/gs)].map((m) => m[1]);
};
const PREVIEW = /预览|preview/i;
const visitors: [string, SiteUser | null, string][] = [
  ["guest", null, OTHER],
  ["member, still locked", member(), OTHER],
  ["member, unlocked", member({ freeItemId: OTHER }), OTHER],
  ["guest on the free sample", null, SAMPLE],
];

test("a template with no preview never sends anyone to one, in the steps or anywhere else on the page", async () => {
  for (const locale of locales) {
    const t = messages[locale];
    for (const [who, user, id] of visitors) {
      for (const model of [undefined, "model-1.glb"]) {
        world.user = user;
        world.items = [{ ...item(id), kind: "snippet", entry: undefined, cover: undefined, model } as { id: string }];
        const html = await page(id, locale);
        const label = `${locale} ${who} ${model ?? "no model"}`;
        const panel = [t.preview.none, t.preview.noneLocked].find((text) => html.includes(text));
        assert.ok(panel, `${label}: the panel says there is none`);
        const steps = howSteps(html, locale);
        assert.equal(steps.length, 2, label);
        assert.doesNotMatch(steps.join("\n"), PREVIEW, label);
        const rest = html.replace(panel, "").replace(/<[^>]*>/g, "\n").split("\n").filter((line) => PREVIEW.test(line));
        assert.deepEqual(rest, [], label);
      }
    }
    assert.doesNotMatch(modelNote({ id: OTHER, model: "model-1.glb" }, locale)!, PREVIEW, `${locale}: Build with AI note`);
  }
});

test("a template with a preview still starts the steps with looking at it", async () => {
  for (const locale of locales) {
    const t = messages[locale];
    for (const [who, user, id] of visitors) {
      for (const kind of ["html", "site", "media"] as const) {
        world.user = user;
        world.items = [{ ...item(id), kind, file: filesOf[kind], entry: kind === "media" ? undefined : "index.html" } as { id: string }];
        const html = await page(id, locale);
        const steps = howSteps(html, locale);
        const label = `${locale} ${who} ${kind}`;
        assert.ok(!html.includes(t.preview.none) && !html.includes(t.preview.noneLocked), label);
        assert.equal(steps.length, 3, label);
        assert.match(steps[0], { zh: /上方预览/, en: /preview above/ }[locale], label);
      }
    }
  }
});

test("a draft whose page only opens in the admin is not reported as having no preview", () => {
  for (const locale of locales) {
    const t = messages[locale].preview;
    const draft = { ...item(OTHER), status: "draft", cover: undefined };
    const withPage = render(createElement(TemplatePreview, { item: draft }), locale);
    assert.ok(withPage.includes(t.draftOnly) && !withPage.includes(t.none), locale);
    const empty = render(createElement(TemplatePreview, { item: { ...draft, entry: undefined } }), locale);
    assert.ok(empty.includes(t.none) && !empty.includes(t.draftOnly), locale);
  }
});

test("the short route names buttons on the page and a step that exists", async () => {
  const step = { zh: "新建一个文件夹", en: "Make a new folder" };
  for (const locale of locales) {
    const { about: a, detail } = messages[locale];
    onSample("html");
    const html = await page(SAMPLE, locale);
    const tab = html.search(/<button[^>]*>HTML<\/button>/);
    assert.ok(tab > 0 && tab < html.indexOf(a.goLiveDirect[0]), `${locale}: the tab sits above the tutorial`);
    assert.ok(a.goLiveDirect[0].includes({ zh: "上方", en: "higher up" }[locale]), locale);
    assert.ok(a.goLiveDirect[0].includes("HTML") && a.goLiveDirect[0].includes(detail.download), locale);
    assert.ok(a.goLivePublish[0].startsWith(step[locale]) && a.goLiveRebuildIntro.includes(step[locale]), locale);
  }
});

test("the preview's download saves a single HTML file under the template's name", async () => {
  const name = (html: string) => /<a href="\/files\/[^"]+" download="([^"]*)"/.exec(html)?.[1];
  onSample("html");
  assert.equal(name(await page(SAMPLE, "en")), `Title ${SAMPLE}.html`);
  onSample("site");
  assert.equal(name(await page(SAMPLE, "en")), "");
});

test("phones are told apart from tablets and computers", () => {
  const ua = (value: string, hint?: string) => new Headers([["user-agent", value], ...(hint ? [["sec-ch-ua-mobile", hint] as [string, string]] : [])]);
  assert.equal(isPhone(ua(IPHONE)), true);
  assert.equal(isPhone(ua("Mozilla/5.0 (Android 16; Mobile; rv:145.0) Gecko/145.0 Firefox/145.0")), true);
  assert.equal(isPhone(ua("Mozilla/5.0 (Linux; Android 10; K) Chrome/143.0.0.0 Mobile Safari/537.36", "?1")), true);
  assert.equal(isPhone(ua("Mozilla/5.0 (Linux; Android 10; K) Chrome/143.0.0.0 Safari/537.36", "?0")), false);
  assert.equal(isPhone(ua("Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1")), false);
  assert.equal(isPhone(ua("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15")), false);
  assert.equal(isPhone(new Headers()), false);
});

test("the server already picks the phone preview for phone visitors, locked or not", async () => {
  const selected = (html: string) => /title="([^"]+)" class="[^"]*bg-white\/15"/.exec(html)?.[1];
  const t = messages.en.preview;
  for (const id of [OTHER, SAMPLE]) {
    world.headers = { "user-agent": IPHONE };
    assert.equal(selected(await page(id, "en")), t.mobile, id);
    world.headers = {};
    assert.equal(selected(await page(id, "en")), t.desktop, id);
  }
});

test("footer links to the AI tools only promise to open them", () => {
  const links = siteConfig.footerLinks.flatMap((g) => g.links).filter((l) => l.href.startsWith("http"));
  assert.equal(links.length, 3);
  for (const { label } of links) {
    assert.match(label.zh, /^打开 /);
    assert.match(label.en, /^Open /);
  }
});
