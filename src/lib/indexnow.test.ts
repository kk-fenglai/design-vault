import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import test, { beforeEach, mock } from "node:test";
import { notifyFromScript, notifyIndexNow, pageChanged, submitUrls } from "./indexnow.ts";
import type { VaultItem } from "./types.ts";

// 跑真的接口;只换掉登录、数据库、别的通知和网络。任何测试都不会真的连 IndexNow
const KEY = "0123456789abcdef";
const SITE = "https://site.example";
const world = { items: new Map<string, VaultItem>(), jobs: [] as (() => Promise<unknown>)[], purgeFails: false };
(globalThis as Record<string, unknown>).__indexnow = world;

const STUBS: Record<string, string> = {
  "next/server": `export { NextResponse } from "next/server.js"; export const after = (job) => globalThis.__indexnow.jobs.push(job);`,
  auth: `export const isAdmin = async () => true, currentUser = async () => null, canAccess = () => true;`,
  blob: `export const deletePrefix = async () => {}, itemPrefix = (id) => id;`,
  discord: `export const announcePublished = async () => {};`,
  push: `export const notifyPublished = async () => {};`,
  locale: `export const apiError = async (code, status) => Response.json({ code }, { status }), errorText = async (key) => key, uploadError = async (err) => { throw err; };`,
  store: `const w = globalThis.__indexnow;
    export const getItem = async (id) => w.items.get(id) ?? null;
    export const listItems = async () => [...w.items.values()];
    export const publishedIds = async (ids) => new Set(ids.filter((id) => w.items.get(id)?.status === "published"));
    export const addItem = async (item) => (w.items.set(item.id, item), true);
    export const updateItem = async (id, patch) => { const it = w.items.get(id); if (!it) return null; patch(it); return it; };
    export const updateItems = async (ids, patch) => { const hit = ids.filter((id) => w.items.has(id)); hit.forEach((id) => patch(w.items.get(id))); return hit.length; };
    export const deleteItems = async (ids) => { const hit = ids.filter((id) => w.items.has(id)); for (const id of hit) w.purgeFails ? (w.items.get(id).status = "draft") : w.items.delete(id);
      return w.purgeFails ? { removed: [], failed: hit } : { removed: hit, failed: [] }; };
    export const applyUploads = async (item, plan) => { if (plan) item.cover = plan.cover; return { files: [], dirs: [] }; };
    export const removeStale = async () => {}, discardUploads = async () => {}, updateItemBytes = async () => {};`,
};
const SRC = new URL("../", import.meta.url);
registerHooks({
  resolve(specifier, context, next) {
    const name = specifier.replace(/^@\/lib\//, "");
    if (STUBS[name] && context.parentURL?.startsWith(SRC.href)) return { url: `stub:${name}`, format: "module", shortCircuit: true };
    if (context.parentURL?.startsWith(SRC.href) && /^(@\/|\.)/.test(specifier) && !specifier.endsWith(".ts")) {
      const url = specifier.startsWith("@/") ? new URL(`${specifier.slice(2)}.ts`, SRC) : new URL(`${specifier}.ts`, context.parentURL);
      if (existsSync(url)) return next(url.href, context);
    }
    if (context.parentURL?.startsWith("stub:")) return next(specifier, { ...context, parentURL: import.meta.url });
    return next(specifier, context);
  },
  load: (url, context, next) => (url.startsWith("stub:") ? { format: "module", source: STUBS[url.slice(5)], shortCircuit: true } : next(url, context)),
});
const load = (path: string) => import(new URL(path.split("/").map(encodeURIComponent).join("/"), SRC).href);
const create = await load("app/api/items/route.ts");
const one = await load("app/api/items/[id]/route.ts");
const files = await load("app/api/items/[id]/files/route.ts");
const bulk = await load("app/api/items/bulk/route.ts");
const keyFile = await load("app/indexnow-key.txt/route.ts");

let reply: (url: string) => Response | Promise<Response> = () => new Response(null, { status: 200 });
const sent: { url: string; body: any }[] = [];
mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
  if (init?.method === "POST") sent.push({ url, body: JSON.parse(String(init.body)) });
  return reply(url);
});
const errors = mock.method(console, "error", () => {});

const item = (id: string, over: Partial<VaultItem> = {}): VaultItem => ({
  id, title: "Title", titleZh: "标题", description: "", tags: [], scope: "site", category: "餐饮", kind: "html", entry: "index.html", cover: "cover-1.webp", coverType: "image",
  status: "published", featured: false, views: 0, createdAt: "2026-12-01T00:00:00.000Z", publishedAt: "2026-12-01T00:00:00.000Z", ...over,
});
const request = (body?: unknown) => new Request("http://x", { method: "POST", body: JSON.stringify(body ?? {}) });
const ctx = (id: string) => ({ params: Promise.resolve({ id }) });
/** 执行响应之后的任务,返回通知过的网址 */
async function notified() {
  await Promise.all(world.jobs.splice(0).map((job) => job()));
  return sent.splice(0).flatMap((s) => s.body.urlList as string[]);
}
const both = (id: string) => [`${SITE}/t/${id}`, `${SITE}/t/${id}?lang=zh`];
const production = () => Object.assign(process.env, { VERCEL_ENV: "production", SITE_URL: SITE, INDEXNOW_KEY: KEY });

beforeEach(() => {
  production();
  reply = () => new Response(null, { status: 200 });
  Object.assign(world, { items: new Map([["live", item("live")], ["draft", item("draft", { status: "draft", publishedAt: undefined })]]), jobs: [], purgeFails: false });
  sent.length = 0;
  errors.mock.resetCalls();
});

test("a notice names the host, the key, the key file and both language addresses", async () => {
  await notifyIndexNow(["live"]);
  assert.deepEqual(sent, [{ url: "https://api.indexnow.org/indexnow", body: { host: "site.example", key: KEY, keyLocation: `${SITE}/indexnow-key.txt`, urlList: both("live") } }]);
});

test("nothing is sent outside production, without the official https domain, or without a valid key", async () => {
  const set = (env: Record<string, string | undefined>) => {
    production();
    for (const [name, value] of Object.entries(env)) value === undefined ? delete process.env[name] : (process.env[name] = value);
  };
  process.env.VERCEL_PROJECT_PRODUCTION_URL = "old.example";
  reply = () => new Response(KEY);
  for (const env of [{ VERCEL_ENV: "preview" }, { VERCEL_ENV: undefined }, { SITE_URL: undefined }, { SITE_URL: " " }, { SITE_URL: "http://localhost:3000" }, { SITE_URL: "https://" }]) {
    set(env);
    await notifyIndexNow(["live"]);
    await notifyFromScript(["live"]);
    assert.equal(sent.length, 0, JSON.stringify(env));
  }
  for (const INDEXNOW_KEY of [undefined, "short", "has spaces in it"]) {
    set({ INDEXNOW_KEY });
    await notifyIndexNow(["live"]);
    assert.equal(sent.length, 0, INDEXNOW_KEY);
  }
  delete process.env.VERCEL_PROJECT_PRODUCTION_URL;
});

test("publishing, editing, replacing files, unpublishing and deleting a public template each send a notice", async () => {
  await one.PATCH(request({ status: "published" }), ctx("draft"));
  assert.deepEqual(await notified(), both("draft"));
  await one.PATCH(request({ category: "电商" }), ctx("live"));
  assert.deepEqual(await notified(), both("live"));
  await files.PUT(request({ plan: { files: [{}], cover: "cover-2.webp" } }), ctx("live"));
  assert.deepEqual(await notified(), both("live"));
  await one.PATCH(request({ status: "draft" }), ctx("live"));
  assert.deepEqual(await notified(), both("live"));
  await one.DELETE(request(), ctx("draft"));
  assert.deepEqual(await notified(), both("draft"));
  const res = await create.POST(request({ title: "New", titleZh: "新", prompt: "p" }));
  assert.deepEqual(await notified(), both((await res.json()).id));
});

test("drafts, saves that change nothing and featuring send no notice", async () => {
  await create.POST(request({ title: "New", titleZh: "新", prompt: "p", status: "draft" }));
  await one.PATCH(request({ category: "电商" }), ctx("draft"));
  await files.PUT(request({ plan: { files: [{}], cover: "cover-2.webp" } }), ctx("draft"));
  await one.PATCH(request({ featured: true, status: "published", category: "餐饮" }), ctx("live"));
  await bulk.POST(request({ ids: ["live", "draft"], action: "feature" }));
  await one.DELETE(request(), ctx("draft"));
  await one.DELETE(request(), ctx("nothere"));
  assert.deepEqual(await notified(), []);
});

test("bulk actions send one request with only the templates whose page changed", async () => {
  world.items.set("live2", item("live2"));
  await bulk.POST(request({ ids: ["live", "draft"], action: "publish" }));
  await Promise.all(world.jobs.splice(0).map((job) => job()));
  assert.equal(sent.length, 1);
  assert.deepEqual(await notified(), both("draft"));
  world.items.get("draft")!.status = "draft";
  await bulk.POST(request({ ids: ["live", "live2", "draft"], action: "draft" }));
  assert.deepEqual(await notified(), [...both("live"), ...both("live2")]);
});

test("a delete that stops halfway still sends a notice, because the page is already gone", async () => {
  world.purgeFails = true;
  assert.equal((await one.DELETE(request(), ctx("live"))).status, 500);
  assert.deepEqual(await notified(), both("live"));
  world.items.set("live", item("live"));
  await bulk.POST(request({ ids: ["live", "draft"], action: "delete" }));
  assert.deepEqual(await notified(), both("live"));
});

test("publishing works the same when IndexNow is down or refuses", async () => {
  const failures: (typeof reply)[] = [() => Promise.reject(new Error("offline")), () => new Response(null, { status: 429 })];
  for (const fail of failures) {
    world.items.set("draft", item("draft", { status: "draft", publishedAt: undefined }));
    reply = fail;
    const res = await one.PATCH(request({ status: "published" }), ctx("draft"));
    assert.deepEqual([res.status, world.items.get("draft")!.status], [200, "published"]);
    await notified();
  }
  assert.equal(errors.mock.callCount(), 2);
  assert.ok(!JSON.stringify(errors.mock.calls.map((c) => c.arguments.map(String))).includes(KEY));
});

test("the key file shows the key and nothing else, or a 404 when there is none", async () => {
  assert.deepEqual([keyFile.GET().status, await keyFile.GET().text()], [200, KEY]);
  delete process.env.INDEXNOW_KEY;
  assert.equal(keyFile.GET().status, 404);
});

test("scripts read the key from the live site and stay silent when it is missing", async () => {
  delete process.env.INDEXNOW_KEY;
  reply = (url) => (url === `${SITE}/indexnow-key.txt` ? new Response(`${KEY}\n`) : new Response(null, { status: 202 }));
  await notifyFromScript(["live"]);
  assert.deepEqual(sent.splice(0).map((s) => [s.body.key, s.body.urlList]), [[KEY, both("live")]]);
  for (const missing of [() => new Response("<html>Not found</html>", { status: 404 }), () => new Response("<html>oops</html>"), () => Promise.reject(new Error("offline"))]) {
    reply = missing;
    await notifyFromScript(["live"]);
  }
  assert.equal(sent.length, 0);
});

test("long lists are split at the protocol limit", async () => {
  assert.deepEqual(await submitUrls(Array.from({ length: 10_001 }, (_, i) => `${SITE}/${i}`), { origin: SITE, key: KEY }), [200, 200]);
  assert.deepEqual(sent.map((s) => s.body.urlList.length), [10_000, 1]);
});

test("a change counts only when visitors could see it", () => {
  const live = item("x");
  assert.equal(pageChanged(live, { ...live, titleZh: "新标题" }), true);
  assert.equal(pageChanged(live, { ...live, status: "draft" }), true);
  assert.equal(pageChanged(live, { ...live, prompt: "p" }), true);
  assert.equal(pageChanged({ ...live, prompt: "p" }, { ...live, prompt: "p2" }), false);
  assert.equal(pageChanged({ ...live, status: "draft" }, { ...live, status: "draft", title: "Other" }), false);
});
