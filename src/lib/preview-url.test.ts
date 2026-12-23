import assert from "node:assert/strict";
import { test } from "node:test";
import { previewPageUrl } from "./types.ts";

const page = "/files/abc/index-1.html";

test("the Chinese site opens the template page in Chinese", () => {
  assert.equal(previewPageUrl(page, "zh"), `${page}?lang=zh`);
  assert.equal(previewPageUrl(page, "zh", 42), `${page}?v=42&lang=zh`);
});

test("the English site keeps the plain address", () => {
  assert.equal(previewPageUrl(page, "en"), page);
  assert.equal(previewPageUrl(page, "en", 42), `${page}?v=42`);
});
