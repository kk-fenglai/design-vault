// 旧模板的放行名单只能变短。真的还有问题由 site-to-template 的 static.test.mjs 查,那里有 CSS 解析器。
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { KNOWN_CSS_TEXT } from "../.claude/skills/site-to-template/scripts/gate/copied-css-known.mjs";

test("放行名单只能变短:不超过 17 个,目录都在,日期都早于 20261224", () => {
  assert.ok(KNOWN_CSS_TEXT.length <= 17, `现在 ${KNOWN_CSS_TEXT.length} 个`);
  assert.equal(new Set(KNOWN_CSS_TEXT).size, KNOWN_CSS_TEXT.length, "有重复");
  assert.deepEqual(KNOWN_CSS_TEXT.filter((name) => !existsSync(new URL(`../template-inbox/${name}/App.tsx`, import.meta.url))), [], "目录不在了,从名单删掉");
  assert.deepEqual(KNOWN_CSS_TEXT.filter((name) => !(Number(name.match(/-(\d{8})$/)?.[1]) < 20261224)), [], "新模板不能放行");
});
