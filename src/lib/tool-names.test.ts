import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { handoffUrl, TARGETS } from "./handoff.ts";
import { type Locale, messages } from "./i18n.ts";
import { siteConfig } from "./site-config.ts";
import { type Target, toolList, toolName } from "./tool-names.ts";
import type { VaultItem } from "./types.ts";

const FULL: Record<Locale, string> = { zh: "Grok Build（原 Cursor）", en: "Grok Build (formerly Cursor)" };

test("tool names shown on the buttons", () => {
  const names = (locale: Locale) => (["claude", "cursor", "chatgpt", "deepseek"] as Target[]).map((t) => toolName(t, locale));
  assert.deepEqual(names("zh"), ["Claude", "Grok Build（原 Cursor）", "ChatGPT", "DeepSeek"]);
  assert.deepEqual(names("en"), ["Claude", "Grok Build (formerly Cursor)", "ChatGPT", "DeepSeek"]);
  assert.equal(toolList("zh"), "Claude、Grok Build（原 Cursor）、ChatGPT 或 DeepSeek");
  assert.equal(toolList("en"), "Claude, Grok Build (formerly Cursor), ChatGPT or DeepSeek");
});

test("the rename does not change where Grok Build opens", () => {
  const item = { id: "abc123def456", title: "Cafe", description: "", scope: "site", category: "餐饮", tags: [], prompt: "short" } as unknown as VaultItem;
  assert.ok(handoffUrl(item, "cursor", "en").url.startsWith("https://cursor.com/link/prompt?text="));
  assert.equal(TARGETS.cursor.home, "https://cursor.com");
});

/** 展开文案里的所有字符串;带参数的文案用占位参数调用 */
function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (typeof value === "function") return strings(value.length === 1 ? callWithOne(value) : value("a", "b", "c", "d"));
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

function callWithOne(fn: Function) {
  try {
    return fn("a");
  } catch {
    return fn(["a", "b"]);
  }
}

test("visitor copy never shows the old name on its own", () => {
  for (const locale of ["zh", "en"] as const) {
    const all = strings([messages[locale], siteConfig]);
    assert.ok(all.some((s) => s.includes(FULL[locale])));
    for (const s of all) {
      assert.doesNotMatch(s.replaceAll(FULL.zh, "").replaceAll(FULL.en, ""), /\bCursor\b/, s);
    }
  }
});

test("no other source file spells out the old name, except the SEO keywords", () => {
  const src = new URL("../", import.meta.url);
  const files = readdirSync(src, { recursive: true, encoding: "utf8" }).filter((f) => /\.tsx?$/.test(f) && !f.endsWith(".test.ts"));
  const hits = files.filter((f) => /\bCursor\b/.test(readFileSync(new URL(f, src), "utf8")));
  assert.deepEqual(hits.sort(), ["app/layout.tsx", "lib/tool-names.ts"]);
});

test("the FAQ and how-to steps say the note comes before the tool opens", () => {
  const copied = { zh: "复制", en: "copies" };
  const open = { zh: "点「打开」", en: 'click "Open"' };
  const paste = { zh: "粘贴", en: "paste" };
  for (const locale of ["zh", "en"] as const) {
    const t = messages[locale];
    const faq = t.faq.items.find((i) => i.q.includes(FULL[locale]));
    assert.ok(faq);
    for (const text of [faq.a, t.about.how[0], t.about.howFree[0], t.about.howHtml[1], t.about.howFreeHtml[1]]) {
      const at = text.indexOf(open[locale]);
      assert.ok(at > text.indexOf(copied[locale]) && text.indexOf(copied[locale]) >= 0, text);
      assert.ok(text.toLowerCase().indexOf(paste[locale], at) > at, text);
    }
  }
});
