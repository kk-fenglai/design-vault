import { test } from "node:test";
import assert from "node:assert/strict";
import { launch } from "../gate/browser.mjs";
import { navLinks } from "../gate/menu.mjs";
import { sentenceKeys, usabilityChecks } from "../gate/usability-checks.mjs";
import { byId, copyFixture, edit, failedIds, FIXTURE } from "./helpers.mjs";

const inject = (html) => (s) => s.replace("</main>", `${html}\n</main>`);
const setScope = (dir, scope) => edit(dir, "meta.json", (s) => JSON.stringify({ ...JSON.parse(s), scope }));
const withBody = async (html) => {
  const dir = await copyFixture();
  await edit(dir, "preview.html", inject(html));
  return dir;
};

test("good fixture passes, with a reminder about its sentence-keyed dictionary", async () => {
  const results = await usabilityChecks(FIXTURE);
  assert.deepEqual(failedIds(results), [], JSON.stringify(results, null, 2));
  assert.deepEqual(results.map((r) => [r.id, r.warn ?? false]), [[13, false], [14, false], [15, true]]);
  assert.equal(byId(results, 14).skip, true, "it has no menu, so nothing was tested");
});

test("links without a destination block a site and only warn for a section", async () => {
  const dir = await withBody(`
    <a href="#">Read the journal</a> <a href="#nowhere">Our story</a> <a href="about.html">About</a> <a>Press</a>
    <a href="#main">Start</a> <a href="#">Back to top</a> <a href="https://example.com/">Partner</a> <a href="tel:000">Call</a>
    <a href="#" id="works">Show hours</a><p id="hours"></p>
    <a href="#" id="muted">Careers</a>
    <script>
      works.onclick = (e) => { e.preventDefault(); hours.textContent = "8 to 6"; };
      muted.onclick = (e) => e.preventDefault();
    </script>`);
  await setScope(dir, "site");
  const links = byId(await usabilityChecks(dir), 13);
  assert.equal(links.pass, false);
  assert.deepEqual(links.details.slice(1).map((d) => d.match(/「(.*?)」/)[1]), ["Read the journal", "Our story", "About", "Press", "Careers"]);

  await setScope(dir, "section");
  const section = byId(await usabilityChecks(dir), 13);
  assert.deepEqual([section.pass, section.warn], [true, true]);
});

test("a menu button that does nothing blocks, one that opens a panel passes", async () => {
  const dir = await withBody('<div style="position:fixed;top:80px;left:0"><button aria-label="Open menu" id="burger">≡</button><div id="panel" hidden><a href="#main">Tea</a></div></div>');
  const dead = byId(await usabilityChecks(dir), 14);
  assert.equal(dead.pass, false);
  assert.match(dead.details[0], /390px.*Open menu/);

  await edit(dir, "preview.html", inject("<script>burger.onclick = () => { panel.hidden = !panel.hidden; };</script>"));
  const good = byId(await usabilityChecks(dir), 14);
  assert.deepEqual([good.pass, good.skip ?? false], [true, false]);
});

const LINKS = '<nav id="links" style="display:flex;gap:20px;white-space:nowrap"><a href="#main">Tea list</a><a href="tel:000">Visit us</a><a href="https://example.com/">Journal</a></nav>';

test("a site that hides its navigation on the phone without a menu button is pointed out", async () => {
  const dir = await withBody(`<style>@media (max-width: 800px) { #links { display: none !important; } }</style>${LINKS}<button aria-label="Shop categories">=</button>`);
  await setScope(dir, "site");
  const check = byId(await usabilityChecks(dir), 14);
  assert.deepEqual([check.pass, check.skip, check.warn], [true, true, true]);
  assert.match(check.details[0], /「Tea list」「Visit us」「Journal」/);
});

test("links count as hidden however a closed menu is hidden, and as there when they can be reached", async () => {
  const browser = await launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const left = async (css, wrap = (html) => html) => {
      await page.setContent(`<!doctype html><style>body { margin: 0; min-height: 3000px; } ${css}</style>${wrap(LINKS)}<footer><a href="#main">Tea list</a></footer>`);
      return (await page.evaluate(navLinks)).map((a) => a.text);
    };
    for (const css of ["#links { display: none !important; }", "#links { opacity: 0; pointer-events: none; }", "#links { visibility: hidden; }", "#links { max-height: 0; overflow: hidden; }",
      "#links { position: fixed; inset: 0 0 auto; transform: translateY(-100%); }", "#links { position: fixed; inset: 0; transform: translateX(100%); }", "#links { position: fixed; inset: 0; clip-path: inset(0 0 100% 0); }"]) assert.deepEqual(await left(css), [], css);
    const all = ["Tea list", "Visit us", "Journal"];
    // As it is, further down, in a row to swipe, under a curtain that will go away.
    for (const css of ["", "#links { margin-top: 1500px; }", "#links { width: 120px; overflow-x: auto; }", "body::before { content: ''; position: fixed; inset: 0; background: #000; z-index: 9; }"]) assert.deepEqual(await left(css), all, css);
    assert.deepEqual(await left("", (html) => html.replaceAll("nav", "div")), all, "no nav or header: every link outside the footer");
  } finally {
    await browser.close();
  }
});

test("sentence keys are found whatever the dictionary is called; side-by-side text is not a key", () => {
  assert.deepEqual(sentenceKeys(`const WORDS = { "Slow tea for quick mornings": "慢茶", 'It\\'s brewed to order': '现点现泡', "Menu": "菜单" }`), ["Slow tea for quick mornings", "It\\'s brewed to order"]);
  assert.deepEqual(sentenceKeys(`{ title: { en: "Slow tea for quick mornings", zh: "慢茶" } }`), []);
});
