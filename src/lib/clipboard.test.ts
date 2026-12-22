import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { copyText } from "./clipboard.ts";

test("copyText says whether the text reached the clipboard, whatever way the browser refuses", async () => {
  const wrote: string[] = [];
  assert.equal(await copyText("hi", { writeText: async (t) => void wrote.push(t) }), "copied");
  assert.deepEqual(wrote, ["hi"]);
  assert.equal(await copyText("hi", { writeText: () => Promise.reject(new DOMException("denied", "NotAllowedError")) }), "copyFailed");
  assert.equal(await copyText("hi", { writeText: () => { throw new Error("blocked"); } }), "copyFailed");
  assert.equal(await copyText("hi", undefined), "copyFailed", "no clipboard on http pages and in some in-app browsers");
});

test("every copy button goes through copyText, so none can fail silently", () => {
  const src = fileURLToPath(new URL("../", import.meta.url));
  const direct = globSync("**/*.{ts,tsx}", { cwd: src }).filter((f) => !/clipboard(\.test)?\.ts$/.test(f) && /navigator\s*\.\s*clipboard|execCommand/.test(readFileSync(src + f, "utf8")));
  assert.deepEqual(direct, []);
});
