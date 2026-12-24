import { after, test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, renameSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT = fileURLToPath(new URL("../check-latest.mjs", import.meta.url));
const SKILL = ".claude/skills/site-to-template";
const base = mkdtempSync(path.join(os.tmpdir(), "check-latest-"));
after(() => rmSync(base, { recursive: true, force: true }));

const git = (cwd, ...args) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", "-c", "commit.gpgsign=false", ...args], { cwd, encoding: "utf8", stdio: "pipe" });
const put = (dir, name, text) => {
  mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
  writeFileSync(path.join(dir, name), text);
};

/** A remote, a writer that pushes to it, and the local checkout, reached through a link like the owner's personal skill folder. */
function setup() {
  const dir = mkdtempSync(path.join(base, "t-"));
  const [remote, writer, local, link] = ["remote.git", "writer", "local", "link"].map((n) => path.join(dir, n));
  git(dir, "init", "-q", "--bare", "-b", "main", remote);
  git(dir, "init", "-q", "-b", "main", writer);
  put(writer, `${SKILL}/SKILL.md`, "rules 1\n");
  put(writer, `${SKILL}/references/中文 说明.md`, "a\n");
  put(writer, "docs/design-prompt-spec.md", "spec 1\n");
  put(writer, "src/x.ts", "1\n");
  put(writer, ".gitignore", "node_modules\n*.log\n");
  mkdirSync(path.join(writer, SKILL, "scripts"));
  copyFileSync(SCRIPT, path.join(writer, SKILL, "scripts/check-latest.mjs"));
  git(writer, "add", ".");
  git(writer, "commit", "-qm", "1");
  git(writer, "remote", "add", "origin", remote);
  git(writer, "push", "-q", "origin", "main");
  git(dir, "clone", "-q", remote, local);
  symlinkSync(path.join(local, SKILL), link);
  const push = (name, text) => { put(writer, name, text); git(writer, "add", "."); git(writer, "commit", "-qm", name); git(writer, "push", "-q", "origin", "main"); };
  const check = () => {
    const before = [git(local, "rev-parse", "HEAD"), git(local, "status", "--porcelain")];
    const r = spawnSync(process.execPath, [path.join(link, "scripts/check-latest.mjs")], { cwd: os.tmpdir(), encoding: "utf8" });
    assert.deepEqual([git(local, "rev-parse", "HEAD"), git(local, "status", "--porcelain")], before, "nothing is changed");
    return { code: r.status, text: r.stdout };
  };
  return { remote, local, push, check };
}

test("the same as origin/main: 0, node_modules and other folders do not count", () => {
  const { local, push, check } = setup();
  assert.equal(check().code, 0);
  put(local, `${SKILL}/scripts/node_modules/x/index.js`, "1");
  put(local, "src/x.ts", "changed\n");
  push("src/y.ts", "1\n");
  const { code, text } = check();
  assert.equal(code, 0, text);
});

test("behind: 1, with the files, the number of commits and the command", () => {
  const { local, push, check } = setup();
  push(`${SKILL}/SKILL.md`, "rules 2\n");
  push(`${SKILL}/references/new.md`, "new\n");
  push("docs/design-prompt-spec.md", "spec 2\n");
  const { code, text } = check();
  assert.equal(code, 1);
  for (const words of ["落后 3 个提交", `内容不同  ${SKILL}/SKILL.md`, "内容不同  docs/design-prompt-spec.md", `本地没有  ${SKILL}/references/new.md`, `git -C "${local}" merge --ff-only origin/main`]) assert.ok(text.includes(words), `${words}\n${text}`);
});

test("changed here: 1, whether committed or not, also when git is told to look away", () => {
  const { local, check } = setup();
  put(local, `${SKILL}/references/中文 说明.md`, "b\n");
  assert.match(check().text, /落后 0 个提交[\s\S]*内容不同 {2}\S*中文 说明\.md/);
  git(local, "update-index", "--assume-unchanged", `${SKILL}/references/中文 说明.md`);
  assert.equal(check().code, 1);
  git(local, "update-index", "--no-assume-unchanged", `${SKILL}/references/中文 说明.md`);
  git(local, "commit", "-qam", "local");
  assert.equal(check().code, 1);
  rmSync(path.join(local, "docs/design-prompt-spec.md"));
  assert.match(check().text, /本地没有 {2}docs\/design-prompt-spec\.md/);
});

test("extra files: 1, ignored ones too", () => {
  const { local, check } = setup();
  put(local, `${SKILL}/references/old.md`, "old\n");
  put(local, `${SKILL}/run.log`, "x\n");
  const { code, text } = check();
  assert.equal(code, 1);
  assert.match(text, /本地多出 {2}\S*old\.md/);
  assert.match(text, /本地多出 {2}\S*run\.log/);
});

test("origin/main cannot be fetched: 2, never taken as the same", () => {
  const { remote, local, check } = setup();
  assert.equal(check().code, 0);
  renameSync(remote, `${remote}.away`);
  const { code, text } = check();
  assert.equal(code, 2);
  assert.match(text, /没法确认/);
  git(local, "remote", "remove", "origin");
  assert.equal(check().code, 2);
});
