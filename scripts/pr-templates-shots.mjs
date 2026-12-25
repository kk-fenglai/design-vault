// 模板改前改后的整页截图。一屏一屏滚着截再拼成一张:滚动转场、固定画面的模板,直接截整页只看得到第一屏。
// 拼图从上到下、再从左到右。宽度和语言见 pr-templates-moves.mjs 的 SHOT_VIEWS。
// 手机和电脑宽度还比每个元素改前改后的位置,写进 moves.json。
//   node pr-templates-shots.mjs <改前目录> <改后目录> <输出目录>    改前目录不存在 = 新模板
//   node pr-templates-shots.mjs --fonts                            只确认中文字体用上了
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { launch, servePackage } from "../.claude/skills/site-to-template/scripts/gate/browser.mjs";
import { allLoaded } from "../.claude/skills/site-to-template/scripts/gate/finish-checks.mjs";
import { boxesOf, compare, MOVE_VIEWS, SHOT_VIEWS } from "./pr-templates-moves.mjs";

const MAX_SCREENS = 24;
const PER_COLUMN = 4;
const QUALITY = 55;

/** 浏览器画中文时真正用的字体,不是 CSS 里写的 */
async function chineseFonts(page) {
  const count = await page.evaluate(() => {
    const hits = [...document.body.querySelectorAll("*")].filter((el) => [...el.childNodes].some((n) => n.nodeType === 3 && /[\u4e00-\u9fff]/.test(n.nodeValue)) && el.getClientRects().length);
    hits.slice(0, 60).forEach((el) => el.setAttribute("data-shot-zh", ""));
    return hits.length;
  });
  if (!count) return [];
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("DOM.enable");
  await cdp.send("CSS.enable");
  const { root } = await cdp.send("DOM.getDocument");
  const { nodeIds } = await cdp.send("DOM.querySelectorAll", { nodeId: root.nodeId, selector: "[data-shot-zh]" });
  const names = new Set();
  for (const nodeId of nodeIds) for (const f of (await cdp.send("CSS.getPlatformFontsForNode", { nodeId })).fonts) names.add(f.familyName);
  return [...names];
}

async function checkFonts() {
  const browser = await launch();
  try {
    console.log(`浏览器 ${browser.version()}`);
    const page = await browser.newPage();
    let ok = true;
    for (const family of ["sans-serif", "serif", "system-ui", "Inter, sans-serif"]) {
      await page.setContent(`<p style="font-family:${family}">中文标题字体</p>`);
      const fonts = await chineseFonts(page);
      const good = fonts.length > 0 && fonts.every((f) => /CJK/.test(f));
      console.log(`${good ? "可以" : "不行"}:${family} 的中文用 ${fonts.join("、") || "没有字体"}`);
      ok &&= good;
    }
    return ok;
  } finally {
    await browser.close();
  }
}

async function sheet(browser, screens, { width, height }) {
  const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
  try {
    const rows = Math.min(PER_COLUMN, screens.length);
    const images = screens.map((s) => `<img src="data:image/jpeg;base64,${s.toString("base64")}" width="${width}" height="${height}">`).join("");
    await page.setContent(`<style>body{margin:0;background:#888}main{display:grid;width:max-content;gap:12px;grid-auto-flow:column;grid-template-rows:repeat(${rows},${height}px)}img{display:block}</style><main>${images}</main>`);
    await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
    return await page.locator("main").screenshot({ type: "jpeg", quality: QUALITY, timeout: 60_000 });
  } finally {
    await page.close();
  }
}

async function screensOf(page, height) {
  const last = await page.evaluate(() => Math.max(0, document.documentElement.scrollHeight - innerHeight));
  const full = Math.ceil(last / height) + 1;
  const count = Math.min(MAX_SCREENS, full);
  const shots = [];
  for (let i = 0; i < count; i++) {
    const top = full > MAX_SCREENS ? Math.round((last * i) / (count - 1)) : Math.min(last, i * height);
    await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), top);
    await page.waitForTimeout(450);
    shots.push(await page.screenshot({ type: "jpeg", quality: 85, timeout: 60_000 }));
  }
  return { shots, full };
}

/** 量不成不能连累截图,原因写进报告 */
const measure = (page) => page.evaluate(boxesOf).then((boxes) => ({ boxes }), (e) => ({ error: e.message.split("\n")[0] }));
/** 要比自动轮播的间隔长(Lumenroot 的新闻每 5 秒换一条),才认得出自己会动的 */
const AGAIN_MS = 6000;

async function shootSide(browser, dir, side, out, sparse, measured) {
  const served = await servePackage(dir);
  try {
    for (const { width, height, langs } of SHOT_VIEWS) {
      const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "no-preference" });
      const page = await context.newPage();
      await page.goto(served.url, { waitUntil: "load", timeout: 60_000 });
      await allLoaded(page);
      await page.evaluate(() => document.fonts.ready.then(() => {}));
      // 先滚一遍,让进场动画和懒加载的图片都跑完
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight && y < innerHeight * 40; y += innerHeight * 0.7) {
          scrollTo({ top: y, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 90));
        }
        scrollTo({ top: 0, behavior: "instant" });
      });
      await page.waitForTimeout(1000);
      for (const lang of langs) {
        if (lang !== "en") {
          const switched = await page.evaluate((l) => { scrollTo(0, 0); const b = document.querySelector(`[data-lang="${l}"]`); b?.click(); return Boolean(b); }, lang);
          if (!switched) {
            console.log(`${side} ${width} 没有中文切换按钮,不截中文`);
            continue;
          }
          await page.waitForTimeout(800);
          await page.evaluate(() => document.fonts.ready.then(() => {}));
        }
        const view = `${width}-${lang}`, wanted = MOVE_VIEWS.includes(view);
        const { shots, full } = await screensOf(page, height);
        // 等整页截完再量:只快速滚一遍的话,有的格子还没进场
        if (wanted) {
          await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
          await page.waitForTimeout(1000);
          const first = await measure(page);
          await page.waitForTimeout(AGAIN_MS);
          measured[view] = { first, again: await measure(page) };
        }
        const image = await sheet(browser, shots, { width, height });
        const file = `${width}-${lang}-${side}.jpg`;
        await writeFile(path.join(out, file), image);
        if (full > shots.length) sparse.push(`${file}(整页 ${full} 屏,截了 ${shots.length} 屏)`);
        const fonts = lang === "zh" ? `,中文字体 ${(await chineseFonts(page)).join("、")}` : "";
        console.log(`${side} ${width}-${lang}:${shots.length} 屏,${Math.round(image.length / 1024)} KB${fonts}`);
      }
      await context.close();
    }
  } finally {
    await served.close();
  }
}

function movesOf(was, now) {
  return Object.fromEntries(MOVE_VIEWS.map((view) => {
    const parts = { "改前": was[view]?.first, "改前第二次": was[view]?.again, "改后": now[view]?.first, "改后第二次": now[view]?.again };
    const bad = Object.entries(parts).find(([, m]) => !m?.boxes);
    return [view, bad ? { error: `${bad[0]}没有量到${bad[1]?.error ? `:${bad[1].error}` : ""}` } : compare(was[view].first.boxes, was[view].again.boxes, now[view].first.boxes, now[view].again.boxes)];
  }));
}

async function shoot(before, after, out) {
  await mkdir(out, { recursive: true });
  const browser = await launch();
  const sparse = [], old = {}, fresh = {}, isNew = !existsSync(before);
  try {
    const [was, now] = await Promise.allSettled([
      isNew ? console.log("新模板,没有改前") : shootSide(browser, before, "before", out, sparse, old),
      shootSide(browser, after, "after", out, sparse, fresh),
    ]);
    if (sparse.length) await writeFile(path.join(out, "sparse.json"), JSON.stringify(sparse));
    await writeFile(path.join(out, "moves.json"), JSON.stringify(isNew ? { isNew } : movesOf(old, fresh), null, 1));
    // 改前的页面可能本来就是坏的,不拦这次修改
    if (was.status === "rejected") console.log(`改前没截全:${was.reason.message.split("\n")[0]}`);
    if (now.status === "rejected") console.log(`改后没截全:${now.reason.message.split("\n")[0]}`);
    return now.status === "fulfilled";
  } finally {
    await browser.close();
  }
}

const args = process.argv.slice(2);
process.exitCode = (args[0] === "--fonts" ? await checkFonts() : await shoot(...args)) ? 0 : 1;
