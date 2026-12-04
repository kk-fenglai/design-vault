import assert from "node:assert/strict";
import test from "node:test";
import { isVisible, itemForViewer } from "./item-access.ts";
import type { VaultItem } from "./types.ts";

const item = {
  id: "abc123def456", title: "T", description: "", scope: "section", category: "Hero 首屏", tags: [], kind: "html",
  status: "published", featured: false, views: 0, createdAt: "2026-11-22T00:00:00.000Z", prompt: "secret prompt", source: { code: "<div/>", lang: "html" },
} as VaultItem;

test("locked viewers get no prompt or source, only what exists", () => {
  const out = itemForViewer(item, false);
  assert.equal(out.locked, true);
  assert.equal("prompt" in out, false);
  assert.equal("source" in out, false);
  assert.deepEqual([out.locked && out.hasPrompt, out.locked && out.hasSource, out.locked && out.sourceLang], [true, true, "html"]);
});

test("unlocked viewers get the full item", () => {
  const out = itemForViewer(item, true);
  assert.equal(out.locked, false);
  assert.equal(!out.locked && out.prompt, "secret prompt");
});

test("drafts are visible to the admin only", () => {
  assert.equal(isVisible({ status: "draft" }, false), false);
  assert.equal(isVisible({ status: "draft" }, true), true);
  assert.equal(isVisible({ status: "published" }, false), true);
  assert.equal(isVisible(null, true), false);
});
