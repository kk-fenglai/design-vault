#!/usr/bin/env node
// Runs the usability checks (dead links, menu button, fragile bilingual text) over template packages and prints one JSON line each.
//   node usability-scan.mjs <template-inbox> [--only <name part>] [--shard 0/4]
import { readdir } from "node:fs/promises";
import path from "node:path";
import { usabilityChecks } from "./gate/usability-checks.mjs";

const args = process.argv.slice(2);
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const [shard, of] = (option("--shard") ?? "0/1").split("/").map(Number);
const names = (await readdir(args[0], { withFileTypes: true }))
  .filter((e) => e.isDirectory() && !e.name.startsWith("_") && e.name.includes(option("--only") ?? "")).map((e) => e.name).sort();
for (const name of names.filter((_, i) => i % of === shard)) {
  const started = Date.now();
  const checks = await usabilityChecks(path.join(args[0], name)).catch((e) => ({ error: e.message.slice(0, 200) }));
  console.log(JSON.stringify({ name, ms: Date.now() - started, checks }));
}
