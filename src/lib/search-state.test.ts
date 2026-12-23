import assert from "node:assert/strict";
import test, { mock } from "node:test";
import { hitToOpen, INITIAL_SEARCH, runSearch, type SearchAction, searchReducer, type SearchState, shownResult } from "./search-state.ts";
import type { SearchResult } from "./types.ts";

const result = (id: string): SearchResult => ({
  items: [{ id, title: id, category: "餐饮", scope: "site", kind: "html", tags: [] }],
  total: 1,
  suggestions: [],
});
const ENTER = { key: "Enter", isComposing: false, keyCode: 13 };
const run = (state: SearchState, ...actions: SearchAction[]) => actions.reduce(searchReducer, state);
const loaded = (state: SearchState, id: string) => run(state, { type: "loaded", request: state.request, result: result(id) });

test("Enter opens the first hit once the results for the typed words are in", () => {
  const ready = loaded(run(INITIAL_SEARCH, { type: "typed", text: "coffee" }), "cafe");
  assert.equal(hitToOpen(ready, "coffee ", ENTER)?.id, "cafe");
  assert.equal(hitToOpen(ready, "coffee", { ...ENTER, key: "a" }), undefined);
});

test("Enter opens nothing while the new words are still being searched", () => {
  assert.equal(hitToOpen(INITIAL_SEARCH, "", ENTER), undefined);
  const latest = loaded(INITIAL_SEARCH, "newest");
  assert.equal(hitToOpen(latest, "coffee", ENTER), undefined);
  const typing = run(latest, { type: "typed", text: "coffee" });
  assert.equal(typing.phase, "loading");
  assert.equal(shownResult(typing)?.items[0].id, "newest");
  assert.equal(hitToOpen(typing, "coffee", ENTER), undefined);
});

test("Enter opens nothing when no result fits exactly, before and after showing all", () => {
  const nearMiss: SearchResult = { ...result("pricing"), nearMiss: { section: "价格表", industry: "餐饮", lists: "both" } };
  const answer = (state: SearchState) => run(state, { type: "loaded", request: state.request, result: nearMiss });
  const ready = answer(run(INITIAL_SEARCH, { type: "typed", text: "咖啡店价格表" }));
  assert.equal(ready.phase, "ready");
  assert.equal(hitToOpen(ready, "咖啡店价格表", ENTER), undefined);
  const all = run(ready, { type: "showAll" });
  assert.equal(hitToOpen(all, "咖啡店价格表", ENTER), undefined);
  assert.equal(hitToOpen(answer(all), "咖啡店价格表", ENTER), undefined);
});

test("Enter that confirms an input-method word opens nothing", () => {
  const ready = loaded(run(INITIAL_SEARCH, { type: "typed", text: "saas" }), "x");
  assert.equal(hitToOpen(ready, "saas", { ...ENTER, isComposing: true }), undefined);
  assert.equal(hitToOpen(ready, "saas", { ...ENTER, keyCode: 229 }), undefined);
});

test("a slow answer or failure for earlier words changes nothing", () => {
  const first = run(INITIAL_SEARCH, { type: "typed", text: "官网" });
  const second = run(first, { type: "typed", text: "页脚" });
  assert.equal(run(second, { type: "loaded", request: first.request, result: result("old") }), second);
  const ready = loaded(second, "footer");
  assert.equal(run(ready, { type: "loaded", request: first.request, result: result("old") }), ready);
  assert.equal(run(ready, { type: "failed", request: first.request, reason: "offline" }), ready);
  // 改走又改回同一个词,第一次的回应也不算
  const again = run(second, { type: "typed", text: "官网" });
  assert.equal(run(again, { type: "loaded", request: first.request, result: result("old") }), again);
});

test("a failure shows no results and can be retried", () => {
  const typing = run(loaded(INITIAL_SEARCH, "newest"), { type: "typed", text: "coffee" });
  const failed = run(typing, { type: "failed", request: typing.request, reason: "server" });
  assert.equal(shownResult(failed), undefined);
  assert.equal(hitToOpen(failed, "coffee", ENTER), undefined);
  const retry = run(failed, { type: "retry" });
  assert.equal(retry.phase, "loading");
  assert.equal(retry.request.query, "coffee");
  assert.notEqual(retry.request, failed.request);
});

test("show all keeps the words; new words go back to the first few; a trailing space searches nothing new", () => {
  const ready = loaded(run(INITIAL_SEARCH, { type: "typed", text: "页脚" }), "footer");
  const all = run(ready, { type: "showAll" });
  assert.deepEqual(all.request, { query: "页脚", all: true });
  assert.equal(run(all, { type: "typed", text: "页脚 " }), all);
  assert.deepEqual(run(all, { type: "typed", text: "导航" }).request, { query: "导航", all: false });
});

test("runSearch tells results, server errors and a lost connection apart", async (t) => {
  t.after(() => mock.restoreAll());
  const request = { query: "a&b 页脚", all: true };
  const signal = new AbortController().signal;
  const fetched = mock.method(globalThis, "fetch", async () => Response.json(result("x")));
  assert.deepEqual(await runSearch(request, signal), { type: "loaded", request, result: result("x") });
  const url = new URL(String(fetched.mock.calls[0].arguments[0]), "http://x");
  assert.equal(url.searchParams.get("q"), "a&b 页脚");
  assert.equal(url.searchParams.get("all"), "1");

  fetched.mock.mockImplementation(async () => Response.json({}, { status: 500 }));
  assert.deepEqual(await runSearch(request, signal), { type: "failed", request, reason: "server" });
  fetched.mock.mockImplementation(async () => new Response("<html>"));
  assert.deepEqual(await runSearch(request, signal), { type: "failed", request, reason: "server" });
  fetched.mock.mockImplementation(async () => { throw new TypeError("Failed to fetch"); });
  assert.deepEqual(await runSearch(request, signal), { type: "failed", request, reason: "offline" });
});
