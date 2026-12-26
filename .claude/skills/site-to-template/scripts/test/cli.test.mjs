import { test } from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { cp, mkdtemp, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { copyFixture, edit } from "./helpers.mjs";

const GATE = fileURLToPath(new URL("../gate.mjs", import.meta.url));
const exec = promisify(execFile);
const gate = (...args) => exec(process.execPath, [GATE, ...args], { maxBuffer: 1 << 24 }).then(
  (r) => ({ code: 0, out: r.stdout }),
  (e) => ({ code: e.code, out: `${e.stdout}${e.stderr}` }),
);
const tmp = () => mkdtemp(path.join(os.tmpdir(), "gate-cli-"));

const review = (overrides = {}) => ({
  reviewer: "fresh subagent",
  scores: {
    typography: { score: 5, deductions: [] },
    rhythm: { score: 4, deductions: [{ shot: "full-1440.png", where: "footer", why: "footer padding is tighter than the hero" }] },
    imagery: { score: 5, deductions: [] },
    consistency: { score: 5, deductions: [] },
    finish: { score: 5, deductions: [] },
    ...overrides,
  },
});

// A full self-test takes most of a minute, so it runs once; every test gets its own copy of the package at the stage it needs.
const stage = (make) => {
  let first;
  return async () => {
    const dir = path.join(await tmp(), "pkg");
    await cp(await (first ??= make()), dir, { recursive: true });
    return dir;
  };
};
const photographedPackage = stage(async () => {
  const dir = await copyFixture();
  const checked = await gate("selftest", dir, "--record", "--track", "prompt");
  assert.equal(checked.code, 0, checked.out);
  assert.equal((await gate("shots", dir, "--out", await tmp())).code, 0);
  return dir;
});
const passedPackage = stage(async () => {
  const dir = await photographedPackage();
  const file = path.join(await tmp(), "review.json");
  await writeFile(file, JSON.stringify(review()));
  assert.equal((await gate("review", dir, file)).code, 0);
  return dir;
});

test("full prompt-track run passes and verify accepts it", async () => {
  const dir = await passedPackage();
  const v = JSON.parse(await readFile(path.join(dir, "verdict.json"), "utf8"));
  assert.equal(v.result, "pass");
  assert.equal(v.rounds.length, 1);
  assert.equal(v.rounds[0].review.total, 24);
  const report = path.join(await tmp(), "report.json");
  const page = path.join(await tmp(), "summary.md");
  process.env.GITHUB_STEP_SUMMARY = page;
  const r = await gate("verify", dir, "--track", "prompt", "--report", report).finally(() => { delete process.env.GITHUB_STEP_SUMMARY; });
  assert.equal(r.code, 0, r.out);
  assert.equal(JSON.parse(await readFile(report, "utf8")).pass, true);
  // The fixture has no menu: not tested is said in the line, in both conclusions and in the page of the run, and never as passed.
  assert.match(r.out, /SKIP +14 menu-button\n +没跑:/);
  assert.doesNotMatch(r.out, /PASS +14|全部通过/);
  assert.match(r.out, /自动测试:跑了的都通过,没跑 1 项\(14 menu-button\)/);
  assert.match(r.out, /质量关卡:通过\(prompt\),没跑 1 项/);
  assert.match(await readFile(page, "utf8"), /## 质量关卡通过,没跑 1 项[\s\S]*\| 14 menu-button \| SKIP 没跑:/);
});

test("blocked at upload: file changed after review", async () => {
  const dir = await passedPackage();
  await edit(dir, "prompt.md", (s) => s.replace("No shadows.", "No drop shadows."));
  const r = await gate("verify", dir, "--track", "prompt");
  assert.equal(r.code, 1);
  assert.match(r.out, /prompt\.md 改过/);
});

test("blocked at upload: review missing", async () => {
  const dir = await photographedPackage();
  const r = await gate("verify", dir, "--track", "prompt");
  assert.equal(r.code, 1);
  assert.match(r.out, /独立评审/);
});

test("blocked at upload: console error, overflow, broken image even with a passed verdict", async () => {
  const dir = await passedPackage();
  const broken = `<script>console.error('boom')</script><p style="width:3000px" data-zh="很宽的一行">Wide line</p><img alt="x" src="/missing.jpg" width="9" height="9">`;
  await edit(dir, "preview.html", (s) => s.replace("</main>", `${broken}</main>`));
  const r = await gate("verify", dir, "--track", "prompt", "--retries", "0");
  assert.equal(r.code, 1);
  assert.match(r.out, /自动测试没通过/);
  for (const name of ["console", "images", "overflow"]) assert.match(r.out, new RegExp(`FAIL +\\d+ ${name}\\b`));
  assert.match(r.out, /boom/);
});

test("blocked at upload: wrong track and no verdict", async () => {
  const dir = await passedPackage();
  assert.match((await gate("verify", dir, "--track", "live")).out, /track 不一致/);
  const fresh = await copyFixture();
  assert.match((await gate("verify", fresh, "--track", "prompt")).out, /没有 verdict\.json/);
});

test("exception needs the reason in README and then lets a package without verdict through", async () => {
  const dir = await copyFixture();
  const reason = "严格分 95,用户同意例外(2026-12-20)";
  assert.match((await gate("verify", dir, "--track", "prompt", "--exception", reason)).out, /README/);
  await edit(dir, "README.md", (s) => `${s}\n${reason}\n`);
  assert.equal((await gate("verify", dir, "--track", "prompt", "--exception", reason)).code, 0);
});

test("review below the bar fails the round; malformed review is refused", async () => {
  const dir = await photographedPackage();
  const file = path.join(await tmp(), "low.json");
  await writeFile(file, JSON.stringify(review({ imagery: { score: 2, deductions: [1, 2, 3].map(() => ({ shot: "first-390.png", where: "hero photo", why: "blurry" })) } })));
  const low = await gate("review", dir, file);
  assert.equal(low.code, 1);
  assert.match(low.out, /不通过/);
  await writeFile(file, JSON.stringify(review({ finish: { score: 3, deductions: [] } })));
  const bad = await gate("review", dir, file);
  assert.equal(bad.code, 2);
  assert.match(bad.out, /只写了 0 条依据/);
});

test("shots refuse to write inside the package", async () => {
  const dir = await copyFixture();
  assert.equal((await gate("shots", dir, "--out", path.join(dir, "shots"))).code, 2);
});

test("approve adds one round to a paused verdict; the upload check wants that approval", async () => {
  const dir = await passedPackage();
  const file = path.join(dir, "verdict.json");
  const read = async () => JSON.parse(await readFile(file, "utf8"));
  const passed = (await read()).rounds[0];
  const failed = [1, 2, 3].map((round) => ({ round, digest: `old-${round}`, files: {}, selfTest: { pass: false, checks: [] } }));
  await writeFile(file, JSON.stringify({ version: 1, track: "prompt", result: "paused", rounds: failed }));

  const bare = await gate("approve", dir, "--by", "站长");
  assert.equal(bare.code, 2);
  assert.match(bare.out, /--reason/);
  assert.equal((await gate("approve", dir, "--by", "--reason", "换照片后再评")).code, 2, "a forgotten name is not a name");
  assert.equal((await gate("approve", dir, "--by", "站长", "--reason", "换照片后再评")).code, 0);
  assert.equal((await gate("approve", dir, "--by", "站长", "--reason", "再加一轮")).code, 2, "one approval at a time");
  const v = await read();
  assert.deepEqual(v.rounds, failed);
  assert.equal(v.approvals.length, 1);

  const fourth = { ...v, result: "pass", rounds: [...failed, { ...passed, round: 4 }] };
  await writeFile(file, JSON.stringify(fourth));
  const report = path.join(await tmp(), "report.json");
  const ok = await gate("verify", dir, "--track", "prompt", "--report", report);
  assert.equal(ok.code, 0, ok.out);
  assert.equal(JSON.parse(await readFile(report, "utf8")).approvals[0].reason, "换照片后再评");
  await writeFile(file, JSON.stringify({ ...fourth, approvals: undefined }));
  const refused = await gate("verify", dir, "--track", "prompt");
  assert.equal(refused.code, 1);
  assert.match(refused.out, /逐轮批准/);
});
