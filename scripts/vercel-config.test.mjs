// 只有 production 分支自动部署(docs/deploy-vercel.md「日常发布」)。读的是真的 vercel.json,不连网
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { posix } from "node:path";
import { test } from "node:test";

const setting = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8")).git?.deploymentEnabled ?? true;

/** Vercel 文档的规则:按 minimatch 匹配(Node 的 matchesGlob 用的就是它);没写到的分支会部署;匹配多条时有一条 true 就部署 */
function deploys(branch) {
  if (typeof setting === "boolean") return setting;
  const matched = Object.entries(setting).filter(([pattern]) => posix.matchesGlob(branch, pattern)).map(([, on]) => on);
  return matched.length === 0 || matched.includes(true);
}

test("推到 production 会自动部署", () => assert.equal(deploys("production"), true));

for (const branch of ["main", "feat/x", "a/b/c", "kk-fenglai/x", "daily-snapshot", "dependabot/npm_and_yarn/x", "production-2", "x/production"]) {
  test(`推到 ${branch} 不会部署`, () => assert.equal(deploys(branch), false));
}
