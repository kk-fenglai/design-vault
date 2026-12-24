#!/usr/bin/env node
// 做模板前先跑:这份 skill 和设计提示词规范,是不是和 origin/main 完全一样。只读,不更新任何文件。
//   node check-latest.mjs
// 退出码:0 一样;1 不一样;2 没法确认(取不到 origin/main、找不到仓库)。只用 Node 和 git,不用先 npm ci。
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, realpathSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SKILL = ".claude/skills/site-to-template";
const SPEC = "docs/design-prompt-spec.md";
const MAIN = "refs/remotes/origin/main";

const gitIn = (cwd) => (args, input) => execFileSync("git", args, {
  cwd, input, encoding: "utf8", timeout: 60_000, maxBuffer: 64 * 1024 * 1024, env: { ...process.env, GIT_TERMINAL_PROMPT: "0" }, stdio: ["pipe", "pipe", "pipe"],
}).trimEnd();

function filesOnDisk(root) {
  const files = existsSync(path.join(root, SPEC)) ? [SPEC] : [];
  const walk = (dir) => {
    for (const entry of readdirSync(path.join(root, dir), { withFileTypes: true })) {
      if (entry.name === "node_modules") continue;
      const name = `${dir}/${entry.name}`;
      if (entry.isDirectory()) walk(name);
      else files.push(name);
    }
  };
  walk(SKILL);
  return files;
}

function compare() {
  // The owner's personal skill folder is a link; the repository is where the real file lives.
  const here = path.dirname(realpathSync(fileURLToPath(import.meta.url)));
  const root = gitIn(here)(["rev-parse", "--show-toplevel"]);
  const git = gitIn(root);
  git(["fetch", "--quiet", "--no-tags", "origin", `+refs/heads/main:${MAIN}`]);

  const latest = new Map(git(["ls-tree", "-r", "-z", MAIN, "--", SKILL, SPEC]).split("\0").filter(Boolean).map((line) => {
    const [info, name] = line.split("\t");
    return [name, info.split(" ")[2]];
  }));
  if (!latest.has(SPEC) || !latest.has(`${SKILL}/SKILL.md`)) throw new Error(`origin/main 里没有 ${SKILL} 或 ${SPEC},这可能不是 design-vault 仓库:${root}`);
  const names = filesOnDisk(root);
  const hashes = git(["hash-object", "--stdin-paths"], `${names.join("\n")}\n`).split("\n");
  const local = new Map(names.map((name, i) => [name, hashes[i]]));

  const differences = [
    ...[...latest].filter(([name, hash]) => local.has(name) && local.get(name) !== hash).map(([name]) => `内容不同  ${name}`),
    ...[...latest.keys()].filter((name) => !local.has(name)).map((name) => `本地没有  ${name}`),
    ...names.filter((name) => !latest.has(name)).map((name) => `本地多出  ${name}`),
  ];
  return { root, differences, behind: Number(git(["rev-list", "--count", `HEAD..${MAIN}`])) };
}

try {
  const { root, differences, behind } = compare();
  if (!differences.length) {
    console.log(`说明是最新的,和 origin/main 一样:${root}`);
  } else {
    console.log([
      `说明和 origin/main 不一样,先不要做模板。仓库:${root},落后 ${behind} 个提交。不同的文件 ${differences.length} 个:`,
      ...differences.map((line) => `  ${line}`),
      "更新的命令(不能快进,或者有本地改动时停下,不要用 reset):",
      `  git -C "${root}" fetch origin`,
      `  git -C "${root}" merge --ff-only origin/main`,
    ].join("\n"));
    process.exitCode = 1;
  }
} catch (err) {
  console.log(`没法确认说明是不是最新的,先不要做模板。原因:${String(err.stderr || err.message).trim()}`);
  process.exitCode = 2;
}
