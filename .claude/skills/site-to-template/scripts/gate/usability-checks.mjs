import { readFile } from "node:fs/promises";
import path from "node:path";
import { launch, servePackage } from "./browser.mjs";
import { menuButtons, menuCheck, navLinks } from "./menu.mjs";

// Can the person who downloads this template use it? Links lead somewhere, the menu button opens something,
// and editing one language leaves the other intact. Why each one blocks or only warns: references/gate.md.
const block = (id, name, details) => ({ id, name, pass: details.length === 0, details: details.slice(0, 30) });
const warn = (id, name, details) => ({ id, name, pass: true, warn: details.length > 0, details: details.slice(0, 30) });

const PAIR = /(["'`])([A-Za-z](?:(?!\1)[^\n\\]|\\.){11,}?)\1\s*:\s*(["'`])(?:(?!\3)[^\n\\]|\\.)*?[\u4e00-\u9fff]/g;

/** English sentences used as the lookup key of their Chinese translation: change the English and the Chinese is gone. */
export function sentenceKeys(source) {
  return [...new Set([...source.matchAll(PAIR)].map((m) => m[2]).filter((key) => key.trim().split(/\s+/).length >= 3))];
}

async function bilingualCheck(dir) {
  const details = [];
  for (const name of ["preview.html", "App.tsx", "App.html"]) {
    const keys = sentenceKeys(await readFile(path.join(dir, name), "utf8").catch(() => ""));
    if (keys.length) details.push(`${name} 用英文原文当中文的查找键(${keys.length} 句,如「${keys[0].slice(0, 40)}」):改一个英文字母,中文版这句就变回英文`);
  }
  return warn(15, "bilingual-edit", details);
}

// Runs in the page. A link is dead when it is empty, points at a missing id or file, or its click handler changes nothing.
async function findDeadLinks() {
  const dead = [];
  const name = (a) => (a.getAttribute("aria-label") || a.textContent || a.querySelector("img")?.alt || "").trim().replace(/\s+/g, " ").slice(0, 40);
  const home = document.querySelector("header a, nav a, a");
  const toTop = (a) => a === home || /\b(top|home)\b|顶部|首页/i.test(name(a));
  const changes = async (a) => {
    let changed = false;
    const seen = new MutationObserver((list) => { if (list.some((m) => m.attributeName !== "style")) changed = true; });
    seen.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
    const y = scrollY;
    let prevented = false;
    // Last in line: notes whether the page handled the click, then stops the browser from leaving the page.
    const last = (e) => { prevented = e.defaultPrevented; e.preventDefault(); };
    addEventListener("click", last);
    a.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    removeEventListener("click", last);
    if (prevented) await new Promise((r) => setTimeout(r, 60));
    seen.disconnect();
    return prevented && (changed || Math.abs(scrollY - y) > 2);
  };
  const files = new Map();
  const exists = (url) => files.get(url) ?? files.set(url, fetch(url, { method: "HEAD" }).then((r) => r.ok, () => false)).get(url);
  for (const a of [...document.querySelectorAll("a")]) {
    if (!a.isConnected) continue;
    const href = a.getAttribute("href");
    let why = null;
    if (href === null) why = "没有 href";
    else if (href === "" || href === "#") why = toTop(a) ? null : `href="${href}"`;
    else if (/^javascript:/i.test(href)) why = href.slice(0, 30);
    else if (href.startsWith("#")) {
      const id = decodeURIComponent(href.slice(1));
      if (id !== "top" && !document.getElementById(id) && !document.getElementsByName(id).length) why = `页面里没有 ${href}`;
    } else if (a.origin === location.origin && a.pathname !== location.pathname && !(await exists(a.href))) why = `包里没有 ${href}`;
    if (why && !(await changes(a))) dead.push(`「${name(a) || "没有文字"}」${why}`);
  }
  return dead;
}

// Runs in the page. What a visitor could act on or read right now, so "the menu opened" shows up as a difference.
const visibleState = () => JSON.stringify([...document.querySelectorAll("a, button, [aria-expanded], dialog, input, li")].map((el) => {
  const r = el.getBoundingClientRect();
  const seen = r.width > 0 && r.height > 0 && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight
    && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  return [seen, el.getAttribute("aria-expanded")];
}));

async function open(browser, url, width, height) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
  await page.goto(url, { waitUntil: "load", timeout: 60_000 });
  await page.waitForTimeout(600);
  return page;
}

export async function usabilityChecks(dir) {
  const meta = JSON.parse(await readFile(path.join(dir, "meta.json"), "utf8").catch(() => "{}"));
  const served = await servePackage(dir);
  const browser = await launch();
  const menus = {};
  let dead;
  try {
    for (const [size, width, height] of [["phone", 390, 844], ["wide", 1440, 900]]) {
      const page = await open(browser, served.url, width, height);
      let names = await menuButtons(page);
      // Some headers fade in late.
      if (!names.length) {
        await page.waitForTimeout(1500);
        names = await menuButtons(page);
      }
      const links = await page.evaluate(navLinks), broken = [];
      for (const [i, label] of names.entries()) {
        const before = await page.evaluate(visibleState);
        await page.evaluate((n) => document.querySelector(`[data-gate-menu="${n}"]`)?.click(), i);
        const opened = await page.waitForFunction(({ read, old }) => new Function(`return (${read})()`)() !== old, { read: visibleState.toString(), old: before }, { timeout: 1500 }).then(() => true, () => false);
        if (!opened) broken.push(`${width}px 点「${label}」没有任何反应`);
        await page.keyboard.press("Escape");
      }
      menus[size] = { names, broken, links };
      await page.close();
    }
    const page = await open(browser, served.url, 1440, 900);
    dead = await page.evaluate(findDeadLinks);
    await page.close();
  } finally {
    await browser.close();
    await served.close();
  }
  const summary = dead.length ? [`${dead.length} 个链接没有去处`, ...dead] : [];
  return [
    (meta.scope ?? "site") === "site" ? block(13, "dead-links", summary) : warn(13, "dead-links", summary),
    menuCheck({ scope: meta.scope, ...menus }),
    await bilingualCheck(dir),
  ];
}
