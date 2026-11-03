// 候选网站初筛:真的打开看一眼,判断能不能抽、适合整站还是首屏功能区
//
// 用法:node screen.mjs <candidates.json> <输出.json> [--max 8] [--shots <目录>] [--start 0]
//   逐个打开候选(1440×900),记录:能否打开(Cloudflare / 登录墙 / 骨架屏)、页面高度、大区块数、
//   整屏 sticky 幕数(钉屏站)、WebGL 画布占比(3D)、视频、字体数、底色数、h1 字号,并给一个裁判:
//   verdict: "site"(≥ 3 个区块 → 行业整站)| "hero"(单屏 / 区块少 → 只做首屏功能区)| "skip"(打不开)
//   --shots 给目录时存 720px 宽的 jpeg 缩略图(只放 scratchpad,只用来挑站,批次结束后删掉)
// 用 site-to-template/scripts 里装好的 playwright-core;没有就在那个目录先 npm i。
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(here, "..", "..", "site-to-template", "scripts", "package.json"));
const { chromium } = require("playwright-core");

const args = process.argv.slice(2);
const inFile = args[0], out = args[1];
if (!inFile || !out) { console.error("用法:node screen.mjs <candidates.json> <输出.json> [--max 8] [--shots 目录] [--start 0]"); process.exit(1); }
const opt = (k, d) => { const i = args.indexOf(k); return i > -1 && args[i + 1] ? args[i + 1] : d; };
const max = Number(opt("--max", 8)), start = Number(opt("--start", 0)), shots = opt("--shots", "");
if (shots) mkdirSync(shots, { recursive: true });
const candidates = JSON.parse(readFileSync(inFile, "utf8")).slice(start, start + max);

const launchOpts = { args: ["--no-sandbox"] };
if (process.platform === "linux" && require("node:fs").existsSync("/opt/pw-browsers/chromium")) launchOpts.executablePath = "/opt/pw-browsers/chromium";
const browser = await chromium.launch(launchOpts);
const results = [];
for (const c of candidates) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const r = { ...c, ok: false, verdict: "skip", reasons: [] };
  try {
    const resp = await page.goto(c.url, { waitUntil: "load", timeout: 45000 });
    r.status = resp ? resp.status() : 0;
    await page.waitForTimeout(3000);
    const t = (await page.title()) || "";
    if (/just a moment|attention required|verify you are|access denied|checking your browser/i.test(t) || r.status === 403 || r.status === 503) { r.reasons.push(`被拦截(${t || r.status})`); results.push(r); await page.close(); continue; }
    if (r.status >= 400) { r.reasons.push(`HTTP ${r.status}`); results.push(r); await page.close(); continue; }
    // 轻滚一下触发懒加载,再回顶
    await page.evaluate(async () => { for (let y = 0; y < Math.min(document.documentElement.scrollHeight, 12000); y += 900) { scrollTo(0, y); await new Promise((res) => setTimeout(res, 120)); } scrollTo(0, 0); });
    await page.waitForTimeout(800);
    const info = await page.evaluate(() => {
      const vh = innerHeight, vw = innerWidth, cs = (e) => getComputedStyle(e);
      const text = document.body.innerText || "";
      const main = document.querySelector("main") || document.body;
      const sections = [...main.querySelectorAll("section, article, header, footer, main > div, body > div > section, body > div > div")].filter((e) => { const h = e.getBoundingClientRect().height; return h >= 300 && e.getBoundingClientRect().width >= vw * 0.6; });
      const tops = [...new Set(sections.map((e) => Math.round((e.getBoundingClientRect().top + scrollY) / 200)))];
      const sticky = [...document.querySelectorAll("*")].filter((e) => { const s = cs(e); const b = e.getBoundingClientRect(); return (s.position === "sticky" || s.position === "fixed") && b.height >= vh * 0.85 && b.width >= vw * 0.85; }).length;
      const canvas = [...document.querySelectorAll("canvas")].map((c) => { const b = c.getBoundingClientRect(); const w = Math.max(0, Math.min(b.right, vw) - Math.max(b.left, 0)), h = Math.max(0, Math.min(b.bottom, vh) - Math.max(b.top, 0)); let ctx = null; try { ctx = c.getContext("2d") ? "2d" : c.getContext("webgl2") || c.getContext("webgl") ? "webgl" : c.getContext("webgpu") ? "webgpu" : null; } catch {} return { coverage: (w * h) / (vw * vh), ctx }; });
      const fonts = new Set(), bgs = new Set();
      for (const e of document.querySelectorAll("h1,h2,h3,p,a,button,span,li,div")) { const s = cs(e); if (e.textContent.trim()) fonts.add(s.fontFamily.split(",")[0].replace(/"/g, "").trim()); const bg = s.backgroundColor; if (bg && !/rgba\(\d+, \d+, \d+, 0\)/.test(bg) && e.getBoundingClientRect().width > 200) bgs.add(bg); }
      const h1 = document.querySelector("h1");
      const loginWall = /\b(sign in|log in|login)\b/i.test(document.title) && document.querySelectorAll("input[type=password]").length > 0;
      return { pageHeight: document.documentElement.scrollHeight, sections: tops.length, sticky, webgl: Math.max(0, ...canvas.filter((c) => c.ctx === "webgl" || c.ctx === "webgpu").map((c) => c.coverage)), video: document.querySelectorAll("video").length, fonts: fonts.size, backgrounds: bgs.size, h1: h1 ? cs(h1).fontSize : null, textLength: text.length, loginWall, lang: document.documentElement.lang || "" };
    });
    Object.assign(r, info);
    if (info.loginWall) r.reasons.push("登录墙");
    else if (info.textLength < 80 && !info.webgl) r.reasons.push("几乎没有内容(骨架屏或纯图)");
    else {
      r.ok = true;
      // 页面高度是主要依据(区块计数在非标准 DOM 上会漏):不到 1.6 屏算单屏;超过 2.5 屏一定是整站
      if (info.pageHeight < 900 * 1.6 || (info.pageHeight < 900 * 2.5 && info.sections < 3)) { r.verdict = "hero"; r.reasons.push(`单屏 / 区块少(${info.sections} 块,${info.pageHeight}px)→ 只做 Hero 首屏功能区`); }
      else { r.verdict = "site"; r.reasons.push(`${info.sections} 个区块,${info.pageHeight}px → 行业整站`); }
      if (info.sticky >= 3) r.reasons.push(`钉屏站(${info.sticky} 幕),site-to-template 走 pinned-probe + compare --pinned`);
      if (info.webgl >= 0.25) r.reasons.push(`首屏 3D(WebGL 占 ${Math.round(info.webgl * 100)}%),走 three-hero 分支`);
      if (info.video) r.reasons.push(`${info.video} 个视频,素材要替换`);
    }
    if (shots && r.ok) { const f = join(shots, `${c.domain}.jpg`); await page.screenshot({ path: f, type: "jpeg", quality: 60, scale: "css" }); r.shot = f; }
  } catch (e) {
    r.reasons.push(`打不开:${String(e.message).split("\n")[0].slice(0, 80)}`);
  }
  await page.close();
  results.push(r);
  console.log(`${r.ok ? "✓" : "✗"} ${c.domain.padEnd(30)} ${r.verdict.padEnd(5)} ${r.reasons.join(";")}`);
}
await browser.close();
writeFileSync(out, JSON.stringify(results, null, 2));
console.log(`可用 ${results.filter((r) => r.ok).length} / ${results.length},写入 ${out}`);
