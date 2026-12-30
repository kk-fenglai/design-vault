import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import test, { beforeEach } from "node:test";
import { fileURLToPath } from "node:url";
import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

// 要解锁的提示词和源码不能从任何公开出口露出来。跑真的页面、接口、auth.ts 和 store.ts;只换掉数据库、对象存储和 next 的请求上下文
const ID = "aaaaaaaaaaaa";
const PROMPT = "SECRET-PROMPT: a crimson page with a physics simulation.";
const CODE = "SECRET-SOURCE: export default function App() {}";
const world = { cover: true };
(globalThis as Record<string, unknown>).__locked = {
  world,
  sql(strings: TemplateStringsArray): Promise<Record<string, unknown>[]> {
    const text = strings.join("?");
    if (!/^\s*select/i.test(text)) return Promise.resolve([]);
    if (!/from items/.test(text)) throw new Error(`unexpected query: ${text}`);
    return Promise.resolve([ID, "bbbbbbbbbbbb"].map((id) => ({
      id,
      status: "published",
      meta: {
        id, title: `Brand · Cream Shop ${id}`, titleZh: `商店 ${id}`, description: "A serif headline over a product grid.", descriptionZh: "衬线标题和商品网格。", tags: ["Cream"], tagsZh: ["米白"],
        scope: "site", category: "电商", kind: world.cover ? "html" : "snippet", entry: world.cover ? "index.html" : undefined, cover: world.cover ? "cover.webp" : undefined, coverType: "image",
        status: "published", featured: false, createdAt: "2026-12-01T00:00:00.000Z",
      },
      views: 1, has_prompt: true, has_source: true, excerpt: PROMPT, prompt: PROMPT, source: { code: CODE, lang: "tsx" },
    })));
  },
};

const STUBS: Record<string, string> = {
  "next/headers": `export const headers = async () => new Headers(); export const cookies = async () => ({ get: () => undefined });`,
  "next/link": `import { createElement } from "react"; export default ({ href, children }) => createElement("a", { href }, children);`,
  "next/navigation": `export const useRouter = () => ({}); export const usePathname = () => "/"; export const useSearchParams = () => new URLSearchParams();
    export const notFound = () => { throw new Error("notFound"); };`,
  "@vercel/analytics": `export const track = () => {};`,
  db: `export const sql = globalThis.__locked.sql;`,
  blob: `export const itemPrefix = 0, itemKey = 0, headObject = 0, deleteKeys = 0, deletePrefix = 0, listPrefix = 0, putObject = 0, readRange = 0;`,
};
const SRC = new URL("../", import.meta.url);
registerHooks({
  resolve(specifier, context, next) {
    const name = specifier.replace(/^(@\/lib|\.)\//, "").replace(/\.ts$/, "");
    if (STUBS[name] && (name.startsWith("next/") || context.parentURL?.startsWith(SRC.href))) return { url: `stub:${name}`, format: "module", shortCircuit: true };
    if (context.parentURL?.startsWith(SRC.href) && /^(@\/|\.)/.test(specifier) && !/\.ts$/.test(specifier)) {
      for (const ext of [".ts", ".tsx"]) {
        const url = specifier.startsWith("@/") ? new URL(specifier.slice(2) + ext, SRC) : new URL(specifier + ext, context.parentURL);
        if (existsSync(url)) return next(url.href, context);
      }
    }
    if (context.parentURL?.startsWith("stub:")) return next(specifier, { ...context, parentURL: import.meta.url });
    if (specifier === "next/server") return next("next/server.js", context);
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url.startsWith("stub:")) return { format: "module", source: STUBS[url.slice(5)], shortCircuit: true };
    if (!url.startsWith(SRC.href)) return next(url, context);
    const { outputText } = ts.transpileModule(readFileSync(fileURLToPath(url), "utf8"), { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX } });
    return { format: "module", source: outputText, shortCircuit: true };
  },
});

Object.assign(process.env, { SESSION_SECRET: "locked-test-secret", ADMIN_EMAIL: "owner@example.com" });
const load = (path: string) => import(new URL(path.split("/").map(encodeURIComponent).join("/"), SRC).href);
const { LocaleProvider } = await load("components/locale.tsx");
const { ViewerProvider } = await load("components/viewer.tsx");
const template = await load("app/(site)/t/[id]/page.tsx");
const { ScopePage } = await load("app/(site)/scope-page.tsx");
const explore = (await load("app/(site)/explore/page.tsx")).default as () => Promise<ReactElement>;
const item = await load("app/api/items/[id]/route.ts");
const items = await load("app/api/items/route.ts");
const search = await load("app/api/search/route.ts");

const props = { params: Promise.resolve({ id: ID }) };
/** 页面交给浏览器的两份内容:HTML,和传给客户端组件的数据 */
const page = (el: ReactElement) => JSON.stringify(el) + renderToStaticMarkup(createElement(LocaleProvider, { locale: "en" }, createElement(ViewerProvider, { value: null }, el)));
const body = async (res: Promise<Response>) => (await res).text();
const OUTPUTS: Record<string, () => Promise<string>> = {
  "/t/[id]": async () => page(await template.default(props)),
  "/t/[id] metadata": async () => JSON.stringify(await template.generateMetadata(props)),
  "/explore": async () => page(await explore()),
  "/sites": async () => page(await ScopePage({ scope: "site" })),
  "/api/items": () => body(items.GET(new Request("http://x/api/items?scopes=inner"))),
  "/api/items/[id]": () => body(item.GET(new Request("http://x"), props)),
  "/api/search": () => body(search.GET(new Request("http://x/api/search?q=shop"))),
  "/llms.txt": async () => body((await load("app/llms.txt/route.ts")).GET()),
  "/llms-full.txt": async () => body((await load("app/llms-full.txt/route.ts")).GET()),
  "/sitemap.xml": async () => JSON.stringify(await (await load("app/sitemap.ts")).default()),
};

beforeEach(() => {
  world.cover = true;
});

for (const [name, read] of Object.entries(OUTPUTS)) {
  test(`${name} never contains the locked prompt or source`, async () => {
    for (const cover of [true, false]) {
      world.cover = cover;
      const out = await read();
      assert.ok(out.includes(ID), "the template itself is there");
      assert.ok(!/SECRET-|crimson|physics/i.test(out), `cover: ${cover}`);
    }
  });
}

test("a locked template page still describes the design and links to related templates", async () => {
  const html = await OUTPUTS["/t/[id]"]();
  for (const text of ["Design at a glance", "cream", "serif type", "product cards", 'href="/t/bbbbbbbbbbbb"']) assert.ok(html.includes(text), text);
  const ld = JSON.parse(/<script type="application\/ld\+json">(.*?)<\/script>/s.exec(html)![1]);
  assert.equal([ld].flat()[0].abstract, "Colour: cream. Type: serif type. Layout: card grid. Sections and parts: product cards.");
  assert.ok((await OUTPUTS["/llms-full.txt"]()).includes("Design: Colour: cream."));
});
