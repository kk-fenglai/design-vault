import { test } from "node:test";
import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fingerprint } from "../gate/fingerprint.mjs";
import { approveRound, currentRound, emptyVerdict, finalize, roundStatus, verifyVerdict, GateError } from "../gate/verdict.mjs";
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

const failedThree = () => {
  const v = emptyVerdict("prompt");
  for (const x of ["a", "b", "c"]) currentRound(v, d(x)).selfTest = badSelfTest;
  return finalize(v);
};
const approval = { by: "站长", reason: "换成真实照片后再评一次" };

test("an approval records who and why, keeps rounds 1 to 3 and opens round 4", () => {
  const v = failedThree();
  const before = JSON.stringify(v.rounds);
  approveRound(v, approval);
  const { at, ...rest } = v.approvals[0];
  assert.deepEqual(rest, { round: 4, ...approval });
  assert.ok(!Number.isNaN(Date.parse(at)));
  assert.equal(finalize(v).result, "pending");
  assert.equal(currentRound(v, d("d")).round, 4);
  assert.equal(JSON.stringify(v.rounds.slice(0, 3)), before);
});

test("an approval needs a name and a reason, and a paused verdict", () => {
  const v = failedThree();
  const before = JSON.stringify(v);
  for (const a of [{}, { by: "站长" }, { reason: "x" }, { by: " ", reason: "x" }, { by: "站长", reason: " " }]) assert.throws(() => approveRound(v, a), GateError);
  assert.equal(JSON.stringify(v), before);
  assert.throws(() => approveRound(emptyVerdict("prompt"), approval), /paused/);
});

test("one approval is one round: it cannot be stacked or used twice", () => {
  const v = failedThree();
  approveRound(v, approval);
  assert.throws(() => approveRound(v, approval), /paused/, "a second approval before the round is used");
  currentRound(v, d("d")).selfTest = badSelfTest;
  assert.equal(finalize(v).result, "paused");
  assert.throws(() => currentRound(v, d("e")), GateError);
  v.result = "pending";
  assert.throws(() => currentRound(v, d("e")), GateError, "also when the result was edited by hand");
  v.result = "paused";
  approveRound(v, approval);
  assert.equal(currentRound(v, d("e")).round, 5);
});

test("an approved round on unchanged files is a new round, not a rewrite of round 3", () => {
  const v = failedThree();
  approveRound(v, approval);
  const r = currentRound(v, d("c"));
  assert.equal(r.round, 4);
  assert.equal(r.selfTest, undefined);
  assert.equal(v.rounds[2].selfTest.pass, false);
  assert.equal(currentRound(v, d("c")), r, "the rest of round 4 lands on round 4");
});

test("an approved round that has not failed is restarted when files change", () => {
  const v = failedThree();
  approveRound(v, approval);
  currentRound(v, d("d")).selfTest = okSelfTest;
  assert.equal(currentRound(v, d("e")).round, 4);
  assert.equal(v.rounds.length, 4);
});

test("verify accepts an approved fourth round and keeps every pass mark", async () => {
  const fp = await fingerprint(await copyFixture());
  const fourth = (review) => {
    const v = failedThree();
    approveRound(v, approval);
    Object.assign(currentRound(v, fp), { selfTest: okSelfTest, review });
    return finalize(v);
  };
  assert.deepEqual(verifyVerdict({ v: fourth(okReview), fp, track: "prompt" }), []);
  assert.ok(verifyVerdict({ v: fourth({ pass: true, total: 19, scores: {} }), fp, track: "prompt" }).some((e) => e.includes("19 < 20")));
  assert.ok(verifyVerdict({ v: fourth({ pass: false, total: 19, scores: {} }), fp, track: "prompt" }).some((e) => e.includes("paused")));
});

test("verify rejects a fourth round without a valid approval", async () => {
  const fp = await fingerprint(await copyFixture());
  const make = (change) => {
    const v = failedThree();
    approveRound(v, approval);
    Object.assign(currentRound(v, fp), { selfTest: okSelfTest, review: okReview });
    finalize(v);
    change(v);
    return verifyVerdict({ v, fp, track: "prompt" });
  };
  assert.ok(make((v) => { delete v.approvals; }).some((e) => e.includes("批准")));
  assert.ok(make((v) => { v.approvals[0].reason = ""; }).some((e) => e.includes("原因")));
  assert.ok(make((v) => { v.approvals[0].by = ""; }).some((e) => e.includes("批准人")));
  assert.ok(make((v) => { v.approvals[0].round = 5; }).some((e) => e.includes("第 4 轮")));
  assert.ok(make((v) => { v.rounds.splice(0, 1); }).some((e) => e.includes("不连续")));
  assert.ok(make((v) => { v.rounds.push({ ...v.rounds[3], round: 5 }); }).some((e) => e.includes("5 轮")), "one approval, two extra rounds");
});
