// 检查 preview.html 的 EN / 中文 切换:
//   1. 页面上有没有 data-lang="en" / "zh" 两个按钮,默认是不是英文
//   2. 切到中文后,还剩哪些英文文字没翻(品牌名、数字单位可以用 --allow 放行)
//   3. 中英两种语言在 1440 和 390 宽度下有没有横向溢出、文字被截断
//
// 用法:
//   node i18n-check.mjs <preview.html> [--allow "Oriel,Oriel Health,Android,iPhone"]
// 有问题时退出码为 1。浏览器见 gate/launch.mjs(S2T_CHROME → 本机 Chrome → Playwright 自带 Chromium)。

import { pathToFileURL } from "node:url";
import { launch } from "./gate/launch.mjs";

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith("--"));
const ai = args.indexOf("--allow");
const allow = ai >= 0 ? args[ai + 1].split(",").map((s) => s.trim()).filter(Boolean) : [];
if (!file) {
  console.error('用法:node i18n-check.mjs <preview.html> [--allow "Brand,Android"]');
  process.exit(2);
}
const url = /^https?:/.test(file) ? file : pathToFileURL(file).href;

const browser = await launch();
let problems = 0;

for (const [w, h] of [[1440, 900], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => { try { localStorage.removeItem("lang"); } catch (e) {} });
  await page.reload({ waitUntil: "networkidle" });

  const base = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    buttons: [...document.querySelectorAll("[data-lang]")].map((b) => ({
      lang: b.dataset.lang,
      visible: !!(b.offsetWidth || b.offsetHeight) && getComputedStyle(b).visibility !== "hidden",
    })),
  }));
  const hasEn = base.buttons.some((b) => b.lang === "en" && b.visible);
  const hasZh = base.buttons.some((b) => b.lang === "zh" && b.visible);
  if (!hasEn || !hasZh) { console.log(`✗ ${w}px:没有看得见的 EN / 中文 按钮`); problems++; }
  if (base.lang !== "en") { console.log(`✗ ${w}px:默认语言是 ${base.lang},应为 en`); problems++; }

  for (const lang of ["en", "zh"]) {
    await page.evaluate((l) => document.querySelector(`[data-lang="${l}"]`)?.click(), lang);
    await page.waitForTimeout(500);
    const r = await page.evaluate(({ lang, allow }) => {
      const out = { leftover: [], overflow: [], pageOverflow: document.documentElement.scrollWidth - innerWidth };
      if (lang === "zh") {
        const seen = new Set();
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = walker.nextNode())) {
          const el = n.parentElement;
          if (!el || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(el.tagName) || el.closest("[data-lang]")) continue;
          let t = n.nodeValue.trim().replace(/\s+/g, " ");
          for (const a of allow) t = t.split(a).join("");
          // 只有字母组成的英文单词才算没翻;数字、单位(km、kcal、bpm、AM、PM)放行
          const words = (t.match(/[A-Za-z]{2,}/g) || []).filter((x) => !/^(km|kg|kcal|cal|bpm|AM|PM|ml|cm|mm|OK|AI|FAQ|App|iOS|USD|EUR|px)$/i.test(x));
          if (words.length && !seen.has(t)) { seen.add(t); out.leftover.push(n.nodeValue.trim().slice(0, 80)); }
        }
      }
      document.querySelectorAll("body *").forEach((el) => {
        const cs = getComputedStyle(el);
        if (cs.display === "none" || !el.childNodes.length) return;
        const hasText = [...el.childNodes].some((c) => c.nodeType === 3 && c.nodeValue.trim());
        if (!hasText) return;
        const clipped = /hidden|clip/.test(cs.overflowX) || cs.textOverflow === "ellipsis";
        if (clipped && el.scrollWidth > el.clientWidth + 2 && cs.whiteSpace === "nowrap") {
          out.overflow.push(`${el.tagName.toLowerCase()} "${el.textContent.trim().slice(0, 40)}" 超出 ${el.scrollWidth - el.clientWidth}px`);
        }
        const r = el.getBoundingClientRect();
        if (r.width && (r.right > innerWidth + 2 || r.left < -2) && !el.closest("[aria-hidden=true]")) {
          // 祖先里有裁切容器(轮播、拼贴舞台)的不算
          let a = el.parentElement, clippedByAncestor = false;
          while (a && a !== document.body) {
            if (/hidden|clip/.test(getComputedStyle(a).overflowX)) { clippedByAncestor = true; break; }
            a = a.parentElement;
          }
          if (!clippedByAncestor) out.overflow.push(`${el.tagName.toLowerCase()} "${el.textContent.trim().slice(0, 40)}" 超出屏幕`);
        }
      });
      out.overflow = [...new Set(out.overflow)].slice(0, 15);
      return out;
    }, { lang, allow });

    const tag = `${w}px ${lang}`;
    if (r.pageOverflow > 1) { console.log(`✗ ${tag}:页面横向溢出 ${r.pageOverflow}px`); problems++; }
    if (r.leftover.length) {
      console.log(`✗ ${tag}:${r.leftover.length} 处英文没翻:`);
      r.leftover.slice(0, 40).forEach((t) => console.log(`    ${t}`));
      problems++;
    }
    if (r.overflow.length) {
      console.log(`! ${tag}:可能溢出(看截图确认):`);
      r.overflow.forEach((t) => console.log(`    ${t}`));
    }
    if (!r.leftover.length && r.pageOverflow <= 1 && !r.overflow.length) console.log(`✓ ${tag}`);
  }
  await page.close();
}
await browser.close();
console.log(problems ? `\n${problems} 项不过` : "\n全部通过");
process.exit(problems ? 1 : 0);
