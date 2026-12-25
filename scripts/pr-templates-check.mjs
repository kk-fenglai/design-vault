// 「Template checks」工作流第二步:查这一路的模板。规则在 gate/finish-checks.mjs,是否不通过由 live-scan-report.mjs 判断,这里不另写。
//   node pr-templates-check.mjs <第几路> <目标分支的文件夹> <结果目录>
import { spawnSync } from "node:child_process";
import { appendFile, mkdir, readFile, symlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { selfCheck } from "./live-scan-check.mjs";
import { clean, NOTES, parse, problemOf, PROBLEMS, UNFINISHED } from "./live-scan-report.mjs";
import { moveLines } from "./pr-templates-moves.mjs";
import { changedTemplates, laneOf } from "./pr-templates-plan.mjs";

const here = (file) => fileURLToPath(new URL(file, import.meta.url));
const SCANNER = here("../.claude/skills/site-to-template/scripts/quality-scan.mjs");
const SHOTS = here("./pr-templates-shots.mjs");
/** 5 个宽度,每个最多 120 秒(quality-scan 的默认值),另留 1 分钟开关浏览器 */
const SCAN_MS = 11 * 60_000;
/** 3D 模板没有显卡很慢,Melli 改前改后两份在 GitHub 上要 5 分多钟 */
const SHOTS_MS = 15 * 60_000;
const SHOWN = 8;

const node = (args, timeout) => spawnSync(process.execPath, args, { stdio: "inherit", timeout }).status;

/** 只有写明是提醒的才放过,没见过的类型算不通过 */
const passes = (type) => PROBLEMS.get(type)?.blocks === false || type === "zh-not-checked";
const labelOf = (type) => PROBLEMS.get(type)?.label ?? UNFINISHED.get(type) ?? NOTES.get(type) ?? type;
const oneLine = (text) => String(text ?? "").replace(/[\s|`<>]+/g, " ").trim();

const amountOf = (f) => ({ "label-wrap": `${f.amount} 行`, "allow-lost": `找到 ${f.amount} 个`, "allow-unused": "", "allow-near": "" })[f.type] ?? `${f.amount}px`;

/** 原始结果里每条问题的原话,按类型分组 */
function examples(raw) {
  const found = new Map();
  const add = (type, line) => found.set(type, [...(found.get(type) ?? []), line]);
  for (const row of raw.split("\n").filter(Boolean).map(parse)) {
    if (row.error) add(/^超时/.test(row.error) ? "timeout" : "error", `${row.width} ${oneLine(row.error)}`);
    for (const f of row.findings ?? []) add(problemOf(f), `${f.width}${f.lang === "zh" ? " 中文" : ""}「${oneLine(f.text)}」${amountOf(f)}${f.allowed ? `(${oneLine(f.allowed)})` : ""}`);
    for (const f of row.placeholders ?? []) add(f.kind, `「${oneLine(f.text)}」`);
    for (const f of row.styles ?? []) add(f.kind, `App.tsx 第 ${f.line} 行「${oneLine(f.text)}」`);
    if (row.weight) add("page-weight", `${(row.weight.total / 1024 / 1024).toFixed(1)} MB`);
  }
  return found;
}

export function judge(name, raw, shotsOk, sparse, moves) {
  const lines = clean(name, raw);
  const said = examples(raw);
  const types = [...new Set(lines.map((l) => l.type))];
  const describe = (type) => {
    const all = said.get(type) ?? lines.filter((l) => l.type === type && l.width).map((l) => String(l.width));
    return `${labelOf(type)}${all.length ? ":" : ""}${all.slice(0, SHOWN).join(",")}${all.length > SHOWN ? `,共 ${all.length} 处,全部在附件的 result.ndjson 里` : ""}`;
  };
  return {
    name,
    failed: [...types.filter((t) => !passes(t)).map(describe), ...(shotsOk ? [] : ["整页截图没截全,原因在日志里"])],
    reminders: types.filter(passes).map(describe),
    notes: [...(sparse.length ? [`隔着截的整页截图,中间有没截到的地方:${sparse.join(",")}`] : []), ...moveLines(moves).map(oneLine)],
  };
}

export const toMarkdown = (results) => results.map(({ name, failed, reminders, notes }) => [
  `### ${failed.length ? "❌" : "✅"} ${name}`,
  "",
  ...failed.map((l) => `- **不通过** ${l}`),
  ...reminders.map((l) => `- 提醒 ${l}`),
  ...notes.map((l) => `- 说明 ${l}`),
  ...(failed.length || reminders.length ? [] : ["- 没有问题"]),
  "",
].join("\n")).join("\n");

export async function run({ names, inbox, baseInbox, out, work, log, env = {}, runNode = node }) {
  if (!names.length) {
    log("::error::这一路没有分到模板,没有检查任何东西");
    return 1;
  }
  const selfScan = (args) => runNode([SCANNER, ...args], 180_000);
  if (!(await selfCheck(work, selfScan)) || runNode([SHOTS, "--fonts"], 120_000) !== 0) {
    log("::error::自检没有通过:浏览器打不开自带的测试页面,或者中文字体没用上,原因见上面。没有打开任何模板");
    return 1;
  }
  const results = [];
  for (const name of names) {
    const started = Date.now();
    // 每个模板单独一个目录、一个进程:quality-scan 按名字片段挑模板会多扫,一个模板崩溃也不能连累别的
    const only = path.join(work, "one", name);
    await mkdir(only, { recursive: true });
    await symlink(path.join(inbox, name), path.join(only, name));
    const result = path.join(out, name);
    await mkdir(result, { recursive: true });
    const raw = path.join(result, "result.ndjson");
    runNode([SCANNER, only, "--out", raw, "--shots", path.join(result, "problems")], SCAN_MS);
    const scanned = Date.now();
    const shotsOk = runNode([SHOTS, path.join(baseInbox, name), path.join(inbox, name), result], SHOTS_MS) === 0;
    log(`${name}:检查 ${Math.round((scanned - started) / 1000)} 秒,截图 ${Math.round((Date.now() - scanned) / 1000)} 秒`);
    const sparse = JSON.parse(await readFile(path.join(result, "sparse.json"), "utf8").catch(() => "[]"));
    const moves = await readFile(path.join(result, "moves.json"), "utf8").then(JSON.parse).catch(() => null);
    results.push(judge(name, await readFile(raw, "utf8").catch(() => ""), shotsOk, sparse, moves));
  }
  const text = toMarkdown(results);
  await writeFile(path.join(out, "report.md"), text);
  if (env.GITHUB_STEP_SUMMARY) await appendFile(env.GITHUB_STEP_SUMMARY, text);
  log(text);
  const failed = results.filter((r) => r.failed.length).map((r) => r.name);
  if (failed.length) log(`::error::不通过:${failed.join(" ")}`);
  return failed.length ? 1 : 0;
}

if (import.meta.main !== false) {
  const [lane, base, out] = process.argv.slice(2);
  process.exitCode = await run({
    names: laneOf(changedTemplates().scan, Number(lane)),
    inbox: path.resolve("template-inbox"),
    baseInbox: path.resolve(base, "template-inbox"),
    out: path.resolve(out),
    work: `${path.resolve(out)}-work`,
    log: console.log,
    env: process.env,
  });
}
