import { test } from "node:test";
import assert from "node:assert/strict";
import { appCheck } from "../gate/app-check.mjs";
import { copyFixture, edit, FIXTURE } from "./helpers.mjs";

test("good fixture App.tsx compiles strictly and renders", async () => {
  const r = await appCheck(FIXTURE);
  assert.equal(r.pass, true, r.details.join("\n"));
});

test("blocked: type error under --strict", async () => {
  const dir = await copyFixture();
  await edit(dir, "App.tsx", (s) => s.replace("function Hero() {", "function Hero() {\n  const n: number = \"x\";\n  void n;"));
  const r = await appCheck(dir);
  assert.equal(r.pass, false);
  assert.match(r.details.join("\n"), /tsc --strict/);
});

test("blocked: throws while rendering", async () => {
  const dir = await copyFixture();
  await edit(dir, "App.tsx", (s) => s.replace("const t = useT();", 'const t = useT();\n  if (t("x")) throw new Error("render failed");'));
  const r = await appCheck(dir);
  assert.equal(r.pass, false);
  assert.match(r.details.join("\n"), /render failed/);
});

test("blocked: imports a module that is not available", async () => {
  const dir = await copyFixture();
  await edit(dir, "App.tsx", (s) => `import "./VeilBackdrop";\n${s}`);
  assert.equal((await appCheck(dir)).pass, false);
});
