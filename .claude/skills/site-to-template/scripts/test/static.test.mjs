import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { sourceDomain, staticChecks, webpSize } from "../gate/static-checks.mjs";
import { copyFixture, edit, failedIds, FIXTURE } from "./helpers.mjs";

const failedNames = (r) => r.filter((c) => !c.pass).map((c) => c.name);
const json = (fn) => (s) => JSON.stringify(fn(JSON.parse(s)));

test("good fixture passes every static check", async () => {
  const results = await staticChecks(FIXTURE);
  assert.deepEqual(failedIds(results), [], JSON.stringify(results.filter((r) => !r.pass), null, 2));
  assert.deepEqual(results.map((r) => r.name).sort(), ["package", "prompt", "size", "source-domain-files"]);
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
