import assert from "node:assert/strict";
import test from "node:test";
import { bearerToken, makeToken, verifyToken } from "./session-token.ts";

const SECRET = "test-secret";
const NOW = 1_800_000_000_000;

test("a fresh token resolves to its user", () => {
  assert.equal(verifyToken(makeToken("u1", NOW + 60_000, SECRET), SECRET, NOW), "u1");
});

test("an expired token is rejected", () => {
  assert.equal(verifyToken(makeToken("u1", NOW - 1, SECRET), SECRET, NOW), null);
});

test("a token signed with another secret is rejected", () => {
  assert.equal(verifyToken(makeToken("u1", NOW + 60_000, "other"), SECRET, NOW), null);
});

test("editing the user id or expiry breaks the signature", () => {
  const [, expires, sig] = makeToken("u1", NOW + 60_000, SECRET).split(".");
  assert.equal(verifyToken(`u2.${expires}.${sig}`, SECRET, NOW), null);
  assert.equal(verifyToken(`u1.${NOW + 9e9}.${sig}`, SECRET, NOW), null);
});

test("malformed tokens are rejected", () => {
  for (const bad of [undefined, null, "", "u1", "u1.123", `u1.${NOW + 1000}.sig.extra`]) assert.equal(verifyToken(bad, SECRET, NOW), null);
});

test("bearerToken reads only a well-formed Bearer header", () => {
  assert.equal(bearerToken("Bearer abc.def.ghi"), "abc.def.ghi");
  assert.equal(bearerToken("bearer abc"), "abc");
  assert.equal(bearerToken("Basic abc"), null);
  assert.equal(bearerToken("Bearer "), null);
  assert.equal(bearerToken(null), null);
});
