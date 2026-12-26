#!/usr/bin/env node
// Template quality gate. The only writer of <package>/verdict.json. Rules: references/gate.md.
//
//   node gate.mjs selftest <dir> [--record --track live|prompt] [--ci] [--retries 2] [--json out.json]
//   node gate.mjs compare  <dir> [--contrast adjustments.json] -- <compare.js args>
//   node gate.mjs shots    <dir> --out <screenshot dir outside the package>
//   node gate.mjs review   <dir> <review.json>
//   node gate.mjs approve  <dir> --by "<who>" --reason "<why>"   one more round after "paused", only when the user said so
//   node gate.mjs status   <dir>
//   node gate.mjs verify   <dir> --track live|prompt [--exception "<reason>"] [--report out.json] [--retries 2]
//
// Exit codes: 0 pass, 1 checks failed, 2 usage or refused (e.g. a fourth round nobody approved).
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { appendFile, mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { appCheck } from "./gate/app-check.mjs";
import { browserChecks, originality } from "./gate/browser-checks.mjs";
import { launch, servePackage } from "./gate/browser.mjs";
import { finishChecks } from "./gate/finish-checks.mjs";
import { fingerprint } from "./gate/fingerprint.mjs";
import { sourceDomain, sourceUrl, staticChecks } from "./gate/static-checks.mjs";
import { usabilityChecks } from "./gate/usability-checks.mjs";
import { approveRound, currentRound, emptyVerdict, finalize, GateError, readVerdict, REVIEW_ITEMS, REVIEW_MIN_ITEM, REVIEW_MIN_TOTAL, reviewErrors, roundStatus, skippedChecks, skippedNote, verifyVerdict, writeVerdict } from "./gate/verdict.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const run = promisify(execFile);
const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");
const now = () => new Date().toISOString();

const argv = process.argv.slice(2);
const dashdash = argv.indexOf("--");
const own = dashdash < 0 ? argv : argv.slice(0, dashdash);
const passthrough = dashdash < 0 ? [] : argv.slice(dashdash + 1);
const VALUE_OPTIONS = new Set(["--track", "--retries", "--contrast", "--out", "--exception", "--report", "--json", "--by", "--reason"]);
const [command, dirArg, extraArg] = own.filter((a, i) => !a.startsWith("--") && !VALUE_OPTIONS.has(own[i - 1]));
const flag = (name) => own.includes(`--${name}`);
const option = (name) => { const i = own.indexOf(`--${name}`); return i < 0 ? undefined : own[i + 1]; };

async function i18nCheck(dir) {
  const meta = JSON.parse(await readFile(path.join(dir, "meta.json"), "utf8"));
  const served = await servePackage(dir);
  try {
    const out = await run(process.execPath, [path.join(HERE, "i18n-check.mjs"), served.url, "--allow", (meta.i18nAllow ?? []).join(",")], { maxBuffer: 1 << 24 })
      .then((r) => ({ ok: true, text: r.stdout }), (e) => ({ ok: false, text: e.stdout || e.message }));
    const details = out.ok ? [] : out.text.split("\n").filter((l) => l.trim() && !l.startsWith("✓"));
    return { id: 8, name: "i18n", pass: out.ok, details: details.slice(0, 40), metrics: { allow: meta.i18nAllow ?? [] } };
  } finally {
    await served.close();
  }
}

const NETWORK_CHECKS = new Set(["console", "images"]);

async function selfTest(dir, { ci, retries = 0, track }) {
  const readme = await readFile(path.join(dir, "README.md"), "utf8").catch(() => "");
  const domain = sourceDomain(readme);
  const fixed = await staticChecks(dir);
  let browser;
  for (let attempt = 0; ; attempt++) {
    browser = await browserChecks(dir, { domain, measure: !ci });
    const failed = browser.filter((c) => !c.pass);
    if (!failed.length || attempt >= retries || !failed.every((c) => NETWORK_CHECKS.has(c.name))) break;
    console.log(`外部资源加载失败,重试第 ${attempt + 1} 次`);
  }
  const checks = [...fixed, ...browser, await i18nCheck(dir), await appCheck(dir), ...(await usabilityChecks(dir)), ...(await finishChecks(dir))];
  if (!ci && track === "live") {
    const url = sourceUrl(readme);
    checks.push(url ? await originality(dir, url) : { id: 12, name: "originality", pass: false, details: ["live 线要比对原站:README 的来源行里没有可打开的网址"] });
  }
  checks.sort((a, b) => a.id - b.id);
  return { at: now(), ci: Boolean(ci), pass: checks.every((c) => c.pass), checks };
}

const grade = (c) => (!c.pass ? "FAIL" : c.skip ? "SKIP" : c.warn ? "WARN" : "PASS");

function printChecks(selfTestResult) {
  for (const c of selfTestResult.checks) {
    console.log(`${grade(c)}  ${String(c.id).padStart(2)} ${c.name}${c.metrics ? `  ${JSON.stringify(c.metrics)}` : ""}`);
    for (const d of c.details) console.log(`        ${d}`);
  }
  for (const c of selfTestResult.checks) if (c.skip && c.warn) for (const d of c.details) console.log(`\n${c.id} ${c.name} ${d}\n`);
  const note = skippedNote(selfTestResult);
  console.log(!selfTestResult.pass ? `自动测试:不通过${note}` : note ? `自动测试:跑了的都通过${note}` : "自动测试:全部通过");
}

async function record(dir, mutate, track) {
  const v = (await readVerdict(dir)) ?? (track ? emptyVerdict(track) : null);
  if (!v) throw new GateError("还没有 verdict.json:先跑 selftest --record --track live|prompt");
  if (track && v.track !== track) throw new GateError(`verdict.json 的 track 是 ${v.track},这次给的是 ${track}`);
  const fp = await fingerprint(dir);
  const round = currentRound(v, fp);
  await mutate(round, v);
  finalize(v);
  await writeVerdict(dir, v);
  const st = roundStatus(round, v.track);
  console.log(`第 ${round.round} 轮:${st.pass ? "通过" : st.complete ? "没通过" : `还差 ${st.missing.join("、")}`}${skippedNote(round.selfTest)};结论 ${v.result}`);
  return v;
}

async function shots(dir, out) {
  if (!out || path.resolve(out).startsWith(path.resolve(dir))) throw new GateError("--out 要给模板目录以外的文件夹(截图不能进模板包)");
  await mkdir(out, { recursive: true });
  const served = await servePackage(dir);
  const browser = await launch();
  const files = {};
  try {
    for (const [width, height] of [[1440, 900], [390, 844]]) {
      const page = await browser.newPage({ viewport: { width, height } });
      await page.goto(served.url, { waitUntil: "load", timeout: 60_000 });
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.7) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
        scrollTo(0, 0);
      });
      await page.waitForTimeout(1500);
      const shot = async (name, opts) => { const file = path.join(out, `${name}-${width}.png`); await page.screenshot({ path: file, ...opts }); files[path.basename(file)] = sha256(await readFile(file)); };
      await shot("first", {});
      await shot("full", { fullPage: true });
      const dense = await page.evaluate(() => {
        const blocks = [...document.querySelectorAll("section, main > *, body > *")].filter((el) => { const r = el.getBoundingClientRect(); return r.height >= 200 && r.height <= 2400; });
        const best = blocks.sort((a, b) => b.querySelectorAll("*").length - a.querySelectorAll("*").length)[0];
        if (!best) return null;
        const r = best.getBoundingClientRect();
        return { x: 0, y: r.top + scrollY, width: innerWidth, height: r.height };
      });
      if (dense) await shot("dense", { fullPage: true, clip: dense });
      await page.evaluate(() => document.querySelector('[data-lang="zh"]')?.click());
      await page.waitForTimeout(600);
      await shot("zh-full", { fullPage: true });
      await page.close();
    }
  } finally {
    await browser.close();
    await served.close();
  }
  return files;
}

function summary(r) {
  const cell = (s) => s.replace(/\|/g, "/").replace(/\n/g, " ");
  return [
    `## 质量关卡${r.pass ? "通过" : "不通过"}${skippedNote(r.selfTest)}:${r.dir}`,
    "",
    ...r.selfTest.checks.filter((c) => c.skip && c.warn).flatMap((c) => [`> **${c.id} ${c.name}** ${cell(c.details.join("; "))}`, ""]),
    `- 来源线:${r.track}`,
    `- 破例:${r.exception ?? "无"}`,
    `- 加的轮次:${r.approvals.map((a) => `第 ${a.round} 轮,${cell(a.by)} 批准:${cell(a.reason)}`).join("; ") || "无"}`,
    `- 中英文 --allow 名单:${(r.selfTest.checks.find((c) => c.name === "i18n")?.metrics?.allow ?? []).join(", ") || "空"}`,
    "",
    "| 项 | 结果 |",
    "|---|---|",
    ...r.selfTest.checks.map((c) => `| ${c.id} ${c.name} | ${c.details.length ? `${grade(c)} ${cell(c.details.slice(0, 3).join("; "))}` : grade(c)} |`),
    "",
    ...r.errors.map((e) => `- ✗ ${cell(e)}`),
    "",
  ].join("\n");
}

async function main() {
  if (!command || !dirArg) throw new GateError("用法见 gate.mjs 文件头");
  const dir = path.resolve(dirArg);
  const track = option("track");

  if (command === "selftest") {
    const v = await readVerdict(dir);
    const result = await selfTest(dir, { ci: flag("ci"), retries: Number(option("retries") ?? 0), track: track ?? v?.track });
    printChecks(result);
    if (option("json")) await writeFile(option("json"), JSON.stringify(result, null, 2));
    if (flag("record")) await record(dir, (round) => { round.selfTest = result; }, track);
    return result.pass ? 0 : 1;
  }

  if (command === "compare") {
    const json = path.join(await mkdtemp(path.join(os.tmpdir(), "gate-compare-")), "compare.json");
    const contrastFile = option("contrast");
    const args = [path.join(HERE, "compare.js"), ...passthrough, "--json", json, ...(contrastFile ? ["--contrast", path.resolve(contrastFile)] : [])];
    const out = await run(process.execPath, args, { maxBuffer: 1 << 24 }).then((r) => r.stdout, (e) => e.stdout);
    console.log(out);
    const c = JSON.parse(await readFile(json, "utf8"));
    const adjustments = contrastFile ? JSON.parse(await readFile(contrastFile, "utf8")) : [];
    await record(dir, (round) => {
      round.compare = { at: now(), score: c.score, pass: c.pass, mode: c.mode, reasons: c.reasons, warns: c.warns, excused: c.excused, contrastAdjustments: adjustments, notCompared: c.notCompared };
    });
    return c.pass ? 0 : 1;
  }

  if (command === "shots") {
    const files = await shots(dir, option("out"));
    await record(dir, (round) => { round.shots = { at: now(), files }; });
    console.log(`截图 ${Object.keys(files).length} 张,在 ${option("out")}。只把这个文件夹和 references/review-rubric.md 交给评审`);
    return 0;
  }

  if (command === "review") {
    if (!extraArg) throw new GateError("用法:gate.mjs review <dir> <review.json>");
    const review = JSON.parse(await readFile(path.resolve(extraArg), "utf8"));
    const { errors, total } = reviewErrors(review);
    let pass = false;
    await record(dir, (round) => {
      if (!round.shots) throw new GateError("这一轮还没截图:文件改过之后要先重新跑 shots,再评审");
      for (const item of REVIEW_ITEMS) for (const d of review.scores?.[item]?.deductions ?? []) {
        if (!(d.shot in round.shots.files)) errors.push(`${item} 的扣分依据引用了不在这一轮截图里的 ${d.shot}`);
      }
      if (errors.length) throw new GateError(`评审结果格式不对,没有记录:\n${errors.join("\n")}`);
      const min = Math.min(...REVIEW_ITEMS.map((i) => review.scores[i].score));
      pass = total >= REVIEW_MIN_TOTAL && min >= REVIEW_MIN_ITEM;
      round.review = { at: now(), reviewer: review.reviewer ?? "unknown", scores: review.scores, total, min, pass };
    });
    console.log(`评审 ${total} / 25,最低一项 ${Math.min(...REVIEW_ITEMS.map((i) => review.scores[i].score))}:${pass ? "通过" : "不通过"}`);
    return pass ? 0 : 1;
  }

  if (command === "approve") {
    const v = await readVerdict(dir);
    if (!v) throw new GateError("还没有 verdict.json,没有可以加的轮次");
    const given = (name) => (option(name)?.startsWith("--") ? undefined : option(name));
    const a = approveRound(v, { by: given("by"), reason: given("reason") });
    await writeVerdict(dir, v);
    console.log(`已加第 ${a.round} 轮(只这一轮),${a.by} 批准:${a.reason}`);
    return 0;
  }

  if (command === "status") {
    const v = await readVerdict(dir);
    console.log(JSON.stringify(v ? { track: v.track, result: v.result, approvals: v.approvals, rounds: v.rounds.map((r) => ({ round: r.round, ...roundStatus(r, v.track), skipped: skippedChecks(r.selfTest) })) } : null, null, 2));
    return v?.result === "pass" ? 0 : 1;
  }

  if (command === "verify") {
    const exception = option("exception")?.trim() || undefined;
    const fp = await fingerprint(dir);
    const result = await selfTest(dir, { ci: true, retries: Number(option("retries") ?? 2), track });
    printChecks(result);
    const v = await readVerdict(dir);
    const errors = verifyVerdict({ v, fp, track, exception });
    if (!result.pass) errors.unshift("自动测试没通过(上面的 FAIL 项)");
    if (exception && !(await readFile(path.join(dir, "README.md"), "utf8").catch(() => "")).includes(exception)) {
      errors.push("破例原因要原样写进模板的 README.md(「严格分 N,用户同意例外」那一行),README 里没找到");
    }
    const report = { dir: path.basename(dir), digest: fp.digest, files: fp.files, track, exception: exception ?? null, approvals: v?.approvals ?? [], selfTest: result, errors, pass: errors.length === 0 };
    if (option("report")) await writeFile(option("report"), JSON.stringify(report, null, 2));
    if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, summary(report));
    for (const e of errors) console.log(`✗ ${e}`);
    console.log(report.pass ? `质量关卡:通过(${track}${exception ? `,破例:${exception}` : ""})${skippedNote(result)}` : "质量关卡:不通过,不上传");
    return report.pass ? 0 : 1;
  }

  throw new GateError(`不认识的命令 ${command}`);
}

main().then((code) => process.exit(code), (err) => {
  console.error(err instanceof GateError ? `✗ ${err.message}` : err);
  process.exit(2);
});
