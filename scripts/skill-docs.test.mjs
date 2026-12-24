// 做模板的 AI 照抄样例,所以 abstract-rules.md 里的样例要和同一文件的字体映射表一致
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const file = new URL("../.claude/skills/site-to-template/references/abstract-rules.md", import.meta.url);

test("样例里的字体替换和映射表一致,googleUrl 加载的是同一款字体", async () => {
  const text = await readFile(file, "utf8");
  const table = text.split("## 字体映射表")[1].split("\n## ")[0];
  const rows = [...table.matchAll(/^\| (.+?) \| (.+?) \|/gm)].map(([, from, to]) => ({ from: from.split("、"), to }));
  const samples = [...text.matchAll(/"original": "([^"]+)", "replacement": "([^"]+)"(?:, "googleUrl": "([^"]+)")?/g)];
  assert.ok(samples.length > 0, "没找到字体样例");
  for (const [, original, replacement, url] of samples) {
    const row = rows.find((r) => r.from.includes(original));
    assert.ok(row, `映射表里没有 ${original}`);
    assert.ok(row.to.includes(replacement), `样例把 ${original} 换成 ${replacement},映射表写的是 ${row.to}`);
    if (url) assert.equal(new URL(url).searchParams.get("family").split(":")[0], replacement);
  }
});
