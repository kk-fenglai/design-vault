import { cp, mkdtemp, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const FIXTURE = fileURLToPath(new URL("./fixtures/good/", import.meta.url));

export async function copyFixture() {
  const dir = path.join(await mkdtemp(path.join(os.tmpdir(), "gate-test-")), "pkg");
  await cp(FIXTURE, dir, { recursive: true });
  return dir;
}

export async function edit(dir, name, fn) {
  const file = path.join(dir, name);
  await writeFile(file, fn(await readFile(file, "utf8")));
}

export const byId = (results, id) => results.find((r) => r.id === id);
export const failedIds = (results) => results.filter((r) => !r.pass).map((r) => r.id);
