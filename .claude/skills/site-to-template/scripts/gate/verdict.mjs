import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { diffFiles } from "./fingerprint.mjs";

export const MAX_ROUNDS = 3;
export const MIN_COMPARE = 98;
export const REVIEW_ITEMS = ["typography", "rhythm", "imagery", "consistency", "finish"];
export const REVIEW_MIN_TOTAL = 20;
export const REVIEW_MIN_ITEM = 3;
export const TRACKS = ["live", "prompt"];

export class GateError extends Error {}

export const emptyVerdict = (track) => {
  if (!TRACKS.includes(track)) throw new GateError(`track 只能是 live 或 prompt,收到 ${track}`);
  return { version: 1, track, result: "pending", rounds: [] };
};

export async function readVerdict(dir) {
  try {
    return JSON.parse(await readFile(path.join(dir, "verdict.json"), "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return null;
    throw err;
  }
}

export const writeVerdict = (dir, v) => writeFile(path.join(dir, "verdict.json"), `${JSON.stringify(v, null, 2)}\n`);

const steps = (track) => (track === "live" ? ["selfTest", "compare", "review"] : ["selfTest", "review"]);

/** Checks that did not run, as "14 menu-button". They do not block, and every place that says "passed" has to name them. */
export const skippedChecks = (selfTest) => (selfTest?.checks ?? []).filter((c) => c.skip).map((c) => `${c.id} ${c.name}`);
export const skippedNote = (selfTest) => { const names = skippedChecks(selfTest); return names.length ? `,没跑 ${names.length} 项(${names.join("、")})` : ""; };

export function roundStatus(round, track) {
  const required = steps(track);
  const failed = required.some((s) => round[s] && !round[s].pass);
  const missing = required.filter((s) => !round[s]);
  return { complete: failed || missing.length === 0, pass: !failed && missing.length === 0, missing };
}

const text = (s) => (typeof s === "string" ? s.trim() : "");

// Each approval in v.approvals buys exactly one round after the third, in order: the first one is for round 4,
// the next for round 5. Rounds beyond that, or an approval without a name and a reason, make the verdict invalid.
export function approvalErrors(v) {
  const errors = [];
  const approvals = v.approvals ?? [], rounds = v.rounds ?? [];
  approvals.forEach((a, i) => {
    if (a?.round !== MAX_ROUNDS + 1 + i) errors.push(`第 ${i + 1} 条加轮批准对应的应该是第 ${MAX_ROUNDS + 1 + i} 轮,写的是 ${a?.round}`);
    if (!text(a?.by) || !text(a?.reason)) errors.push(`第 ${i + 1} 条加轮批准缺少批准人或原因`);
  });
  const extra = rounds.length - MAX_ROUNDS;
  if (extra > approvals.length) errors.push(`有 ${rounds.length} 轮记录,超过 ${MAX_ROUNDS} 轮的部分要逐轮批准,现在只有 ${approvals.length} 条批准`);
  if (approvals.length && rounds.some((r, i) => r.round !== i + 1)) errors.push("轮次编号不连续:前面几轮的记录不能删改");
  return errors;
}

const allowedRounds = (v) => MAX_ROUNDS + (v.approvals?.length ?? 0);

/** One more round after a paused verdict. Only for an approval the user has given in words. */
export function approveRound(v, { by, reason }) {
  if (!text(by) || !text(reason)) throw new GateError("加一轮要写清批准人(--by)和原因(--reason)");
  if (v.result !== "paused") throw new GateError(`只有结论是 paused 才能加一轮,现在是 ${v.result}`);
  const errors = approvalErrors(v);
  if (errors.length) throw new GateError(errors.join("\n"));
  const approval = { round: v.rounds.length + 1, by: text(by), reason: text(reason), at: new Date().toISOString() };
  v.approvals = [...(v.approvals ?? []), approval];
  v.result = "pending";
  return approval;
}

// Each call with the files' current fingerprint returns the round results should be recorded on.
// A round that has not failed yet is restarted in place when files change; a failed round is closed
// and the next edit opens a new one, up to MAX_ROUNDS
// plus one per approval. An approved round opens even when the files did not change: results never land on a
// failed round, or a second review could overwrite the scores of round 3.
export function currentRound(v, fp) {
  const errors = approvalErrors(v);
  if (errors.length) throw new GateError(errors.join("\n"));
  const last = v.rounds.at(-1);
  const approved = v.approvals?.at(-1)?.round === v.rounds.length + 1;
  if (last?.digest === fp.digest && !approved) return last;
  if (v.result === "paused") throw new GateError(`已暂停:${v.rounds.length} 轮都没通过,不能再开新一轮,报告给用户`);
  if (v.result === "pass") v.result = "pending";
  const fresh = { digest: fp.digest, files: fp.files, startedAt: new Date().toISOString() };
  if (last && !roundStatus(last, v.track).complete) {
    const restarted = { round: last.round, ...fresh };
    v.rounds[v.rounds.length - 1] = restarted;
    return restarted;
  }
  if (v.rounds.length >= allowedRounds(v)) throw new GateError(`已经用完 ${allowedRounds(v)} 轮,不能再开新一轮,报告给用户`);
  const round = { round: v.rounds.length + 1, ...fresh };
  v.rounds.push(round);
  return round;
}

export function finalize(v) {
  if (v.result === "paused") return v;
  const last = v.rounds.at(-1);
  const status = last ? roundStatus(last, v.track) : { complete: false, pass: false };
  if (status.pass) v.result = "pass";
  else if (status.complete && v.rounds.length >= allowedRounds(v)) v.result = "paused";
  else v.result = "pending";
  return v;
}

export function reviewErrors(review) {
  const errors = [];
  let total = 0;
  for (const item of REVIEW_ITEMS) {
    const s = review?.scores?.[item];
    if (!s || !Number.isInteger(s.score) || s.score < 1 || s.score > 5) {
      errors.push(`评审缺少 ${item} 的 1–5 分`);
      continue;
    }
    total += s.score;
    const deductions = s.deductions ?? [];
    if (deductions.length < 5 - s.score) errors.push(`${item} 扣了 ${5 - s.score} 分,只写了 ${deductions.length} 条依据`);
    for (const d of deductions) if (!d.shot || !d.where || !d.why) errors.push(`${item} 的扣分依据要写 shot、where、why`);
  }
  return { errors, total };
}

// Errors that stop an upload. `fp` is the fingerprint of the files about to be uploaded.
export function verifyVerdict({ v, fp, track, exception }) {
  if (!TRACKS.includes(track)) return [`track 只能是 live 或 prompt,收到 ${track}`];
  if (!v) return exception ? [] : ["没有 verdict.json:没跑过质量检查。用户同意破例时才可以填 exception"];
  if (v.track !== track) return [`track 不一致:上传填的是 ${track},verdict.json 里是 ${v.track}`];
  if (exception) return [];
  const errors = approvalErrors(v);
  if (v.result !== "pass") errors.push(`verdict.json 的结论是 ${v.result},不是 pass`);
  const last = v.rounds?.at(-1);
  if (!last) return [...errors, "verdict.json 里没有任何一轮记录"];
  if (last.digest !== fp.digest) errors.push(`文件在最后一次检查后改过,要重新检查和评审:${diffFiles(last.files, fp.files).join("、")}`);
  if (!last.selfTest?.pass) errors.push("最后一轮没有通过的自动测试(selfTest)");
  if (!last.review?.pass) errors.push("最后一轮没有通过的独立评审(review)");
  else if (last.review.total < REVIEW_MIN_TOTAL) errors.push(`独立评审总分 ${last.review.total} < ${REVIEW_MIN_TOTAL}`);
  if (track === "live" && !(last.compare?.pass && last.compare.score >= MIN_COMPARE)) {
    errors.push(`live 线最后一轮要有 compare.js 分数且 ≥ ${MIN_COMPARE},现在是 ${last.compare?.score ?? "没有"}`);
  }
  return errors;
}
