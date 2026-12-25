// 「Scan live templates」工作流的三个脚本和它的安全边界。不需要密钥、网络和浏览器。
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { unzipSync } from "fflate";
import { LEVELS } from "../.claude/skills/site-to-template/scripts/gate/limits.mjs";
import * as check from "./live-scan-check.mjs";
import * as fetcher from "./live-scan-fetch.mjs";
import * as reporter from "./live-scan-report.mjs";

const A = "a".repeat(12), B = "b".repeat(12), C = "c".repeat(12), DRAFT = "d".repeat(12);
const SECRET = "PAGE-COPY-https://bucket.example/secret";
const read = (file) => readFile(new URL(file, import.meta.url), "utf8");
const root = await mkdtemp(path.join(tmpdir(), "live-scan-"));
after(() => rm(root, { recursive: true, force: true }));
const newDir = () => mkdtemp(path.join(root, "t-"));
const writeSelf = (file, row) => writeFileSync(file, JSON.stringify(row));

test("编号:各种分隔都认,换行被输入框去掉而连成一串也认,重复的只算一次", () => {
  for (const text of [`${A} ${B}`, `${A}\n${B}`, `${A},${B}、${A}`, `["${A}", "${B}"]`, `${A}${B}`, `  ${A.toUpperCase()};${B} `]) assert.deepEqual(fetcher.parseIds(text), [A, B], text);
  assert.deepEqual(fetcher.parseIds(""), []);
});

test("编号写错时说第几段,不复述内容", () => {
  for (const bad of ["xyz", A.slice(1), `${A}1`]) {
    assert.throws(() => fetcher.parseIds(`${A} ${bad}`), (err) => /第 2 段/.test(err.message) && !err.message.includes(bad));
  }
});

test("一次贴 48 个也行;先查 5 个,其余留到下次", () => {
  const ids = Array.from({ length: 48 }, (_, i) => i.toString(16).padStart(12, "0"));
  const published = ids.map((id) => ({ id, entry: "index.html" }));
  const { now, rest } = fetcher.choose(published, fetcher.parseIds(ids.join("")), "5");
  assert.deepEqual(now.map((i) => i.id), ids.slice(0, 5));
  assert.deepEqual(rest, ids.slice(5));
  assert.equal(fetcher.choose(published, [], "all").now.length, 48);
});

const objects = {
  [`items/${A}/index-1.html`]: "<h1>A</h1>",
  [`items/${A}/source-1.zip`]: SECRET,
  [`items/${A}/model-1.glb`]: SECRET,
  [`items/${B}/site-2/index.html`]: "<h1>B</h1>",
  [`items/${B}/site-2/about.html`]: "about",
  [`items/${B}/site-2/assets/a.js`]: "1",
  [`items/${B}/site-2/App.tsx`]: SECRET,
  [`items/${B}/site-2/prompt.md`]: SECRET,
  [`items/${B}/site-1/index.html`]: SECRET,
  [`items/${B}/source-2.zip`]: SECRET,
  [`items/${B}/cover-2.webp`]: SECRET,
};
const published = [{ id: A, entry: "index-1.html" }, { id: B, entry: "site-2/index.html" }];
const store = {
  list: async (prefix) => Object.entries(objects).filter(([key]) => key.startsWith(prefix)).map(([key, body]) => ({ key, size: body.length })),
  get: async (key) => Buffer.from(objects[key]),
};
const env = { DATABASE_URL: "postgres://user:pw@db.example/x", S3_ENDPOINT: "https://endpoint.example", S3_BUCKET: "bucket-name", S3_ACCESS_KEY_ID: "KEYID-1", S3_SECRET_ACCESS_KEY: "SECRET-1" };

async function runFetch({ ids = "", limit = "all", items = published, from = store, ...options } = {}) {
  const dir = await newDir();
  const event = path.join(dir, "event.json");
  await writeFile(event, JSON.stringify({ inputs: { ids, limit } }));
  const lines = [];
  const connect = async () => ({ listPublished: async () => items, store: from, end: async () => {} });
  const code = await fetcher.run({ env: { ...env, GITHUB_EVENT_PATH: event }, dir, connect, log: (l) => lines.push(l), ...options });
  const manifest = JSON.parse(await readFile(path.join(dir, "manifest.json"), "utf8").catch(() => "null"));
  const log = lines.join("\n");
  for (const value of [...Object.values(env), "endpoint.example", "db.example", SECRET]) assert.ok(!log.includes(value), log);
  return { code, dir, log, manifest };
}

test("只下载预览要用的文件:没有源码包、模型、封面、提示词、旧版本", async () => {
  const { code, dir, manifest } = await runFetch();
  assert.equal(code, 0);
  assert.deepEqual(manifest, { templates: [A, B], noPage: [], failed: [], rest: [] });
  assert.deepEqual(await readdir(path.join(dir, "previews", A)), ["preview.html"]);
  assert.deepEqual(await readdir(path.join(dir, "previews", B)), ["preview.zip"]);
  const files = unzipSync(await readFile(path.join(dir, "previews", B, "preview.zip")));
  assert.deepEqual(Object.keys(files), ["index.html", "about.html", "assets/a.js"]);
});

test("没有已发布模板的编号只说第几个,不写编号", async () => {
  const { code, log, manifest } = await runFetch({ ids: `${A} ${DRAFT} ${B}` });
  assert.equal(code, 0);
  assert.match(log, /第 2 个编号没有对应的已发布模板/);
  assert.ok(!`${log}${JSON.stringify(manifest)}`.includes(DRAFT));
});

test("一个模板下载失败不影响其他的;报错不带地址", async () => {
  const get = async (key) => {
    if (key.includes(A)) throw Object.assign(new Error(`${env.S3_ENDPOINT}/${env.S3_BUCKET}/${key}`), { name: "AccessDenied", $metadata: { httpStatusCode: 403 } });
    return store.get(key);
  };
  const { code, log, manifest } = await runFetch({ from: { ...store, get } });
  assert.equal(code, 0);
  assert.deepEqual([manifest.templates, manifest.failed], [[B], [A]]);
  assert.match(log, /AccessDenied\(HTTP 403\)/);
});

test("没有网页的模板不查;超过总大小的留到下次;一个都没下载到算失败", async () => {
  const items = [{ id: C, entry: null }, ...published];
  const { manifest } = await runFetch({ items, maxTotal: 5 });
  assert.deepEqual(manifest, { templates: [A], noPage: [C], failed: [], rest: [B] });
  assert.equal((await runFetch({ items: [{ id: C, entry: null }] })).code, 1);
  assert.equal((await runFetch({ ids: "zzz" })).code, 1);
});

test("真的 S3 客户端:读取和翻页只发 GET,写入和删除在发出前被拦下", async () => {
  const requests = [];
  const server = createServer((req, res) => {
    requests.push(req.method);
    const url = new URL(req.url, "http://x");
    if (!url.searchParams.has("list-type")) return res.end("body");
    const second = url.searchParams.has("continuation-token");
    res.setHeader("content-type", "application/xml");
    res.end(`<ListBucketResult><IsTruncated>${!second}</IsTruncated>${second ? "" : "<NextContinuationToken>t</NextContinuationToken>"}<Contents><Key>items/${second ? 2 : 1}</Key><Size>4</Size></Contents></ListBucketResult>`);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const source = await fetcher.connectReadOnly({ ...env, S3_ENDPOINT: `http://127.0.0.1:${server.address().port}` });
  try {
    assert.deepEqual((await source.store.list("items/")).map((o) => o.key), ["items/1", "items/2"]);
    assert.equal(Buffer.from(await source.store.get("items/1")).toString(), "body");
    const sdk = await import("@aws-sdk/client-s3");
    const target = { Bucket: "b", Key: "k" };
    for (const command of [new sdk.PutObjectCommand({ ...target, Body: "x" }), new sdk.DeleteObjectCommand(target), new sdk.CopyObjectCommand({ ...target, CopySource: "b/k" }), new sdk.DeleteObjectsCommand({ Bucket: "b", Delete: { Objects: [{ Key: "k" }] } })]) {
      await assert.rejects(source.s3.send(command), /只允许读取/);
    }
    assert.deepEqual(new Set(requests), new Set(["GET"]));
  } finally {
    await source.end();
    server.closeAllConnections();
    server.close();
  }
});

test("脚本里没有写入和删除的调用,数据库只有一条查询,在只读事务里", async () => {
  const code = (await Promise.all(["fetch", "check", "report"].map((n) => read(`./live-scan-${n}.mjs`)))).join("\n");
  assert.deepEqual([...new Set(code.match(/\b[A-Z]\w*Command\b/g))].sort(), ["GetObjectCommand", "ListObjectsV2Command"]);
  assert.doesNotMatch(code, /presign|\b(insert into|update items|delete from|truncate|alter|drop|create table)\b/i);
  assert.equal(code.match(/\b(sql|tx)`/g).length, 1);
  assert.match(code, /sql\.begin\("read only", \(tx\) => tx`select /);
});

const row = (width, extra = {}) => ({ name: A, width, findings: [], views: [`${width}-en`, `${width}-zh`], truncated: [], ...extra });
const ndjson = (rows) => rows.map((r) => `${JSON.stringify(r)}\n`).join("");
const allWidths = (extra = {}) => ndjson(reporter.WIDTHS.map((w) => row(w, extra[w])));

test("结果只有编号、宽度、语言、类型;页面改过的字段带不出内容", () => {
  const evil = { type: SECRET, lang: SECRET, text: SECRET, by: SECRET, side: SECRET, amount: SECRET, size: SECRET, width: SECRET };
  const raw = allWidths({
    1440: { findings: [evil, null, SECRET, { ...evil, type: "text-cut" }, { ...evil, type: "__proto__" }], placeholders: [{ kind: SECRET }, { kind: "placeholder-text", text: SECRET }], weight: { total: SECRET } },
    1366: { error: `${SECRET}\n::error::x`, [SECRET]: SECRET },
    768: { truncated: [SECRET], views: SECRET },
  }) + `${SECRET}\nnull\n5\n`;
  const { lines, text, complete } = reporter.report({ templates: [A], noPage: [], failed: [], rest: [] }, new Map([[A, raw]]));
  assert.ok(!`${JSON.stringify(lines)}${text}`.includes("PAGE-COPY"));
  assert.ok(!text.includes("::"));
  assert.deepEqual(lines, [
    { id: A, width: 1440, lang: "en", type: "text-cut" },
    { id: A, width: null, lang: null, type: "placeholder-text" },
    { id: A, width: 1366, lang: null, type: "error" },
    { id: A, width: 768, lang: null, type: "too-long" },
  ]);
  assert.equal(complete, false);
});

test("两种超时都写成超时", () => {
  const lines = reporter.clean(A, allWidths({ 1440: { error: "超时 120s" }, 390: { error: "page.goto: Timeout 60000ms exceeded." } }));
  assert.deepEqual(lines.map((l) => [l.width, l.type]), [[1440, "timeout"], [390, "timeout"]]);
});

test("贴边分两档,和关卡的拦截线一致", async () => {
  const lines = reporter.clean(A, allWidths({ 390: { findings: [{ type: "edge-gap", lang: "zh", amount: 11.9 }, { type: "edge-gap", lang: "en", amount: 12 }] } }));
  assert.deepEqual(lines.map((l) => [l.lang, l.type]), [["zh", "edge-gap"], ["en", "edge-gap-narrow"]]);

  const finish = await read("../.claude/skills/site-to-template/scripts/gate/finish-checks.mjs");
  const views = [...finish.matchAll(/\{ width: (\d+), height: \d+, langs: \[(.*?)\] \}/g)].map(([, width, langs]) => ({ width: Number(width), zh: langs.includes("zh") }));
  assert.deepEqual(views.map((v) => v.width), reporter.WIDTHS);
  assert.deepEqual(views.filter((v) => v.zh).map((v) => v.width), reporter.ZH_WIDTHS);
  assert.equal(Number(finish.match(/MIN_MARGIN = (\d+)/)[1]), reporter.MIN_MARGIN);
  for (const [type, level] of [["text-cut", "text-cut"], ["edge-gap", "edge-gap"], ["placeholder-text", "placeholder"], ["control-overlap", "control-overlap"], ["text-overlap", "text-overlap"], ["label-wrap", "label-wrap"], ["page-weight", "page-weight"], ["css-cut", "copied-css"], ["css-missing", "copied-css"], ["css-text", "copied-css"], ["css-known-fixed", "copied-css"]]) {
    assert.equal(reporter.PROBLEMS.get(type).blocks, LEVELS[level] === "block", type);
  }
});

test("没查完的、没轮到的、下载失败的都写出来,并且不算完成", () => {
  const manifest = { templates: [A, B], noPage: [], failed: [C], rest: ["0".repeat(12)] };
  const { text, complete, lines } = reporter.report(manifest, new Map([[A, ""]]));
  assert.equal(complete, false);
  assert.match(text, /查了 1 个线上模板,没查完 2 个,还没查 2 个/);
  assert.equal(lines.filter((l) => l.id === A && l.type === "not-checked").length, 5);
  assert.match(text, new RegExp(`\`\`\`\n${B} 0{12}\n\`\`\``));
  assert.equal(reporter.report({ ...manifest, templates: [A], failed: [] }, new Map([[A, allWidths()]])).complete, true);
});

test("检查:自检不过就不开模板;模板的输出丢掉;到时间就停", async () => {
  const input = await newDir();
  await writeFile(path.join(input, "manifest.json"), JSON.stringify({ templates: [A, B, C] }));
  const start = async (selfRow) => {
    const out = await newDir();
    const calls = [], lines = [];
    let clock = 0;
    const runScan = (args, options) => {
      calls.push({ only: args[args.indexOf("--only") + 1], stdio: options.stdio, timeout: options.timeout });
      if (args.includes("--limit")) return writeSelf(args[args.indexOf("--out") + 1], selfRow);
      clock += 40_000;
    };
    const code = await check.run({ input, out, minutes: 1, log: (l) => lines.push(l), runScan, now: () => clock });
    return { code, calls: calls.slice(1), lines, files: (await readdir(out)).filter((f) => f.endsWith(".ndjson")) };
  };
  assert.deepEqual((await start({ error: "no browser" })).calls, []);
  const { code, calls, lines, files } = await start({ placeholders: [{ kind: "placeholder-text" }] });
  assert.equal(code, 0);
  assert.deepEqual(calls, [{ only: A, stdio: "ignore", timeout: 60_000 }, { only: B, stdio: "ignore", timeout: 20_000 }]);
  assert.deepEqual(files, [`${A}.ndjson`, `${B}.ndjson`]);
  assert.match(lines.at(-1), /剩下 1 个留到下次/);
});

test("工作流:只能手动、只从 main;打开页面的 job 没有密钥、environment 和任何权限", async () => {
  const yml = (await read("../.github/workflows/scan-live-templates.yml")).replace(/^\s*#.*$/gm, "");
  const [head, ...rest] = yml.split(/^ {2}(?=(?:fetch|scan|cleanup):$)/m);
  const [fetch, scan, cleanup] = rest;
  assert.match(head, /^on:\n {2}workflow_dispatch:/m);
  assert.doesNotMatch(head, /^ {2}(push|pull_request|schedule|workflow_run|repository_dispatch):/m);
  assert.match(head, /^permissions: \{\}$/m);

  assert.ok(fetch.indexOf("refs/heads/main") < fetch.indexOf("secrets."));
  assert.match(fetch, /permissions:\n {6}contents: read\n {4}\w/);
  assert.match(fetch, /retention-days: 1$/m);

  assert.match(scan, /^ {4}permissions: \{\}$/m);
  assert.doesNotMatch(scan, /secrets|environment:|github\.token|GH_TOKEN|GITHUB_TOKEN|actions\/checkout/);
  assert.match(scan, /sudo -u livescan env -i /);

  assert.match(cleanup, /permissions:\n {6}actions: write\n {4}\w/);
  assert.doesNotMatch(cleanup, /secrets|environment:|uses:/);
  assert.doesNotMatch(yml, /\$\{\{ *(inputs|github\.event)/);
});

test("工作流:检查代码用到的网站文件都打了包", async () => {
  const packed = (await read("../.github/workflows/scan-live-templates.yml")).match(/git archive .* HEAD (.*)/)[1].split(" ");
  const seen = new Set();
  const visit = async (file) => {
    if (seen.has(file)) return;
    seen.add(file);
    for (const [, target] of (await read(`../${file}`)).matchAll(/^import .*from "(\.[^"]+)";$/gm)) await visit(path.posix.join(path.posix.dirname(file), target));
  };
  for (const file of ["scripts/live-scan-check.mjs", "scripts/live-scan-report.mjs", ".claude/skills/site-to-template/scripts/quality-scan.mjs"]) await visit(file);
  assert.ok(seen.has("src/lib/mime.ts"), [...seen].join(" "));
  assert.deepEqual([...seen].filter((f) => !packed.some((p) => f === p || f.startsWith(`${p}/`))), []);
});
