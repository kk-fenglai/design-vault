// 做模板的 AI 照抄样例,所以 abstract-rules.md 里的样例要和 taste.md 第 1 节的字体表一致
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const read = (name) => readFile(new URL(`../.claude/skills/site-to-template/references/${name}`, import.meta.url), "utf8");

test("样例里的字体替换和 taste.md 的字体表一致,googleUrl 加载的是同一款字体", async () => {
  const [rules, taste] = await Promise.all([read("abstract-rules.md"), read("taste.md")]);
  const section = taste.split("## 1. 英文字体")[1].split("\n## ")[0];
  const rows = [...section.matchAll(/^\| .+?\((.+?)\) \| \*\*(.+?)\*\* \|/gm)].map(([, from, to]) => ({ from: from.split("、"), to }));
  const samples = [...rules.matchAll(/"original": "([^"]+)", "replacement": "([^"]+)"(?:, "googleUrl": "([^"]+)")?/g)];
  assert.ok(samples.length > 0, "没找到字体样例");
  for (const [, original, replacement, url] of samples) {
    const row = rows.find((r) => r.from.includes(original));
    assert.ok(row, `taste.md 的字体表里没有 ${original}`);
    assert.equal(replacement, row.to, `样例把 ${original} 换成 ${replacement},taste.md 的首选是 ${row.to}`);
    if (url) assert.equal(new URL(url).searchParams.get("family").split(":")[0], replacement);
  }
});
