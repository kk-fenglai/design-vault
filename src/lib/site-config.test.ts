import assert from "node:assert/strict";
import test from "node:test";
import { messages } from "./i18n.ts";
import { freeItemIds, isFreeItem, licenseException } from "./site-config.ts";

const KUMO = "eb0afc7c2317";
const RESUME_3D = "31a668735cd9";

test("Kumo is the only free sample", () => {
  assert.deepEqual([...freeItemIds], [KUMO]);
  assert.equal(isFreeItem(KUMO), true);
  assert.equal(isFreeItem(RESUME_3D), false);
  assert.equal(isFreeItem(""), false);
});

test("the free sample may be used commercially", () => {
  for (const id of freeItemIds) assert.equal(licenseException(id), undefined);
});

test("the 3D résumé keeps its license exception", () => {
  const ex = licenseException(RESUME_3D);
  assert.equal(ex?.author, "Sen Zheng");
  assert.match(ex?.restriction.en ?? "", /no commercial use/);
  assert.match(ex?.restriction.zh ?? "", /不得商用/);
});

test("free sample copy only promises what a single-page HTML template has", () => {
  for (const locale of ["zh", "en"] as const) {
    const t = messages[locale];
    const faq = t.faq.items.map((i) => i.a).find((a) => /其中一个样板|One sample template/.test(a));
    assert.ok(faq);
    for (const text of [t.about.howFreeHtml.join(" "), faq]) {
      assert.match(text, /HTML/);
      assert.doesNotMatch(text, /zip|3D/i);
    }
  }
});
