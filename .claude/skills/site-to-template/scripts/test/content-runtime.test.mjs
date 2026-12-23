import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { launch } from "../gate/browser.mjs";

const runtime = await readFile(new URL("../content-runtime.js", import.meta.url), "utf8");
const CONTENT = `{
  defaultLang: "en",
  brand: { en: "Larkspur", zh: "山间咖啡" },
  pageTitle: { en: "{brand} tea", zh: "{brand}茶" },
  story: { en: "{brand} began with one kettle.", zh: "{brand}从一把水壶开始。" },
  photo: { en: "A kettle", zh: "一把水壶" },
}`;
let browser;
before(async () => { browser = await launch(); });
after(() => browser.close());

async function open(content, query = "") {
  const file = path.join(await mkdtemp(path.join(os.tmpdir(), "content-")), "index.html");
  await writeFile(file, `<!doctype html><html lang="en"><head><meta charset="utf-8">
<script>addEventListener("error", (e) => { window.contentErrorLine ||= e.lineno; }, true);</script>
<script>
const CONTENT = ${content};
</script></head><body><button data-lang="en">EN</button><button data-lang="zh">中文</button>
<p id="story" data-t="story"></p><span role="img" id="photo" data-t-aria-label="photo"></span><p>Added by hand</p>
<script>${runtime}</script></body></html>`);
  const page = await browser.newPage();
  await page.goto(pathToFileURL(file).href + query);
  return { page, state: () => page.evaluate(() => ({ lang: document.documentElement.lang, title: document.title, story: story.textContent, photo: photo.getAttribute("aria-label"), bar: document.querySelector("[data-content-problem]")?.textContent ?? null })) };
}

test("switching fills text, attributes, tab title and the shop name", async () => {
  const { page, state } = await open(CONTENT);
  assert.deepEqual(await state(), { lang: "en", title: "Larkspur tea", story: "Larkspur began with one kettle.", photo: "A kettle", bar: null });
  await page.click("[data-lang=zh]");
  assert.deepEqual(await state(), { lang: "zh-CN", title: "山间咖啡茶", story: "山间咖啡从一把水壶开始。", photo: "一把水壶", bar: null });
});

test("editing the English leaves the Chinese alone", async () => {
  const { page, state } = await open(CONTENT.replace("began with one kettle", "opened last spring"));
  await page.click("[data-lang=zh]");
  assert.equal((await state()).story, "山间咖啡从一把水壶开始。");
});

test("?lang= and defaultLang choose the first language", async () => {
  assert.equal((await (await open(CONTENT, "?lang=zh")).state()).lang, "zh-CN");
  assert.equal((await (await open(CONTENT.replace('defaultLang: "en"', 'defaultLang: "zh"'))).state()).lang, "zh-CN");
  assert.equal((await (await open(CONTENT, "?lang=fr")).state()).lang, "en");
});

test("a missing translation falls back and is named on the owner's computer", async () => {
  const { state } = await open(CONTENT.replace(', zh: "{brand}从一把水壶开始。"', ""), "?lang=zh");
  const s = await state();
  assert.equal(s.story, "山间咖啡 began with one kettle.");
  assert.match(s.bar, /story \(zh\)/);
});

test("a typo in the content block is reported with its line", async () => {
  const { state } = await open(CONTENT.replace('one kettle.",', 'one kettle."'));
  assert.match((await state()).bar, /第 8 行.*line 8/);
});
