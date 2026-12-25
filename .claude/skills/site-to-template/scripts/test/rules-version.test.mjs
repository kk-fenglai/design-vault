import { test } from "node:test";
import assert from "node:assert/strict";
import { cp, mkdtemp, mkdir, readFile, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ruleFiles, rulesVersion } from "../gate/rules-version.mjs";

const ENTRY = new URL("../quality-scan.mjs", import.meta.url);
const REPO = fileURLToPath(new URL("../../../../../", import.meta.url));
const tmp = () => mkdtemp(path.join(os.tmpdir(), "gate-rules-"));

test("a change in any file that decides the result changes the version", async () => {
  const files = [...(await ruleFiles(ENTRY)).keys()].map((url) => path.relative(REPO, fileURLToPath(url)));
  // Reached in every way there is: import, import of an import, a file read at run time, a list, the package versions.
  for (const name of ["quality-scan.mjs", "finish-checks.mjs", "both-seen.mjs", "finish-probe.js", "finish-allow.mjs", "finish-allow.json", "limits.mjs", "copied-css.mjs", "copied-css-known.mjs", "browser.mjs", "launch.mjs", "zip-entry.ts", "mime.ts", "package-lock.json"]) assert.ok(files.some((f) => path.basename(f) === name), `${name} is not counted`);
  const copy = await tmp();
  for (const file of files) await cp(path.join(REPO, file), path.join(copy, file));
  const version = () => rulesVersion(pathToFileURL(path.join(copy, path.relative(REPO, fileURLToPath(ENTRY)))));
  const before = await version();
  assert.equal(before, await rulesVersion(ENTRY), "the place on disk does not matter");
  for (const file of files) {
    const text = await readFile(path.join(copy, file), "utf8");
    await writeFile(path.join(copy, file), `${text}\n`);
    assert.notEqual(await version(), before, file);
    await writeFile(path.join(copy, file), text);
  }
  assert.equal(await version(), before);
});

test("a scan does not go on in a file with results of other rules", async () => {
  const dir = await tmp();
  await mkdir(path.join(dir, "inbox"));
  const scan = async (rules) => {
    const out = path.join(dir, `${rules}.ndjson`);
    await writeFile(out, `${JSON.stringify({ name: "a", width: 1440, rules })}\n`);
    return spawnSync(process.execPath, [fileURLToPath(ENTRY), path.join(dir, "inbox"), "--out", out], { encoding: "utf8" });
  };
  const old = await scan("00000000");
  assert.equal(old.status, 1);
  assert.match(old.stderr, /换一个 --out/);
  assert.equal((await scan(await rulesVersion(ENTRY))).status, 0);
});
