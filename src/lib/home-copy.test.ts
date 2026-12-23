import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import test from "node:test";
import { fileURLToPath } from "node:url";
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import { type Locale, messages } from "./i18n.ts";

// 首页要先说清楚代价:注册、解锁规则、电脑和两个账号。渲染真的首页,只换掉 next 的请求上下文
const world = { locale: "en" as Locale };
(globalThis as Record<string, unknown>).__home = world;
const STUBS: Record<string, string> = {
  "next/headers": `export const headers = async () => new Headers();`,
  "next/link": `import { createElement } from "react"; export default ({ href, children }) => createElement("a", { href }, children);`,
  "@/lib/locale": `import { messages } from "${new URL("./i18n.ts", import.meta.url).href}";
    export const getLocale = async () => globalThis.__home.locale; export const getMessages = async () => messages[globalThis.__home.locale];`,
};
const SRC = new URL("../", import.meta.url);
registerHooks({
  resolve(specifier, context, next) {
    if (STUBS[specifier]) return { url: `stub:${specifier}`, format: "module", shortCircuit: true };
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
const Landing = (await import(new URL("app/%28site%29/page.tsx", SRC).href)).default as () => Promise<ReactElement>;
const home = async (locale: Locale) => {
  world.locale = locale;
  return renderToStaticMarkup(await Landing());
};

test("the home page states the sign-up, the unlock rule and what publishing takes", async () => {
  const facts: Record<Locale, RegExp[]> = {
    zh: [/注册可以免费解锁 1 个/, /邀请 1 位朋友注册后全部解锁/, /电脑/, /Claude 和 Netlify 两个账号/],
    en: [/Sign up free to unlock 1/, /1 friend to sign up and unlock them all/, /computer/, /Claude and Netlify accounts/],
  };
  for (const locale of ["zh", "en"] as const) {
    const html = await home(locale);
    for (const fact of facts[locale]) assert.match(html, fact);
    assert.doesNotMatch(html, /一键|one click|every template comes/i);
  }
});

test("the steps link lands on the publishing answer in the Explore FAQ", async () => {
  const explore = readFileSync(new URL("app/(site)/explore/page.tsx", SRC), "utf8");
  assert.match(explore, /id=\{id\}/);
  for (const locale of ["zh", "en"] as const) {
    assert.match(await home(locale), /href="\/explore#go-live"/);
    const target = messages[locale].faq.items.filter((i) => i.id === "go-live");
    assert.equal(target.length, 1);
    assert.match(target[0].a, /Netlify Drop/);
  }
});

/** 粗略行宽:中文和全角标点按 1 个字,其他字符按半个字 */
const units = (text: string) => [...text].reduce((n, c) => n + (c.charCodeAt(0) > 0x2e7f ? 1 : 0.5), 0);

test("the home copy stays short enough for one 360 x 640 phone screen (estimate)", () => {
  const lines = (text: string, size: number) => Math.ceil((units(text) * size) / 328);
  for (const locale of ["zh", "en"] as const) {
    const t = messages[locale].landing;
    const title = lines(t.titleA, 44) + lines(t.titleB, 44);
    const small = lines(t.unlock, 14) + lines(`${t.publish} ${t.steps}`, 14);
    // 顶部留白、标签、间距、按钮和底部留白的固定高度,数字来自 page.tsx 和 site-shell.tsx 的手机样式
    const fixed = 120 + 23 + 20 + 20 + 32 + 56 + 24 + 8 + 16 + 24;
    const height = fixed + title * 45 + lines(t.body, 16) * 24 + small * 22;
    assert.ok(height <= 640, `${locale}: ${height}`);
  }
});
