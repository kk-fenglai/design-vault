// 跑 pr-templates-use.mjs 里的一项,结果写成 <输出目录>/use-<项目>.json。每一项单独一个进程,卡住了不连累别的。
//   node pr-templates-use-run.mjs <menu|tap|motion> <模板目录> <输出目录>
//   node pr-templates-use-run.mjs --self <临时目录>      用三张自带的页面试「真点击」:正常的要过,链接被盖住的、关不上的要没过
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { launch, servePackage } from "../.claude/skills/site-to-template/scripts/gate/browser.mjs";
import { browserChecks } from "../.claude/skills/site-to-template/scripts/gate/browser-checks.mjs";
import { allLoaded } from "../.claude/skills/site-to-template/scripts/gate/finish-checks.mjs";
import { usabilityChecks } from "../.claude/skills/site-to-template/scripts/gate/usability-checks.mjs";
import { clickProblem, closeResult, combine, MENU_NAMES } from "./pr-templates-use.mjs";

const firstLine = (e) => String(e.message).split("\n")[0].slice(0, 160);
const pass = (...lines) => ({ state: "pass", lines });
const fail = (...lines) => ({ state: "fail", lines });
const none = (...lines) => ({ state: "none", lines });

/** 在页面里跑:给认得出的、看得见的菜单按钮编号,返回它们的名字 */
const markMenuButtons = (names) => {
  const label = (el) => (el.getAttribute("aria-label") || el.textContent || "").trim();
  const isMenu = (el) => names.some(([source, flags]) => new RegExp(source, flags).test(label(el)));
  document.querySelectorAll("[data-use-menu]").forEach((el) => el.removeAttribute("data-use-menu"));
  const buttons = [...document.querySelectorAll("button, [role=button], summary")].filter((el) => isMenu(el) && el.checkVisibility({ opacityProperty: true, visibilityProperty: true }));
  buttons.forEach((el, i) => el.setAttribute("data-use-menu", String(i)));
  return buttons.map(label);
};
const menuButtons = (page) => page.evaluate(markMenuButtons, MENU_NAMES.map((r) => [r.source, r.flags]));

/**
 * 在页面里跑:给每个链接编号,返回现在能碰到的有哪些。屏幕里的看中心点下面有没有它(被别的盖住也算有,裁掉的不算),
 * 屏幕外的只要随页面滚动能滚到就算有。
 */
const linksNow = () => {
  const found = {};
  [...document.querySelectorAll("a")].forEach((a) => {
    a.dataset.useLink ??= String((window.useLinkCount = (window.useLinkCount ?? 0) + 1));
    const r = a.getBoundingClientRect();
    if (!r.width || !r.height || !a.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return;
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    if (x < 0 || x >= innerWidth || y + scrollY < 0) return;
    if (y >= 0 && y < innerHeight) {
      if (!document.elementsFromPoint(x, y).some((el) => a.contains(el))) return;
    } else {
      for (let el = a; el; el = el.parentElement) if (getComputedStyle(el).position === "fixed") return;
    }
    found[a.dataset.useLink] = { text: (a.getAttribute("aria-label") || a.textContent).trim().replace(/\s+/g, " ").slice(0, 24) || "没有文字", at: `${Math.round(r.left)},${Math.round(r.top)}` };
  });
  return found;
};

/** 在页面里跑:这个链接的中心点上是不是它自己。返回空字符串,或者盖住它的是什么 */
const coverOf = async (id) => {
  const a = document.querySelector(`a[data-use-link="${id}"]`);
  const look = () => {
    if (!a?.isConnected) return "滚到眼前后不见了";
    const r = a.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const top = document.elementFromPoint(x, y);
    if (top && a.contains(top)) return "";
    if (!document.elementsFromPoint(x, y).some((el) => a.contains(el))) return "滚到眼前后不见了";
    return `被 ${[top.tagName.toLowerCase(), ...top.classList].slice(0, 3).join(".")} 盖住`;
  };
  if (!look()) return "";
  a?.scrollIntoView({ block: "center", behavior: "instant" });
  await new Promise((r) => setTimeout(r, 200));
  return look();
};

const CLICK_MS = 8000;

/** 点一下。返回的 `landed()` 问页面点击有没有落在它上面:页面慢时 Playwright 报超时以后点击还可能到,所以等看完效果再问 */
async function press(page, selector, timeout = CLICK_MS) {
  await page.evaluate((want) => {
    window.useHit = false;
    window.useWant = want;
    if (window.useListening) return;
    window.useListening = true;
    addEventListener("click", (e) => { window.useHit ||= Boolean(e.target.closest?.(window.useWant)); }, { capture: true });
  }, selector);
  const error = await page.locator(selector).click({ timeout }).then(() => null, (e) => e);
  return {
    covered: Boolean(error) && /intercepts pointer events/.test(error.message),
    why: error ? firstLine(error) : "",
    landed: () => page.evaluate(() => window.useHit),
  };
}
const settled = async (click) => ({ ...click, landed: await click.landed() });

/** 点开以后新出现、并且停住不动的链接。滚动字幕里的链接一直在动,不算 */
async function openedLinks(page, before) {
  let last = {}, still = [];
  for (let i = 0; i < 12; i++) {
    await page.waitForTimeout(300);
    const fresh = Object.fromEntries(Object.entries(await page.evaluate(linksNow)).filter(([id]) => !before[id]));
    still = Object.entries(fresh).filter(([id, l]) => last[id]?.at === l.at);
    // 菜单一点点展开时链接会越来越多,前后一样多才算开完
    if (still.length && still.length === Object.keys(fresh).length && still.length === Object.keys(last).length) break;
    last = fresh;
  }
  return Object.fromEntries(still);
}

/** 等菜单里的链接都不见。返回还看得见的编号,空的就是关上了 */
async function stillOpen(page, ids) {
  let left = ids;
  for (let i = 0; i < 6 && left.length; i++) {
    await page.waitForTimeout(300);
    const now = await page.evaluate(linksNow);
    left = ids.filter((id) => now[id]);
  }
  return left;
}

/** 依次试:再点菜单按钮、点关闭按钮(最多 3 个,合用一份时间)、按 Esc */
async function closeMenu(page, button, links) {
  const ids = Object.keys(links), tries = [];
  let left = ids;
  const tryClick = async (how, selector, timeout) => {
    const click = await press(page, selector, timeout);
    left = await stillOpen(page, ids);
    tries.push({ how, closed: !left.length, ...(await settled(click)) });
    return !left.length;
  };
  if (await tryClick("再点菜单按钮", button)) return closeResult(tries);
  const count = await page.evaluate(() => {
    const buttons = [...document.querySelectorAll("button, [role=button]")].filter((el) => /close|关闭|收起|^[×✕✖]$/i.test((el.getAttribute("aria-label") || el.textContent || "").trim()) && el.checkVisibility({ opacityProperty: true, visibilityProperty: true }));
    buttons.forEach((el, i) => el.setAttribute("data-use-close", String(i)));
    return buttons.length;
  });
  const until = Date.now() + CLICK_MS;
  for (let i = 0; i < Math.min(count, 3) && until - Date.now() > 500; i++) {
    if (await tryClick("点关闭按钮", `[data-use-close="${i}"]`, until - Date.now())) return closeResult(tries);
  }
  await page.keyboard.press("Escape");
  left = await stillOpen(page, ids);
  tries.push({ how: "按 Esc ", key: true, closed: !left.length });
  return closeResult(tries, left.map((id) => links[id].text));
}

/** 点一个站内锚点链接:这次点击真的落在它上面,并且页面到了那一块。没问题返回 null */
async function followAnchor(page, id, href) {
  const problem = clickProblem(await settled(await press(page, `a[data-use-link="${id}"]`)));
  if (problem) return problem;
  for (let i = 0; i < 10; i++) {
    await page.waitForTimeout(300);
    const there = await page.evaluate((h) => {
      const r = document.getElementById(decodeURIComponent(h.slice(1))).getBoundingClientRect();
      return location.hash === h || (r.top < innerHeight && r.bottom > 0);
    }, href);
    if (there) return null;
  }
  return { state: "fail", text: `点了没有到 ${href}` };
}

async function tapMenu(browser, url, lang, index, out) {
  const at = `768 ${lang === "zh" ? "中文" : "英文"}`;
  const context = await browser.newContext({ viewport: { width: 768, height: 1024 }, reducedMotion: "no-preference" });
  try {
    const page = await context.newPage();
    await page.goto(url, { waitUntil: "load", timeout: 60_000 });
    await allLoaded(page);
    await page.waitForTimeout(1000);
    if (lang === "zh") {
      const switched = await page.evaluate(() => { const b = document.querySelector('[data-lang="zh"]'); b?.click(); return Boolean(b); });
      if (!switched) return { count: 0, ...none(`${at} 没有中文切换按钮`) };
      await page.waitForTimeout(800);
    }
    const names = await menuButtons(page);
    const count = names.length;
    if (!count) return { count, ...none(`${at} 没认出菜单按钮`) };
    const name = `${at}「${names[index]}」`, button = `[data-use-menu="${index}"]`;
    const before = { ...(await page.evaluate(linksNow)) };
    await page.waitForTimeout(700);
    Object.assign(before, await page.evaluate(linksNow));

    const first = await press(page, button);
    const links = await openedLinks(page, before), ids = Object.keys(links);
    const blocked = clickProblem(await settled(first));
    if (blocked) return { count, state: blocked.state, lines: [`${name}${blocked.text}`] };
    await page.screenshot({ path: path.join(out, `menu-768-${lang}${index ? `-${index + 1}` : ""}.jpg`), type: "jpeg", quality: 70 });
    if (!ids.length) return { count, ...fail(`${name}点了以后没有新的链接出现`) };

    const problems = [];
    const add = ({ state, text }) => problems.push({ state, lines: [`${name}${text}`] });
    for (const id of ids) {
      const cover = await page.evaluate(coverOf, id);
      if (cover) add({ state: "fail", text: `里的「${links[id].text}」${cover}` });
    }
    const anchor = await page.evaluate((all) => all.map((id) => [id, document.querySelector(`a[data-use-link="${id}"]`)?.getAttribute("href") ?? ""])
      .find(([, h]) => /^#./.test(h) && document.getElementById(decodeURIComponent(h.slice(1)))), ids);

    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    const close = await closeMenu(page, button, links);
    if (close.state !== "pass") add(close);
    else if (anchor) {
      const again = await press(page, button);
      const back = await openedLinks(page, before);
      if (back[anchor[0]]) {
        const missed = await followAnchor(page, ...anchor);
        if (missed) add({ ...missed, text: `里的「${links[anchor[0]].text}」${missed.text}` });
      } else {
        const missed = clickProblem(await settled(again));
        add(missed ? { ...missed, text: `关上以后第二次点开,${missed.text}` } : { state: "fail", text: "关上以后打不开第二次" });
      }
    }
    if (problems.length) return { count, ...combine(problems) };
    return { count, ...pass(`${name}有 ${ids.length} 个链接,${close.text}${anchor ? "" : ",没有站内锚点可以试"}`) };
  } finally {
    await context.close();
  }
}

async function tap(dir, out) {
  const served = await servePackage(dir);
  const browser = await launch();
  const pages = [];
  try {
    for (const lang of ["en", "zh"]) {
      for (let i = 0, count = 1; i < Math.min(count, 3); i++) {
        const one = await tapMenu(browser, served.url, lang, i, out).catch((e) => ({ count: 0, ...none(`768 ${lang === "zh" ? "中文" : "英文"} 出错:${firstLine(e)}`) }));
        count = one.count;
        pages.push(one);
      }
    }
  } finally {
    await browser.close();
    await served.close();
  }
  return combine(pages);
}

const resultOf = (checks, id) => {
  const check = checks.find((c) => c.id === id);
  return check ? (check.pass ? pass() : fail(...check.details)) : none(`结果里没有第 ${id} 项`);
};

/** 第 14 项一个按钮都没认出时也给「过」,所以先数一遍 */
async function menu(dir) {
  const served = await servePackage(dir);
  const browser = await launch();
  let found = 0;
  try {
    for (const [width, height] of [[390, 844], [1440, 900]]) {
      const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
      await page.goto(served.url, { waitUntil: "load", timeout: 60_000 });
      await page.waitForTimeout(600);
      found += (await menuButtons(page)).length;
      await page.close();
    }
  } finally {
    await browser.close();
    await served.close();
  }
  return found ? resultOf(await usabilityChecks(dir), 14) : none("390 和 1440 宽都没认出菜单按钮");
}

const motion = async (dir) => resultOf(await browserChecks(dir, { measure: false }), 7);

const selfPage = (kind) => `<!doctype html><html lang="en"><title>self</title><style>body{margin:0}header{position:fixed;inset:0 0 auto;background:#eee}nav a{display:block;padding:12px}section{height:1200px}.cover{position:fixed;left:0;top:0;width:100%;height:400px;z-index:9}</style>
<header><button type="button" aria-label="Open menu" aria-expanded="false">=</button><button type="button" data-lang="zh">中文</button><nav hidden><a href="#one">One</a><a href="#two">Two</a><a href="#">Empty</a></nav></header>
<section id="one">1</section><section id="two">2</section>
<script>const b=document.querySelector("button"),n=document.querySelector("nav");const set=(o)=>{n.hidden=!o;b.setAttribute("aria-expanded",o);${kind === "covered" ? 'document.querySelector(".cover")?.remove();if(o){const c=document.createElement("div");c.className="cover";document.body.append(c)}' : ""}};${kind === "stuck" ? "b.onclick=()=>set(true);" : 'b.onclick=()=>set(n.hidden);addEventListener("keydown",(e)=>{if(e.key==="Escape")set(false)});'}</script></html>`;

async function selfCheck(work) {
  const results = {};
  for (const name of ["good", "covered", "stuck"]) {
    const dir = path.join(work, "use-self", name);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "preview.html"), selfPage(name));
    results[name] = await tap(dir, dir);
    console.log(`自检 ${name}:${JSON.stringify(results[name])}`);
  }
  return results.good.state === "pass"
    && results.covered.state === "fail" && /「Two」被 div\.cover 盖住/.test(results.covered.lines.join())
    && results.stuck.state === "fail" && /关不上:再点菜单按钮点到了/.test(results.stuck.lines.join());
}

const [what, ...rest] = process.argv.slice(2);
if (what === "--self") process.exit((await selfCheck(rest[0])) ? 0 : 1);
const [dir, out] = rest;
const result = await { menu, tap, motion }[what](dir, out).catch((e) => none(`出错:${firstLine(e)}`));
await writeFile(path.join(out, `use-${what}.json`), JSON.stringify(result, null, 1));
process.exit(0);
