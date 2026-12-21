import assert from "node:assert/strict";
import test from "node:test";
import { initialLoginMode, safeNext, signUpHref } from "./login-params.ts";

test("sign-up link opens the sign-up tab and returns to the template", () => {
  const url = new URL(signUpHref("/t/abc123def456"), "https://x.test");
  assert.equal(initialLoginMode(url.searchParams.get("mode") ?? undefined, false), "signup");
  assert.equal(safeNext(url.searchParams.get("next") ?? undefined), "/t/abc123def456");
});

test("plain /login opens sign-in, invite visitors get sign-up", () => {
  assert.equal(initialLoginMode(undefined, false), "signin");
  assert.equal(initialLoginMode("bogus", false), "signin");
  assert.equal(initialLoginMode(undefined, true), "signup");
});

test("next only allows same-site paths", () => {
  for (const bad of ["//evil.test", "/\\evil.test", "https://evil.test", "/login?next=/x", undefined, ["/a", "/b"]]) {
    assert.equal(safeNext(bad), "/account");
  }
});
