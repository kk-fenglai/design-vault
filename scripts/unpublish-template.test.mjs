import assert from "node:assert/strict";
import { test } from "node:test";
import { setStatus } from "../src/lib/publish.ts";
import { run } from "./unpublish-template.mjs";

const ID = "0123456789ab";
const OTHER = "ba9876543210";
const DATABASE_URL = "postgres://fake-user:fake-pass@fake-host.example/fake-db";
const CREATED = "2026-11-01T00:00:00.000Z";
const PUBLISHED = "2026-11-02T00:00:00.000Z";
const meta = (over = {}) => ({ id: ID, title: "Fake title", titleZh: "假标题", tags: ["a", "b"], featured: true, status: "published", createdAt: CREATED, publishedAt: PUBLISHED, ...over });

/** 内存版的 items 表。update 语句里写了哪个条件才按哪个条件过滤,漏写条件就会改到别的行 */
function fakeDb(rows, { onUpdate = () => {}, afterCommit = () => {} } = {}) {
  let table = structuredClone(rows);
  const query = async (strings, ...params) => {
    const text = strings.join("?");
    const hits = Object.keys(table).filter(
      (id) => (!/where id = \?/.test(text) || id === params.at(-1)) && (!/meta->>'status' = 'published'/.test(text) || table[id].status === "published"),
    );
    if (text.startsWith("update")) {
      assert.match(text, /^update items set meta = meta \|\| \?/);
      for (const id of hits) Object.assign(table[id], structuredClone(params[0].json));
      onUpdate(table);
    } else assert.match(text, /^select /);
    return hits.map((id) => structuredClone({ meta: table[id], status: table[id].status }));
  };
  query.json = (value) => ({ json: value });
  const sql = Object.assign(query, {
    begin: async (work) => {
      const before = structuredClone(table);
      try {
        await work(query);
      } catch (err) {
        table = before;
        throw err;
      }
      afterCommit(table);
    },
    end: async () => {},
  });
  return { sql, rows: () => table };
}

async function runWith(db, env = {}) {
  const lines = [];
  let connected = 0;
  const code = await run({
    env: { TEMPLATE_ID: ID, DATABASE_URL, ...env },
    connect: async () => (connected++, db.sql),
    log: (line) => lines.push(line),
  });
  const text = lines.join("\n");
  assert.doesNotMatch(text, /fake-(user|pass|host|db)/);
  return { code, lines, text, connected };
}

test("已发布改成草稿,别的字段和别的模板不变", async () => {
  const db = fakeDb({ [ID]: meta(), [OTHER]: meta({ id: OTHER }) });
  const { code, lines } = await runWith(db);
  assert.equal(code, 0);
  assert.deepEqual(db.rows(), { [ID]: meta({ status: "draft" }), [OTHER]: meta({ id: OTHER }) });
  assert.deepEqual(lines, [`模板 ${ID}  Fake title`, "改前 published", "改后 draft(已重新读取确认)"]);
});

test("旧模板没有 publishedAt:下架时补上收录时间,再发布不会又算第一次", async () => {
  const old = meta();
  delete old.publishedAt;
  const db = fakeDb({ [ID]: old });
  assert.equal((await runWith(db)).code, 0);
  const row = db.rows()[ID];
  assert.deepEqual(row, meta({ status: "draft", publishedAt: CREATED }));
  assert.equal(setStatus(row, "published"), false);
});

test("重复运行:说明已经是草稿,正常结束", async () => {
  const db = fakeDb({ [ID]: meta() });
  await runWith(db);
  const { code, text } = await runWith(db);
  assert.equal(code, 0);
  assert.match(text, /已经是草稿/);
  assert.deepEqual(db.rows(), { [ID]: meta({ status: "draft" }) });
});

test("找不到模板:失败", async () => {
  const db = fakeDb({ [OTHER]: meta({ id: OTHER }) });
  const { code, text } = await runWith(db);
  assert.equal(code, 1);
  assert.match(text, /找不到/);
  assert.deepEqual(db.rows(), { [OTHER]: meta({ id: OTHER }) });
});

test("编号格式不对:失败,不连接数据库,不回显输入", async () => {
  for (const id of ["", undefined, "0123456789a", "0123456789abc", "0123456789AB", "0123456789xy", ` ${ID}`, `${ID}\n`, `${ID}\n::warning::x`, "' or 1=1 --"]) {
    const { code, lines, connected } = await runWith(fakeDb({ [ID]: meta() }), { TEMPLATE_ID: id });
    assert.equal(code, 1);
    assert.equal(connected, 0);
    assert.equal(lines.length, 1);
    assert.match(lines[0], /^没有完成。原因:编号格式不对/);
  }
});

test("没有 status 的旧行:不改,失败并说明", async () => {
  const old = meta();
  delete old.status;
  const db = fakeDb({ [ID]: old });
  const { code, text } = await runWith(db);
  assert.equal(code, 1);
  assert.match(text, /不算已发布,没有改/);
  assert.deepEqual(db.rows(), { [ID]: old });
});

test("别的字段跟着变了:撤销并失败", async () => {
  const db = fakeDb({ [ID]: meta() }, { onUpdate: (table) => (table[ID].featured = false) });
  const { code, text } = await runWith(db);
  assert.equal(code, 1);
  assert.match(text, /已撤销/);
  assert.deepEqual(db.rows(), { [ID]: meta() });
});

test("改完重新读取不是草稿:失败", async () => {
  const db = fakeDb({ [ID]: meta() }, { afterCommit: (table) => (table[ID].status = "published") });
  const { code, text } = await runWith(db);
  assert.equal(code, 1);
  assert.match(text, /状态不是 draft/);
});

test("标题里的换行和 GitHub 命令不会生效", async () => {
  const title = "Fake\n::error::x\r\u2028##[add-mask]y\u001b[31m";
  const { code, lines } = await runWith(fakeDb({ [ID]: meta({ title }) }));
  assert.equal(code, 0);
  assert.equal(lines.length, 3);
  assert.doesNotMatch(lines.join(""), /[\p{C}\p{Zl}\p{Zp}]|::|##\[/u);
  assert.match(lines[0], new RegExp(`^模板 ${ID}  Fake `));
});

test("数据库报错只写错误代码", async () => {
  const err = Object.assign(new Error(`getaddrinfo ENOTFOUND fake-host.example ${DATABASE_URL}`), { code: "ENOTFOUND" });
  const db = fakeDb({ [ID]: meta() });
  db.sql.begin = async () => {
    throw err;
  };
  const { code, lines } = await runWith(db, { GITHUB_ACTIONS: "true" });
  assert.equal(code, 1);
  assert.deepEqual(lines, ["::error::没有完成。原因:数据库出错(ENOTFOUND)。不确定有没有改成,可以再运行一次查看"]);
});
