import { test } from "node:test";
import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fingerprint } from "../gate/fingerprint.mjs";
import { currentRound, emptyVerdict, finalize, roundStatus, verifyVerdict, GateError } from "../gate/verdict.mjs";
import { copyFixture } from "./helpers.mjs";

const okSelfTest = { pass: true, checks: [] };
const badSelfTest = { pass: false, checks: [{ id: 4, name: "overflow", pass: false, details: ["x"] }] };
const okReview = { pass: true, total: 22, scores: {} };
const d = (digest) => ({ digest, files: {} });
const okCompare = { pass: true, score: 99 };

test("fingerprint changes when any delivered file changes", async () => {
  const dir = await copyFixture();
  const a = await fingerprint(dir);
  assert.deepEqual(Object.keys(a.files).sort(), ["App.tsx", "cover.webp", "meta.json", "preview.html", "prompt.md"]);
  await writeFile(path.join(dir, "README.md"), "changed");
  assert.equal((await fingerprint(dir)).digest, a.digest, "README is not a delivered file");
  await writeFile(path.join(dir, "prompt.md"), "changed");
  assert.notEqual((await fingerprint(dir)).digest, a.digest);
});

test("same digest reuses the round, a new digest opens the next one", () => {
  const v = emptyVerdict("prompt");
  const r1 = currentRound(v, d("aaa"));
  r1.selfTest = badSelfTest;
  assert.equal(currentRound(v, d("aaa")).round, 1);
  assert.equal(currentRound(v, d("bbb")).round, 2);
  assert.equal(v.rounds.length, 2);
});

test("a round with no failure yet is restarted, not counted again", () => {
  const v = emptyVerdict("prompt");
  currentRound(v, d("aaa")).selfTest = okSelfTest;
  const r = currentRound(v, d("bbb"));
  assert.equal(r.round, 1);
  assert.equal(r.selfTest, undefined);
  assert.equal(v.rounds.length, 1);
});

test("paused after the third failed round and a fourth round is refused", () => {
  const v = emptyVerdict("prompt");
  for (const x of ["a", "b", "c"]) currentRound(v, d(x)).selfTest = badSelfTest;
  finalize(v);
  assert.equal(v.result, "paused");
  const before = JSON.stringify(v);
  assert.throws(() => currentRound(v, d("d")), GateError);
  assert.equal(JSON.stringify(v), before);
});

test("live track needs compare to complete the round", () => {
  const v = emptyVerdict("live");
  const r = currentRound(v, d("a"));
  r.selfTest = okSelfTest;
  r.review = okReview;
  assert.deepEqual(roundStatus(r, "live"), { complete: false, pass: false, missing: ["compare"] });
  r.compare = okCompare;
  assert.equal(roundStatus(r, "live").pass, true);
  assert.equal(finalize(v).result, "pass");
});

async function passedVerdict(dir, track = "prompt") {
  const fp = await fingerprint(dir);
  const v = emptyVerdict(track);
  const r = currentRound(v, fp);
  Object.assign(r, { selfTest: okSelfTest, review: okReview }, track === "live" ? { compare: okCompare } : {});
  finalize(v);
  return { v, fp };
}

test("verify passes a passed verdict bound to current files", async () => {
  const dir = await copyFixture();
  const { v, fp } = await passedVerdict(dir);
  assert.deepEqual(verifyVerdict({ v, fp, track: "prompt" }), []);
});

test("verify names the file changed after review", async () => {
  const dir = await copyFixture();
  const { v } = await passedVerdict(dir);
  await writeFile(path.join(dir, "cover.webp"), "x");
  const errors = verifyVerdict({ v, fp: await fingerprint(dir), track: "prompt" });
  assert.ok(errors.some((e) => e.includes("cover.webp")), errors.join("\n"));
});

test("verify rejects a missing review", async () => {
  const dir = await copyFixture();
  const { v, fp } = await passedVerdict(dir);
  delete v.rounds[0].review;
  v.result = "pass";
  assert.ok(verifyVerdict({ v, fp, track: "prompt" }).some((e) => e.includes("review")));
});

test("verify rejects live track without compare ≥ 98", async () => {
  const dir = await copyFixture();
  const { v, fp } = await passedVerdict(dir, "live");
  v.rounds[0].compare = { pass: true, score: 97 };
  assert.ok(verifyVerdict({ v, fp, track: "live" }).some((e) => e.includes("compare")));
});

test("verify rejects a track mismatch and a missing verdict", async () => {
  const dir = await copyFixture();
  const { v, fp } = await passedVerdict(dir, "prompt");
  assert.ok(verifyVerdict({ v, fp, track: "live" }).some((e) => e.includes("track")));
  assert.ok(verifyVerdict({ v: null, fp, track: "prompt" }).length > 0);
});

test("exception lets a non-pass verdict and a missing verdict through", async () => {
  const dir = await copyFixture();
  const { v, fp } = await passedVerdict(dir);
  v.result = "paused";
  assert.deepEqual(verifyVerdict({ v, fp, track: "prompt", exception: "user ok 2026-12-20" }), []);
  assert.deepEqual(verifyVerdict({ v: null, fp, track: "prompt", exception: "user ok" }), []);
});
