import assert from "node:assert/strict";
import test from "node:test";
import { setTimeout as sleep } from "node:timers/promises";
import { runPool } from "./upload-pool.ts";

test("runs everything, never more than the limit at once", async () => {
  let active = 0;
  let peak = 0;
  const done: number[] = [];
  await runPool([1, 2, 3, 4, 5, 6, 7], 3, async (n) => {
    peak = Math.max(peak, ++active);
    await sleep(2);
    active--;
    done.push(n);
  });
  assert.deepEqual(done.sort(), [1, 2, 3, 4, 5, 6, 7]);
  assert.equal(peak, 3);
});

test("one failure stops the rest, and nothing is still running when it rejects", async () => {
  const started: number[] = [];
  const finished: number[] = [];
  let active = 0;
  const first = new Error("file 2 failed");
  const run = runPool(Array.from({ length: 20 }, (_, i) => i), 4, async (n, signal) => {
    started.push(n);
    active++;
    try {
      if (n === 2) {
        await sleep(5);
        throw first;
      }
      await sleep(1000, undefined, { signal });
      finished.push(n);
    } finally {
      active--;
    }
  });
  await assert.rejects(run, first);
  assert.equal(active, 0);
  assert.deepEqual(started, [0, 1, 2, 3]);
  assert.deepEqual(finished, []);
});
