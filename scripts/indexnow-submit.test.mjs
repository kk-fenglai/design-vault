import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { beforeEach, mock, test } from "node:test";
import { run, sitemapUrls } from "./indexnow-submit.mjs";

const SITE = "https://site.example";
const KEY = "0123456789abcdef";
const XML = `<urlset><url><loc>${SITE}/t/a</loc><xhtml:link rel="alternate" hreflang="en" href="${SITE}/t/a" /><xhtml:link rel="alternate" hreflang="zh-CN" href="${SITE}/t/a?lang=zh&amp;x=1" /></url></urlset>`;
const live = { "/indexnow-key.txt": () => new Response(KEY), "/sitemap.xml": () => new Response(XML) };
let pages = live;
let status = 200;
const posts = [];
mock.method(globalThis, "fetch", async (url, init) => {
  if (init?.method === "POST") return posts.push({ url, body: JSON.parse(init.body) }), new Response(null, { status });
  return (pages[url.replace(SITE, "")] ?? (() => new Response(null, { status: 404 })))();
});

async function submit(send) {
  const lines = [];
  return { code: await run({ send, log: (line) => lines.push(line) }), text: lines.join("\n") };
}

beforeEach(() => {
  Object.assign(process.env, { VERCEL_ENV: "production", SITE_URL: SITE });
  pages = live;
  status = 200;
  posts.length = 0;
});

test("sitemap 里的中英文网址都取出来,不重复;混进别的域名就报错", () => {
  assert.deepEqual(sitemapUrls(XML, SITE), [`${SITE}/t/a`, `${SITE}/t/a?lang=zh&x=1`]);
  assert.throws(() => sitemapUrls(XML, "https://other.example"), /别的域名/);
});

test("默认只预览,加 send 才提交", async () => {
  const preview = await submit(false);
  assert.equal(preview.code, 0);
  assert.match(preview.text, /^2 个网址[\s\S]*没有提交/);
  assert.equal(posts.length, 0);
  assert.equal((await submit(true)).code, 0);
  assert.deepEqual(posts.map((p) => [p.url, p.body.host, p.body.key, p.body.urlList.length]), [["https://api.indexnow.org/indexnow", "site.example", KEY, 2]]);
});

test("不是生产环境、没有 key 或 sitemap 打不开时不提交,并说明原因", async () => {
  delete process.env.SITE_URL;
  assert.deepEqual([(await submit(true)).code, posts.length], [1, 0]);
  process.env.SITE_URL = SITE;
  for (const missing of ["/indexnow-key.txt", "/sitemap.xml"]) {
    pages = { ...live, [missing]: undefined };
    const { code, text } = await submit(true);
    assert.equal(code, 1);
    assert.ok(text.includes(missing.slice(1)));
  }
  assert.equal(posts.length, 0);
});

test("IndexNow 拒绝时以失败结束", async () => {
  status = 403;
  const { code, text } = await submit(true);
  assert.equal(code, 1);
  assert.match(text, /403/);
});

test("工作流只能手动运行,默认不提交,也不读任何密钥", async () => {
  const yml = await readFile(new URL("../.github/workflows/indexnow-submit.yml", import.meta.url), "utf8");
  assert.match(yml, /^on:\n  workflow_dispatch:/m);
  assert.doesNotMatch(yml, /schedule:|push:|pull_request|secrets\./);
  assert.match(yml, /default: false/);
});
