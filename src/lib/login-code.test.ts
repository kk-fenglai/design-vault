import assert from "node:assert/strict";
import test from "node:test";
import { canReuseCode } from "./login-code.ts";

const MIN = 60_000;
const sent = { email: "me@example.com", at: 1_000_000 };

test("a code can be reused for the same email while it has time left", () => {
  assert.equal(canReuseCode(sent, " Me@Example.com ", sent.at + 5_000), true);
  assert.equal(canReuseCode(sent, "me@example.com", sent.at + 8 * MIN), true);
});

test("another email, an old code or no code means sending a new one", () => {
  assert.equal(canReuseCode(sent, "you@example.com", sent.at + 5_000), false);
  assert.equal(canReuseCode(sent, "me@example.com", sent.at + 9.5 * MIN), false);
  assert.equal(canReuseCode(null, "me@example.com", sent.at), false);
});
