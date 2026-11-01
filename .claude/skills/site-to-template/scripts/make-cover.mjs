// 生成模板卡片的静态封面图:固定 16:10(和网站卡片一样),webp,最宽 1200px。
//
// 默认规则(用户 2026-10-24 定的):截首屏整屏 1440×900(正好 16:10),导航 + 标题 + 主图一起出现,
// 访客从卡片就能看出页面设计;首屏有人物时人物自然是视觉焦点。不单独裁一张照片当封面。
//
// --photo:旧规则,只截一张图(首屏最大的照片 → 整页最合适的图,人物优先 → 都没有才截首屏)。
//   只在用户明确要「只要照片」时用
//
// 用法:
//   node make-cover.mjs <preview.html 路径或网址> <输出.webp> [--photo] [--debug]
// 用本机安装的 Chrome(channel: "chrome"),不依赖 Playwright 自带浏览器的版本。

import { promises as fs } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const [input, output] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const debug = process.argv.includes("--debug");
const photoMode = process.argv.includes("--photo");
if (!input || !output) {
  console.error("用法:node make-cover.mjs <preview.html 或网址> <输出.webp>");
  process.exit(1);
}
const url = /^https?:|^file:/.test(input) ? input : pathToFileURL(path.resolve(input)).href;

const VW = 1440, VH = 900;
const ASPECT = 16 / 10; // 网站卡片是等大的 16:10 网格,封面直接按这个比例出
const MAX_WIDTH = 1200;
const DPR = 2; // 按 2 倍像素截,小图放进卡片也清楚

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: VW, height: VH }, deviceScaleFactor: DPR });
  await page.goto(url, { waitUntil: "load", timeout: 60000 });
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
  // 滚一遍:触发懒加载和滚动揭示动画,再回顶
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 700) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1500);

  // 在页面里找候选:img / video / canvas / 带 url() 背景图的元素
  const pick = await page.evaluate(({ VW, VH }) => {
    const PEOPLE = /\b(woman|women|man|men|person|people|portrait|face|girl|boy|model|guest|bride|lady|人|女|男)\b/i;
    const visible = (el) => {
      const s = getComputedStyle(el);
      return s.visibility !== "hidden" && s.display !== "none" && Number(s.opacity) > 0.2;
    };
    const media = [];
    for (const el of document.querySelectorAll("img, video, canvas, picture, *")) {
      const tag = el.tagName.toLowerCase();
      const isMedia = tag === "img" || tag === "video" || tag === "canvas";
      const bg = !isMedia && /url\(/.test(getComputedStyle(el).backgroundImage);
      if (!isMedia && !bg) continue;
      if (tag === "img" && !(el.complete && el.naturalWidth > 0)) continue;
      if (!visible(el)) continue;
      const r = el.getBoundingClientRect();
      const top = r.top + scrollY;
      if (r.width < 120 || r.height < 120) continue;
      media.push({ top, left: r.left, width: r.width, height: r.height, alt: el.getAttribute("alt") || el.getAttribute("aria-label") || "", tag });
    }
    // 1. 首屏
    const inHero = media
      .map((m) => {
        const t = Math.max(0, m.top), b = Math.min(VH, m.top + m.height);
        const l = Math.max(0, m.left), rr = Math.min(VW, m.left + m.width);
        return { ...m, visTop: t, visLeft: l, visW: rr - l, visH: b - t, area: Math.max(0, rr - l) * Math.max(0, b - t) };
      })
      .filter((m) => m.area >= VW * VH * 0.1)
      .sort((a, b) => b.area - a.area);
    if (inHero.length) {
      const m = inHero[0];
      return { kind: "hero", x: m.visLeft, y: m.visTop, w: m.visW, h: m.visH, scrollTo: 0, why: `${m.tag} ${Math.round(m.visW)}×${Math.round(m.visH)} ${m.alt}` };
    }
    // 2. 整页里挑
    const pageH = document.documentElement.scrollHeight;
    const scored = media
      .filter((m) => m.top >= VH * 0.5 && m.width * m.height >= 80000)
      .map((m) => {
        const center = m.top + m.height / 2;
        const middle = 1 - (Math.abs(center - pageH / 2) / pageH) * 0.6;
        const people = PEOPLE.test(m.alt) ? 1.6 : 1;
        return { ...m, score: m.width * Math.min(m.height, VH) * middle * people };
      })
      .sort((a, b) => b.score - a.score);
    if (scored.length) {
      const m = scored[0];
      const h = Math.min(m.height, VH);
      const scrollTo = Math.max(0, m.top + m.height / 2 - VH / 2);
      return { kind: "page", x: Math.max(0, m.left), y: m.top - scrollTo + (m.height - h) / 2, w: Math.min(m.width, VW), h, scrollTo, why: `${m.tag} ${Math.round(m.width)}×${Math.round(m.height)} ${m.alt}` };
    }
    // 3. 首屏
    return { kind: "viewport", x: 0, y: 0, w: VW, h: VH, scrollTo: 0, why: "页面没有合适的图片" };
  }, { VW, VH });
  if (!photoMode) Object.assign(pick, { kind: "viewport", x: 0, y: 0, w: VW, h: VH, scrollTo: 0, why: "首屏整屏" });

  // 裁成 16:10:太宽就左右居中裁,太高就上下裁,但偏上取(人物的脸通常在上半部)
  let { x, y, w, h } = pick;
  if (w / h > ASPECT) {
    const nw = h * ASPECT;
    x += (w - nw) / 2;
    w = nw;
  } else {
    const nh = w / ASPECT;
    y += (h - nh) * 0.35;
    h = nh;
  }

  if (pick.scrollTo) {
    await page.evaluate((y) => window.scrollTo(0, y), pick.scrollTo);
    await page.waitForTimeout(1200);
  }
  const png = await page.screenshot({ clip: { x, y, width: w, height: h }, type: "png" });

  // 在浏览器里缩放并编码成 webp(不额外依赖 sharp);截图是 DPR 倍像素
  const scale = Math.min(DPR, MAX_WIDTH / w);
  const dataUrl = await page.evaluate(async ({ b64, W, H }) => {
    const img = new Image();
    img.src = `data:image/png;base64,${b64}`;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    c.getContext("2d").drawImage(img, 0, 0, W, H);
    return c.toDataURL("image/webp", 0.82);
  }, { b64: png.toString("base64"), W: Math.round(w * scale), H: Math.round(h * scale) });

  await fs.mkdir(path.dirname(path.resolve(output)), { recursive: true });
  const buf = Buffer.from(dataUrl.split(",")[1], "base64");
  await fs.writeFile(output, buf);
  console.log(JSON.stringify({ output, kind: pick.kind, size: `${Math.round(w * scale)}×${Math.round(h * scale)}`, kb: Math.round(buf.length / 1024), why: debug ? pick.why : undefined }));
} finally {
  await browser.close();
}
