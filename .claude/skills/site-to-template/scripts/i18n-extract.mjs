// 列出 preview.html 里所有要翻译的英文:可见文字节点(去首尾空白、合并空白)
// 和 alt / placeholder / aria-label / title 属性(前面加 @ 标出来),外加 <title>。
// 输出一个 JSON 数组,用来写 I18N.zh 字典(键就是这些英文原文,属性的键去掉 @)。
//
// 用法:node i18n-extract.mjs <preview.html> <输出.json>
// 用本机 Chrome(channel: "chrome")。

import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const [file, out] = process.argv.slice(2);
if (!file || !out) {
  console.error("用法:node i18n-extract.mjs <preview.html> <输出.json>");
  process.exit(2);
}
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto(/^https?:/.test(file) ? file : pathToFileURL(file).href, { waitUntil: "networkidle" });
const list = await page.evaluate(() => {
  const set = new Set();
  if (/[A-Za-z]/.test(document.title)) set.add(document.title.trim());
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const el = n.parentElement;
    if (!el || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(el.tagName) || el.closest("[data-lang]")) continue;
    const t = n.nodeValue.trim().replace(/\s+/g, " ");
    if (t && /[A-Za-z]/.test(t)) set.add(t);
  }
  document.querySelectorAll("[alt],[placeholder],[aria-label],[title]").forEach((el) =>
    ["alt", "placeholder", "aria-label", "title"].forEach((a) => {
      const v = el.getAttribute(a);
      if (v && /[A-Za-z]/.test(v)) set.add("@" + v.trim());
    })
  );
  return [...set];
});
writeFileSync(out, JSON.stringify(list, null, 1));
console.log(`${list.length} 条 → ${out}`);
await browser.close();
