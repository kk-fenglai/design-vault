import { test } from "node:test";
import assert from "node:assert/strict";
import { browserChecks } from "../gate/browser-checks.mjs";
import { copyFixture, edit, FIXTURE } from "./helpers.mjs";

const curtain = (css) => (s) => s.replace("</style>", `.curtain { position: fixed; inset: 0; background: #f6f1e7; pointer-events: none; } ${css}\n</style>`).replace("</main>", `<div class="curtain" aria-hidden="true"></div>\n</main>`);
const failedNames = (r) => r.filter((c) => !c.pass).map((c) => c.name);
const inject = (html) => (s) => s.replace("</main>", `${html}\n</main>`);

test("good fixture passes every browser check", async () => {
  const results = await browserChecks(FIXTURE, { domain: "source-site.example" });
  assert.deepEqual(failedNames(results), [], JSON.stringify(results.filter((r) => !r.pass), null, 2));
  assert.deepEqual(results.map((r) => r.id), [1, 2, 3, 4, 5, 6, 7, 12]);
});

const cases = [
  ["console error", ["console"], inject("<script>console.error('boom')</script>")],
  ["horizontal overflow", ["overflow"], inject('<p style="width:3000px">Wide line</p>')],
  ["image that does not load", ["console", "images"], inject('<img alt="Missing photo" src="/missing.jpg" width="10" height="10">')],
  ["text hidden under reduced motion", ["reduced-motion"], (s) => s.replace("@media (prefers-reduced-motion: reduce) { .reveal { animation: none; } }", "@media (prefers-reduced-motion: reduce) { .reveal { animation: none; opacity: 0; } }")],
  ["full-screen intro that stays under reduced motion", ["reduced-motion"], curtain(".curtain { animation: lift 300ms forwards; } @keyframes lift { to { transform: translateY(-100%); } } @media (prefers-reduced-motion: reduce) { .curtain { animation: none; } }")],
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

for (const [label, css] of [
  ["in both modes", ".curtain { z-index: -1; }"],
  ["only under reduced motion", ".curtain { z-index: -1; display: none; } @media (prefers-reduced-motion: reduce) { .curtain { display: block; } }"],
]) {
  test(`passes: full-screen fixed background ${label}`, async () => {
    const dir = await copyFixture();
    await edit(dir, "preview.html", curtain(css));
    assert.deepEqual(failedNames(await browserChecks(dir, { domain: "source-site.example", measure: false })), []);
  });
}

test("reduced motion: text that is already transparent is not also reported as covered", async () => {
  const dir = await copyFixture();
  await edit(dir, "preview.html", curtain(".curtain { display: none; z-index: 1; } header, footer { position: relative; z-index: 2; } @media (prefers-reduced-motion: reduce) { .curtain { display: block; } .reveal { animation: none; opacity: 0; } }"));
  const { details } = (await browserChecks(dir, { domain: "source-site.example", measure: false })).find((r) => r.name === "reduced-motion");
  assert.notEqual(details.length, 0);
  assert.deepEqual(details.filter((d) => !d.includes("看不见")), []);
});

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

const mediaHosts = async (tag) => {
  const dir = await copyFixture();
  await edit(dir, "preview.html", inject(tag));
  return (await browserChecks(dir, { domain: "source-site.example", measure: false })).find((r) => r.name === "media-hosts");
};

test("media from assets.mixkit.co is allowed, an unregistered host is not", async () => {
  const mixkit = await mediaHosts('<video muted playsinline preload="auto" src="https://assets.mixkit.co/videos/9035/9035-720.mp4"></video>');
  assert.equal(mixkit.pass, true, mixkit.details.join("\n"));
  const picsum = await mediaHosts('<img alt="Tea" src="https://picsum.photos/id/40/160/90" width="160" height="90">');
  assert.equal(picsum.pass, false);
  assert.match(picsum.details.join("\n"), /picsum\.photos/);
});
