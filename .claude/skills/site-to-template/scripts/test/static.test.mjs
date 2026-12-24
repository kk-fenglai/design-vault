import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { copiedCss } from "../gate/copied-css.mjs";
import { KNOWN_CSS_TEXT } from "../gate/copied-css-known.mjs";
import { sourceDomain, staticChecks, webpSize } from "../gate/static-checks.mjs";
import { copyFixture, edit, failedIds, FIXTURE } from "./helpers.mjs";

const failedNames = (r) => r.filter((c) => !c.pass).map((c) => c.name);
const json = (fn) => (s) => JSON.stringify(fn(JSON.parse(s)));

test("good fixture passes every static check", async () => {
  const results = await staticChecks(FIXTURE);
  assert.deepEqual(failedIds(results), [], JSON.stringify(results.filter((r) => !r.pass), null, 2));
  assert.deepEqual(results.map((r) => r.name).sort(), ["copied-css", "package", "prompt", "size", "source-domain-files"]);
});

test("fixture cover is 16:10", async () => {
  const { width, height } = webpSize(await readFile(path.join(FIXTURE, "cover.webp")));
  assert.equal(width * 10, height * 16);
});

test("source domain comes from the README 来源 line", () => {
  assert.equal(sourceDomain("# x\n\n来源：https://www.Foo.example/a?b （说明）\n"), "foo.example");
  assert.equal(sourceDomain("来源:https://bar.example/)"), "bar.example");
  assert.equal(sourceDomain("来源：motionsites.ai 上的提示词视频"), null);
  assert.equal(sourceDomain("no source line"), null);
});

const cases = [
  ["category not in the table", "package", (d) => edit(d, "meta.json", json((m) => ({ ...m, category: "Nope" })))],
  ["status is not draft", "package", (d) => edit(d, "meta.json", json((m) => ({ ...m, status: "published" })))],
  ["missing titleZh", "package", (d) => edit(d, "meta.json", json((m) => ({ ...m, titleZh: "" })))],
  ["description without descriptionZh", "package", (d) => edit(d, "meta.json", json((m) => ({ ...m, descriptionZh: undefined })))],
  ["i18nAllow is not a string list", "package", (d) => edit(d, "meta.json", json((m) => ({ ...m, i18nAllow: "Larkspur" })))],
  ["cover is not 16:10", "package", async (d) => writeFile(path.join(d, "cover.webp"), await readFile(new URL("./fixtures/cover-4x3.webp", import.meta.url)))],
  ["a capture screenshot is left in the folder", "package", (d) => writeFile(path.join(d, "desktop-full.jpeg"), "x")],
  ["source domain in prompt.md", ["source-domain-files", "prompt"], (d) => edit(d, "prompt.md", (s) => `${s}\nLike source-site.example.\n`)],
  ["adjective in prompt.md", "prompt", (d) => edit(d, "prompt.md", (s) => s.replace("No shadows.", "No shadows, keep it clean."))],
  ["prompt.md without Acceptance check", "prompt", (d) => edit(d, "prompt.md", (s) => s.replace("## Acceptance check", "## Checks"))],
  ["prompt section without numbers", "prompt", (d) => edit(d, "prompt.md", (s) => s.replace("## Design constraints", "## Mood\n\nWarm and calm.\n\n## Design constraints"))],
  ["a comment in the copied styles does not close", "copied-css", (d) => edit(d, "App.tsx", (s) => s.replace("html {", "/* page * /\nhtml {"))],
  ["plain text in the copied styles", "copied-css", (d) => edit(d, "App.tsx", (s) => s.replace("html {", "Google Fonts: https://fonts.example/css2\nhtml {"))],
  ["App.tsx without styles to copy", "copied-css", (d) => edit(d, "App.tsx", (s) => s.replace(/^\/\*[\s\S]*?\*\/\n/, ""))],
  ["preview.html over the size limit", "size", (d) => edit(d, "preview.html", (s) => s.replace("</body>", `<!--${"x".repeat(600 * 1024)}--></body>`))],
];

for (const [label, name, mutate] of cases) {
  test(`blocked: ${label}`, async () => {
    const dir = await copyFixture();
    await mutate(dir);
    assert.deepEqual(failedNames(await staticChecks(dir)), [name].flat());
  });
}

test("README without a source line still runs (prompt track)", async () => {
  const dir = await copyFixture();
  await writeFile(path.join(dir, "README.md"), "# x\n\n来源：一段提示词视频\n");
  assert.deepEqual(failedIds(await staticChecks(dir)), []);
});

const V4 = `@import "tailwindcss";
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap");
@plugin "@tailwindcss/typography";
@source "../components";
@custom-variant dark (&:where(.dark, .dark *));
@variant pointer-coarse (@media (pointer: coarse));
@theme inline { --font-sans: "Inter", sans-serif; --color-*: initial; --animate-in: in 1s; @keyframes in { from { opacity: 0; } } }
@utility tab-* { tab-size: --value(integer); }
@layer components { .btn { @apply rounded-full px-4; &:hover { color: --alpha(var(--color-ink) / 50%); } } }
@media (width >= theme(--breakpoint-md)) { .x { width: calc(100% - 2px); } }`;
const app = (css) => `/* index.css\n${css}\n*/\nexport default function App() { return <p>x</p>; }\n`;
const kinds = async (source) => (await copiedCss(source)).findings.map((f) => `${f.kind} ${f.line}`);

test("Tailwind v4 styles are complete, in the comment and in a <style> string", async () => {
  assert.deepEqual(await copiedCss(app(V4)), { from: ["index.css"], findings: [] });
  const inString = `/* index.css: optional, the component carries its own styles. */\nconst css = \`\n/* nav */\n.nav { color: red; }\n\`;\nexport default () => <style>{css}</style>;\n`;
  assert.deepEqual(await copiedCss(inString), { from: ["<style>"], findings: [] });
  assert.deepEqual(await kinds(inString.replace("/* nav */", "/* nav * /\n.a { color: red; }\n/* b */")), ["css-cut 3"]);
});

test("a comment that does not close is found where it starts", async () => {
  assert.deepEqual(await kinds(app(".a { color: red; }\n/* nav * /\n.nav { color: red; }\n/* row * /\n.row { color: red; }")), ["css-cut 3"]);
  assert.deepEqual(await kinds(app("/* nav */\n.nav { color: red; }")), ["css-cut 2"], "a real end mark closes the big comment");
  assert.deepEqual(await kinds(app(".a { color: red; }\n/* nav */")), ["css-cut 3"], "also as the last line");
  assert.deepEqual(await kinds(app(".nav { color: red;")), ["css-text 3"], "a missing brace");
});

test("plain text among the rules is found, before, between and after them", async () => {
  const font = "Google Fonts: https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap";
  assert.equal((await kinds(app(`${font}\n${V4}`)))[0], "css-text 2");
  assert.deepEqual(await kinds(app(`.a { color: red; }\n${font}\n.b { color: red; }`)), ["css-text 3"]);
  assert.deepEqual(await kinds(app(`.a { color: red; }\n\n${font}`)), ["css-text 4"]);
});

test("no styles to copy is not a pass; an App.html is marked as not checked", async () => {
  assert.deepEqual(await copiedCss("export default () => null;"), { from: [], findings: [{ kind: "css-missing", line: 1, text: "" }] });
  assert.deepEqual(await kinds(app("")), ["css-missing 2"]);
  assert.deepEqual(await kinds("const css = `.a { color: ${ink}; }`;\nexport default () => <style>{css}</style>;"), ["css-missing 1"], "a string put together at run time");
  assert.deepEqual(await kinds(`${app(".a { color: red; }")}import { css } from "./x";\nconst B = () => <style>{css}</style>;`), ["css-missing 1"], "one of two cannot be read");
  const dir = await copyFixture();
  await rename(path.join(dir, "App.tsx"), path.join(dir, "App.html"));
  await edit(dir, "meta.json", json((m) => ({ ...m, sourceLang: "html" })));
  const check = (await staticChecks(dir)).find((c) => c.name === "copied-css");
  assert.equal(check.pass && check.skip, true);
  assert.match(check.details[0], /没查/);
});

test("every listed old template still has plain text in its styles, and nothing else is let through", async () => {
  const inbox = new URL("../../../../../template-inbox/", import.meta.url);
  const wrong = [];
  for (const name of KNOWN_CSS_TEXT) {
    const { findings } = await copiedCss(await readFile(new URL(`${name}/App.tsx`, inbox), "utf8"), name);
    if (!findings.length || findings.some((f) => f.kind !== "css-text-known")) wrong.push(`${name}: ${findings.map((f) => f.kind)}`);
  }
  assert.deepEqual(wrong, []);
  const old = KNOWN_CSS_TEXT[0];
  if (!old) return;
  const kindsOf = async (source, name = old) => (await copiedCss(source, name)).findings.map((f) => f.kind);
  const text = "Load: https://fonts.example/css2\n.a { color: red; }";
  assert.deepEqual(await kindsOf(app(text)), ["css-text-known"]);
  assert.deepEqual(await kindsOf(app(text), `${old}-2`), ["css-text"], "only the full name counts");
  assert.deepEqual(await kindsOf(app("/* nav * /\n.a { color: red; }")), ["css-cut"]);
  assert.deepEqual(await kindsOf("export default () => null;"), ["css-missing"]);
  assert.deepEqual(await kindsOf(app(".a { color: red; }")), ["css-known-fixed"]);
});

test("the gate lets a listed template pass with a reminder", async (t) => {
  if (!KNOWN_CSS_TEXT.length) return t.skip("the list is empty");
  const dir = path.join(path.dirname(await copyFixture()), KNOWN_CSS_TEXT[0]);
  await rename(path.join(path.dirname(dir), "pkg"), dir);
  await edit(dir, "App.tsx", (s) => s.replace("html {", "Load: https://fonts.example/css2\nhtml {"));
  const check = (await staticChecks(dir)).find((c) => c.name === "copied-css");
  assert.deepEqual([check.pass, check.warn], [true, true]);
});
