import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import test, { beforeEach } from "node:test";

// 跑真的 sitemap、robots、llms、pageMeta 和 proxy;只换掉数据库层、登录判断和 next 的请求上下文
const ITEM = { id: "abc123abc123", title: "Sample", description: "", scope: "site", category: "作品集", tags: [], kind: "site", cover: "cover.webp", coverType: "image", status: "published", createdAt: "2026-12-01T00:00:00.000Z", views: 0 };
(globalThis as Record<string, unknown>).__item = ITEM;
const STUBS: Record<string, string> = {
  "next/headers": `export const headers = async () => new Headers(globalThis.__lang ? { "x-lang": globalThis.__lang } : {});`,
  "@/lib/auth": `export const isAdminRequest = async () => false;`,
  store: `export const listItems = async () => [globalThis.__item]; export const getItem = async () => globalThis.__item;`,
};
const SRC = new URL("../", import.meta.url);
registerHooks({
  resolve(specifier, context, next) {
    const stub = /^(@\/lib|\.)\/store$/.test(specifier) ? "store" : specifier;
    if (STUBS[stub]) return { url: `stub:${stub}`, format: "module", shortCircuit: true };
    if (specifier === "next/server") return next("next/server.js", context);
    if (context.parentURL?.startsWith(SRC.href) && /^(@\/|\.)/.test(specifier) && !specifier.endsWith(".ts")) {
      const url = specifier.startsWith("@/") ? new URL(`${specifier.slice(2)}.ts`, SRC) : new URL(`${specifier}.ts`, context.parentURL);
      if (existsSync(url)) return next(url.href, context);
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url.startsWith("stub:")) return { format: "module", source: STUBS[url.slice(5)], shortCircuit: true };
    return next(url, context);
  },
});
const { NextRequest } = await import("next/server.js");
const { unstable_doesMiddlewareMatch: matches } = await import("next/experimental/testing/server.js");
const { proxy, config } = await import("../proxy.ts");
const { siteUrl } = await import("./site-url.ts");
const { pageMeta, templateLd, websiteLd } = await import("./seo.ts");
const { default: robots } = await import("../app/robots.ts");
const { default: sitemap } = await import("../app/sitemap.ts");
const llms = await import("../app/llms.txt/route.ts");
const llmsFull = await import("../app/llms-full.txt/route.ts");

const OLD = "design-vault-chi.vercel.app";
const SITE = "https://vault.example.com";

beforeEach(() => {
  process.env.SITE_URL = SITE;
  process.env.VERCEL_PROJECT_PRODUCTION_URL = OLD;
  delete (globalThis as Record<string, unknown>).__lang;
});

const open = (path: string, host = OLD) => proxy(new NextRequest(`https://${host}${path}`, { headers: { host } }));

test("SITE_URL wins, tolerates a missing scheme or a trailing slash, and falls back to Vercel's domain, then localhost", () => {
  for (const value of [SITE, `${SITE}/`, "vault.example.com", ` ${SITE} `]) {
    process.env.SITE_URL = value;
    assert.equal(siteUrl(), SITE, value);
  }
  process.env.SITE_URL = "";
  assert.equal(siteUrl(), `https://${OLD}`);
  delete process.env.VERCEL_PROJECT_PRODUCTION_URL;
  assert.equal(siteUrl(), "http://localhost:3000");
});

test("robots, sitemap, llms and JSON-LD carry only the configured domain", async () => {
  assert.equal(robots().sitemap, `${SITE}/sitemap.xml`);
  const map = await sitemap();
  assert.ok(map.some((e) => e.url === `${SITE}/t/${ITEM.id}`));
  for (const e of map) for (const url of [e.url, ...Object.values(e.alternates?.languages ?? {}), ...(e.images ?? [])]) assert.ok(String(url).startsWith(`${SITE}/`), String(url));

  const texts = {
    llms: await (await llms.GET()).text(),
    llmsFull: await (await llmsFull.GET()).text(),
    jsonLd: JSON.stringify([websiteLd("en"), templateLd(ITEM as never, "en")]),
  };
  for (const [name, text] of Object.entries(texts)) {
    assert.ok(text.includes(SITE), name);
    assert.ok(!text.includes("vercel.app"), name);
  }
});

test("canonical, hreflang and the Open Graph address resolve to the configured domain", async () => {
  const resolved = async () => {
    const meta = await pageMeta({ title: "T", description: "d", path: "/explore", locale: "en" });
    const abs = (path: unknown) => new URL(String(path), siteUrl()).href;
    return { canonical: abs(meta.alternates?.canonical), zh: abs(meta.alternates?.languages?.["zh-CN"]), og: abs(meta.openGraph?.url) };
  };
  assert.deepEqual(await resolved(), { canonical: `${SITE}/explore`, zh: `${SITE}/explore?lang=zh`, og: `${SITE}/explore` });
  (globalThis as Record<string, unknown>).__lang = "zh";
  assert.equal((await resolved()).canonical, `${SITE}/explore?lang=zh`);
});

test("a page opened on the old domain moves permanently to the same address on the new one", async () => {
  for (const path of ["/", "/t/abc123abc123?lang=zh", "/?ref=K7Q2M9XD&lang=en", "/no-such-page", "/admin", "/t/%E4%B8%AD"]) {
    const res = await open(path);
    assert.equal(res.status, 308, path);
    assert.equal(res.headers.get("location"), SITE + path);
    assert.equal(res.headers.get("set-cookie"), null);
  }
  assert.equal((await open("//evil.example/x")).headers.get("location"), `${SITE}//evil.example/x`);
});

test("other hosts, and the old one before the switch, are served normally", async () => {
  for (const host of ["vault.example.com", "design-vault-git-main-team.vercel.app", "design-vault-abc123-team.vercel.app", "localhost:3000"]) {
    assert.equal((await open("/explore", host)).headers.get("location"), null, host);
  }
  for (const value of ["", `https://${OLD}`]) {
    process.env.SITE_URL = value;
    assert.equal((await open("/explore")).headers.get("location"), null, `SITE_URL=${value}`);
  }
});

test("APIs, uploaded files and the crawler files never reach the redirect", () => {
  const reached = (url: string) => matches({ config, nextConfig: {}, url });
  for (const url of ["/api/items", "/api/uploads", "/files/abc/index.html", "/robots.txt", "/sitemap.xml", "/llms.txt", "/llms-full.txt", "/og.png"]) assert.equal(reached(url), false, url);
  for (const url of ["/", "/explore", "/t/abc123abc123", "/login", "/admin"]) assert.equal(reached(url), true, url);
});

test("the old domain is written in one place on the website", () => {
  const files = readdirSync(SRC, { recursive: true, encoding: "utf8" }).filter((f) => /\.tsx?$/.test(f) && !/\.test\.ts$/.test(f));
  assert.deepEqual(files.filter((f) => readFileSync(new URL(f, SRC), "utf8").includes(OLD)), ["lib/site-url.ts"]);
});
