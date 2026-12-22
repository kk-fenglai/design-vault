import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import test, { beforeEach } from "node:test";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import { makeToken } from "./session-token.ts";

// 发布状态:跑真的接口、页面和 store.ts;只换掉外部边界:数据库(带行锁)、对象存储、网络、next 的请求上下文
type Row = { meta: Record<string, unknown>; prompt: string | null; source: unknown; views: number; created_at: string };
type Query = (first: TemplateStringsArray | string[], ...values: unknown[]) => unknown;
const DAY = 86_400_000;
const daysAgo = (n: number) => new Date(Date.now() - n * DAY).toISOString();

const items = new Map<string, Row>();
const locks = new Map<string, Promise<void>>();
const world = { cookie: "", after: [] as (() => Promise<unknown>)[], sql: Object.assign(query(), { json: (v: unknown) => v, begin }) };
(globalThis as Record<string, unknown>).__publish = world;

const pause = () => new Promise((r) => setTimeout(r, 2));
const summary = (id: string) => {
  const r = structuredClone(items.get(id)!);
  return { id, ...r, has_prompt: r.prompt !== null, has_source: r.source !== null, excerpt: null };
};

function query(lock?: (id: string) => Promise<void>): Query {
  return (first, ...v) => {
    if (!("raw" in first)) return first;
    const text = first.join("?").replace(/\s+/g, " ").trim();
    if (!/^(select|insert|update|delete)/.test(text)) return Promise.resolve([]);
    return run(text, v);
  };
  async function run(text: string, v: unknown[]): Promise<unknown[]> {
    await pause();
    const known = (ids: string[]) => ids.filter((id) => items.has(id));
    if (text.startsWith("select token, locale")) return [{ token: "ExponentPushToken[a]", locale: "en" }];
    if (/from users/.test(text)) return [{ email: "owner@example.com", email_display: "owner@example.com", unlocked_at: null, free_item_id: null, invite_code: "x", marketing_opt_in: false, has_password: true }];
    if (/order by created_at desc$/.test(text)) return [...items.keys()].map(summary).sort((a, b) => b.created_at.localeCompare(a.created_at));
    if (/^select .* from items where id (= \?|in \?)( for update)?$/.test(text)) {
      const ids = known([v.at(-1)].flat() as string[]);
      if (text.endsWith("for update")) for (const id of ids) await lock!(id);
      return ids.map(summary);
    }
    if (text.startsWith("insert into items")) {
      const [id, meta, prompt, source, created_at] = v as [string, Row["meta"], string | null, unknown, string];
      if (items.has(id)) return [];
      items.set(id, structuredClone({ meta, prompt, source, views: 0, created_at }));
      return [{ id }];
    }
    if (text.startsWith("update items set meta")) {
      Object.assign(items.get(v.at(-1) as string)!, structuredClone({ meta: v[0] }));
      return [];
    }
    if (text.startsWith("update items set bytes")) return [];
    throw new Error(`unexpected query: ${text}`);
  }
}

async function begin(fn: (tx: unknown) => Promise<unknown>) {
  const held: (() => void)[] = [];
  const lock = async (id: string) => {
    while (locks.has(id)) await locks.get(id);
    let release!: () => void;
    locks.set(id, new Promise((r) => (release = r)));
    held.push(() => {
      locks.delete(id);
      release();
    });
  };
  try {
    return await fn(Object.assign(query(lock), { json: (v: unknown) => v }));
  } finally {
    held.forEach((release) => release());
  }
}

const STUBS: Record<string, string> = {
  "next/headers": `const w = globalThis.__publish;
    export const headers = async () => new Headers();
    export const cookies = async () => ({ get: (name) => (name === "dv_session" && w.cookie ? { value: w.cookie } : undefined) });`,
  "next/link": `import { createElement } from "react"; export default ({ href, children }) => createElement("a", { href }, children);`,
  "next/navigation": `export const notFound = () => { throw new Error("notFound"); };
    export const useRouter = () => ({}), usePathname = () => "/explore", useSearchParams = () => new URLSearchParams();`,
  "next/server": `export { NextResponse } from "next/server.js"; export const after = (fn) => globalThis.__publish.after.push(fn);`,
  db: `export const sql = globalThis.__publish.sql;`,
  blob: `export const itemPrefix = (id) => "items/" + id + "/", itemKey = (id, rel) => itemPrefix(id) + rel;
    export const listPrefix = async () => [];
    export const headObject = 0, getObject = 0, presignGet = 0, deleteKeys = 0, deletePrefix = 0, putObject = 0, readRange = 0;`,
};
const SRC = new URL("../", import.meta.url);
registerHooks({
  resolve(specifier, context, next) {
    const inSrc = context.parentURL?.startsWith(SRC.href);
    const name = specifier.replace(/^(@\/lib|\.)\//, "").replace(/\.ts$/, "");
    if (STUBS[name] && inSrc) return { url: `stub:${name}`, format: "module", shortCircuit: true };
    if (inSrc && /^(@\/|\.)/.test(specifier) && !/\.ts$/.test(specifier)) {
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

const SECRET = "publish-test-secret";
Object.assign(process.env, { SESSION_SECRET: SECRET, ADMIN_EMAIL: "owner@example.com", DISCORD_WEBHOOK_URL: "https://discord.example/hook", EXPO_PUSH_URL: "https://expo.example/send" });
const load = (path: string) => import(new URL(path.split("/").map(encodeURIComponent).join("/"), SRC).href);
const create = (await load("app/api/items/route.ts")) as { GET: (r: Request) => Promise<Response>; POST: (r: Request) => Promise<Response> };
const { GET: getOne, PATCH } = (await load("app/api/items/[id]/route.ts")) as { GET: (r: Request, c: { params: Promise<{ id: string }> }) => Promise<Response>; PATCH: (r: Request, c: { params: Promise<{ id: string }> }) => Promise<Response> };
const bulk = (await load("app/api/items/bulk/route.ts")) as { POST: (r: Request) => Promise<Response> };

let sent: { discord: string[]; push: string[] };
globalThis.fetch = (async (url: string | URL, init: RequestInit) => {
  const body = JSON.parse(String(init.body));
  if (String(url).includes("discord")) sent.discord.push(body.embeds[0].url.split("/t/")[1]);
  else sent.push.push(...body.map((m: { data: { id: string } }) => m.data.id));
  return Response.json({ data: [] });
}) as typeof fetch;

beforeEach(() => {
  items.clear();
  locks.clear();
  world.after = [];
  world.cookie = makeToken("admin", Date.now() + 60_000, SECRET);
  sent = { discord: [], push: [] };
});

const json = (method: string, body: unknown) => new Request("http://x/api", { method, body: JSON.stringify(body) });
/** 库里已有的模板;没有 publishedAt 就是这次改动之前的旧数据 */
function seed(id: string, status: "draft" | "published", createdAt: string, { views = 0, ...meta }: Record<string, unknown> & { views?: number } = {}) {
  items.set(id, {
    meta: { id, title: `Title ${id}`, titleZh: `标题 ${id}`, description: "", scope: "site", category: "作品集", tags: [], kind: "snippet", status, featured: false, createdAt, ...meta },
    prompt: "p", source: null, views, created_at: createdAt,
  });
}
const viaEditor = async (id: string, status: string) => assert.equal((await PATCH(json("PATCH", { status }), { params: Promise.resolve({ id }) })).status, 200);
const viaBulk = async (id: string, status: string) => assert.equal((await bulk.POST(json("POST", { ids: [id], action: status === "published" ? "publish" : "draft" }))).status, 200);
const WAYS = { editor: viaEditor, bulk: viaBulk };
const flush = async () => {
  await Promise.all(world.after.splice(0).map((fn) => fn()));
  return sent;
};
const newest = async () => ((await (await create.GET(new Request("http://x/api/items"))).json()) as { id: string; createdAt: string }[]);
const order = async () => (await newest()).map((i) => i.id);
const today = new Date().toISOString().slice(0, 10);

for (const [way, set] of Object.entries(WAYS)) {
  test(`${way}: an old draft counts as new on the day it is published, everywhere a visitor sees a date`, async () => {
    seed("olddraft", "draft", daysAgo(40));
    seed("newer", "published", daysAgo(3));
    await set("olddraft", "published");
    assert.deepEqual(await order(), ["olddraft", "newer"]);
    assert.equal((await newest())[0].createdAt.slice(0, 10), today, "the iOS app sorts by createdAt itself");
    const one = (await (await getOne(new Request("http://x/api"), { params: Promise.resolve({ id: "olddraft" }) })).json()) as { createdAt: string };
    assert.equal(one.createdAt, (await newest())[0].createdAt, "the app shows the same date in the list and on the detail screen");

    const explore = renderToStaticMarkup(await (await load("app/(site)/explore/page.tsx")).default());
    assert.ok(explore.indexOf('href="/t/olddraft"') < explore.indexOf('href="/t/newer"') && explore.includes('href="/t/olddraft"'));

    const detail = renderToStaticMarkup(await (await load("app/(site)/t/[id]/page.tsx")).default({ params: Promise.resolve({ id: "olddraft" }) }));
    assert.match(detail, new RegExp(`Added</dt><dd[^>]*>${today}`));
    assert.ok(detail.includes(`"datePublished":"${today}`) && detail.includes(`"dateCreated":"${daysAgo(40).slice(0, 10)}`));

    const sitemap = (await (await load("app/sitemap.ts")).default()) as { url: string; lastModified?: Date }[];
    for (const path of ["/explore", "/t/olddraft"]) assert.equal(sitemap.find((e) => e.url.endsWith(path))?.lastModified?.toISOString().slice(0, 10), today, path);
  });

  test(`${way}: taking a template down and publishing it again sends nothing and keeps its place`, async () => {
    seed("again", "draft", daysAgo(40));
    await set("again", "published");
    assert.deepEqual(await flush(), { discord: ["again"], push: ["again"] });
    const first = items.get("again")!.meta.publishedAt;
    await set("again", "draft");
    await set("again", "published");
    assert.deepEqual(await flush(), { discord: ["again"], push: ["again"] });
    assert.equal(items.get("again")!.meta.publishedAt, first);
  });

  test(`${way}: a template published before the date was recorded is never announced again`, async () => {
    seed("legacy", "published", daysAgo(40));
    seed("newer", "published", daysAgo(3));
    await set("legacy", "draft");
    await set("legacy", "published");
    assert.deepEqual(await flush(), { discord: [], push: [] });
    assert.deepEqual(await order(), ["newer", "legacy"]);
  });

  test(`${way}: of the drafts without a date, only the ones with no views are new`, async () => {
    seed("withdrawn", "draft", daysAgo(40), { views: 12 });
    seed("unseen", "draft", daysAgo(40));
    await set("withdrawn", "published");
    await set("unseen", "published");
    assert.deepEqual(await flush(), { discord: ["unseen"], push: ["unseen"] });
    assert.deepEqual(await order(), ["unseen", "withdrawn"]);
  });
}

test("publishing the same draft from several places at once announces it once", async () => {
  seed("race", "draft", daysAgo(1));
  await Promise.all([viaEditor("race", "published"), viaBulk("race", "published"), viaBulk("race", "published"), viaEditor("race", "published")]);
  assert.deepEqual(await flush(), { discord: ["race"], push: ["race"] });
});

test("a new template is announced when it goes straight to published, and only then", async () => {
  const body = { title: "New", titleZh: "新", prompt: "p" };
  const made = (await (await create.POST(json("POST", { ...body, itemId: "direct", status: "published" }))).json()) as { createdAt: string; publishedAt: string };
  assert.equal(made.publishedAt, made.createdAt);
  await create.POST(json("POST", { ...body, itemId: "kept", status: "draft" }));
  assert.deepEqual(await flush(), { discord: ["direct"], push: ["direct"] });
  assert.equal(items.get("kept")!.meta.publishedAt, undefined);
  await viaEditor("direct", "draft");
  await viaEditor("direct", "published");
  assert.deepEqual(await flush(), { discord: ["direct"], push: ["direct"] });
});
