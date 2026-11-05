// 候选网站初筛:真的打开看一眼,判断能不能抽、适合整站还是首屏功能区
//
// 用法:node screen.mjs <candidates.json> <输出.json> [--max 8] [--shots <目录>] [--pages <目录>] [--start 0]
//   --pages 给目录时另存整页长图(720px 宽,最高 6000px),给 references/rubric.md 的 C / D / E 看图打分用
//   signals:rubric.md 里的量化信号(h1px、displayFont、palette、reveals、hoverTransitions、cursor、marquee、smoothScroll),
//   signalScore 是按 rubric 算的 A + B 信号分(0–40),看图后再补 C / D / E
//   逐个打开候选(1440×900),记录:能否打开(Cloudflare / 登录墙 / 骨架屏)、页面高度、大区块数、
//   整屏 sticky 幕数(钉屏站)、WebGL 画布占比(3D)、视频、字体数、底色数、h1 字号,并给一个裁判:
//   verdict: "site"(≥ 3 个区块 → 行业整站)| "hero"(单屏 / 区块少 → 只做首屏功能区)| "skip"(打不开)
//   --shots 给目录时存 720px 宽的 jpeg 缩略图(只放 scratchpad,只用来挑站,批次结束后删掉)
//   --sections(功能区模式):另外在页面里跑 site-to-template 的 extract.js,按区块输出 sections[](序号、角色、高度、列数、卡片数、
//     底色、动效)和 sectionTypes{ 分类: [序号] }(角色 → SECTION_TYPES 的映射同 batch-sections.md),nav 单独一条;
//     给了 --shots 时每个区块各存一张 <shots>/<domain>/s<序号>-<角色>.jpg(导航是 s-nav.jpg),拼图看了再按 rubric.md 给每块打分
//     每个站的逐块截图最多 40 秒(一个站约 20–60 秒,--max 12 一轮约 8 分钟;更多就分两次跑 --start)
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
const max = Number(opt("--max", 8)), start = Number(opt("--start", 0)), shots = opt("--shots", ""), pages = opt("--pages", "");
const wantSections = args.includes("--sections");
// 功能区模式:复用 site-to-template 的 extract.js 做区块切分和角色猜测,这样和子代理后面采集到的序号、角色一致
const extractSrc = wantSections ? readFileSync(join(here, "..", "..", "site-to-template", "references", "extract.js"), "utf8") : "";
const ROLE2CAT = { nav: "导航栏", hero: "Hero 首屏", features: "功能介绍", grid: "产品/作品网格", stats: "数据展示", testimonials: "用户评价", pricing: "价格表", faq: "FAQ", cta: "CTA 横幅", form: "表单/登录", footer: "页脚" };
if (shots) mkdirSync(shots, { recursive: true });
if (pages) mkdirSync(pages, { recursive: true });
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
    // 关掉 cookie 条 / 订阅弹窗 / 地区选择,不然缩略图全是弹窗(先 Esc,再点常见按钮,最后把还盖着视口中心的固定层藏掉)
    await page.keyboard.press("Escape").catch(() => {});
    for (const name of [/^(accept( all)?|accept all cookies|allow all|agree|i agree|got it|ok|okay|continue|yes|no thanks|no, thanks|close|×|✕|x)$/i, /^(decline|reject( all)?|deny)$/i, /accept|agree|continue/i]) {
      const b = page.getByRole("button", { name }).first();
      if (await b.isVisible().catch(() => false)) { await b.click({ timeout: 1500 }).catch(() => {}); await page.waitForTimeout(400); }
    }
    await page.evaluate(() => { const vw = innerWidth, vh = innerHeight; for (const h of document.elementsFromPoint(vw / 2, vh / 2)) { const s = getComputedStyle(h); const r = h.getBoundingClientRect(); if ((s.position === "fixed" || s.position === "absolute") && r.width < vw * 0.9 && r.width > 200 && r.height > 120 && r.height < vh * 0.9 && /dialog|modal|popup|newsletter|cookie|consent|overlay|klaviyo|gdpr|region|country/i.test((h.className || "") + " " + h.id + " " + (h.getAttribute("role") || "") + " " + (h.getAttribute("aria-label") || ""))) { h.style.display = "none"; } } for (const e of document.querySelectorAll('[class*="overlay"],[class*="backdrop"],[class*="modal-bg"]')) { const s = getComputedStyle(e); if (s.position === "fixed" && e.getBoundingClientRect().width >= vw * 0.9 && parseFloat(s.opacity) > 0) e.style.display = "none"; } });
    // 滚之前记下「还没出现」的元素(opacity < 1 或带位移),滚完数有多少就位了 = 滚动揭示动画
    await page.evaluate(() => { let k = 0; for (const e of document.querySelectorAll("*")) { if (k > 1500) break; const s = getComputedStyle(e); const r = e.getBoundingClientRect(); if (r.width < 40 || r.height < 20) continue; if (parseFloat(s.opacity) < 0.95 || (s.transform !== "none" && !/matrix\(1, 0, 0, 1, 0, 0\)/.test(s.transform))) { e.setAttribute("data-sc-pending", "1"); k++; } } });
    // 慢滚一遍触发懒加载和揭示动画,再回顶
    await page.evaluate(async () => { for (let y = 0; y < Math.min(document.documentElement.scrollHeight, 12000); y += 600) { scrollTo(0, y); await new Promise((res) => setTimeout(res, 220)); } scrollTo(0, 0); });
    await page.waitForTimeout(800);
    const info = await page.evaluate(() => {
      const vh = innerHeight, vw = innerWidth, cs = (e) => getComputedStyle(e);
      const text = document.body.innerText || "";
      const main = document.querySelector("main") || document.body;
      const sections = [...main.querySelectorAll("section, article, header, footer, main > div, body > div > section, body > div > div")].filter((e) => { const h = e.getBoundingClientRect().height; return h >= 300 && e.getBoundingClientRect().width >= vw * 0.6; });
      const tops = [...new Set(sections.map((e) => Math.round((e.getBoundingClientRect().top + scrollY) / 200)))];
      const sticky = [...document.querySelectorAll("*")].filter((e) => { const s = cs(e); const b = e.getBoundingClientRect(); return s.position === "sticky" && b.height >= vh * 0.85 && b.width >= vw * 0.85; }).length; // 只算 sticky:fixed 的全屏遮罩 / 菜单层不是幕(和 pinned-probe 一致)
      const canvas = [...document.querySelectorAll("canvas")].map((c) => { const b = c.getBoundingClientRect(); const w = Math.max(0, Math.min(b.right, vw) - Math.max(b.left, 0)), h = Math.max(0, Math.min(b.bottom, vh) - Math.max(b.top, 0)); let ctx = null; try { ctx = c.getContext("2d") ? "2d" : c.getContext("webgl2") || c.getContext("webgl") ? "webgl" : c.getContext("webgpu") ? "webgpu" : null; } catch {} return { coverage: (w * h) / (vw * vh), ctx }; });
      const fonts = new Set(), bgs = new Set();
      for (const e of document.querySelectorAll("h1,h2,h3,p,a,button,span,li,div")) { const s = cs(e); if (e.textContent.trim()) fonts.add(s.fontFamily.split(",")[0].replace(/"/g, "").trim()); const bg = s.backgroundColor; if (bg && !/rgba\(\d+, \d+, \d+, 0\)/.test(bg) && e.getBoundingClientRect().width > 200) bgs.add(bg); }
      const h1 = document.querySelector("h1");
      const loginWall = /\b(sign in|log in|login)\b/i.test(document.title) && document.querySelectorAll("input[type=password]").length > 0;
      // rubric.md 的量化信号
      const SYSTEM = /^(inter|roboto|arial|helvetica|helvetica neue|system-ui|-apple-system|segoe ui|sans-serif|ui-sans-serif|open sans|lato)$/i;
      const bigText = [...document.querySelectorAll("h1,h2,[class*=title],[class*=heading],[class*=display]")].map((e) => ({ e, px: parseFloat(cs(e).fontSize) })).filter((x) => x.e.textContent.trim() && x.e.getBoundingClientRect().width > 0).sort((a, b) => b.px - a.px);
      const h1px = bigText[0] ? Math.round(bigText[0].px) : (h1 ? Math.round(parseFloat(cs(h1).fontSize)) : 0);
      const displayFont = bigText[0] ? cs(bigText[0].e).fontFamily.split(",")[0].replace(/["']/g, "").trim() : "";
      const reveals = [...document.querySelectorAll("[data-sc-pending]")].filter((e) => { const s = cs(e); return parseFloat(s.opacity) >= 0.95 && (s.transform === "none" || /matrix\(1, 0, 0, 1, 0, 0\)/.test(s.transform)); }).length;
      const links = [...document.querySelectorAll("a,button")].filter((e) => e.getBoundingClientRect().width > 0).slice(0, 200);
      const hoverTransitions = links.length ? links.filter((e) => { const t = cs(e).transition; return t && t !== "all 0s ease 0s" && !/^none/.test(t) && !/\b0s\b.*\b0s\b/.test(t.replace(/,/g, "")); }).length / links.length : 0;
      const cursor = [...document.querySelectorAll("[class*=cursor],[id*=cursor]")].some((e) => { const s = cs(e); return (s.position === "fixed" || s.position === "absolute") && s.pointerEvents === "none"; }) || cs(document.body).cursor === "none";
      const marquee = [...document.querySelectorAll("*")].slice(0, 2500).some((e) => /marquee|ticker/i.test(e.className?.toString() || "") || (cs(e).animationName && /marquee|scroll|ticker|slide/i.test(cs(e).animationName)));
      const smoothScroll = !!(window.lenis || window.Lenis || document.documentElement.classList.contains("lenis") || document.querySelector("[data-scroll-container]") || cs(document.documentElement).scrollBehavior === "smooth");
      const signals = { h1px, displayFont, systemFont: SYSTEM.test(displayFont), palette: bgs.size, reveals, hoverTransitions: +hoverTransitions.toFixed(2), cursor, marquee, smoothScroll, sticky };
      let A = 0, B = 0;
      A += h1px >= 96 ? 6 : h1px >= 64 ? 4 : h1px >= 40 ? 2 : 0;
      A += displayFont && !signals.systemFont ? 6 : 0;
      A += bgs.size >= 3 && bgs.size <= 6 ? 4 : bgs.size === 2 || (bgs.size >= 7 && bgs.size <= 8) ? 2 : 0;
      B += reveals >= 8 ? 6 : reveals >= 1 ? 3 : 0;
      B += sticky >= 3 ? 6 : 0;
      B += hoverTransitions >= 0.6 ? 3 : hoverTransitions >= 0.3 ? 1 : 0;
      B += (cursor ? 2 : 0) + (marquee ? 2 : 0) + (smoothScroll ? 2 : 0);
      signals.signalScore = { A: Math.min(20, A), B: Math.min(20, B) };
      return { pageHeight: document.documentElement.scrollHeight, sections: tops.length, sticky, webgl: Math.max(0, ...canvas.filter((c) => c.ctx === "webgl" || c.ctx === "webgpu").map((c) => c.coverage)), video: document.querySelectorAll("video").length, fonts: fonts.size, backgrounds: bgs.size, h1: h1 ? cs(h1).fontSize : null, textLength: text.length, loginWall, lang: document.documentElement.lang || "", signals };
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
    if (wantSections && r.ok) {
      try {
        const data = await page.evaluate("(" + extractSrc + ")()");
        const dir = shots ? join(shots, c.domain) : "";
        if (dir) mkdirSync(dir, { recursive: true });
        r.nav = data.nav?.present ? { height: data.nav.height, position: data.nav.position, backdropFilter: data.nav.backdropFilter, background: data.nav.background, linkCount: data.nav.linkCount, hasCta: data.nav.hasCta, hasMenuButton: data.nav.hasMenuButton } : null;
        if (r.nav && dir) { const f = join(dir, "s-nav.jpg"); await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: f, type: "jpeg", quality: 70, scale: "css", clip: { x: 0, y: 0, width: 1440, height: Math.min(900, Math.max(120, r.nav.height + 40)) } }).catch(() => {}); r.nav.shot = f; }
        r.sections = [];
        const t0 = Date.now(); // 逐块截图很慢(大站 14 块 × 懒加载),每个站最多 40 秒,超时后剩下的块只记数据不截图
        for (const sec of data.sections || []) {
          const e = { index: sec.index, role: sec.roleGuess, confidence: sec.confidence, top: sec.top, height: sec.height, columns: sec.layout?.columns ?? 1, cards: sec.cards?.count ?? 0, images: sec.counts?.images ?? 0, buttons: sec.counts?.buttons ?? 0, links: sec.counts?.links ?? 0, inputs: sec.counts?.inputs ?? 0, background: sec.background, color: sec.color, gradient: Boolean(sec.effects?.gradient), animated: Boolean(sec.effects?.animated), tooTall: Boolean(sec.tooTall) };
          if (dir && Date.now() - t0 < 40000) {
            const f = join(dir, `s${sec.index}-${sec.roleGuess}.jpg`);
            const loc = page.locator(`[data-s2t="${sec.index}"]`).first();
            // 太高的块只截前 1800px(整块截图会很慢、很大);先滚到它那里让懒加载 / 揭示动画就位
            await page.evaluate((y) => scrollTo(0, Math.max(0, y - 100)), sec.top).catch(() => {});
            await page.waitForTimeout(350);
            if (sec.height > 1800) await page.screenshot({ path: f, type: "jpeg", quality: 60, scale: "css", fullPage: true, clip: { x: 0, y: sec.top, width: 1440, height: 1800 } }).catch(() => {});
            else await loc.screenshot({ path: f, type: "jpeg", quality: 60, scale: "css", timeout: 8000 }).catch(() => {});
            e.shot = f;
          }
          r.sections.push(e);
        }
        await page.evaluate(() => scrollTo(0, 0)).catch(() => {});
        r.sectionTypes = {};
        if (r.nav) r.sectionTypes["导航栏"] = ["nav"];
        for (const e of r.sections) { const cat = ROLE2CAT[e.role]; if (cat && cat !== "导航栏") (r.sectionTypes[cat] ||= []).push(e.index); }
        r.reasons.push(`功能区:${Object.entries(r.sectionTypes).map(([k, v]) => `${k}(${v.join(",")})`).join(" ") || "没识别出可用区块"}`);
      } catch (e) { r.reasons.push(`区块探针失败:${String(e.message).split("\n")[0].slice(0, 80)}`); }
    }
    if (pages && r.ok) { const f = join(pages, `${c.domain}.jpg`); await page.setViewportSize({ width: 1440, height: 900 }); await page.screenshot({ path: f, type: "jpeg", quality: 50, scale: "css", fullPage: true, clip: { x: 0, y: 0, width: 1440, height: Math.min(info.pageHeight, 6000) } }).catch(() => {}); r.page = f; }
  } catch (e) {
    r.reasons.push(`打不开:${String(e.message).split("\n")[0].slice(0, 80)}`);
  }
  await page.close();
  results.push(r);
  const sg = r.signals ? ` A${r.signals.signalScore.A}+B${r.signals.signalScore.B} h1=${r.signals.h1px}px ${r.signals.displayFont.slice(0, 18)} pal=${r.signals.palette} rev=${r.signals.reveals} hov=${r.signals.hoverTransitions}${r.signals.cursor ? " cursor" : ""}${r.signals.marquee ? " marquee" : ""}${r.signals.smoothScroll ? " smooth" : ""}` : "";
  console.log(`${r.ok ? "✓" : "✗"} ${c.domain.padEnd(28)} ${r.verdict.padEnd(5)}${sg}  ${r.reasons.join(";")}`);
}
await browser.close();
writeFileSync(out, JSON.stringify(results, null, 2));
console.log(`可用 ${results.filter((r) => r.ok).length} / ${results.length},写入 ${out}`);
