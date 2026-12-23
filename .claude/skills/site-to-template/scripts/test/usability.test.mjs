import { test } from "node:test";
import assert from "node:assert/strict";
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
  assert.equal(byId(await usabilityChecks(dir), 14).pass, true);
});

test("sentence keys are found whatever the dictionary is called; side-by-side text is not a key", () => {
  assert.deepEqual(sentenceKeys(`const WORDS = { "Slow tea for quick mornings": "慢茶", 'It\\'s brewed to order': '现点现泡', "Menu": "菜单" }`), ["Slow tea for quick mornings", "It\\'s brewed to order"]);
  assert.deepEqual(sentenceKeys(`{ title: { en: "Slow tea for quick mornings", zh: "慢茶" } }`), []);
});
