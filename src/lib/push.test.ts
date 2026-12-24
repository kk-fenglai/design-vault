import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { after, before, test } from "node:test";
import type postgres from "postgres";
import { setStatus } from "./publish.ts";
import { isExpoPushToken, notifyPublished, pushMessages, sendPush, type PushMessage } from "./push.ts";

const item = { id: "abc123def456", title: "Aurora Hero", titleZh: "极光首屏", description: "Gradient hero", descriptionZh: "渐变首屏" };
const token = (n: number) => `ExponentPushToken[t${n}]`;

/** Fake Expo endpoint: records each batch; tokens listed in `dead` get a DeviceNotRegistered ticket; /hang never answers. */
const batches: PushMessage[][] = [];
const dead = new Set<string>();
let server: Server;
let base = "";

before(async () => {
  server = createServer((req, res) => {
    if (req.url === "/hang") return;
    if (req.url === "/fail") return res.writeHead(500).end();
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      const batch = JSON.parse(body) as PushMessage[];
      batches.push(batch);
      const data = batch.map((m) => (dead.has(m.to) ? { status: "error", details: { error: "DeviceNotRegistered" } } : { status: "ok", id: "r" }));
      res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify({ data }));
    });
  });
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  process.env.EXPO_PUSH_URL = `${base}/send`;
});

after(() => server.close());

function reset() {
  batches.length = 0;
  dead.clear();
}

test("accepts only Expo push tokens", () => {
  assert.equal(isExpoPushToken("ExponentPushToken[abc_DEF-123]"), true);
  assert.equal(isExpoPushToken("ExpoPushToken[abc]"), true);
  for (const bad of ["", "abc", "ExponentPushToken[]", "ExponentPushToken[a b]", "xExponentPushToken[a]", 42, null]) assert.equal(isExpoPushToken(bad), false);
});

test("titles and bodies follow each device's language, Chinese falls back to English", () => {
  const [en, zh] = pushMessages([item], [{ token: token(1), locale: "en" }, { token: token(2), locale: "zh" }]);
  assert.deepEqual(en, { to: token(1), title: "New template · Aurora Hero", body: "Gradient hero", data: { id: item.id }, sound: "default" });
  assert.equal(zh.title, "新模板 · 极光首屏");
  assert.equal(zh.body, "渐变首屏");
  const [bare] = pushMessages([{ id: "x", title: "Only English", description: "" }], [{ token: token(3), locale: "zh" }]);
  assert.equal(bare.title, "新模板 · Only English");
  assert.equal(bare.body, undefined);
});

test("one message per template per device", () => {
  const out = pushMessages([item, { ...item, id: "second" }], [{ token: token(1), locale: "en" }, { token: token(2), locale: "en" }]);
  assert.deepEqual(out.map((m) => `${m.data.id}:${m.to}`), [`${item.id}:${token(1)}`, `${item.id}:${token(2)}`, `second:${token(1)}`, `second:${token(2)}`]);
});

test("sends in batches of 100 and returns DeviceNotRegistered tokens", async () => {
  reset();
  dead.add(token(5)).add(token(150));
  const messages = pushMessages([item], Array.from({ length: 250 }, (_, i) => ({ token: token(i), locale: "en" as const })));
  const gone = await sendPush(messages);
  assert.deepEqual(batches.map((b) => b.length), [100, 100, 50]);
  assert.deepEqual(gone.sort(), [token(150), token(5)]);
});

test("a hung or failing endpoint neither throws nor waits past the timeout", async () => {
  const messages = pushMessages([item], [{ token: token(1), locale: "en" }]);
  const start = Date.now();
  assert.deepEqual(await sendPush(messages, { url: `${base}/hang`, timeoutMs: 300 }), []);
  assert.ok(Date.now() - start < 2000, "gave up near the timeout");
  assert.deepEqual(await sendPush(messages, { url: `${base}/fail` }), []);
});

/** Stands in for postgres.js: the token query returns `rows`, `sql(list)` and the delete are recorded. */
function fakeSql(rows: { token: string; locale: string }[] | Error) {
  const deleted: string[][] = [];
  const sql = ((first: TemplateStringsArray | string[], ...values: unknown[]) => {
    if (!("raw" in first)) return { list: first };
    const text = first.join("?");
    if (text.startsWith("select")) return rows instanceof Error ? Promise.reject(rows) : Promise.resolve(rows);
    if (text.startsWith("delete")) deleted.push((values[0] as { list: string[] }).list);
    return Promise.resolve([]);
  }) as unknown as postgres.Sql;
  return { sql, deleted };
}

test("notifyPublished sends to every stored device and deletes the unregistered ones", async () => {
  reset();
  dead.add(token(2));
  const db = fakeSql([{ token: token(1), locale: "en" }, { token: token(2), locale: "zh" }]);
  await notifyPublished([item], db.sql);
  assert.deepEqual(batches.flat().map((m) => m.title), ["New template · Aurora Hero", "新模板 · 极光首屏"]);
  assert.deepEqual(db.deleted, [[token(2)]]);
});

test("an inner page is pushed when first published, once per device in its language, and not again after a takedown", async () => {
  reset();
  const db = fakeSql([{ token: token(1), locale: "en" }, { token: token(2), locale: "zh" }]);
  const inner = { ...item, id: "inner0000001", scope: "inner" as const, status: "draft" as const, createdAt: "2026-12-01T00:00:00.000Z" };
  for (const status of ["published", "draft", "published"] as const) if (setStatus(inner, status)) await notifyPublished([inner], db.sql);
  assert.deepEqual(batches.flat().map((m) => [m.to, m.title, m.data.id]), [
    [token(1), "New template · Aurora Hero", inner.id],
    [token(2), "新模板 · 极光首屏", inner.id],
  ]);
});

test("notifyPublished skips quietly before the table exists", async () => {
  reset();
  const missing = Object.assign(new Error('relation "push_tokens" does not exist'), { code: "42P01" });
  const errors: unknown[] = [];
  const log = console.error;
  console.error = (...args: unknown[]) => errors.push(args);
  try {
    await notifyPublished([item], fakeSql(missing).sql);
    await notifyPublished([item], fakeSql(missing).sql);
  } finally {
    console.error = log;
  }
  assert.equal(batches.length, 0);
  assert.equal(errors.length, 1, "logged once");
});
