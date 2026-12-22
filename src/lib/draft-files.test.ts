import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { fileAccess, type FileAccessInput, signFilesSegment, splitFilesSegment } from "./draft-files.ts";

const SECRET = "test-secret";
const NOW = Date.UTC(2026, 11, 22, 10, 20);
const HOUR = 60 * 60 * 1000;
const segment = signFilesSegment("tpl1", SECRET, NOW);

const guest = { isAdmin: false, canAccess: false };
const unlocked = { isAdmin: false, canAccess: true };
const admin = { isAdmin: true, canAccess: true };

const ask = (over: Partial<Omit<FileAccessInput, "status" | "viewer">> & { state?: "published" | "draft" | null; who?: typeof guest } = {}) => {
  const { state = "draft", who = guest, ...rest } = over;
  return fileAccess({ id: "tpl1", segment: null, locked: false, secret: SECRET, now: NOW, status: async () => state, viewer: async () => who, ...rest });
};

test("a signed segment opens the draft for one to two hours", async () => {
  assert.deepEqual(await ask({ segment }), { ok: true, noStore: true });
  assert.deepEqual(await ask({ segment, now: NOW + HOUR }), { ok: true, noStore: true });
  assert.deepEqual(await ask({ segment, now: NOW + 2 * HOUR }), { ok: false, status: 404 });
});

test("a signed segment is refused for another template, another secret, or any edit", async () => {
  const [expires, signature] = segment.slice(1).split(".");
  const later = (parseInt(expires, 36) + HOUR).toString(36);
  const flipped = `${signature[0] === "A" ? "B" : "A"}${signature.slice(1)}`;
  const bad = [`~${later}.${signature}`, `~${expires}.${flipped}`, `~${expires}`, `~.${signature}`, "~", `${segment}.x`];
  for (const s of bad) assert.deepEqual(await ask({ segment: s }), { ok: false, status: 404 }, s);
  assert.deepEqual(await ask({ segment, id: "tpl2" }), { ok: false, status: 404 });
  assert.deepEqual(await ask({ segment, secret: "other" }), { ok: false, status: 404 });
  assert.deepEqual(await ask({ segment, secret: undefined }), { ok: false, status: 404 });
});

test("a signed segment does not open the source zip or the model without the admin session", async () => {
  assert.deepEqual(await ask({ segment, locked: true, who: unlocked }), { ok: false, status: 404 });
  assert.deepEqual(await ask({ segment, locked: true, who: admin }), { ok: true, noStore: true });
});

test("only a first path segment starting with ~ is read as a signature", () => {
  assert.deepEqual(splitFilesSegment(["site", "~a.js"]), { segment: null, rest: ["site", "~a.js"] });
  assert.deepEqual(splitFilesSegment(["~x.y", "site", "a.js"]), { segment: "~x.y", rest: ["site", "a.js"] });
});

test("the signed prefix is only made in admin pages", () => {
  const root = new URL("../", import.meta.url);
  const users = readdirSync(root, { recursive: true, encoding: "utf8" })
    .filter((f) => /\.tsx?$/.test(f) && !f.endsWith(".test.ts"))
    .filter((f) => /\b(draftFilesBase|signFilesSegment)\(/.test(readFileSync(new URL(f.split("/").map(encodeURIComponent).join("/"), root), "utf8")));
  assert.deepEqual(users.sort(), ["app/(admin)/admin/templates/[id]/page.tsx", "lib/auth.ts", "lib/draft-files.ts"]);
});
