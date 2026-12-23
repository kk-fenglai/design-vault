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
const { localeOfPage, switchLocale } = await import("./request-locale.ts");
const { messages } = await import("./i18n.ts");
const { alternatesFor } = await import("./seo.ts");
const { POST: sendCode } = await import("../app/api/auth/code/route.ts");

const VISIT = { accept: "text/html,*/*;q=0.8", "sec-fetch-dest": "document", "sec-fetch-mode": "navigate" };
/** Next 在进 proxy 之前就把 rsc / next-router-prefetch 请求头去掉了,proxy 只能看到这些 */
const RSC = { accept: "*/*", "sec-fetch-dest": "empty", "sec-fetch-mode": "cors" };

/** 中文系统上 Chrome 默认发的语言头 */
const CHINESE = "zh-CN,zh;q=0.9,en;q=0.8";

/** 一个浏览器:带着 cookie 罐和语言头发请求,像 Next 那样把 proxy 改过的请求头和新 cookie 交给页面 */
function browser(jar: Record<string, string> = {}, languages?: string) {
  const cookies = new Map(Object.entries(jar));
  const always: Record<string, string> = languages === undefined ? {} : { "accept-language": languages };
  return {
    cookies,
    async open(path: string, init: Record<string, string> = VISIT) {
      const cookie = [...cookies].map(([k, v]) => `${k}=${v}`).join("; ");
      const req = new NextRequest(`https://site.test${path}`, { headers: { ...always, ...init, ...(cookie ? { cookie } : {}) } });
      const res = await proxy(req);
      const kept = res.headers.get("x-middleware-override-headers");
      ctx.headers = kept === null ? new Headers(req.headers) : new Headers(Object.fromEntries(kept.split(",").map((k) => [k, res.headers.get(`x-middleware-request-${k}`) ?? ""])));
      for (const c of res.cookies.getAll()) cookies.set(c.name, c.value);
      ctx.cookies = cookies;
      return { locale: await getLocale(), setCookie: res.headers.get("set-cookie"), res };
    },
    /** 申请验证码;/api/ 不经过 proxy。返回邮件的语言和接口报错的原文 */
    async requestCode(extra: Record<string, string> = {}) {
      ctx.headers = new Headers({ ...always, ...RSC, ...extra });
      ctx.cookies = cookies;
      const post = (body: unknown) => sendCode(new Request("https://site.test/api/auth/code", { method: "POST", body: JSON.stringify(body) }));
      await post({ email: "a@example.com" });
      const failed = await post({});
      assert.equal(failed.headers.get("cache-control"), "private, no-store");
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

test("a Chinese browser gets Chinese pages, API errors and code email on its first visit, and nothing is stored", async () => {
  const b = browser({}, CHINESE);
  for (const [path, init] of [["/explore", VISIT], ["/sites", RSC], ["/explore?lang=fr", VISIT]] as const) {
    const { locale, setCookie } = await b.open(path, init);
    assert.deepEqual([locale, setCookie], ["zh", null], path);
  }
  assert.deepEqual(await b.requestCode(), { mail: "zh", error: messages.zh.errors.invalidEmail });
  assert.equal(b.cookies.size, 0);
});

test("without ?lang, a cookie or a language header the site is English", async () => {
  const b = browser();
  const { locale, setCookie } = await b.open("/explore");
  assert.deepEqual([locale, setCookie], ["en", null]);
  assert.deepEqual(await b.requestCode(), { mail: "en", error: messages.en.errors.invalidEmail });
});

test("a browser counts as Chinese only when it ranks Chinese above English", async () => {
  const cases: Record<"zh" | "en", string[]> = {
    zh: [
      "zh", "zh-CN", "zh-TW", "zh-Hans", "zh-Hant-HK", "ZH-cn", CHINESE,
      "en;q=0.5, zh;q=0.9", "en;q=0.8,zh-TW", "zh;q=0.8,en;q=0.8", "zh , en", "zh ; q=0.9 , en ; q=0.8",
      "fr,zh;q=0.8,en;q=0.5", "ja,zh;q=0.1", "en;q=0,zh;q=0.1", "zh;q=0.001", "zh,*;q=0.5", ",zh,",
    ],
    en: [
      "en-US,en;q=0.9", "en-US,en;q=0.9,zh-CN;q=0.8", "zh;q=0.5,en;q=0.9", "en;q=0.8,zh;q=0.8", "fr,en;q=0.8,zh;q=0.5",
      "zh;q=0", "zh;q=0.000,fr", "*", "*;q=0.5", "fr-FR,fr;q=0.9", "zhx", "x-zh",
      "", " ", ",", ";", "zh;q=abc", "zh;q=2", "zh;q=-1", "zh;q=", "zh;", "zh;level=1", "zh_CN", "zh en", "中文", "zh-CN,en;q=oops",
    ],
  };
  for (const expected of ["zh", "en"] as const) {
    for (const header of cases[expected]) {
      // 请求头里不能直接放非 ASCII 字符,浏览器和 Node 收到的都是按字节解的
      const sent = Buffer.from(header).toString("latin1");
      assert.equal((await browser({}, sent).open("/explore")).locale, expected, JSON.stringify(header));
    }
  }
});

test("a stored choice beats the browser's languages, and the address beats both", async () => {
  const chosen = browser({ lang: "en" }, CHINESE);
  for (const init of [VISIT, RSC]) assert.equal((await chosen.open("/explore", init)).locale, "en");
  assert.deepEqual(await chosen.requestCode(), { mail: "en", error: messages.en.errors.invalidEmail });
  assert.equal((await browser({ lang: "zh" }, "en-US,en;q=0.9").open("/explore")).locale, "zh");

  const b = browser({}, CHINESE);
  assert.equal((await b.open("/explore?lang=en")).locale, "en");
  assert.equal((await b.open("/sites")).locale, "en");
  assert.equal((await browser({ lang: "broken" }, CHINESE).open("/explore")).locale, "zh");
});

test("a Chinese browser stays English after switching to English", async () => {
  const b = browser({}, CHINESE);
  assert.equal((await b.open("/explore")).locale, "zh");
  const [{ cookie }] = press("en", "/explore");
  const [name, value] = cookie.split(";")[0].split("=");
  b.cookies.set(name, value);
  for (const init of [RSC, VISIT, { ...VISIT, "sec-purpose": "prefetch" }]) assert.equal((await b.open("/sites", init)).locale, "en");
  assert.deepEqual(await b.requestCode(), { mail: "en", error: messages.en.errors.invalidEmail });
});

test("the app's own x-lang wins over the phone's languages in API requests", async () => {
  assert.deepEqual(await browser({}, CHINESE).requestCode({ "x-lang": "en" }), { mail: "en", error: messages.en.errors.invalidEmail });
  assert.deepEqual(await browser({}, "en-US").requestCode({ "x-lang": "zh" }), { mail: "zh", error: messages.zh.errors.invalidEmail });
});

test("a language guessed from the browser does not change canonical or hreflang", async () => {
  await browser({}, CHINESE).open("/explore");
  assert.equal((await alternatesFor("/explore")).canonical, "/explore");
  await browser({}, "en-US").open("/explore?lang=zh");
  assert.equal((await alternatesFor("/explore")).canonical, "/explore?lang=zh");
});

test("browser code reads the language the page is shown in", () => {
  for (const locale of ["zh", "en"] as const) {
    const page = { documentElement: { lang: messages[locale].htmlLang }, cookie: `lang=${locale === "zh" ? "en" : "zh"}` };
    assert.equal(localeOfPage(page), locale);
  }
  assert.equal(localeOfPage({ documentElement: { lang: "" } }), "en");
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

test("/admin answers a visitor in the same language and with the same cookie as a mistyped address", async () => {
  for (const [query, expected] of [["?lang=zh", "zh"], ["?lang=en", "en"], ["", "zh"]]) {
    const [admin, typo] = [await browser({}, CHINESE).open(`/admin${query}`), await browser({}, CHINESE).open(`/adminn${query}`)];
    const visible = ({ locale, setCookie, res }: typeof admin) => [locale, setCookie, res.headers.get("cache-control"), res.headers.get("vary")];
    assert.equal(admin.locale, expected, query);
    assert.deepEqual(visible(admin), visible(typo), query);
    assert.match(admin.res.headers.get("x-middleware-rewrite") ?? "", /__not-found/);
  }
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
