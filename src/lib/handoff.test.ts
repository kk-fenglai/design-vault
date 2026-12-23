import assert from "node:assert/strict";
import test from "node:test";
import { handoffNotes, handoffUrl, TARGETS } from "./handoff.ts";
import { type Locale, messages } from "./i18n.ts";
import type { Target } from "./tool-names.ts";
import type { VaultItem } from "./types.ts";

const targets = Object.keys(TARGETS) as Target[];
const locales: Locale[] = ["zh", "en"];

const item = (prompt: string) =>
  ({
    id: "abc123def456", title: "Cafe", description: "", scope: "site", category: "餐饮", tags: [], kind: "html",
    status: "published", featured: false, views: 0, createdAt: "2026-12-01T00:00:00.000Z", prompt,
  }) as VaultItem;

test("every target explains what to do next and which account it needs, in both languages", () => {
  for (const target of targets) {
    for (const prefilled of [true, false]) {
      const [zh, en] = locales.map((locale) => handoffNotes(target, prefilled, locale));
      for (const key of ["next", "account"] as const) {
        assert.match(zh[key], /[\u4e00-\u9fff]/, `${target} ${key} zh`);
        assert.ok(en[key].length > 0, `${target} ${key} en`);
        assert.doesNotMatch(en[key], /[\u4e00-\u9fff]/, `${target} ${key} en`);
      }
    }
  }
});

test("whenever the content is not filled in, the note tells the user to paste", () => {
  for (const target of targets) {
    assert.match(handoffNotes(target, false, "zh").next, /粘贴/);
    assert.match(handoffNotes(target, false, "en").next, /paste/i);
  }
});

test("a full-size package opens the tool's home page and still returns the text to copy", () => {
  for (const target of targets) {
    const out = handoffUrl(item("x".repeat(70_000)), target, "en");
    assert.equal(out.prefilled, false);
    assert.equal(out.url, TARGETS[target].home);
    assert.ok(out.text.length > 70_000);
  }
});

test("a short package is pre-filled in Grok Build through its official link", () => {
  const out = handoffUrl(item("short"), "cursor", "en");
  assert.equal(out.prefilled, true);
  assert.equal(new URL(out.url).searchParams.get("text"), out.text);
});

test("the go-live steps match in both languages and name the same publishing route", () => {
  for (const key of ["goLiveDirect", "goLiveBuild", "goLivePublish", "goLiveHelp", "goLiveHelpHtml"] as const) {
    assert.equal(messages.zh.about[key].length, messages.en.about[key].length, key);
  }
  for (const locale of locales) {
    const a = messages[locale].about;
    const steps = [...a.goLiveBuild, ...a.goLivePublish].join("\n");
    for (const fact of ["Claude", "index.html", "app.netlify.com/drop", "Make public", "Production deploys", "Domain management"]) {
      assert.ok(steps.includes(fact), `${locale}: ${fact}`);
    }
  }
});
