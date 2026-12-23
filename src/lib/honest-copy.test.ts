import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import test, { beforeEach } from "node:test";
import { fileURLToPath } from "node:url";
import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import { type Locale, messages } from "./i18n.ts";

// 页面说的话要和访客实际拿到的一致。渲染真的页面和组件,只换掉登录、数据库和 next 的请求上下文
const ID = "gone12345678";
const world = {
  locale: "en" as Locale,
  item: null as Record<string, unknown> | null,
  freeItemId: ID as string | null,
};
(globalThis as Record<string, unknown>).__copy = world;

const STUBS: Record<string, string> = {
  "next/link": `import { createElement } from "react"; export default ({ href, children }) => createElement("a", { href }, children);`,
  "next/navigation": `export const useRouter = () => ({}); export const usePathname = () => "/"; export const useSearchParams = () => new URLSearchParams();
    export const redirect = () => { throw new Error("redirect"); };`,
  "@vercel/analytics": `export const track = () => {};`,
  auth: `export const currentUser = async () => ({ id: "u1", email: "m@example.com", isAdmin: false, unlockedAll: false, inviteCode: "ABCD2345",
    freeItemId: globalThis.__copy.freeItemId, marketingOptIn: false, hasPassword: true });`,
  store: `export const getItem = async () => globalThis.__copy.item;`,
  users: `export const inviteCount = async () => 0;`,
  locale: `export const getLocale = async () => globalThis.__copy.locale; export const getMessages = async () => ({});`,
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
const AccountPage = (await load("app/(site)/account/page.tsx")).default as () => Promise<ReactElement>;
const { UnlockCard } = await load("components/unlock-card.tsx");
const { TemplatePreview } = await load("components/template-preview.tsx");
const { siteConfig } = await load("lib/site-config.ts");

const render = (el: ReactElement, locale: Locale) =>
  renderToStaticMarkup(createElement(LocaleProvider, { locale }, el)).replaceAll("&#x27;", "'");
const locales: Locale[] = ["zh", "en"];
const stored = (status: string) => ({ id: ID, title: "Cafe", titleZh: "咖啡馆", description: "", tags: [], status });

beforeEach(() => Object.assign(world, { locale: "en", item: null, freeItemId: ID }));

async function accountHtml(locale: Locale) {
  world.locale = locale;
  return render(await AccountPage(), locale);
}

test("account page: a free unlock spent on a deleted or withdrawn template is shown as used, with no dead link", async () => {
  for (const locale of locales) {
    const t = messages[locale].account;
    for (const item of [null, stored("draft")]) {
      world.item = item;
      const html = await accountHtml(locale);
      const label = `${locale} ${item ? "draft" : "deleted"}`;
      for (const lie of [t.freeUnused, t.statusNone, t.statusFree]) assert.ok(!html.includes(lie), `${label}: ${lie}`);
      assert.match(html, locale === "zh" ? /已下架/ : /taken down/, label);
      assert.ok(!html.includes(`/t/${ID}`), label);
    }
  }
});

test("account page: an unused free unlock and one on a live template still read as before", async () => {
  for (const locale of locales) {
    const t = messages[locale].account;
    world.item = stored("published");
    world.freeItemId = ID;
    const live = await accountHtml(locale);
    assert.ok(live.includes(t.statusFree) && live.includes(`href="/t/${ID}"`), locale);
    Object.assign(world, { item: null, freeItemId: null });
    const unused = await accountHtml(locale);
    assert.ok(unused.includes(t.statusNone) && unused.includes(t.freeUnused), locale);
  }
});

const lock = { hasPrompt: true, hasSource: true, sourceLang: "tsx", loggedIn: true, freeItemId: null as string | null, freeItemWithdrawn: false, inviteCode: "ABCD2345" };

test("unlock card: the free unlock is not promised for good, and a withdrawn template gets no link", () => {
  for (const locale of locales) {
    const offer = render(createElement(UnlockCard, { itemId: "x", lock }), locale);
    assert.ok(offer.includes(messages[locale].unlock.free), locale);
    assert.doesNotMatch(messages[locale].unlock.free, /永久|permanent|forever|for good/i);
    const gone = render(createElement(UnlockCard, { itemId: "x", lock: { ...lock, freeItemId: ID, freeItemWithdrawn: true } }), locale);
    assert.ok(gone.includes(messages[locale].unlock.usedWithdrawn) && !gone.includes(`/t/${ID}`), locale);
  }
});

test("a template with no preview only says the prompt is viewable to people who unlocked it", () => {
  const item = { id: "x", title: "Snippet", status: "published", kind: "snippet" };
  for (const locale of locales) {
    const t = messages[locale].preview;
    const locked = render(createElement(TemplatePreview, { item, locked: true }), locale);
    assert.ok(!locked.includes(t.none), locale);
    assert.match(locked, locale === "zh" ? /解锁后/ : /unlock/i);
    assert.ok(render(createElement(TemplatePreview, { item }), locale).includes(t.none), locale);
  }
});

test("the footer says free samples can be copied right away and other templates need a sign-up", () => {
  assert.match(siteConfig.footerBlurb.zh, /免费样板可以直接复制/);
  assert.match(siteConfig.footerBlurb.en, /Free samples can be copied right away/);
  assert.match(siteConfig.footerBlurb.zh, /注册/);
  assert.match(siteConfig.footerBlurb.en, /sign up/i);
  assert.doesNotMatch(siteConfig.footerBlurb.zh, /开放复制/);
  assert.doesNotMatch(siteConfig.footerBlurb.en, /free to copy/i);
});

test("Build with AI explains the copy, paste, send steps in both languages", () => {
  for (const step of [/选一个工具/, /复制/, /粘贴/, /发送/]) assert.match(messages.zh.handoff.body, step);
  for (const step of [/pick a tool/i, /cop(y|ied)/i, /paste/i, /send/i]) assert.match(messages.en.handoff.body, step);
});
