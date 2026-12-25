// Summarises calibrate.sh output: pass rate per check and the distribution of the size and speed metrics.
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const dir = process.argv[2];
const runs = [];
for (const f of (await readdir(dir)).filter((f) => f.endsWith(".json"))) runs.push({ name: f.slice(0, -5), ...JSON.parse(await readFile(path.join(dir, f), "utf8")) });
const pct = (xs, p) => xs[Math.min(xs.length - 1, Math.floor(xs.length * p))];
const dist = (xs) => { xs = xs.filter((x) => typeof x === "number").sort((a, b) => a - b); return `n=${xs.length} min=${xs[0]} p50=${pct(xs, 0.5)} p90=${pct(xs, 0.9)} p95=${pct(xs, 0.95)} max=${xs.at(-1)}`; };
console.log(`packages ${runs.length}, no check failed: ${runs.filter((r) => r.pass).length}`);
const byCheck = new Map();
for (const r of runs) for (const c of r.checks) {
  const e = byCheck.get(c.name) ?? { id: c.id, pass: 0, skip: 0, fail: [] };
  if (!c.pass) e.fail.push(r.name);
  else if (c.skip) e.skip++;
  else e.pass++;
  byCheck.set(c.name, e);
}
for (const [name, e] of [...byCheck].sort((a, b) => a[1].id - b[1].id)) console.log(`${String(e.id).padStart(2)} ${name.padEnd(24)} pass ${e.pass}  skip ${e.skip}  fail ${e.fail.length}`);
const metric = (check, key) => runs.map((r) => r.checks.find((c) => c.name === check)?.metrics?.[key]);
for (const [check, key] of [["size", "preview.html"], ["size", "preview.zip"], ["size", "cover.webp"], ["speed", "loadMs"], ["speed", "pageWeightBytes"]]) console.log(`${key.padEnd(16)} ${dist(metric(check, key))}`);
if (process.argv.includes("--worst")) for (const key of ["loadMs", "pageWeightBytes"]) {
  console.log(`largest ${key}:`, runs.map((r) => [r.name, r.checks.find((c) => c.name === "speed")?.metrics?.[key]]).filter((x) => x[1] != null).sort((a, b) => b[1] - a[1]).slice(0, 5).map((x) => x.join(" ")).join(", "));
}
