import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdtemp, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { allowedFor, checkEntries, NEAR_LINE, parseAllow } from "../gate/finish-allow.mjs";
import { ALLOW, finishChecks, scanFinish } from "../gate/finish-checks.mjs";
import { byId } from "./helpers.mjs";

const INBOX = fileURLToPath(new URL("../../../../../template-inbox/", import.meta.url));
const RULES = { views: ["1280-en", "1280-zh", "390-en"], maxMargin: 12 };
const box = { template: "t", check: "edge-gap", element: "#box", at: ["1280-en"], reason: "slides on purpose", approved: "主人，2026-12-24" };
const title = { ...box, check: "text-cut", element: "h1", text: "Big title" };
const margin = { template: "t", check: "edge-gap", margin: 8, at: ["1280-en"], reason: "narrow all over", approved: "主人，2026-12-24" };
const without = (entry, field) => { const { [field]: _, ...rest } = entry; return rest; };
const parse = (...entries) => parseAllow({ entries }, RULES);

test("the list has as many entries as the owner agreed to, each for a template that exists", () => {
  // A new entry needs the owner's yes; only then change this number.
  assert.equal(ALLOW.length, 10);
  for (const { template } of ALLOW) assert.ok(existsSync(path.join(INBOX, template)), template);
});

test("an entry with anything missing, or for any other check, is refused", () => {
  assert.equal(parse(box, title, margin).length, 3);
  for (const field of ["template", "check", "element", "at", "reason", "approved"]) assert.throws(() => parse(margin, without(box, field)), /第 2 条/, field);
  assert.throws(() => parse({ ...box, reason: " " }), /原因/);
  assert.throws(() => parse(without(title, "text")), /哪段文字/);
  for (const check of ["placeholder", "placeholder-text", "control-overlap", "copied-css"]) assert.throws(() => parse({ ...box, check }), /不能放行/, check);
  for (const bad of [{ ...box, at: [] }, { ...box, at: ["1280"] }, { ...box, at: ["1024-en"] }, { ...margin, margin: 12 }, { ...margin, margin: 0 }, { ...margin, element: "#box" }, { ...margin, check: "text-cut", text: "x" }, { ...box, text: "x" }, { ...box, width: 1280 }, { ...box, approved: "someone" }]) assert.throws(() => parse(bad), /第 1 条/, JSON.stringify(bad));
});

const edge = (amount, more) => ({ type: "edge-gap", text: "Hi", amount, inside: [], near: false, ...more });
/** What is left to say about these findings: "allowed", the finding itself, and entries that do not do their job. */
const outcome = (entry, count, found) => [
  ...found.filter((f) => !f.near).map((f) => (allowedFor([entry], f, RULES) ? "allowed" : f.type)),
  ...checkEntries([entry], [count], found, RULES).map((f) => f.type),
];

test("a margin forgives fractions of a pixel, not a pixel, and has to be the measured one", () => {
  const at = (...amounts) => outcome(margin, 0, amounts.map((a) => edge(a)));
  assert.deepEqual(at(8, 7.6, 11), ["allowed", "allowed", "allowed"]);
  assert.deepEqual(at(8, 7), ["allowed", "edge-gap"]);
  assert.deepEqual(at(11), ["allowed", "allow-unused"], "the page now keeps 11: the entry would still let 8 through");
  assert.deepEqual(at(), ["allow-unused"]);
});

test("one pixel of difference between browsers does not turn an entry into a useless one", () => {
  const of = (f) => outcome(box, 1, [f]);
  const inside = { inside: [0] };
  assert.deepEqual(of(edge(11.9, inside)), ["allowed"]);
  assert.deepEqual(of(edge(12.1, inside)), ["edge-gap", "allow-near"]);
  assert.deepEqual(of(edge(12.1, { ...inside, near: true })), ["allow-near"], "on a phone 12.1 is no finding at all");
  assert.deepEqual(of(edge(12 + NEAR_LINE, inside)), ["edge-gap", "allow-unused"]);
  assert.deepEqual(of(edge(11)), ["edge-gap", "allow-unused"], "outside the element it is no evidence");
});

const page = async (body) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), "gate-allow-"));
  await writeFile(path.join(dir, "index.html"), `<!doctype html><html lang="en"><meta charset="utf-8"><style>body { margin: 0; font: 16px/1.5 Arial, sans-serif; } h1, h2 { font-size: 60px; margin: 40px 100px; } .cut { line-height: .55; } .cut span { display: block; overflow: hidden; padding-bottom: .4em; }</style><body>${body}</body></html>`);
  return dir;
};
const VIEW = { width: 1280, height: 800, langs: ["en"] };
const check = async (body, entries, views = [VIEW]) => {
  const dir = await page(body);
  const results = await finishChecks(dir, { views, allow: parse(...entries.map((e) => ({ ...e, template: path.basename(dir) }))) });
  return { cut: byId(results, 16), edge: byId(results, 17) };
};
const EDGE = `<div id="box"><p style="margin:40px 4px">In the slider</p></div>`;
const CUT = `<h1 class="cut"><span>Big title</span></h1>`;

test("what is listed is printed as a reminder with its reason; the same fault next to it still blocks", async () => {
  const listed = await check(EDGE + CUT, [box, title]);
  assert.deepEqual([listed.cut.pass, listed.cut.warn, listed.edge.pass, listed.edge.warn], [true, true, true, true], JSON.stringify(listed));
  assert.match(listed.edge.details.join(), /已放行.*In the slider.*slides on purpose/);
  const { cut, edge: gap } = await check(`${EDGE}${CUT}<p style="margin:40px 4px">Outside the slider</p><h2 class="cut"><span>Second title</span></h2>`, [box, title]);
  assert.deepEqual([cut.pass, gap.pass], [false, false]);
  assert.match(gap.details[0], /Outside the slider/);
  assert.match(cut.details[0], /Second title/);
});

test("an element found twice or not at all lets nothing through", async () => {
  for (const [body, count] of [[EDGE.replace("box", "gone"), 0], [EDGE + EDGE, 2]]) {
    const { edge: gap } = await check(body, [box]);
    assert.equal(gap.pass, false);
    assert.match(gap.details.join("\n"), new RegExp(`找到 ${count} 个`));
    assert.match(gap.details.join("\n"), /「In the slider」离屏幕边 4px/);
  }
});

test("once the words change, a title is not let through any more", async () => {
  const { cut } = await check(CUT.replace("Big", "Bigger"), [title]);
  assert.equal(cut.pass, false);
  assert.match(cut.details.join("\n"), /「Bigger title」顶部被裁掉/);
  assert.match(cut.details.join("\n"), /用不上/);
});

test("an entry nobody needs blocks, but only where it was looked at", async () => {
  const fine = `<div id="box"><p style="margin:40px 100px">In the slider</p></div>`;
  const other = { width: 390, height: 844, langs: ["en"] };
  assert.equal((await check(fine, [box])).edge.pass, false);
  assert.equal((await check(fine, [box], [other])).edge.pass, true);
  assert.equal((await check(fine.replaceAll("100px", "24px"), [{ ...box, at: ["1280-zh"] }])).edge.pass, true);
});

test("text just short of the line is measured in the page too, on either side of it", async () => {
  const near = async (body, entry, view) => {
    const dir = await page(body);
    const scan = await scanFinish(dir, { views: [view], allow: parse({ ...entry, template: path.basename(dir) }) });
    return scan.findings.map((f) => f.type);
  };
  const phone = { width: 390, height: 844, langs: ["en"] };
  const onPhone = { ...box, at: ["390-en"] };
  const at = (x) => `<div id="box" style="position:relative;height:80px"><p style="position:absolute;left:${x}px;margin:0">In the slider</p></div>`;
  assert.deepEqual(await near(at(12.3), onPhone, phone), ["allow-near"]);
  assert.deepEqual(await near(at(-2.8), onPhone, phone), ["allow-near"]);
  assert.deepEqual(await near(at(14), onPhone, phone), ["allow-unused"]);
  // Arial's T: moved down until less than a pixel is missing
  const shaved = (top) => `<h1 style="line-height:1;overflow:hidden;height:80px"><span id="t" style="position:relative;display:block">Big title</span></h1><script>
    const c = document.createElement("canvas").getContext("2d"); c.font = "700 60px Arial"; const m = c.measureText("Big title");
    const t = document.getElementById("t"), r = document.createRange(); r.selectNodeContents(t);
    const ink = r.getBoundingClientRect().top + m.fontBoundingBoxAscent - m.actualBoundingBoxAscent - t.parentElement.getBoundingClientRect().top;
    t.style.top = (${top} - ink) + "px";</script>`;
  assert.deepEqual(await near(shaved(-3), title, VIEW), ["text-cut"]);
  assert.deepEqual(await near(shaved(-1), title, VIEW), ["allow-near"]);
  assert.deepEqual(await near(shaved(4), title, VIEW), ["allow-unused"]);
});

test("text that is just short of the line at one stop and over it at the next still blocks", async () => {
  const body = `<div id="box" style="height:80px"><p style="margin:40px 4px">In the slider</p></div><p id="late" style="margin:380px 13px">Comes closer</p><div style="height:2000px"></div>
    <script>addEventListener("scroll", () => { document.getElementById("late").style.marginLeft = scrollY > 100 ? "4px" : "13px"; });</script>`;
  const { edge: gap } = await check(body, [{ ...box, at: ["390-en"] }], [{ width: 390, height: 600, langs: ["en"] }]);
  assert.equal(gap.pass, false);
  assert.match(gap.details[0], /Comes closer/);
});
