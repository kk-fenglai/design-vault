import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import test, { beforeEach } from "node:test";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { zipSync } from "fflate";
import ts from "typescript";
import { signFilesSegment } from "./draft-files.ts";
import { makeToken } from "./session-token.ts";

// 草稿不能从任何公开入口露出来。跑真的路由、页面、auth.ts 和 store.ts;只换掉外部边界:数据库、对象存储、next 的请求上下文
type Row = Record<string, unknown>;
const world = {
  status: "draft" as string | null,
  dbDown: false,
  cookie: undefined as string | undefined,
  queries: [] as string[],
  zip: zipSync({ "index.html": new Uint8Array([60]) }),
  sql(strings: TemplateStringsArray, ...values: unknown[]): Promise<Row[]> {
    const text = strings.join("?");
    // auth.ts / store.ts 加载时拼的列名片段,不是查询
    if (!/^\s*(select|update|insert|delete)/i.test(text)) return Promise.resolve([]);
    world.queries.push(text);
    if (world.dbDown) return Promise.reject(new Error("db down"));
    if (/from users/.test(text)) return Promise.resolve([USERS[values[0] as string]].filter(Boolean));
    const visible = (id: unknown) => id === ID && (world.status === "published" || (world.status && !/'published'/.test(text)));
    if (/^\s*update items set views/.test(text)) return Promise.resolve(visible(values[0]) ? [{ views: 1 }] : []);
    if (/^select id from items/.test(text)) return Promise.resolve(visible(ID) ? [{ id: ID }] : []);
    if (/order by created_at/.test(text)) return Promise.resolve([row(ID, world.status), row("other1", "published")]);
    if (/select meta, prompt/.test(text)) return Promise.resolve([row(String(values[0]), "published")]);
    if (/from items/.test(text)) return Promise.resolve(world.status && values[0] === ID ? [{ status: world.status }] : []);
    throw new Error(`unexpected query: ${text}`);
  },
};
(globalThis as Record<string, unknown>).__world = world;

const row = (id: string, status: string | null): Row => ({
  meta: { id, title: `Title ${id}`, description: "", scope: "site", category: "作品集", tags: [], kind: "site", entry: "site/index.html", cover: "cover.webp", coverType: "image", status, featured: true, createdAt: "2026-12-01T00:00:00.000Z" },
  views: 5, has_prompt: true, has_source: true, excerpt: null, prompt: "p", source: null,
});
const user = (email: string, unlocked: boolean): Row => ({
  email, email_display: email, unlocked_at: unlocked ? new Date() : null, free_item_id: null, invite_code: "x", marketing_opt_in: false, has_password: true,
});
const USERS: Record<string, Row> = { admin: user("owner@example.com", false), member: user("m@example.com", true), basic: user("b@example.com", false) };

const STUBS: Record<string, string> = {
  "next/headers": `const w = globalThis.__world;
    export const headers = async () => new Headers();
    export const cookies = async () => ({ get: () => (w.cookie ? { value: w.cookie } : undefined) });`,
  "next/link": `import { createElement } from "react"; export default ({ href, children }) => createElement("a", { href }, children);`,
  "next/navigation": `export const useRouter = () => ({}); export const useSearchParams = () => new URLSearchParams(); export const notFound = () => { throw new Error("notFound"); };`,
  db: `export const sql = globalThis.__world.sql;`,
  blob: `const MB = 1024 * 1024;
    const size = (key) => (key.includes("missing") ? null : key.includes("big") ? 5 * MB : 10);
    export const itemPrefix = (id) => "items/" + id + "/";
    export const itemKey = (id, rel) => itemPrefix(id) + rel;
    export const headObject = async (key) => size(key) === null ? null : { size: size(key), etag: '"e"', lastModified: new Date(0) };
    export const getObject = async (key) => new Blob([key.endsWith(".zip") ? globalThis.__world.zip : "0123456789"]).stream();
    export const presignGet = async (key) => "https://r2.example/" + key;
    export const deleteKeys = 0, deletePrefix = 0, listPrefix = 0, putObject = 0, readRange = 0;`,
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

const ID = "31a668735cd9";
const SECRET = "route-test-secret";
Object.assign(process.env, { SESSION_SECRET: SECRET, ADMIN_EMAIL: "owner@example.com" });
const load = (path: string) => import(new URL(path.split("/").map(encodeURIComponent).join("/"), SRC).href);
const { GET } = (await load("app/files/[id]/[...path]/route.ts")) as {
  GET: (req: Request, ctx: { params: Promise<{ id: string; path: string[] }> }) => Promise<Response>;
};

const FILES = {
  html: "site-abc/index.html",
  asset: "site-abc/3d/me.glb",
  legacyAsset: "site/3d/me.glb",
  legacyHtml: "index.html",
  bigAsset: "site-abc/big.mp4",
  cover: "cover-abc.webp",
  legacyCover: "cover.webp",
  media: "media-abc.png",
  zip: "source-abc.zip",
  legacyZip: "source.zip",
  model: "model-abc.glb",
  bigModel: "model-big.glb",
};
const as = (who: keyof typeof USERS | null) => { world.cookie = who ? makeToken(who, Date.now() + 60_000, SECRET) : undefined; };
const get = (path: string, id = ID, headers: Record<string, string> = {}) =>
  GET(new Request(`http://x/files/${id}/${path}`, { headers }), { params: Promise.resolve({ id, path: path.split("/") }) });
const shape = async (res: Response) => ({ status: res.status, headers: [...res.headers], body: await res.text() });

beforeEach(() => {
  Object.assign(world, { status: "draft", dbDown: false, cookie: undefined, queries: [] });
});

test("a draft's files look exactly like a missing template to visitors and unlocked members", async () => {
  const missing = await shape(await get(FILES.html, "nothere"));
  assert.equal(missing.status, 404);
  assert.deepEqual(missing.headers.find(([k]) => k === "cache-control"), ["cache-control", "private, no-store"]);
  for (const who of [null, "basic", "member"] as const) {
    as(who);
    for (const path of Object.values(FILES)) assert.deepEqual(await shape(await get(path)), missing, `${who} ${path}`);
  }
});

test("the admin gets every draft file, and nothing may cache it", async () => {
  as("admin");
  for (const path of Object.values(FILES)) {
    const res = await get(path);
    assert.equal(res.status, path.includes("big") ? 302 : 200, path);
    assert.equal(res.headers.get("cache-control"), "private, no-store", path);
  }
  const conditional: Record<string, string>[] = [{ "if-none-match": '"e"' }, { range: "bytes=0-3" }, { range: "bytes=99-" }];
  for (const headers of conditional) {
    const res = await get(FILES.asset, ID, headers);
    assert.ok([304, 206, 416].includes(res.status));
    assert.equal(res.headers.get("cache-control"), "private, no-store");
  }
});

test("page assets load through the signed prefix with no cookie, other templates and downloads do not", async () => {
  const segment = signFilesSegment(ID, SECRET);
  const html = await get(`${segment}/${FILES.html}`);
  assert.equal(html.status, 200);
  assert.equal(html.headers.get("referrer-policy"), "strict-origin");
  assert.equal(html.headers.get("access-control-allow-origin"), "*");
  assert.equal((await get(`${segment}/${FILES.asset}`)).status, 200);
  assert.equal((await get(`${segment}/${FILES.bigAsset}`)).status, 302);
  assert.equal((await get(`${segment}/${FILES.zip}`)).status, 404);
  assert.equal((await get(`${segment}/${FILES.model}`)).status, 404);
  assert.equal((await get(`${signFilesSegment("other", SECRET)}/${FILES.html}`)).status, 404);
  assert.equal((await get(`${signFilesSegment(ID, SECRET, Date.now() - 3 * 60 * 60 * 1000)}/${FILES.html}`)).status, 404);
});

test("publishing again restores public files with the same cache headers as before", async () => {
  world.status = "published";
  const asset = "public, max-age=3600, stale-while-revalidate=86400";
  const expected: [string, number, string][] = [
    [FILES.html, 200, "no-cache"],
    [FILES.asset, 200, asset],
    [FILES.legacyAsset, 200, asset],
    [FILES.cover, 200, "public, max-age=31536000, immutable"],
    [FILES.legacyCover, 200, asset],
    [FILES.media, 200, asset],
    [FILES.bigAsset, 302, "private, max-age=300"],
    [FILES.zip, 403, "private, no-store"],
    [FILES.model, 403, "private, no-store"],
  ];
  for (const [path, status, cache] of expected) {
    const res = await get(path);
    assert.deepEqual([res.status, res.headers.get("cache-control")], [status, cache], path);
    assert.equal(res.headers.get("referrer-policy"), null);
  }
  as("member");
  assert.deepEqual([(await get(FILES.zip)).status, (await get(FILES.zip)).headers.get("cache-control")], [200, "private, max-age=3600"]);
  assert.equal((await get(FILES.bigModel)).headers.get("cache-control"), "private, no-store");
});

test("when the status query fails nothing is served, whoever asks", async (t) => {
  t.mock.method(console, "error", () => {});
  world.dbDown = true;
  for (const who of [null, "member", "admin"] as const) {
    as(who);
    for (const path of [FILES.html, FILES.zip, `${signFilesSegment(ID, SECRET)}/${FILES.asset}`]) {
      const res = await get(path);
      assert.deepEqual([res.status, res.headers.get("cache-control"), await res.text()], [503, "private, no-store", "Service unavailable"]);
    }
  }
});

test("a public asset costs one query that reads only the status", async () => {
  world.status = "published";
  await get(FILES.asset);
  assert.deepEqual(world.queries, ["select meta->>'status' as status from items where id = ?"]);
});

test("a draft leaves every public list and comes back when published", async () => {
  const text = async (res: Response) => res.text();
  const publicLists: Record<string, () => Promise<string>> = {
    "/api/items": async () => text(await (await load("app/api/items/route.ts")).GET(new Request("http://x/api/items?scopes=inner"))),
    "/api/search": async () => text(await (await load("app/api/search/route.ts")).GET(new Request("http://x/api/search?q=title"))),
    "/sitemap.xml": async () => JSON.stringify(await (await load("app/sitemap.ts")).default()),
    "/llms.txt": async () => text(await (await load("app/llms.txt/route.ts")).GET()),
    "/sites/portfolio": async () => JSON.stringify(await (await load("app/(site)/category-page.tsx")).CategoryPage({ scope: "site", params: Promise.resolve({ category: "portfolio" }) })),
    "/llms-full.txt": async () => text(await (await load("app/llms-full.txt/route.ts")).GET()),
  };
  for (const [path, read] of Object.entries(publicLists)) {
    world.status = "draft";
    const hidden = await read();
    assert.ok(hidden.includes("other1") && !hidden.includes(ID), path);
    world.status = "published";
    assert.ok((await read()).includes(ID), path);
  }
});

test("terms list an exception only while its template is published, and the anchor is always there", async () => {
  const { default: TermsPage } = await load("app/(site)/terms/page.tsx");
  const render = async () => renderToStaticMarkup(await TermsPage());
  const heading = "Template-specific exceptions";
  const hidden = await render();
  assert.ok(!hidden.includes(heading) && !hidden.includes(`/t/${ID}`) && !hidden.includes("Sen Zheng"));
  assert.ok(hidden.includes('id="license-exceptions"'));
  world.status = "published";
  const shown = await render();
  assert.ok(shown.includes(heading) && shown.includes(`/t/${ID}`) && shown.includes("Sen Zheng"));
  assert.ok(shown.indexOf('id="license-exceptions"') < shown.indexOf(heading));
});

test("the view counter answers a draft like a missing template", async () => {
  const { POST } = await load("app/api/items/[id]/view/route.ts");
  const view = async (id: string) => shape(await POST(new Request("http://x"), { params: Promise.resolve({ id }) }));
  const missing = await view("nothere");
  assert.equal(missing.status, 404);
  assert.deepEqual(await view(ID), missing);
  world.status = "published";
  assert.equal((await view(ID)).status, 200);
});
