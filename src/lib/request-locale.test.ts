import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import test, { beforeEach } from "node:test";

// 跑真的 proxy() 和 getLocale(),只换掉外部边界:登录判断、数据库层、next 的请求上下文
type Ctx = { admin: boolean; headers: Headers; cookies: Map<string, string>; mailLocale?: string };
const ctx: Ctx = { admin: false, headers: new Headers(), cookies: new Map() };
(globalThis as Record<string, unknown>).__localeCtx = ctx;

const STUBS: Record<string, string> = {
  "next/headers": `const c = globalThis.__localeCtx;
    export const headers = async () => c.headers;
    export const cookies = async () => ({ get: (k) => (c.cookies.has(k) ? { value: c.cookies.get(k) } : undefined) });`,
  "@/lib/auth": `export const isAdminRequest = async () => globalThis.__localeCtx.admin; export const clientIp = () => "127.0.0.1";`,
  "@/lib/users": `export class AuthError extends Error { constructor(key) { super(key); this.key = key; } }
    export const requestCode = async (email, ip, locale) => {
      if (!email) throw new AuthError("invalidEmail");
      globalThis.__localeCtx.mailLocale = locale;
    };`,
  "./store": `export class StoreError extends Error {}`,
};
const SRC = new URL("../", import.meta.url);
registerHooks({
  resolve(specifier, context, next) {
    if (STUBS[specifier]) return { url: `stub:${specifier}`, format: "module", shortCircuit: true };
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
const { proxy } = await import("../proxy.ts");
const { getLocale } = await import("./locale.ts");
const { switchLocale } = await import("./request-locale.ts");
const { messages } = await import("./i18n.ts");
const { POST: sendCode } = await import("../app/api/auth/code/route.ts");

const VISIT = { accept: "text/html,*/*;q=0.8", "sec-fetch-dest": "document", "sec-fetch-mode": "navigate" };
/** Next 在进 proxy 之前就把 rsc / next-router-prefetch 请求头去掉了,proxy 只能看到这些 */
const RSC = { accept: "*/*", "sec-fetch-dest": "empty", "sec-fetch-mode": "cors" };

/** 一个浏览器:带着 cookie 罐发请求,像 Next 那样把 proxy 改过的请求头和新 cookie 交给页面 */
function browser(jar: Record<string, string> = {}) {
  const cookies = new Map(Object.entries(jar));
  return {
    cookies,
    async open(path: string, init: Record<string, string> = VISIT) {
      const cookie = [...cookies].map(([k, v]) => `${k}=${v}`).join("; ");
      const req = new NextRequest(`https://site.test${path}`, { headers: { ...init, ...(cookie ? { cookie } : {}) } });
      const res = await proxy(req);
      const kept = res.headers.get("x-middleware-override-headers");
      ctx.headers = kept === null ? new Headers(req.headers) : new Headers(Object.fromEntries(kept.split(",").map((k) => [k, res.headers.get(`x-middleware-request-${k}`) ?? ""])));
      for (const c of res.cookies.getAll()) cookies.set(c.name, c.value);
      ctx.cookies = cookies;
      return { locale: await getLocale(), setCookie: res.headers.get("set-cookie"), res };
    },
    /** 申请验证码;/api/ 不经过 proxy。返回邮件的语言和接口报错的原文 */
    async requestCode() {
      ctx.headers = new Headers(RSC);
      ctx.cookies = cookies;
      const post = (body: unknown) => sendCode(new Request("https://site.test/api/auth/code", { method: "POST", body: JSON.stringify(body) }));
      await post({ email: "a@example.com" });
      const failed = await post({});
      return { mail: ctx.mailLocale, error: ((await failed.json()) as { error: string }).error };
    },
  };
}

beforeEach(() => {
  ctx.admin = false;
});

test("arriving on ?lang=zh keeps Chinese for in-site navigation, reloads, API errors and the code email", async () => {
  const b = browser();
  assert.equal((await b.open("/explore?lang=zh")).locale, "zh");
  assert.equal((await b.open("/sites", RSC)).locale, "zh");
  assert.equal((await b.open("/sites")).locale, "zh");
  assert.deepEqual(await b.requestCode(), { mail: "zh", error: messages.zh.errors.invalidEmail });
});

test("arriving on ?lang=en overrides an earlier Chinese choice everywhere", async () => {
  const b = browser({ lang: "zh" });
  assert.equal((await b.open("/explore?lang=en")).locale, "en");
  assert.equal((await b.open("/sites", RSC)).locale, "en");
  assert.deepEqual(await b.requestCode(), { mail: "en", error: messages.en.errors.invalidEmail });
});

test("without ?lang or a cookie the site is English, even for a Chinese browser", async () => {
  const b = browser();
  const { locale, setCookie } = await b.open("/explore", { ...VISIT, "accept-language": "zh-CN,zh;q=0.9" });
  assert.equal(locale, "en");
  assert.equal(setCookie, null);
});

test("an invalid ?lang is ignored", async () => {
  for (const bad of ["fr", "ZH", "", "zh-CN"]) {
    const fresh = await browser().open(`/explore?lang=${bad}`);
    assert.deepEqual([fresh.locale, fresh.setCookie], ["en", null], bad);
    const chosen = await browser({ lang: "zh" }).open(`/explore?lang=${bad}`);
    assert.deepEqual([chosen.locale, chosen.setCookie], ["zh", null], bad);
  }
});

test("Next's background requests never change the choice, and follow it when the address disagrees", async () => {
  const b = browser({ lang: "en" });
  const { locale, setCookie } = await b.open("/explore?lang=zh", RSC);
  assert.deepEqual([locale, setCookie], ["en", null]);
  assert.equal((await browser().open("/explore?lang=zh", RSC)).setCookie, null);
});

test("a browser prefetch does not replace an existing choice", async () => {
  const b = browser({ lang: "en" });
  const { locale, setCookie } = await b.open("/explore?lang=zh", { ...VISIT, "sec-purpose": "prefetch;prerender" });
  assert.deepEqual([locale, setCookie], ["en", null]);
});

test("a page opened from a browser prefetch still remembers its language on a first visit", async () => {
  const b = browser();
  await b.open("/explore?lang=zh", { ...VISIT, "sec-purpose": "prefetch" });
  assert.equal((await b.open("/sites", RSC)).locale, "zh");
});

test("browsers without Sec-Fetch headers are told apart by Accept", async () => {
  assert.equal((await browser({ lang: "en" }).open("/explore?lang=zh", { accept: VISIT.accept })).locale, "zh");
  assert.equal((await browser({ lang: "en" }).open("/explore?lang=zh", { accept: "*/*" })).locale, "en");
});

test("crawlers without cookies get the language in the address", async () => {
  assert.equal((await browser().open("/explore?lang=zh", { accept: "*/*" })).locale, "zh");
});

test("a response that stores the choice cannot be kept by a shared cache", async () => {
  const { res, setCookie } = await browser().open("/explore?lang=zh");
  assert.match(setCookie ?? "", /^lang=zh;/);
  assert.match(res.headers.get("cache-control") ?? "", /private.*no-store/);
});

test("a forged x-lang header is dropped", async () => {
  for (const path of ["/explore", "/admin"]) assert.equal((await browser().open(path, { ...VISIT, "x-lang": "zh" })).locale, "en", path);
});

test("/admin?lang= answers a visitor in the same language and with the same cookie as a mistyped address", async () => {
  const [admin, typo] = await Promise.all(["/admin?lang=zh", "/adminn?lang=zh"].map(async (p) => proxy(new NextRequest(`https://site.test${p}`, { headers: VISIT }))));
  const visible = (h: Headers) => [h.get("set-cookie"), h.get("cache-control"), h.get("x-middleware-request-x-lang")];
  assert.deepEqual(visible(admin.headers), visible(typo.headers));
  assert.match(admin.headers.get("x-middleware-rewrite") ?? "", /__not-found/);
});

/** 在 path 上点切换按钮,返回整页刷新那一刻的地址和 cookie */
function press(next: "zh" | "en", path: string) {
  const page = {
    document: { cookie: "" },
    location: { href: `https://site.test${path}` },
    history: { replaceState: (_data: unknown, _unused: string, url?: string | URL | null) => void (page.location.href = String(url)) },
  };
  const refreshed: { path: string; cookie: string }[] = [];
  switchLocale(next, page, () => refreshed.push({ path: page.location.href.replace("https://site.test", ""), cookie: page.document.cookie }));
  return refreshed;
}

test("switching language refreshes the whole page once, with ?lang gone and the choice stored", () => {
  const cookie = "lang=en; path=/; max-age=31536000; samesite=lax";
  assert.deepEqual(press("en", "/explore?lang=zh&q=ai#top"), [{ path: "/explore?q=ai#top", cookie }]);
  assert.deepEqual(press("en", "/explore"), [{ path: "/explore", cookie }]);
});

test("the switch button and the address store the same cookie", async () => {
  const attributes = (cookie: string) => new Set(cookie.toLowerCase().split("; ").filter((part) => !part.startsWith("expires=")));
  const { setCookie } = await browser().open("/explore?lang=zh");
  assert.deepEqual(attributes(setCookie ?? ""), attributes(press("zh", "/explore")[0].cookie));
});
