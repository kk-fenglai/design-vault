// 第 1 批模板修复的临时检查,用完就退掉。node tmp-fix-1.mjs gate <路> | red | look  <目标分支目录> <输出目录>
import { spawnSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import { mkdir, readFile, symlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { launch, servePackage } from "../.claude/skills/site-to-template/scripts/gate/browser.mjs";
import { allLoaded } from "../.claude/skills/site-to-template/scripts/gate/finish-checks.mjs";
import { judge, toMarkdown } from "./pr-templates-check.mjs";

const SKILL = ".claude/skills/site-to-template/scripts";
const LANES = [
  ["halden-sky-tear-crm-20261220", "extraset.ch-20261104", "wam.studio-20261103", "13g.fr-features-20261108"],
  ["melli-honeybee-scroll-flight-20261129", "plombtype.com-20261107", "eclipse.builders-20261103", "rig.ai-20261103"],
  ["treadwell-stair-archive-20261222", "monument.tv-20261103", "quell-ai-mail-saas-20261220"],
];
/** 其余 5 个改前的版本在 PR #46 的试跑里红过 */
const RED = ["extraset.ch-20261104", "plombtype.com-20261107", "treadwell-stair-archive-20261222", "wam.studio-20261103", "13g.fr-features-20261108", "rig.ai-20261103"];

const [mode, ...rest] = process.argv.slice(2);
const lane = mode === "gate" ? Number(rest.shift()) : 0;
const [base, out] = rest.map((p) => path.resolve(p));
const now = (name) => path.resolve("template-inbox", name);
const was = (name) => path.join(base, "template-inbox", name);
const lines = [];
const say = (text) => { console.log(text); lines.push(text); };
await mkdir(out, { recursive: true });

async function selftest(name, dir, tag) {
  const json = path.join(out, `${name}-${tag}.json`);
  spawnSync(process.execPath, [`${SKILL}/gate.mjs`, "selftest", dir, "--ci", "--retries", "1", "--json", json], { stdio: "inherit", timeout: 8 * 60_000 });
  const result = JSON.parse(await readFile(json, "utf8").catch(() => "null"));
  if (!result) return null;
  return new Map(result.checks.map((c) => [`${c.id} ${c.name}`, c]));
}
const failedOf = (checks) => [...checks].filter(([, c]) => !c.pass);
const detail = (c) => (c.details ?? []).slice(0, 6).map((d) => String(d).slice(0, 220)).join(" ; ");

async function gate() {
  let bad = false;
  for (const name of LANES[lane - 1]) {
    const after = await selftest(name, now(name), "after");
    if (!after) { say(`## ${name}:没跑完`); bad = true; continue; }
    const failed = failedOf(after);
    say(`## ${name}:${after.size} 项,没过 ${failed.length} 项`);
    if (!failed.length) continue;
    const before = await selftest(name, was(name), "before");
    for (const [id, c] of failed) {
      const old = before?.get(id);
      const isNew = !before || old?.pass !== false;
      bad ||= isNew;
      say(`- ${isNew ? "新的" : "原来就有"} ${id}:${detail(c)}${old && !old.pass ? `\n  - 改前:${detail(old)}` : ""}`);
    }
  }
  return !bad;
}

async function red() {
  const results = [];
  for (const name of RED) {
    const only = path.join(`${out}-work`, name);
    await mkdir(only, { recursive: true });
    await symlink(was(name), path.join(only, name));
    const raw = path.join(out, `${name}.ndjson`);
    spawnSync(process.execPath, [`${SKILL}/quality-scan.mjs`, only, "--out", raw, "--shots", path.join(out, "problems")], { stdio: "inherit", timeout: 11 * 60_000 });
    results.push(judge(name, await readFile(raw, "utf8").catch(() => ""), true, []));
  }
  say(toMarkdown(results));
  return true;
}

const SIZES = [[1440, 900], [1366, 768], [1280, 800], [768, 1024], [390, 844]];

async function open(browser, dir, [width, height], init) {
  const served = await servePackage(dir);
  const page = await browser.newPage({ viewport: { width, height } });
  if (init) await page.addInitScript(init.fn, init.arg);
  await page.goto(served.url, { waitUntil: "load", timeout: 60_000 });
  return { page, done: async () => { await page.close(); await served.close(); } };
}
const settle = async (page) => { await allLoaded(page); await page.evaluate(() => document.fonts.ready.then(() => {})); await page.waitForTimeout(2500); };
const snap = (page, name) => page.screenshot({ path: path.join(out, `${name}.jpg`), type: "jpeg", quality: 80, timeout: 60_000 });

/** 每张卡片的字占卡片多宽,每一步都量。画布量的是笔画,Range 量的是字框,取大的 */
const specimens = async () => {
  const wide = (stretch) => {
    const e = document.createElement("span");
    e.textContent = "Bloc";
    e.style.cssText = `position:absolute;white-space:nowrap;font:900 200px Archivo;font-stretch:${stretch}`;
    document.body.append(e);
    const w = e.getBoundingClientRect().width;
    e.remove();
    return w;
  };
  const faces = await document.fonts.load("900 200px Archivo", "Bloc");
  await document.fonts.ready;
  const n = wide("100%"), w = wide("125%");
  if (!faces.length || !(w > n * 1.05)) return { bad: `Archivo ${faces.length} 个文件,100% 宽 ${n},125% 宽 ${w}` };
  // 页面自己会轮换步骤,先停掉
  for (let i = setInterval(() => {}, 1e6); i > 0; i--) { clearInterval(i); clearTimeout(i); }
  const range = document.createRange(), out = [];
  for (const el of document.querySelectorAll("a.spec")) {
    const steps = JSON.parse(el.dataset.steps ?? "[]").map((s) => s.split(" ").filter(Boolean));
    for (const step of steps.length ? steps : [[]]) {
      for (const s of steps) el.classList.remove(...s);
      if (step.length) el.classList.add(...step);
      el.getBoundingClientRect();
      await document.fonts.ready;
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const card = el.getBoundingClientRect();
      let left = 9, right = -9;
      const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let t; (t = walk.nextNode());) {
        if (!t.nodeValue.trim()) continue;
        range.selectNodeContents(t);
        const q = range.getBoundingClientRect();
        left = Math.min(left, (q.left - card.left) / card.width);
        right = Math.max(right, (q.right - card.left) / card.width);
      }
      if (right > -9) out.push({ text: el.textContent.trim().replace(/\s+/g, " ").slice(0, 26), step: step.join(" "), px: getComputedStyle(el).fontSize, left, right });
    }
  }
  return { note: `Archivo 已加载,「Bloc」100% 宽 ${n.toFixed(1)},125% 宽 ${w.toFixed(1)}`, out };
};

/** 中文大字的笔画离它的框上下各多少 */
const newsInk = async () => {
  const el = document.querySelector(".giant-news"), css = getComputedStyle(el);
  await document.fonts.load(`${css.fontWeight} ${css.fontSize} ${css.fontFamily}`, el.textContent);
  const probe = document.createElement("span");
  probe.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
  el.append(probe);
  const line = probe.getBoundingClientRect().bottom;
  probe.remove();
  const ctx = document.createElement("canvas").getContext("2d");
  ctx.font = `${css.fontStyle} ${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
  const m = ctx.measureText(el.textContent.trim());
  const clips = [];
  for (let box = el; box; box = box.parentElement) {
    const s = getComputedStyle(box);
    if (box !== el && !/hidden|clip/.test(s.overflowY)) continue;
    const r = box.getBoundingClientRect();
    clips.push(`${box === el ? "字框" : box.className.toString().slice(0, 30)} 上 ${(line - m.actualBoundingBoxAscent - r.top).toFixed(1)} 下 ${(r.bottom - line - m.actualBoundingBoxDescent).toFixed(1)}`);
  }
  return `${el.textContent.trim()} 字号 ${css.fontSize},字体 ${ctx.font.slice(0, 80)};${clips.join(" / ")}`;
};

async function screens(page, height, name) {
  const last = await page.evaluate(() => Math.max(0, document.documentElement.scrollHeight - innerHeight));
  for (let i = 0; i < 24 && (i === 0 || (i - 1) * height < last); i++) {
    await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), Math.min(last, i * height));
    await page.waitForTimeout(700);
    await snap(page, `${name}-${String(i + 1).padStart(2, "0")}`);
  }
}

/** 标题动画一出现就停住,之后拨到指定时刻截图 */
const freeze = { arg: null, fn: (selector) => {
  const tick = () => {
    const found = document.getAnimations().filter((a) => a.effect?.target?.matches?.(selector));
    if (found.length < 2) return requestAnimationFrame(tick);
    found.forEach((a) => { a.pause(); a.currentTime = 0; });
    window.__held = found;
  };
  requestAnimationFrame(tick);
} };

async function look() {
  const browser = await launch();
  let ok = true;
  const attempt = async (title, fn) => {
    try { await fn(); } catch (err) { ok = false; say(`- 没做成 ${title}:${err.message.split("\n")[0]}`); }
  };
  try {
    say(`浏览器 ${browser.version()}`);
    for (const [tag, dir] of [["改后", now], ["改前", was]]) {
      say(`## Halbfett ${tag}`);
      for (const size of SIZES) await attempt(`Halbfett ${tag} ${size[0]}`, async () => {
        const { page, done } = await open(browser, dir("extraset.ch-20261104"), size);
        await settle(page);
        const r = await page.evaluate(specimens);
        if (r.bad) throw new Error(r.bad);
        say(`### ${size[0]}(${r.note})`);
        for (const o of r.out) say(`- ${o.right > 0.96 || o.left < -0.005 ? "超出" : "放得下"} 左 ${o.left.toFixed(3)} 右 ${o.right.toFixed(3)} ${o.px} 「${o.text}」 ${o.step}`);
        await done();
      });
    }
    say("## Perigee 中文大字");
    for (const [tag, dir] of [["after", now], ["before", was]]) for (const size of SIZES) await attempt(`Perigee ${tag} ${size[0]}`, async () => {
      const { page, done } = await open(browser, dir("eclipse.builders-20261103"), size);
      await settle(page);
      await page.evaluate(() => document.querySelector('[data-lang="zh"]').click());
      await page.waitForTimeout(1500);
      if (tag === "after" && [768, 1366, 1440].includes(size[0])) await screens(page, size[1], `perigee-zh-${size[0]}`);
      await page.evaluate(() => document.querySelector(".giant-news").scrollIntoView({ block: "center", behavior: "instant" }));
      await page.waitForTimeout(1200);
      say(`- ${tag} ${size[0]}:${await page.evaluate(newsInk)}`);
      await snap(page, `perigee-news-${size[0]}-${tag}`);
      await done();
    });
    for (const size of [SIZES[3], SIZES[1], SIZES[0]]) await attempt(`Halden 中文 ${size[0]}`, async () => {
      const { page, done } = await open(browser, now("halden-sky-tear-crm-20261220"), size);
      await settle(page);
      await page.evaluate(() => document.querySelector('[data-lang="zh"]').click());
      await page.waitForTimeout(1500);
      await screens(page, size[1], `halden-zh-${size[0]}`);
      await done();
    });
    await attempt("Vistareel 1024", async () => {
      const { page, done } = await open(browser, now("monument.tv-20261103"), [1024, 768]);
      await settle(page);
      await screens(page, 768, "vistareel-1024");
      await done();
    });
    for (const [name, dir, selector] of [["halden", "halden-sky-tear-crm-20261220", ".mask > span"], ["melli", "melli-honeybee-scroll-flight-20261129", ".hero h1 .line span"]]) {
      for (const [tag, from] of [["after", now], ["before", was]]) for (const size of [SIZES[0], SIZES[4]]) await attempt(`${name} 动画 ${tag} ${size[0]}`, async () => {
        const { page, done } = await open(browser, from(dir), size, { fn: freeze.fn, arg: selector });
        await page.waitForFunction(() => window.__held, null, { timeout: 90_000 });
        await page.waitForTimeout(1500);
        for (const at of [0, 180, 350, 600]) {
          await page.evaluate((t) => window.__held.forEach((a) => { a.currentTime = t; }), at);
          await page.waitForTimeout(150);
          await snap(page, `${name}-rise-${size[0]}-${tag}-${String(at).padStart(3, "0")}`);
        }
        await done();
      });
    }
  } finally {
    await browser.close();
  }
  return ok;
}

const ok = await { gate, red, look }[mode]();
const text = `${lines.join("\n")}\n`;
await writeFile(path.join(out, "report.md"), text);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, text);
process.exitCode = ok ? 0 : 1;
