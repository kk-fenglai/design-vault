import { test } from "node:test";
import assert from "node:assert/strict";
import { browserChecks } from "../gate/browser-checks.mjs";
import { copyFixture, edit, FIXTURE } from "./helpers.mjs";

const failedNames = (r) => r.filter((c) => !c.pass).map((c) => c.name);
const inject = (html) => (s) => s.replace("</main>", `${html}\n</main>`);

test("good fixture passes every browser check", async () => {
  const results = await browserChecks(FIXTURE, { domain: "source-site.example" });
  assert.deepEqual(failedNames(results), [], JSON.stringify(results.filter((r) => !r.pass), null, 2));
  assert.deepEqual(results.map((r) => r.id), [1, 2, 3, 4, 5, 6, 7, 12]);
});

const cases = [
  ["console error", ["console"], inject("<script>console.error('boom')</script>")],
  ["horizontal overflow", ["overflow"], inject('<div style="width:3000px;height:10px;background:#1f1a14"></div>')],
  ["image that does not load", ["console", "images"], inject('<img alt="Missing photo" src="/missing.jpg" width="10" height="10">')],
  ["text hidden under reduced motion", ["reduced-motion"], (s) => s.replace("@media (prefers-reduced-motion: reduce) { .reveal { animation: none; } }", "@media (prefers-reduced-motion: reduce) { .reveal { animation: none; opacity: 0; } }")],
  ["low contrast text", ["axe"], (s) => s.replace("color: #4a4036; }\n</style>", "color: #ece6da; }\n</style>")],
  ["request to the source domain", ["console", "source-domain-requests", "images", "media-hosts"], inject('<img alt="Tea" src="https://source-site.example/tea.jpg" width="10" height="10">')],
];

for (const [label, expected, mutate] of cases) {
  test(`blocked: ${label}`, async () => {
    const dir = await copyFixture();
    await edit(dir, "preview.html", mutate);
    assert.deepEqual(failedNames(await browserChecks(dir, { domain: "source-site.example", measure: false })).sort(), expected.sort());
  });
}

test("preview.zip is served instead of preview.html", async () => {
  const { zipSync, strToU8 } = await import("fflate");
  const { readFile, writeFile, rm } = await import("node:fs/promises");
  const path = await import("node:path");
  const dir = await copyFixture();
  const html = (await readFile(path.join(dir, "preview.html"), "utf8")).replace(/src="data:image[^"]+"/, 'src="./assets/tea.svg"');
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='9'><rect width='16' height='9' fill='#c9b38f'/></svg>";
  await writeFile(path.join(dir, "preview.zip"), zipSync({ "index.html": strToU8(html), "assets/tea.svg": strToU8(svg) }));
  await rm(path.join(dir, "preview.html"));
  assert.deepEqual(failedNames(await browserChecks(dir, { domain: "source-site.example", measure: false })), []);
});
