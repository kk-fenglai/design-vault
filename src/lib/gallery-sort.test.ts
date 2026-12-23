import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { DEFAULT_SORT, parseSort, SORTERS, withParam } from "./gallery-sort.ts";

test("the sort in the address is used, anything else is the default", () => {
  assert.equal(parseSort("popular"), "popular");
  assert.equal(parseSort("recent"), "recent");
  for (const bad of [null, "", "newest", "toString", "Popular"]) assert.equal(parseSort(bad), DEFAULT_SORT);
});

test("changing the sort keeps the category and other parameters", () => {
  const url = withParam("https://x.test/sites?cat=%E9%A4%90%E9%A5%AE&lang=zh#top", "sort", "popular");
  assert.deepEqual(Object.fromEntries(url.searchParams), { cat: "餐饮", lang: "zh", sort: "popular" });
  assert.equal(url.hash, "#top");
  assert.equal(withParam(url.href, "sort", null).searchParams.has("sort"), false);
  assert.equal(withParam(url.href, "cat", null).searchParams.get("sort"), "popular");
});

test("each sort puts the right template first", () => {
  const items = [
    { id: "featured", featured: true, views: 1, createdAt: "2026-01-01" },
    { id: "popular", featured: false, views: 9, createdAt: "2026-01-02" },
    { id: "recent", featured: false, views: 0, createdAt: "2026-01-03" },
  ];
  for (const sort of ["featured", "popular", "recent"] as const) assert.equal([...items].sort(SORTERS[sort])[0].id, sort);
});

test("the gallery passes null to replaceState, otherwise useSearchParams does not update", () => {
  const source = readFileSync(new URL("../components/gallery.tsx", import.meta.url), "utf8");
  const calls = source.match(/replaceState\([^,]*,/g) ?? [];
  assert.ok(calls.length > 0);
  for (const call of calls) assert.equal(call, "replaceState(null,");
});
