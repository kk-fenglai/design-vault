import assert from "node:assert/strict";
import test, { mock } from "node:test";
import { purgeItems, type PurgeSteps } from "./purge-items.ts";

mock.method(console, "error", () => {});

type Fault = "hide" | "files" | "row";

/** 一个内存里的站点:rows 是数据库,files 是还打得开的文件 */
function world(ids: string[]) {
  const rows = new Map(ids.map((id) => [id, "published"]));
  const files = new Map(ids.map((id) => [id, ["a", "b", "c"]]));
  const faults = new Map<string, Fault>();
  const steps: PurgeSteps = {
    async hide(all) {
      if (faults.get("*") === "hide") throw new Error("db down");
      const found = all.filter((id) => rows.has(id));
      for (const id of found) rows.set(id, "draft");
      return found;
    },
    async removeFiles(id) {
      files.get(id)?.pop();
      if (faults.get(id) === "files") throw new Error("storage down");
      files.delete(id);
    },
    async removeRow(id) {
      if (faults.get(id) === "row") throw new Error("db down");
      rows.delete(id);
    },
  };
  return { rows, files, faults, steps };
}

test("a template whose files could not be deleted stays listed as a draft, and a second delete finishes it", async () => {
  const w = world(["a", "b"]);
  w.faults.set("a", "files");
  assert.deepEqual(await purgeItems(["a", "b"], w.steps), { removed: ["b"], failed: ["a"] });
  assert.deepEqual([...w.rows], [["a", "draft"]]);
  w.faults.clear();
  assert.deepEqual(await purgeItems(["a"], w.steps), { removed: ["a"], failed: [] });
  assert.deepEqual([w.rows.size, w.files.size], [0, 0]);
});

for (const fault of ["hide", "files", "row"] as const) {
  test(`failing at "${fault}" never leaves files without a record`, async () => {
    const w = world(["a"]);
    w.faults.set(fault === "hide" ? "*" : "a", fault);
    await purgeItems(["a"], w.steps).catch(() => {});
    for (const id of w.files.keys()) assert.ok(w.rows.has(id));
    w.faults.clear();
    await purgeItems(["a"], w.steps);
    assert.deepEqual([w.rows.size, w.files.size], [0, 0]);
  });
}

test("deleting again after success, or an unknown id, does nothing", async () => {
  const w = world(["a"]);
  await purgeItems(["a"], w.steps);
  assert.deepEqual(await purgeItems(["a", "nope"], w.steps), { removed: [], failed: [] });
});
