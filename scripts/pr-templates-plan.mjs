// 「Template checks」工作流第一步:这个 PR 改了哪些模板,分几路查。
//   node pr-templates-plan.mjs        在 PR 的合并提交上运行(HEAD^1 是目标分支,HEAD^2 是 PR 分支)
import { execFileSync } from "node:child_process";
import { appendFileSync, statSync } from "node:fs";
import path from "node:path";

export const MAX_TEMPLATES = 20;
export const PER_LANE = 5;
const INBOX = "template-inbox/";

/** @param diff `git diff --name-only -z` 的输出 */
export function sortChanges(diff, exists) {
  const files = diff.split("\0").filter((f) => f.startsWith(INBOX)).map((f) => f.slice(INBOX.length));
  const names = [...new Set(files.filter((f) => f.includes("/")).map((f) => f.slice(0, f.indexOf("/"))))].sort();
  const isTemplate = (name) => !/^[._]/.test(name);
  return {
    scan: names.filter((n) => isTemplate(n) && exists(n)),
    deleted: names.filter((n) => isTemplate(n) && !exists(n)),
    other: [...names.filter((n) => !isTemplate(n)).map((n) => `${n}/`), ...files.filter((f) => !f.includes("/"))],
  };
}

export function changedTemplates(cwd = process.cwd()) {
  const git = (...args) => execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  git("rev-parse", "--verify", "--quiet", "HEAD^2");
  const diff = git("diff", "--name-only", "-z", "--no-renames", "HEAD^1", "HEAD", "--", INBOX);
  return sortChanges(diff, (name) => statSync(path.join(cwd, INBOX, name), { throwIfNoEntry: false })?.isDirectory() ?? false);
}

export const laneOf = (names, lane) => names.slice((lane - 1) * PER_LANE, lane * PER_LANE);

export function plan({ scan, deleted, other }, log) {
  if (deleted.length) log(`删掉的模板,不查:${deleted.map((n) => JSON.stringify(n)).join(" ")}`);
  if (other.length) log(`不是模板,不查:${other.map((n) => JSON.stringify(n)).join(" ")}`);
  // 名字会用作文件名和附件里的路径
  const odd = scan.filter((n) => !/^[A-Za-z0-9][\w.-]*$/.test(n));
  if (odd.length) throw new Error(`模板目录名只能用英文字母、数字、点、横线、下划线:${odd.map((n) => JSON.stringify(n)).join(" ")}。没有检查任何模板`);
  if (scan.length > MAX_TEMPLATES) throw new Error(`这个 PR 改了 ${scan.length} 个模板,一次最多查 ${MAX_TEMPLATES} 个,请分成几个 PR。没有检查任何模板`);
  log(scan.length ? `要查 ${scan.length} 个模板:${scan.join(" ")}` : "没有要查的模板");
  return Array.from({ length: Math.ceil(scan.length / PER_LANE) }, (_, i) => i + 1);
}

if (import.meta.main !== false) {
  try {
    const lanes = plan(changedTemplates(), console.log);
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `lanes=${JSON.stringify(lanes)}\n`);
  } catch (err) {
    console.log(`::error::${err.message}`);
    process.exitCode = 1;
  }
}
