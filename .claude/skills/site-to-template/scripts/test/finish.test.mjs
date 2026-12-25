import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import os from "node:os";
import path from "node:path";
import { finishChecks, MAX_SCREENS, MIN_MARGIN, minMargin, placeholderFindings, scanFinish } from "../gate/finish-checks.mjs";
import { byId, FIXTURE } from "./helpers.mjs";

// Each block copies the CSS pattern of a template where the problem was seen (name in the comment above it), or of one that is fine.
const page = async (body) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), "gate-finish-"));
  await writeFile(path.join(dir, "index.html"), `<!doctype html><html lang="en"><meta charset="utf-8"><style>
    body { margin: 0; font: 16px/1.5 Arial, sans-serif; } html, body { overflow-x: clip; } section { padding: 24px; position: relative; } h2 { font-size: 60px; margin: 0; }
    .mask { display: block; overflow: hidden; }</style><body>${body}
    <script>document.querySelector('[data-lang="zh"]')?.addEventListener("click", () => document.querySelectorAll("[data-zh]").forEach((e) => { e.textContent = e.dataset.zh; }));</script></body></html>`);
  return dir;
};
const VIEW = { width: 1280, height: 800, langs: ["en"] };
const overlaps = (scan) => scan.findings.filter((f) => f.type === "text-overlap").map((f) => [f.text, f.by]);
const texts = (scan, type) => [...new Set(scan.findings.filter((f) => f.type === type).map((f) => f.text))].sort();

test("titles whose strokes are cut are found, in both languages", async () => {
  const dir = await page(`
    <button data-lang="en">EN</button><button data-lang="zh">中文</button>
    <!-- Halden: room below, none above -->
    <section><h2 style="line-height:.55"><span class="mask" style="padding-bottom:.4em"><span data-zh="一站式顶部">Cut at the top</span></span></h2></section>
    <!-- Melli: descenders on the edge -->
    <section><h2 style="line-height:.9"><span class="mask" style="margin-top:30px">Imagine just your site</span></h2></section>
    <!-- gradient text paints only inside its own box -->
    <section><h2 style="line-height:.6;background:linear-gradient(red,blue);-webkit-background-clip:text;-webkit-text-fill-color:transparent">Gradient type</h2></section>`);
  const scan = await scanFinish(dir, { views: [{ ...VIEW, langs: ["en", "zh"] }] });
  assert.deepEqual(texts(scan, "text-cut"), ["Cut at the top", "Gradient type", "Imagine just your site", "一站式顶部"].sort());
  const side = Object.fromEntries(scan.findings.map((f) => [f.text, f.side]));
  assert.deepEqual([side["Cut at the top"], side["Imagine just your site"], side["一站式顶部"]], ["top", "bottom", "top"]);
});

test("a cut title that rises only after a slow file has loaded is found", async () => {
  // Melli: a loader covers the page until the 3D model is in
  const slow = createServer((_, res) => setTimeout(() => res.writeHead(200, { "access-control-allow-origin": "*" }).end("ok"), 4000));
  await new Promise((done) => slow.listen(0, "127.0.0.1", done));
  try {
    const scan = await scanFinish(await page(`<section><h2 style="line-height:.9"><span class="mask"><span id="late" style="display:inline-block;transform:translateY(110%);transition:transform .6s">Imagine just your site</span></span></h2></section>
      <script>fetch("http://127.0.0.1:${slow.address().port}/model").then(() => { document.getElementById("late").style.transform = "none"; });</script>`), { views: [VIEW] });
    assert.deepEqual(texts(scan, "text-cut"), ["Imagine just your site"]);
  } finally {
    slow.close();
  }
});

test("a page of 30 screens is looked at without gaps, up to a title in the middle that rises when it comes into view", async () => {
  // 15020px lies between two stops when 30 screens are covered in 24 jumps
  const scan = await scanFinish(await page(`<div style="height:${30 * VIEW.height}px;position:relative">
    <h2 style="position:absolute;left:100px;top:14990px;line-height:.9"><span class="mask"><span id="mid" style="display:inline-block;transform:translateY(110%);transition:transform .6s">Imagine just your site</span></span></h2></div>
    <script>new IntersectionObserver(([e]) => { if (e.isIntersecting) document.getElementById("mid").style.transform = "none"; }).observe(document.querySelector(".mask"));</script>`), { views: [VIEW] });
  assert.deepEqual(texts(scan, "text-cut"), ["Imagine just your site"]);
  assert.deepEqual(scan.truncated, []);
});

test("a page without an end stops the gate instead of passing half checked", async () => {
  const dir = await page(`<div style="height:${(MAX_SCREENS + 1) * VIEW.height}px"></div>`);
  await assert.rejects(finishChecks(dir, { views: [VIEW] }), /没跑完:页面超过 40 屏.*1280-en/);
});

test("a tight line box, a roomy mask, moving or decorative type are not cut titles", async () => {
  const scan = await scanFinish(await page(`
    <section><h2 style="line-height:.8"><span class="mask">NO TAILS</span></h2></section>
    <section><h2 style="line-height:1"><span class="mask" style="padding:.1em 0 .2em">Imagine just your site</span></h2></section>
    <section><div class="mask" style="height:60px"><div style="animation:up 6s linear infinite"><h2>Rolling jpg</h2><h2>Rolling jpg</h2></div></div></section>
    <section><div class="mask" style="height:40px" aria-hidden="true"><h2>Wordmark</h2></div><div class="mask" style="height:40px" data-bleed><h2>Cropped</h2></div></section>
    <section><h2 class="mask" style="line-height:1.2"><span style="display:block;opacity:0;transform:translateY(60%);animation:in .8s .3s forwards">Rises into place</span></h2></section>
    <style>@keyframes up { to { transform: translateY(-50%); } } @keyframes in { to { opacity: 1; transform: none; } }</style>`), { views: [VIEW] });
  assert.deepEqual(texts(scan, "text-cut"), []);
});

test("a title drawn narrower or wider than its letters is judged by what is drawn", async () => {
  // Zestwell: a condensed title in a mask as wide as the drawn text. The first letters fill the mask, so the plain width would stick out at the right.
  const title = (id, transform, room, parent = "") => `<section><div style="transform-origin:0 0;${parent}"><h2 id="${id}" style="width:max-content;transform-origin:0 0;transform:${transform}">CITRUS ${id}</h2></div></section>
    <script>{ const t = document.getElementById("${id}"), box = t.closest("section"); const w = t.getBoundingClientRect().width; box.style.cssText = "padding:0;overflow:hidden;margin:24px 100px;height:120px;width:" + (w + ${room}) + "px"; }</script>`;
  const scan = await scanFinish(await page(`
    ${title("narrow", "scaleX(.7)", 4)}${title("inherited", "none", 4, "transform:scaleX(.7);")}${title("property", "none", 4, "scale:.7 1;")}${title("even", "scale(.7)", 4)}
    ${title("undone", "scaleX(.5)", 4, "transform:scaleX(2);")}${title("wide", "scaleX(1.4)", 4)}
    ${title("cutnarrow", "scaleX(.7)", -40)}${title("cutwide", "scaleX(1.4)", -40)}${title("cutinherited", "none", -40, "transform:scaleX(.7);")}
    <section style="margin:24px 100px;padding:0;overflow:hidden;width:max-content"><h2><span style="transform:scaleX(1.4)">CITRUS inline</span></h2></section>
    <!-- Extraset: a font-stretch the canvas does not know; word-spacing is another such style and needs no special font -->
    <section style="margin:24px 100px;padding:0;overflow:hidden;width:max-content"><h2 style="word-spacing:-.25em">SET A LOT TIGHTER</h2></section>
    <section style="margin:24px 100px;padding:0;overflow:hidden;width:500px"><h2 style="word-spacing:.6em;width:max-content"> SET FAR WIDER </h2></section>`), { views: [VIEW] });
  assert.deepEqual(scan.findings.filter((f) => f.type === "text-cut").map((f) => [f.text, f.side]).sort(), [["CITRUS cutinherited", "right"], ["CITRUS cutnarrow", "right"], ["CITRUS cutwide", "right"], ["SET FAR WIDER", "right"]]);
});

test("text at the window edge is found at the width where it happens; sliders, pictures and wordmarks are not", async () => {
  const scan = await scanFinish(await page(`
    <!-- Kumo before 2026-12-23: max-width 1350 with its side padding removed from 1280 up -->
    <style>.wrap { max-width: 1350px; margin: 0 auto; padding: 0 20px; } @media (min-width: 1280px) { .wrap { padding: 0; } }</style>
    <div class="wrap"><p>Four cold cups made to share</p></div>
    <div style="overflow-x:auto;white-space:nowrap"><span style="display:inline-block;width:3000px">Swipe this row</span></div>
    <div style="font-size:300px;line-height:1">WORD</div><div aria-hidden="true">texture</div>
    <section><p>Body copy with a proper margin</p></section>`), { views: [VIEW, { width: 1440, height: 900, langs: ["en"] }, { width: 390, height: 844, langs: ["en"] }] });
  assert.deepEqual(scan.findings.filter((f) => f.type === "edge-gap").map((f) => [f.width, f.text, f.amount]), [[1280, "Four cold cups made to share", 0]]);
});

const cutAtWindow = (scan) => scan.findings.filter((f) => f.type === "text-cut").map((f) => [f.text, f.side]).sort();
const LINE = "white-space:nowrap;width:max-content";

test("text of any size that runs out at the window's side is cut", async () => {
  const scan = await scanFinish(await page(`
    <!-- Vistareel on a tablet: a pinned scene as wide as the window, laid out for a wider one; the title lies there twice, in two colours -->
    <div style="height:1600px"><div style="position:sticky;top:0;height:800px;overflow:hidden">
      ${'<h2 style="position:absolute;left:100px;top:15px;width:1250px;font-size:180px;line-height:1;white-space:nowrap">Ready for TV that</h2>'.repeat(2)}
      <p style="position:absolute;left:1500px;top:400px;width:300px">Parked far outside</p></div></div>
    <!-- Perigee: no box at all, only the page itself cuts -->
    <section><h2 style="margin-left:1100px">Liquidity</h2></section>
    <!-- Sunmere: a footer column in small type -->
    <section><p style="margin-left:1220px;font-size:14px;${LINE}">Member login</p></section>
    <!-- Plumbline: a centred row wider than the window -->
    <section><p style="margin-left:-60px;${LINE}">Ledger Review</p></section>
    <section><h2 style="position:relative;left:calc(50% + 40px);transform:translateX(-50%);${LINE}">Centred by half its own width and far too long</h2></section>
    <!-- West Coast: equal columns that fit, one with a word that does not -->
    <section style="padding:0;display:flex">${["Trails", "Water", "Makers and the lookouts"].map((t) => `<div style="width:420px;flex:none"><p style="margin-left:320px;${LINE}">${t}</p></div>`).join("")}</section>`), { views: [VIEW] });
  assert.deepEqual(cutAtWindow(scan), [["Centred by half its own width and far too long", "right"], ["Ledger Review", "left"], ["Liquidity", "right"], ["Makers and the lookouts", "right"], ["Member login", "right"], ["Ready for TV that", "right"], ["Ready for TV that", "right"]]);
});

test("rows to swipe, carousels, canvases to drag, marquees and slides waiting outside are not cut by the window", async () => {
  const cards = (n, width = 400) => Array.from({ length: n }, (_, i) => `<div style="width:${width}px;flex:none"><h2 style="font-size:40px;${LINE}">Card number ${i}</h2><p>Planning the next launch with care</p></div>`).join("");
  const row = (style, inner) => `<div style="overflow:hidden;margin-bottom:40px"><div style="display:flex;gap:20px;${style}">${inner}</div></div>`;
  const scan = await scanFinish(await page(`
    ${row("", cards(6))}${row("transform:translateX(-300px)", cards(6))}${row("translate:-300px", cards(6))}
    ${row("width:max-content;animation:run 9s linear infinite", cards(8))}<style>@keyframes run { to { transform: translateX(-50%); } }</style>
    <div style="overflow-x:auto;white-space:nowrap"><span style="display:inline-block;margin-left:1200px">Swipe this row along</span></div>
    <!-- Veilcast: pictures of different sizes on a canvas to drag; captions of different widths, so only the shifted canvas excuses them -->
    <div style="overflow:hidden;height:300px;position:relative"><div style="position:absolute;width:2400px;height:300px;transform:translate(-470px,-20px)"><p style="position:absolute;left:1700px;top:80px;${LINE}">Petal Haze, Coral</p><p style="position:absolute;left:440px;top:80px;${LINE}">Moss Ghost, Fern and Slate</p></div></div>
    <!-- one slide per screen, the next one waits -->
    ${row("gap:0", ["First slide", "Second slide"].map((t) => `<div style="width:1280px;flex:none"><h2 style="padding:0 100px">${t}</h2></div>`).join(""))}
    <section><p aria-hidden="true" style="margin-left:1200px;${LINE}">Texture that bleeds</p><p data-bleed style="margin-left:1200px;${LINE}">Meant to bleed</p></section>`), { views: [VIEW] });
  assert.deepEqual(cutAtWindow(scan), []);
});

test("a line longer than the box it slides in is cut; lines that fit are not", async () => {
  const box = (width, inner) => `<section><div style="width:${width}px;overflow-x:auto;display:flex;gap:36px">${inner}</div></section>`;
  const card = (text) => `<div style="width:440px;flex:none"><p style="font-size:27px;${LINE}">${text}</p></div>`;
  const scan = await scanFinish(await page(`
    <!-- Vistareel on a tablet: cards of 439px slide in the 213px left beside the heading -->
    ${box(213, card("Host Ada Lin on the season") + card("Out this fall"))}
    ${box(500, `<p style="width:200px;flex:none">Now</p>${card("Stand Tall earns a nomination")}`)}
    <!-- every line fits, the paragraph as a whole does not -->
    ${box(500, `<p style="width:460px;flex:none;font-size:20px">News, press and stories from behind the scenes that are worth talking about, told by the people who were there</p><p style="width:460px;flex:none">Next</p>`)}`), { views: [VIEW] });
  assert.deepEqual(cutAtWindow(scan), [["Host Ada Lin on the season", "right"]]);
});

test("letters a heading hides from screen readers are its text when it carries the label; decoration is not", async () => {
  const split = (word) => `<span aria-hidden="true">${[...word].map((c) => `<span style="display:inline-block">${c}</span>`).join("")}</span>`;
  const title = (attrs, inner) => `<section><div style="margin-left:-44px"><h2 ${attrs}>${inner}</h2></div></section>`;
  const scan = await scanFinish(await page(`
    <!-- Marula: letters that rise one by one, read out through the label -->
    ${title('aria-label="Giraffe"', split("GIRAFFE"))}
    <section><div style="margin-left:-44px"><div role="heading" aria-level="2" aria-label="Zebra" style="font-size:60px">${split("ZEBRA")}</div></div></section>
    ${title("", `${split("No label")}`)}
    ${title('aria-label="Bleeds" data-bleed', split("Bleeds"))}
    <div aria-hidden="true">${title('aria-label="Backdrop"', split("Backdrop"))}</div>
    <section aria-label="Gallery"><p aria-hidden="true" style="margin-left:1200px;${LINE}">Texture that bleeds</p></section>`), { views: [VIEW] });
  assert.deepEqual(cutAtWindow(scan), [["G", "left"], ["Z", "left"]]);
});

// `data-move` holds a function from scroll position to transform, run on every scroll like the templates' own effects.
const MOVE = `<script>const run = () => document.querySelectorAll("[data-move]").forEach((e) => { e.style.transform = eval(e.dataset.move)(scrollY); }); addEventListener("scroll", run); run();</script>`;

test("a band that slides with the scroll is not text at the window edge", async () => {
  // Peppasauce: moves only while the page scrolls, so it looks still to anyone who waits
  const scan = await scanFinish(await page(`<div class="mask"><div style="width:max-content;font-size:44px" data-move="(y) => 'translateX(' + (-(y * 0.085) % 250) + 'px)'">${'<span style="display:inline-block;width:250px">SHOP NOW</span>'.repeat(14)}</div></div>
    <div style="height:4000px"></div>${MOVE}`), { views: [VIEW] });
  assert.deepEqual(texts(scan, "edge-gap"), []);
  assert.deepEqual(texts(scan, "text-cut"), []);
});

test("a title that a scroll effect carries out of its frame is not cut", async () => {
  // Monument: headline leaves a pinned scene at the top, client names cross a frame sideways
  const scan = await scanFinish(await page(`<div style="height:6000px"><div style="position:sticky;top:0;height:100vh;overflow:hidden">
    <h2 style="position:absolute;left:100px;top:15px;font-size:180px;line-height:1" data-move="(y) => 'translateY(' + -y * 0.1 + 'px)'">Ready for TV</h2>
    <div class="mask" style="position:absolute;left:100px;top:500px;width:900px;height:200px"><h2 style="width:max-content" data-move="(y) => 'translateX(' + (1000 - y * 0.3) + 'px)'">OPEN AIR</h2></div>
    <!-- at the end of the page there is only one way to scroll -->
    <h2 style="position:absolute;right:100px;top:300px;font-size:100px;line-height:1" data-move="(y) => 'translateY(' + (-Math.max(0, y - 3000) * 0.15) + 'px)'">Pitch us</h2></div></div>${MOVE}`), { views: [VIEW] });
  assert.deepEqual(texts(scan, "text-cut"), []);
});

test("a page with scroll effects still blocks what is really cut or stuck to the edge", async () => {
  const scan = await scanFinish(await page(`
    <div class="mask" style="height:60px;margin:0 100px"><h2 style="line-height:1" data-move="(y) => 'translateY(' + Math.min(0, y * 0.3 - 25) + 'px)'">Cut on arrival</h2></div>
    <div class="mask"><div style="width:max-content" data-move="(y) => 'translateX(' + -y * 0.085 + 'px)'">${'<span style="display:inline-block;width:250px">Band</span>'.repeat(14)}</div></div>
    <section><h2 style="line-height:.55"><span class="mask" style="padding-bottom:.4em">Still and cut</span></h2></section>
    <p style="margin:40px 4px">Still at the edge</p>
    <div style="height:4000px;position:relative">
      <div style="height:100vh;overflow:hidden;position:relative" data-move="(y) => 'translateY(' + Math.min(3200, Math.max(0, y - 300)) + 'px)'"><p style="position:absolute;left:4px;top:300px">Held in a pinned scene</p></div>
    </div>
    <section style="height:1600px">
      <h2 style="line-height:.55" data-move="(y) => 'translateX(' + (300 + y * 0.05) + 'px)'"><span class="mask" style="padding-bottom:.4em;width:max-content">Moves with its tight mask</span></h2>
      <div class="mask" style="height:44px;margin-top:300px"><h2 style="line-height:1" data-move="(y) => 'translateY(' + (-6 - y * 0.0005) + 'px)'">Hardly moves</h2></div>
      <div class="mask" style="height:36px;margin-top:300px"><h2 style="line-height:1" data-move="(y) => 'translateY(' + (125 - y * 0.03) + 'px)'">Taller than its frame</h2></div>
    </section>
    <div style="height:3000px"><div style="position:sticky;top:0;height:100vh;overflow:hidden"><h2 style="position:absolute;left:100px;top:0;font-size:120px;line-height:1" data-move="(y) => 'translateY(' + Math.max(-40, 300 - Math.max(0, y - 6000)) + 'px)'">Comes to rest cut</h2></div></div>
    ${MOVE}`), { views: [VIEW] });
  assert.deepEqual(texts(scan, "text-cut"), ["Comes to rest cut", "Cut on arrival", "Hardly moves", "Moves with its tight mask", "Still and cut", "Taller than its frame"]);
  assert.deepEqual(texts(scan, "edge-gap"), ["Held in a pinned scene", "Still at the edge"]);
});

test("a control on top of other text is found; sticky bars and controls inside a panel are not", async () => {
  const scan = await scanFinish(await page(`
    <!-- Mondo on a phone: language switch over the turned wordmark -->
    <section style="height:300px"><div aria-hidden="true" style="position:absolute;left:300px;top:100px;font-size:80px;line-height:1;transform:rotate(-90deg)">MONDO</div>
      <button data-lang="en" style="position:absolute;left:425px;top:120px;background:#000;color:#fff">EN</button></section>
    <div style="position:sticky;top:0;height:50px"><button style="background:#fff;width:300px;height:50px">Menu</button></div>
    <!-- Halyard: closed phone menu, hidden with clip-path -->
    <section style="height:100px"><div style="position:absolute;inset:0;clip-path:inset(0 0 100% 0)"><a href="#n" style="font-size:28px">News</a></div><button style="position:absolute;left:0;top:0;background:#eee">Get in touch</button></section>
    <section style="height:200px"><p>Text under a card</p><div style="position:absolute;inset:10px;background:#fff"><button style="position:absolute;left:10px;top:20px;background:#eee">Buy</button></div></section>
    <section style="line-height:.8"><a href="#a" style="display:block">Tight links</a><a href="#b" style="display:block">Second jpg</a></section>
    <section><p>Card with a link over it</p><a href="#x" style="position:absolute;inset:0" aria-label="Open"></a></section>
    ${"<section><p>Long page text that scrolls under the bar</p></section>".repeat(20)}`), { views: [VIEW] });
  assert.deepEqual(texts(scan, "control-overlap"), ["MONDO"]);
});

test("two texts printed over each other are found", async () => {
  const scan = await scanFinish(await page(`
    <!-- Orsa: links centred over the address. Lumenroot: words wider than their column -->
    <section style="height:100px;font-size:18px"><p style="margin:0">00-412 Westbrook</p><div style="position:absolute;left:120px;top:26px;font-size:16px"><a href="#p">Privacy policy</a></div></section>
    <section style="width:300px;display:flex;font-size:24px"><div style="width:25%"><a href="#a">Publications</a></div><div style="width:25%"><a href="#b">Platform</a></div></section>`), { views: [VIEW] });
  assert.deepEqual(overlaps(scan), [["00-412 Westbrook", "Privacy policy"], ["Publications", "Platform"]]);
});

// Fine Signals: a big word runs out of its own box and column, onto the last line of the next column.
const columns = `<section style="padding:60px 40px;background:#f2f2f2;color:#33353a"><div style="display:flex;width:688px;height:300px">
  <div style="display:flex;flex-direction:column;width:45%"><p style="margin:0">Contact</p><p style="margin:auto 0 0;font-size:96px;line-height:1;font-weight:600">FineSignals</p></div>
  <div style="display:flex;flex-direction:column;width:55%"><p style="margin:0">Newsletter</p><p style="margin:auto 0 0;font-size:18px;line-height:1.8">Office of Fine Signals 2026</p></div></div></section>`;

test("a word that runs out of its own box onto another text is found", async () => {
  assert.deepEqual(overlaps(await scanFinish(await page(columns), { views: [VIEW] })), [["FineSignals", "Office of Fine Signals 2026"]]);
});

const caption = (left, top) => `<p style="position:absolute;left:${left}px;top:${top}px;margin:0;font:11px/16px monospace;color:#e6fcff">Petal Static, Plum</p>`;
const title = `<p style="position:absolute;left:100px;top:100px;margin:0;font-size:48px;line-height:1;color:#fff">Textures nobody else ships</p>`;

test("a text lost under a layer that takes no clicks is not on the other text", async () => {
  // Veilcast: captions of the picture wall under the fade behind the title
  const unseen = [];
  const scan = await scanFinish(await page(`<section style="height:300px;background:#000">${caption(130, 112)}
    <div style="pointer-events:none;position:absolute;inset:0;background:linear-gradient(to top,#000 0%,rgba(0,0,0,.9) 60%,rgba(0,0,0,.8) 100%)"></div>${title}</section>`), { views: [VIEW], onUnseen: (_, f) => { unseen.push([f.text, f.by]); } });
  assert.deepEqual(overlaps(scan), []);
  assert.deepEqual(unseen, [["Petal Static, Plum", "Textures nobody else ships"]]);
});

test("a layer that takes no clicks but lies below the texts, or hardly dims them, excuses nothing", async () => {
  const scan = await scanFinish(await page(`<section style="height:300px;background:#000">
      <div style="pointer-events:none;position:absolute;inset:0;background:linear-gradient(#000,#113)"></div>${caption(130, 112)}${title}</section>
    <!-- Veilcast on a tablet: a faint toolbar under a label of the panel next to it -->
    <section style="height:100px;background:#111418"><div style="opacity:.4;color:rgba(235,255,255,.6);font-size:11px;position:absolute;left:40px;top:20px">Share</div><p style="position:absolute;left:45px;top:22px;margin:0;font-size:12px;color:#e6fcff">Gradient</p></section>`), { views: [VIEW] });
  assert.deepEqual(overlaps(scan), [["Petal Static, Plum", "Textures nobody else ships"], ["Share", "Gradient"]]);
});

test("a text under something solid is not on the other text, whether that takes clicks or not", async () => {
  const cover = (style) => `<section style="height:120px"><p style="position:absolute;left:40px;top:40px;margin:0">Text under a card</p><div style="position:absolute;left:20px;top:20px;width:300px;height:70px;background:#fff;${style}"></div><p style="position:absolute;left:44px;top:42px;margin:0">Text on the card</p></section>`;
  assert.deepEqual(overlaps(await scanFinish(await page(cover("") + cover("pointer-events:none")), { views: [VIEW] })), []);
});

test("a background that moves neither hides two texts on each other nor makes a covered one seen", async () => {
  const moving = `<canvas width="600" height="150" style="position:absolute;left:0;top:0"></canvas>`;
  const line = (text, top) => `<p style="position:absolute;left:40px;top:${top}px;margin:0;font-size:24px;line-height:1.2;color:#fff">${text}</p>`;
  const scan = await scanFinish(await page(`
    <section style="height:150px">${moving}${line("Printed on a film", 50)}${line("Another line there", 56)}</section>
    <section style="height:150px">${line("Lies under the film", 50)}${moving}${line("Stands on the film", 56)}</section>
    <script>const paint = (t) => { document.querySelectorAll("canvas").forEach((c) => { const g = c.getContext("2d"); for (let x = 0; x < 600; x += 20) for (let y = 0; y < 150; y += 10) { const v = 60 + 50 * Math.sin(t / 170 + x * 1.7 + y * 2.3); g.fillStyle = "rgb(" + [v, v / 2, v / 3].map(Math.round) + ")"; g.fillRect(x, y, 20, 10); } }); requestAnimationFrame(paint); }; requestAnimationFrame(paint);</script>`), { views: [VIEW] });
  assert.deepEqual(overlaps(scan), [["Printed on a film", "Another line there"]]);
});

test("looking leaves the texts as they were", async () => {
  const states = [];
  const look = (page) => page.evaluate(() => ({ marks: document.querySelectorAll("[data-finish-still]").length, texts: [...document.querySelectorAll("p")].map((p) => [p.getAttribute("style"), getComputedStyle(p).color, getComputedStyle(p.firstElementChild ?? p).color, getComputedStyle(p).textShadow]) }));
  const style = "position: absolute; left: 40px; margin: 0px; font-size: 24px;";
  const scan = await scanFinish(await page(`<style>p, p * { transition: all 5s; } .one { color: rgb(200, 0, 0); text-shadow: rgb(0, 0, 255) 1px 1px 0px; }</style>
    <section style="height:200px"><p class="one" style="${style} top: 20px;">First of two <b>texts</b></p><p style="${style} top: 26px; color: rgb(0, 90, 0) !important;">Second of two texts</p></section>`), { views: [VIEW], onFinding: async (page, f) => { if (f.type === "text-overlap") states.push(await look(page)); } });
  assert.ok(overlaps(scan).length > 0);
  for (const { marks, texts: [one, two] } of states) {
    assert.equal(marks, 0);
    assert.deepEqual(one, [`${style} top: 20px;`, "rgb(200, 0, 0)", "rgb(200, 0, 0)", "rgb(0, 0, 255) 1px 1px 0px"]);
    assert.deepEqual(two.slice(0, 2), [`${style} top: 26px; color: rgb(0, 90, 0) !important;`, "rgb(0, 90, 0)"]);
  }
});

test("texts that share a place on purpose or never at the same time are not two texts on each other", async () => {
  const scan = await scanFinish(await page(`
    <!-- Halbfett, Halftone: rows set tight, a small word inside the title -->
    <section style="font-size:90px;line-height:.7"><div>Kamm gyp</div><div>Rounded</div></section>
    <section><h2 style="font-size:120px;line-height:.8;position:relative">Step Into<span style="position:absolute;left:300px;top:20px;font-size:14px">HALFTONE</span></h2></section>
    <!-- Rooms of Rouge: a big written word behind the title -->
    <section style="height:200px"><div style="position:absolute;left:20px;top:0;font-size:180px;line-height:1;color:#fc72c4">Dear Rouge</div><p style="position:relative;font-size:40px;color:#331917">Letters from clients</p></section>
    <!-- small type in the hollow of a big letter -->
    <section style="height:200px"><div style="font-size:200px;line-height:1">L</div><p style="position:absolute;left:75px;top:50px;margin:0;font-size:12px">No. 4</p></section>
    <!-- a window on the page, slides on one spot, a rolling label, a word doubled for effect -->
    <section style="height:100px"><p>Text under a window</p><div style="position:absolute;left:10px;top:20px;padding:20px;background:#fff">Chat with us</div></section>
    <section style="height:100px"><p style="position:absolute">First quote of a client</p><p style="position:absolute;opacity:0">Second quote of a client</p></section>
    <section><span class="mask" style="height:24px;position:relative"><span style="display:block">Read more</span><span style="display:block">Read again</span></span></section>
    <section style="height:80px;font-size:40px"><span style="position:absolute;color:#f00">Glitch</span><span style="position:absolute;margin-left:2px">Glitch</span></section>
    <!-- crossing while the page scrolls -->
    <div style="height:3000px;position:relative"><p style="position:absolute;top:900px;left:100px;font-size:30px">Stays with the page</p><p style="position:absolute;top:900px;left:100px;font-size:30px" data-move="(y) => 'translateY(' + (y - 500) * 0.4 + 'px)'">Travels over the page</p></div>${MOVE}`), { views: [VIEW] });
  assert.deepEqual(overlaps(scan), []);
});

test("a short label broken over lines is found; one line and long labels are not", async () => {
  const scan = await scanFinish(await page(`
    <!-- Olivewood on a phone -->
    <section style="display:flex;gap:10px"><button data-lang="zh" style="width:30px;padding:4px">中文</button><button>Book a table</button>
    <button style="width:140px">Tell us everything about your next big project</button></section>`), { views: [VIEW] });
  assert.deepEqual(texts(scan, "label-wrap"), ["中文"]);
});

test("placeholder text, repeated descriptions, empty description and internal title need no browser", () => {
  const kinds = (input) => placeholderFindings(input).map((f) => f.kind);
  // Halden CRM: four features with one description, Chinese in the dictionary
  assert.deepEqual(kinds({ html: `${"<b>x</b><p>Small description in here</p>".repeat(4)}<script>const I18N = { "Small description in here": "这里是一句简短说明" }</script>` }), ["placeholder-text", "placeholder-text", "repeated-text"]);
  assert.deepEqual(kinds({ html: `<input placeholder="Your email">${"<span>Now booking for the season</span>".repeat(8)}<p>Tea</p><p>Tea</p><p>Tea</p>` }), []);
  assert.deepEqual(kinds({ meta: { title: "chatgpt", description: "", descriptionZh: "" } }), ["empty-description", "internal-title"]);
  assert.deepEqual(kinds({ meta: { title: "Kumo · Café Site", description: "A café", descriptionZh: "咖啡馆" } }), []);
});

test("form hints, comments and normal sentences never block; a hint kept in CONTENT is at most a reminder", () => {
  const kinds = (input) => placeholderFindings(input).map((f) => f.kind);
  const hints = `<textarea placeholder="Enter your text here"></textarea><input placeholder="Your title here" /><input placeholder="Lorem ipsum">`;
  assert.deepEqual(kinds({ html: hints, source: `${hints}<input placeholder={"Your title here"} />` }), []);
  assert.deepEqual(kinds({ html: "<p>We write your content here in Paris</p><p>A small description in here would help, says Ana</p>" }), []);
  assert.deepEqual(kinds({ source: `// swap the "sample text" below\nconst a = 1; /* "lorem ipsum" */\n<!-- <p>Lorem ipsum</p> -->` }), []);
  assert.ok(!kinds({ source: `const CONTENT = { note: { en: "Paste your text here", zh: "在此输入文字" } }` }).includes("placeholder-text"));
  assert.deepEqual(kinds({ html: "<h3>Your title here</h3>" }), ["maybe-placeholder"]);
  assert.deepEqual(kinds({ html: "<p>\n  Lorem ipsum dolor sit amet, consectetur.\n</p>", source: "<p>{'Small description in here.'}</p>" }), ["placeholder-text", "placeholder-text"]);
});

test("the good fixture passes 16 to 21 without a reminder", async () => {
  const results = await finishChecks(FIXTURE);
  assert.deepEqual(results.map((r) => [r.id, r.pass, r.warn ?? false]), [16, 17, 18, 19, 20, 21].map((id) => [id, true, false]), JSON.stringify(results, null, 2));
  assert.ok(byId(results, 21).metrics.bytes > (await readFile(path.join(FIXTURE, "preview.html"))).length * 0.9);
});

test("a gap under 12px blocks, a narrow but steady one is a reminder", async () => {
  const at = async (gap) => byId(await finishChecks(await page(`<p style="margin:40px ${gap}px">Body copy near the side of the window</p>`), { views: [VIEW] }), 17);
  assert.ok(MIN_MARGIN < minMargin(VIEW.width));
  assert.deepEqual([await at(8), await at(14), await at(24)].map((r) => [r.pass, r.warn]), [[false, false], [true, true], [true, false]]);
});
