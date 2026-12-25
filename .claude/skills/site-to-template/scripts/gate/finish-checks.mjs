import { readFile } from "node:fs/promises";
import path from "node:path";
import { bothSeen } from "./both-seen.mjs";
import { launch, servePackage } from "./browser.mjs";
import { allowedFor, checkEntries, NEAR_LINE, parseAllow } from "./finish-allow.mjs";
import { LEVELS, LIMITS } from "./limits.mjs";

// Would a designer see unfinished spots at first glance? What each check means and why it blocks or warns: references/gate.md.
const PROBE = await readFile(new URL("./finish-probe.js", import.meta.url), "utf8");

// 1440 comes first: it is measured on a cold cache. Chinese runs on one phone and one laptop width; the layout is shared.
export const VIEWS = [
  { width: 1440, height: 900, langs: ["en"] },
  { width: 1366, height: 768, langs: ["en"] },
  { width: 1280, height: 800, langs: ["en", "zh"] },
  { width: 768, height: 1024, langs: ["en"] },
  { width: 390, height: 844, langs: ["en", "zh"] },
];
/** Below this the text looks stuck to the window's side at any width: common gutters start at 16. */
export const MIN_MARGIN = 12;
const viewName = (width, lang) => `${width}-${lang}`;
/** What the owner lets through, read once: a mistake in the list stops every check. */
export const ALLOW = parseAllow(JSON.parse(await readFile(new URL("./finish-allow.json", import.meta.url), "utf8")), { views: VIEWS.flatMap((v) => v.langs.map((l) => viewName(v.width, l))), maxMargin: MIN_MARGIN });
/** Only stops a page without an end. The longest of the 109 packages is 24.2 screens (huehaus.design at 1366, measured 2026-12-24). */
export const MAX_SCREENS = 40;
/** Suggested gap; some designs keep a narrow 14 or 18 on purpose, so between the two it is only a reminder. */
export const minMargin = (width) => (width < 640 ? 12 : width < 1024 ? 16 : 20);

// Blocks: whole lines that can only be text nobody replaced. Normal copy never reads like this.
const SURE = String.raw`lorem ipsum[^<>"'\`]*|[^<>"'\`]*dolor sit amet[^<>"'\`]*|small description in here|这里是一句简短说明`;
// Reminds: whole lines that are usually left over, but may be a prompt inside a form.
const MAYBE = String.raw`(?:add |enter |type |insert )?(?:your |some )?(?:text|title|headline|description|content)(?: goes)? here|(?:placeholder|dummy|sample) text|(?:在此输入|这里填写|这里是)(?:简短)?(?:说明|描述|文字|文案|标题|内容)|占位(?:文字|文案|文本)`;
// A line is a whole element text or a whole quoted string.
const wholeLines = (text, lines) => [...text.matchAll(new RegExp(String.raw`(?<=[>"'\`]\s*)(?:${lines})(?=[.。…]*\s*[<"'\`])`, "gi"))].map((m) => m[0].trim());
// Comments and the hint inside an input are not copy.
const withoutHints = (text) => text
  .replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, " ")
  .replace(/(^|\s)\/\/.*$/gm, "$1")
  .replace(/\bplaceholder\s*[=:]\s*(?:"[^"]*"|'[^']*'|\{\s*(?:"[^"]*"|'[^']*'|[^{}]*)\s*\})/gi, " ");
const REPEAT_LIMIT = 3;

const stripCode = (html) => html.replace(/<(script|style|svg|noscript)\b[\s\S]*?<\/\1>/gi, " ").replace(/<!--[\s\S]*?-->/g, " ");

/** Text of the package files, no browser and no meta.json needed. */
export function placeholderFindings({ html = "", source = "", meta = null }) {
  const found = [];
  for (const text of [html, source].map(withoutHints)) {
    for (const words of wholeLines(text, SURE)) found.push({ kind: "placeholder-text", text: words.slice(0, 60) });
    for (const words of wholeLines(text, MAYBE)) found.push({ kind: "maybe-placeholder", text: words.slice(0, 60) });
  }
  // Paragraphs only: marquees and ticker rows repeat spans and list items by nature.
  const counts = new Map();
  for (const [, , inner] of stripCode(html).matchAll(/<(p|dd)\b[^>]*>((?:(?!<\/?p\b)[\s\S]){1,600}?)<\/\1>/gi)) {
    const words = inner.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
    if ((words.match(/[a-z]{2,}/gi) ?? []).length >= 4 || /[\u4e00-\u9fff]{8,}/.test(words)) counts.set(words, (counts.get(words) ?? 0) + 1);
  }
  for (const [words, count] of counts) if (count >= REPEAT_LIMIT) found.push({ kind: "repeated-text", text: words.slice(0, 60), count });
  if (meta) {
    if (!String(meta.description ?? "").trim() || !String(meta.descriptionZh ?? "").trim()) found.push({ kind: "empty-description", text: "" });
    const title = String(meta.title ?? "").trim();
    if (/^[a-z0-9]+([-_.][a-z0-9]+)*$/.test(title)) found.push({ kind: "internal-title", text: title });
  }
  return found.filter((f, i) => found.findIndex((g) => g.kind === f.kind && g.text === f.text) === i);
}

export async function placeholders(dir) {
  const read = (name) => readFile(path.join(dir, name), "utf8").catch(() => "");
  const served = await servePackage(dir);
  try {
    const html = await fetch(served.url).then((r) => r.text());
    const meta = await read("meta.json");
    return placeholderFindings({ html, source: (await read("App.tsx")) + (await read("App.html")), meta: meta ? JSON.parse(meta) : null });
  } finally {
    await served.close();
  }
}

const near = (a, b) => Math.abs(a.x - b.x) < 0.6 && Math.abs(a.y - b.y) < 0.6;

/** A title behind a loader rises only when the last file is in; looked at too early it is simply not there. Endless streams stop the wait. */
export const allLoaded = (page) => page.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => {});

/** One quick trip to the bottom and back, so every entrance animation has been set off before anything is judged. */
async function settle(page) {
  await page.evaluate(async (screens) => {
    // The height is read again every time: pages grow while they load.
    for (let y = 0; y < Math.min(document.documentElement.scrollHeight, screens * innerHeight); y += innerHeight * 0.7) {
      scrollTo({ top: y, behavior: "instant" });
      // Two frames: observers report on frames, and a heavy page draws few of them.
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 60))));
    }
    scrollTo({ top: 0, behavior: "instant" });
  }, MAX_SCREENS);
  await page.waitForTimeout(1200);
}

/** Scrolls through the page once and returns what stays wrong after everything has come to rest. */
async function sweep(page, { width, wait, onFinding, onUnseen, entries }) {
  const confirmed = new Map();
  const restless = new Set(); // marquees and loops: never still, not looked at again
  const probe = (atTop) => page.evaluate((o) => window.__finishProbe(o), { minMargin: minMargin(width), atTop, slack: entries.length ? NEAR_LINE : 0 });
  const selectors = entries.map((e) => e.element ?? null);
  const { height, view } = await page.evaluate(() => ({ height: document.documentElement.scrollHeight, view: innerHeight }));
  const last = Math.min(Math.max(0, height - view), (MAX_SCREENS - 1) * view);
  const count = Math.ceil(last / (view * 0.8)) + 1;
  for (let i = 0; i < count; i++) {
    const y = count === 1 ? 0 : Math.round((last * i) / (count - 1));
    await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), y);
    await page.waitForTimeout(wait);
    const look = async () => (await probe(i === 0)).filter((f) => !confirmed.has(f.key) && !restless.has(f.key));
    // Entrance animations run about a second, longer on a slow machine: wait until every candidate has stopped.
    let before = await look();
    let still = [];
    for (let n = 0; before.length && n < 7; n++) {
      await page.waitForTimeout(n ? 400 : 700);
      const now = await look();
      still = now.filter((f) => before.some((g) => g.key === f.key && near(g.rect, f.rect)));
      before = now;
      if (still.length === now.length) break;
    }
    for (const f of before) if (!still.includes(f)) restless.add(f.key);
    // Looked at before the page is moved again, while the places are where they were measured.
    const unseen = new Set();
    for (const f of still.filter((f) => f.type === "text-overlap")) {
      const { area } = await bothSeen(page, f);
      if (area) Object.assign(f, { rect: area, amount: Math.round(Math.min(area.width, area.height) * 10) / 10 });
      else {
        unseen.add(f.key);
        await onUnseen?.(page, f);
      }
    }
    const asked = still.filter((f) => (f.type === "text-cut" || f.type === "edge-gap" || f.type === "text-overlap") && !unseen.has(f.key)).map((f) => f.key);
    const passing = asked.length ? await page.evaluate((keys) => window.__finishPassing(keys), asked) : [];
    for (const f of still) {
      if (passing.includes(f.key) || unseen.has(f.key)) continue;
      // Asked at once: a page may draw its rows anew while it scrolls.
      const inside = entries.length ? await page.evaluate(([key, all]) => all.flatMap((s, i) => {
        const hits = s ? document.querySelectorAll(s) : [];
        return hits.length === 1 && hits[0].contains(window.__finishFound.get(key).node) ? [i] : [];
      }), [f.key, selectors]) : [];
      const allowed = allowedFor(entries, { ...f, inside }, { maxMargin: MIN_MARGIN });
      confirmed.set(f.key, { ...f, inside, allowed });
      if (!f.near && !allowed) await onFinding?.(page, f);
    }
  }
  const counts = entries.length ? await page.evaluate((all) => all.map((s) => (s ? document.querySelectorAll(s).length : 0)), selectors) : [];
  const found = [...confirmed.values()];
  return { findings: [...found.filter((f) => !f.near), ...checkEntries(entries, counts, found, { maxMargin: MIN_MARGIN })], truncated: height > MAX_SCREENS * view };
}

/**
 * Opens the package at every width and language. Returns { findings: [{ type, width, lang, text, amount }], weight, views }.
 * What finish-allow.json lets through carries `allowed`, the reason. Entries belong to a folder name, so a copy under another name gets none.
 * `onUnseen` gets the texts that lie on each other but are not reported, because one of them cannot be seen.
 * If the page breaks off half way, `error` is set and the findings so far are kept. Needs only the preview files: no meta.json, no README.
 */
export async function scanFinish(dir, { views = VIEWS, browser: shared, onFinding, onUnseen, allow = ALLOW } = {}) {
  const served = await servePackage(dir);
  const browser = shared ?? (await launch());
  const context = await browser.newContext({ reducedMotion: "no-preference" });
  // The template remembers the language in localStorage; every width starts in English.
  await context.addInitScript(() => {
    try { localStorage.clear(); } catch {}
    // Text and layout are judged here, not the 3D picture. Without a graphics card, drawing it takes nearly all the time and memory.
    for (const gl of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) {
      for (const draw of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) if (gl?.prototype[draw]) gl.prototype[draw] = () => {};
    }
  });
  const listed = allow.filter((e) => e.template === path.basename(path.resolve(dir)));
  const findings = [], done = [], truncated = [];
  const weight = { total: 0 };
  let error;
  try {
    for (const [i, { width, height, langs }] of views.entries()) {
      const page = await context.newPage();
      const pending = [];
      if (i === 0) page.on("requestfinished", (r) => pending.push(r.sizes().then((s) => {
        weight.total += s.responseBodySize + s.responseHeadersSize;
        weight[r.resourceType()] = (weight[r.resourceType()] ?? 0) + s.responseBodySize;
      }, () => {})));
      await page.setViewportSize({ width, height });
      await page.goto(served.url, { waitUntil: "load", timeout: 60_000 });
      await allLoaded(page);
      await page.evaluate(() => document.fonts.ready.then(() => {}));
      await page.addScriptTag({ content: PROBE });
      await settle(page);
      for (const lang of langs) {
        if (lang !== "en") {
          const switched = await page.evaluate((l) => { scrollTo(0, 0); const b = document.querySelector(`[data-lang="${l}"]`); b?.click(); return Boolean(b); }, lang);
          if (!switched) continue;
          await page.waitForTimeout(600);
          await page.evaluate(() => document.fonts.ready.then(() => {}));
        }
        const run = await sweep(page, { width, wait: 300, entries: listed.filter((e) => e.at.includes(viewName(width, lang))), onFinding: onFinding && ((p, f) => onFinding(p, { ...f, width, lang })), onUnseen: onUnseen && ((p, f) => onUnseen(p, { ...f, width, lang })) });
        findings.push(...run.findings.map(({ type, text, amount, size, extra, by, allowed, check }) => ({ type, width, lang, text, amount, size, by, allowed, check, side: type === "text-cut" ? extra.replace(/\d+$/, "") : undefined })));
        done.push(viewName(width, lang));
        if (run.truncated) truncated.push(viewName(width, lang));
      }
      await Promise.all(pending);
      await page.close();
    }
  } catch (e) {
    error = e.message.split("\n")[0].slice(0, 200);
  } finally {
    await context.close().catch(() => {});
    if (!shared) await browser.close();
    await served.close();
  }
  return { findings, weight, views: done, truncated, ...(error ? { error } : {}) };
}

const SAY = {
  "text-cut": (f) => `「${f.text}」${{ top: "顶部", bottom: "底部", left: "左边", right: "右边" }[f.side]}被裁掉 ${f.amount}px(字号 ${f.size})`,
  "edge-gap": (f) => `「${f.text}」离屏幕边 ${f.amount}px,${f.amount < MIN_MARGIN ? `至少 ${MIN_MARGIN}px` : `建议 ${minMargin(f.width)}px`}`,
  "control-overlap": (f) => `「${f.by}」压住了「${f.text}」`,
  "text-overlap": (f) => `「${f.text}」和「${f.by}」两段字叠在一起`,
  "label-wrap": (f) => `「${f.text}」断成 ${f.amount} 行`,
  "allow-lost": (f) => `放行名单里的元素要刚好找到一个,找到 ${f.amount} 个:${f.text}`,
  "allow-unused": (f) => `放行名单里这条用不上了(没有这样的问题,或者文字变了),要删掉:${f.text}`,
  "allow-near": (f) => `放行名单里这条这次刚好没过线,先留着:${f.text}`,
};
const SAY_PLACEHOLDER = {
  "placeholder-text": (f) => `占位文字没换:「${f.text}」`,
  "maybe-placeholder": (f) => `像是占位文字,确认一下:「${f.text}」`,
  "repeated-text": (f) => `同一句出现 ${f.count} 次:「${f.text}」`,
  "empty-description": () => "meta.json 的简介没写全(中英文都要)",
  "internal-title": (f) => `标题像内部名字:「${f.text}」`,
};

// `serious` is whether anything found is bad enough to block; LEVELS decides whether it does.
const result = (id, name, details, { serious = details.length > 0, level = LEVELS[name], metrics } = {}) => {
  const pass = level !== "block" || !serious;
  return { id, name, pass, warn: pass && details.length > 0, details: details.slice(0, 30), ...(metrics ? { metrics } : {}) };
};
const MB = 1024 * 1024;

const blocks = (f) => !f.allowed && f.type !== "allow-near" && !(f.type === "edge-gap" && f.amount >= MIN_MARGIN);

/** The gate's checks 16 to 21. */
export async function finishChecks(dir, options) {
  const scan = await scanFinish(dir, options);
  const unfinished = scan.error ?? (scan.truncated.length ? `页面超过 ${MAX_SCREENS} 屏,只查了前面(${scan.truncated.join("、")})` : null);
  if (unfinished) throw new Error(`完成度检查没跑完:${unfinished}`);
  const allowed = (type) => {
    const by = Map.groupBy(scan.findings.filter((f) => f.type === type && f.allowed), (f) => f.allowed);
    return [...by].map(([reason, list]) => {
      const words = [...new Set(list.map((f) => f.text))];
      return `${[...new Set(list.map((f) => f.width))].join("、")}px 已放行 ${list.length} 处(${words.slice(0, 3).map((w) => `「${w}」`).join("")}${words.length > 3 ? "等" : ""}):${reason}`;
    });
  };
  const of = (type) => {
    const say = (list) => {
      const where = new Map();
      for (const f of list) where.set(SAY[f.type](f), [...(where.get(SAY[f.type](f)) ?? []), `${f.width}px${f.lang === "zh" ? " 中文" : ""}`]);
      return [...where].map(([line, at]) => `${at.join("、")} ${line}`);
    };
    const mine = scan.findings.filter((f) => (f.type === type || f.check === type) && !f.allowed);
    // What blocks comes first: a long list is cut off when printed.
    return [...say(mine.filter(blocks)), ...allowed(type), ...say(mine.filter((f) => !blocks(f)))];
  };
  const serious = (type) => scan.findings.some((f) => (f.type === type || f.check === type) && blocks(f));
  const heavy = scan.weight.total > LIMITS.pageWeightWarnBytes ? [`1440px 页面总传输 ${(scan.weight.total / MB).toFixed(1)} MB,建议不超过 ${LIMITS.pageWeightWarnBytes / MB} MB`] : [];
  const words = await placeholders(dir);
  return [
    result(16, "text-cut", of("text-cut"), { serious: serious("text-cut") }),
    result(17, "edge-gap", of("edge-gap"), { serious: serious("edge-gap") }),
    result(18, "control-overlap", [...of("text-overlap"), ...of("control-overlap")], { level: "block", serious: ["text-overlap", "control-overlap"].some((type) => LEVELS[type] === "block" && serious(type)) }),
    result(19, "label-wrap", of("label-wrap")),
    result(20, "placeholder", words.map((f) => SAY_PLACEHOLDER[f.kind](f)), { serious: words.some((f) => f.kind === "placeholder-text") }),
    result(21, "page-weight", heavy, { metrics: { bytes: scan.weight.total } }),
  ];
}
