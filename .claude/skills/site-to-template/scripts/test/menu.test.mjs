import { test } from "node:test";
import assert from "node:assert/strict";
import { hiddenNav, MENU_NAMES, menuCheck } from "../gate/menu.mjs";
import { skippedChecks, skippedNote } from "../gate/verdict.mjs";

const link = (text, href = `#${text.toLowerCase()}`, first = true) => ({ text, href, first });
const at = (links = [], names = [], broken = []) => ({ links, names, broken });
const NAV = [link("Larkspur", "#top"), link("Work"), link("About"), link("Journal")];
const LOGO = NAV.slice(0, 1);

test("a menu button is known by its name", () => {
  for (const name of ["Menu", "菜单", "Open menu", "打开菜单"]) assert.ok(MENU_NAMES.some((r) => r.test(name)), name);
  for (const name of ["Site links", "Shop categories", "Close menu"]) assert.ok(!MENU_NAMES.some((r) => r.test(name)), name);
});

test("no menu button found is never a pass, and says why", () => {
  for (const scope of ["site", "section", "inner"]) {
    const check = menuCheck({ scope, phone: at(LOGO), wide: at(LOGO) });
    assert.deepEqual([check.pass, check.skip, check.warn], [true, true, false], scope);
    assert.match(check.details[0], /^没跑:.*没认出菜单按钮/);
  }
});

test("a site whose links are gone on the phone gets a loud reminder, a section only the reason", () => {
  const site = menuCheck({ scope: "site", phone: at(LOGO), wide: at(NAV) });
  assert.deepEqual([site.pass, site.skip, site.warn], [true, true, true]);
  assert.match(site.details[0], /^没跑:⚠.*「Work」「About」「Journal」/);
  assert.equal(menuCheck({ phone: at(LOGO), wide: at(NAV) }).warn, true, "no scope in meta.json counts as a site");
  const section = menuCheck({ scope: "section", phone: at(LOGO), wide: at(NAV) });
  assert.deepEqual([section.skip, section.warn], [true, false]);
  assert.match(section.details[0], /「Work」/);
  assert.equal(menuCheck({ phone: at(LOGO), wide: at(NAV, ["Menu"]) }).warn, true, "a button on the wide page does not help on the phone");
});

test("a button that works is a pass, one that does nothing is not", () => {
  const good = menuCheck({ phone: at(LOGO, ["Open menu"]), wide: at(NAV) });
  assert.deepEqual([good.pass, good.skip ?? false, good.details], [true, false, []]);
  const bad = menuCheck({ phone: at(LOGO), wide: at(NAV, ["Menu"], ["1440px 点「Menu」没有任何反应"]) });
  assert.deepEqual([bad.pass, bad.skip ?? false], [false, false]);
});

test("links that only changed their words, moved, or lie below the first screen are not hidden", () => {
  assert.deepEqual(hiddenNav(NAV, NAV), []);
  assert.deepEqual(hiddenNav([link("Book a table", "#book")], [link("Book", "#book")]), []);
  assert.deepEqual(hiddenNav([link("Work", "#")], [link("Work", "/work")]), []);
  assert.deepEqual(hiddenNav([link("Work", "#"), link("About", "#")], [link("Larkspur", "#")]), ["Work", "About"], "an empty address says nothing");
  assert.deepEqual(hiddenNav([link("Read on", "#read", false)], []), []);
  assert.equal(menuCheck({ phone: at(LOGO), wide: at([...LOGO, link("Sign in")]) }).warn, false, "one button left out is not a navigation");
});

test("what did not run is named wherever a result says passed", () => {
  const selfTest = { pass: true, checks: [{ id: 13, name: "dead-links", pass: true }, menuCheck({ phone: at(), wide: at() })] };
  assert.deepEqual(skippedChecks(selfTest), ["14 menu-button"]);
  assert.equal(skippedNote(selfTest), ",没跑 1 项(14 menu-button)");
  assert.equal(skippedNote({ checks: [{ id: 14, name: "menu-button", pass: true }] }), "");
  assert.equal(skippedNote(undefined), "", "an older verdict without it");
});
