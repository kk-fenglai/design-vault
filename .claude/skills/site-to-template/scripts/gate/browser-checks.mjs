import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import { launch, servePackage } from "./browser.mjs";
import { LIMITS } from "./limits.mjs";

const require = createRequire(import.meta.url);
const AXE = await readFile(require.resolve("axe-core/axe.min.js"), "utf8");

export const WIDTHS = [[390, 844], [1440, 900], [1920, 1080]];
export const MEDIA_HOSTS = ["images.unsplash.com", "images.pexels.com", "videos.pexels.com", "assets.mixkit.co"];
const IGNORED_FAILURES = /net::ERR_ABORTED/;

const result = (id, name, details, metrics) => ({ id, name, pass: details.length === 0, details: [...new Set(details)].slice(0, 30), ...(metrics ? { metrics } : {}) });
const hostOf = (u) => { try { return new URL(u).hostname.toLowerCase(); } catch { return ""; } };
const onDomain = (host, domain) => domain && (host === domain || host.endsWith(`.${domain}`));

async function settle(page) {
  await page.evaluate(async () => {
    const step = Math.max(200, innerHeight * 0.7);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((r) => setTimeout(r, 400));
    scrollTo(0, 0);
  });
  await page.waitForFunction(() => [...document.images].every((i) => i.complete || i.loading === "lazy"), null, { timeout: 15_000 }).catch(() => {});
  await page.waitForTimeout(1500);
}

// Visible text-bearing elements, keyed by DOM path, after the page has been scrolled through.
// `cover` names a fixed, opaque, full-screen element painted over the text. An intro curtain often has pointer-events: none,
// which hides it from elementsFromPoint, so hit testing is switched on for everything while we look.
const visibleTextMap = () => {
  const hitAll = document.head.appendChild(document.createElement("style"));
  hitAll.textContent = "*, *::before, *::after { pointer-events: auto !important; }";
  const covers = (b) => {
    const r = b.getBoundingClientRect(), cs = getComputedStyle(b);
    const w = Math.min(r.right, innerWidth) - Math.max(r.left, 0), h = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
    if (w <= 0 || h <= 0 || w * h < innerWidth * innerHeight * 0.95 || cs.mixBlendMode !== "normal") return false;
    let alpha = /^rgba|\//.test(cs.backgroundColor) ? parseFloat(cs.backgroundColor.split(/[,/]/).at(-1)) : 1, fixed = false;
    for (let a = b; a; a = a.parentElement) {
      const s = getComputedStyle(a);
      alpha *= Number(s.opacity);
      fixed ||= s.position === "fixed";
    }
    return fixed && alpha >= 0.95;
  };
  const coverOf = (el, r) => {
    const stack = document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    const over = stack.slice(0, Math.max(0, stack.indexOf(el))).find((b) => !b.contains(el) && covers(b));
    return over && [over.tagName.toLowerCase(), ...over.classList].slice(0, 3).join(".");
  };
  const texts = [...document.body.querySelectorAll("*")].reduce((map, el) => {
    if (!/\S/.test([...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.nodeValue).join(""))) return map;
    if (el.closest("script,style,noscript,[aria-hidden=true]")) return map;
    let key = "", n = el;
    while (n && n !== document.body) { key = `${n.tagName}${[...n.parentElement.children].indexOf(n)}>${key}`; n = n.parentElement; }
    let opacity = 1, a = el, shown = true;
    while (a && a !== document.documentElement) {
      const cs = getComputedStyle(a);
      if (cs.display === "none") shown = false;
      opacity *= Number(cs.opacity);
      a = a.parentElement;
    }
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    map[key] = { text: el.textContent.trim().slice(0, 50), visible: shown && cs.visibility !== "hidden" && opacity >= 0.05 && r.width > 0 && r.height > 0, cover: coverOf(el, r) };
    return map;
  }, {});
  hitAll.remove();
  return texts;
};

async function visit(browser, url, { width, height, reducedMotion, domain, measure }) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion });
  const page = await context.newPage();
  const out = { errors: [], failed: [], requests: [], weight: 0 };
  page.on("console", (m) => m.type() === "error" && out.errors.push(`console: ${m.text().slice(0, 200)}`));
  page.on("pageerror", (e) => out.errors.push(`pageerror: ${e.message.slice(0, 200)}`));
  page.on("requestfailed", (r) => !IGNORED_FAILURES.test(r.failure()?.errorText ?? "") && out.failed.push(`${r.failure()?.errorText} ${r.url().slice(0, 160)}`));
  page.on("response", (r) => r.status() >= 400 && out.failed.push(`HTTP ${r.status()} ${r.url().slice(0, 160)}`));
  page.on("request", (r) => out.requests.push({ url: r.url(), type: r.resourceType() }));
  if (measure) page.on("requestfinished", async (r) => { const s = await r.sizes().catch(() => null); if (s) out.weight += s.responseBodySize + s.responseHeadersSize; });
  await page.goto(url, { waitUntil: "load", timeout: 60_000 });
  if (measure) out.loadMs = await page.evaluate(() => Math.round(performance.getEntriesByType("navigation")[0].loadEventEnd));
  await settle(page);
  out.overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  // html/body { overflow-x: clip } (required by the skill) hides overflow from scrollWidth, so also look for
  // text and media that stick out of the viewport and are clipped only by body or html.
  out.offscreen = await page.evaluate(() => [...document.body.querySelectorAll("*")].filter((el) => {
    const media = /^(IMG|VIDEO|PICTURE|SVG|CANVAS)$/i.test(el.tagName);
    if (!media && ![...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim())) return false;
    if (el.closest("[aria-hidden=true]") || el.getAttribute("alt") === "" || getComputedStyle(el).position === "fixed") return false;
    const r = el.getBoundingClientRect();
    // Fully off-screen elements (skip links, closed off-canvas menus) are parked there on purpose; only straddling ones are cut.
    if (!r.width || !r.height || (r.right <= innerWidth + 2 && r.left >= -2) || r.right <= 0 || r.left >= innerWidth) return false;
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      const cs = getComputedStyle(a);
      if (/hidden|clip|auto|scroll/.test(cs.overflowX) || cs.position === "fixed") return false;
    }
    return true;
  }).slice(0, 5).map((el) => `${el.tagName.toLowerCase()}「${(el.textContent || el.getAttribute("alt") || "").trim().slice(0, 40)}」`));
  out.brokenImages = await page.evaluate(() =>
    [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute("src")).map((i) => (i.currentSrc || i.src).slice(0, 160)));
  out.textMap = await page.evaluate(visibleTextMap);
  if (!reducedMotion || reducedMotion === "no-preference") {
    await page.addScriptTag({ content: AXE });
    out.axe = await page.evaluate(async () => {
      const r = await axe.run(document, { resultTypes: ["violations"] });
      return r.violations.filter((v) => v.impact === "serious" || v.impact === "critical")
        .map((v) => `${v.impact} ${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
    });
  }
  out.domainHits = out.requests.filter((r) => onDomain(hostOf(r.url), domain)).map((r) => r.url);
  await context.close();
  return out;
}

export async function browserChecks(dir, { domain = null, measure = true } = {}) {
  const served = await servePackage(dir);
  const browser = await launch();
  const d = { console: [], domain: [], images: [], overflow: [], axe: [], motion: [], hosts: [], speed: [] };
  const metrics = {};
  try {
    for (const [width, height] of WIDTHS) {
      const at = `${width}px`;
      const normal = await visit(browser, served.url, { width, height, reducedMotion: "no-preference", domain, measure: measure && width === 1440 });
      const reduced = await visit(browser, served.url, { width, height, reducedMotion: "reduce", domain });
      for (const run of [normal, reduced]) {
        d.console.push(...run.errors.map((e) => `${at} ${e}`), ...run.failed.map((e) => `${at} 加载失败 ${e}`));
        d.domain.push(...run.domainHits.map((u) => `${at} 请求了原站 ${u}`));
        d.images.push(...run.brokenImages.map((u) => `${at} 图片没加载出来 ${u}`));
        for (const r of run.requests) {
          const host = hostOf(r.url);
          if ((r.type === "image" || r.type === "media") && /^https?:/.test(r.url) && host !== "127.0.0.1" && !MEDIA_HOSTS.includes(host)) {
            d.hosts.push(`${at} 图片 / 视频来自未登记的地址 ${r.url.slice(0, 160)}`);
          }
        }
      }
      if (normal.overflow > 1) d.overflow.push(`${at} 横向溢出 ${normal.overflow}px`);
      d.overflow.push(...normal.offscreen.map((e) => `${at} 超出屏幕被裁掉:${e}`));
      d.axe.push(...normal.axe.map((v) => `${at} ${v}`));
      for (const [key, n] of Object.entries(normal.textMap)) {
        if (n.visible && reduced.textMap[key] && !reduced.textMap[key].visible) d.motion.push(`${at} 减少动效后看不见:「${n.text}」`);
        if (n.visible && !n.cover && reduced.textMap[key]?.cover) d.motion.push(`${at} 减少动效后整屏被盖住:${reduced.textMap[key].cover}`);
      }
      if (normal.loadMs !== undefined) Object.assign(metrics, { loadMs: normal.loadMs, pageWeightBytes: normal.weight });
    }
  } finally {
    await browser.close();
    await served.close();
  }
  if (measure) {
    if (metrics.loadMs > LIMITS.loadMs) d.speed.push(`1440px load 事件 ${metrics.loadMs}ms,上限 ${LIMITS.loadMs}`);
    if (metrics.pageWeightBytes > LIMITS.pageWeightBytes) d.speed.push(`1440px 页面总传输 ${metrics.pageWeightBytes} 字节,上限 ${LIMITS.pageWeightBytes}`);
  }
  return [
    result(1, "console", d.console),
    result(2, "source-domain-requests", d.domain),
    result(3, "images", d.images),
    result(4, "overflow", d.overflow),
    result(5, "axe", d.axe),
    ...(measure ? [result(6, "speed", d.speed, metrics)] : []),
    result(7, "reduced-motion", d.motion),
    result(12, "media-hosts", d.hosts),
  ];
}

const corpus = () => {
  const texts = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = walker.nextNode()); ) {
    const t = n.nodeValue.replace(/\s+/g, " ").trim().toLowerCase();
    if (t.length >= 24 && !n.parentElement?.closest("script,style,noscript")) texts.add(t);
  }
  const images = [...document.images].map((i) => i.currentSrc || i.src).filter((u) => /^https?:/.test(u));
  return { texts: [...texts], images };
};

// Local only (needs the live source page): no sentence of 24+ characters and no image URL may be shared with the source.
export async function originality(dir, url) {
  const browser = await launch();
  const served = await servePackage(dir);
  try {
    const grab = async (u) => {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      await page.goto(u, { waitUntil: "load", timeout: 60_000 });
      await settle(page);
      const c = await page.evaluate(corpus);
      await page.close();
      return c;
    };
    const source = await grab(url);
    const preview = await grab(served.url);
    const sourceTexts = new Set(source.texts);
    const sourceImages = new Set(source.images);
    const details = [
      ...preview.texts.filter((t) => sourceTexts.has(t)).map((t) => `文案和原站一样:「${t.slice(0, 80)}」`),
      ...preview.images.filter((u) => sourceImages.has(u)).map((u) => `图片和原站是同一个地址:${u.slice(0, 160)}`),
    ];
    return result(12, "originality", details, { sourceTexts: source.texts.length, sourceImages: source.images.length });
  } catch (err) {
    return result(12, "originality", [`打不开原站做比对:${err.message.slice(0, 200)}`]);
  } finally {
    await browser.close();
    await served.close();
  }
}
