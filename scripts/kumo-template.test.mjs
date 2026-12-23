// The free sample (site-config.ts freeItemIds) as people download it: three files with one content block, nothing left unconnected in silence.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";

const read = (name) => readFileSync(new URL(`../template-inbox/machi-coffee.framer.website-20261121/${name}`, import.meta.url), "utf8");
const preview = read("preview.html");
const app = read("App.tsx");
const prompt = read("prompt.md");
const block = (source) => source.match(/^const CONTENT = \{[\s\S]*?^\};/m)?.[0];
const content = vm.runInNewContext(`${block(preview)}\nCONTENT`);
const at = (path) => path.split(".").reduce((o, k) => o?.[k], content);

const texts = (value, path = "") => {
  if (!value || typeof value !== "object") return [];
  if ("en" in value || "zh" in value) return [[path, value]];
  return Object.entries(value).flatMap(([k, v]) => texts(v, path ? `${path}.${k}` : k));
};

test("preview, source and prompt carry the same content block", () => {
  assert.equal(block(app), block(preview));
  assert.equal(block(prompt), block(preview));
});

test("every text has both languages", () => {
  const all = texts(content);
  assert.ok(all.length > 50);
  for (const [path, value] of all) assert.ok(value.en && value.zh, path);
});

test("the shop name is written once", () => {
  assert.equal(block(preview).match(/kumo/g).length, 2);
  assert.doesNotMatch(preview.replace(block(preview), ""), />\s*kumo/i);
});

test("every data-t path in the page exists", () => {
  const paths = [...preview.matchAll(/\sdata-t(?:-[a-z-]+)?="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(paths.length > 80);
  for (const path of paths) assert.notEqual(at(path), undefined, path);
});

test("in-page links have a target in the page and in the source", () => {
  for (const [name, source] of [["preview.html", preview], ["App.tsx", app]]) {
    assert.doesNotMatch(source, /href="#"/, name);
    const ids = new Set([...source.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
    for (const [, id] of source.matchAll(/href[=:]\s*"#([a-z]+)"/g)) assert.ok(ids.has(id), `${name} #${id}`);
  }
});

test("sample shop details cannot be mistaken for a real shop", () => {
  assert.match(content.phone, /^[0 ]+$/);
  assert.match(content.visit.address.en, /Sample/);
  assert.match(content.visit.address.zh, /示例/);
  for (const drink of content.drinks) assert.match(drink.price.en, /^\$0/);
});
