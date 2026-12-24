#!/usr/bin/env node
// Runs the finish checks (cut titles, text at the window edge, controls on text, wrapped labels, placeholders, page weight)
// over many packages. One JSON line per package and width is appended to --out as soon as it is done; what is already in there is skipped.
//   node quality-scan.mjs <folder with packages> --out scan.ndjson [--shots <dir>] [--only <name part>[,<name part>]] [--limit <number of package-widths>] [--first <file with package names>] [--bare]
// --bare leaves the templates' text out: package, width, language, type.
// Stops when less than 800 MB of memory is left; run it again to go on.
import { createHash } from "node:crypto";
import { appendFile, mkdir, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { launch } from "./gate/browser.mjs";
import { copiedCss } from "./gate/copied-css.mjs";
import { placeholders, scanFinish, VIEWS } from "./gate/finish-checks.mjs";

const args = process.argv.slice(2);
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const root = args[0], out = option("--out"), shots = option("--shots"), bare = args.includes("--bare");
const only = option("--only")?.split(",") ?? [""];
const limit = Number(option("--limit") ?? Infinity);
const TIMEOUT_MS = Number(option("--timeout") ?? 120) * 1000;
if (!root || !out) throw new Error("用法见文件头");

// Which version of the rules a line comes from, so results of old and new rules are never mixed unnoticed.
const rules = createHash("sha256").update(await readFile(new URL("./gate/finish-probe.js", import.meta.url))).update(await readFile(new URL("./gate/finish-allow.json", import.meta.url))).digest("hex").slice(0, 8);
const id = (name, width) => `${name} ${width}`;
const done = new Set((await readFile(out, "utf8").catch(() => "")).split("\n").filter(Boolean).map((l) => JSON.parse(l)).map((r) => id(r.name, r.width)));
const names = (await readdir(root, { withFileTypes: true })).filter((e) => (e.isDirectory() || e.isSymbolicLink()) && !/^[._]/.test(e.name) && only.some((o) => e.name.includes(o))).map((e) => e.name).sort();
const first = option("--first") ? (await readFile(option("--first"), "utf8")).split("\n").filter(Boolean) : [];
const rank = (name) => (first.includes(name) ? first.indexOf(name) : first.length);
names.sort((a, b) => rank(a) - rank(b));
const jobs = names.flatMap((name) => VIEWS.map((view) => ({ name, view }))).filter((j) => !done.has(id(j.name, j.view.width))).slice(0, limit);
const freeMb = async () => { const m = (await readFile("/proc/meminfo", "utf8").catch(() => "")).match(/MemAvailable:\s+(\d+)/); return m ? m[1] / 1024 : Infinity; };

// Live packages come without App.tsx; there is nothing to look at then.
const styles = async (dir) => { const source = await readFile(path.join(dir, "App.tsx"), "utf8").catch(() => null); return source === null ? [] : (await copiedCss(source, path.basename(dir))).findings; };

let low = false;
const watch = setInterval(async () => { if ((await freeMb()) < 800) low = true; }, 3000);

async function shoot(name, seen, page, f) {
  const id = `${f.type}-${f.width}-${f.lang}`, count = `${name} ${id}`;
  seen[count] = (seen[count] ?? 0) + 1;
  if (seen[count] > 2) return;
  const view = page.viewportSize();
  const pad = 70;
  const x = Math.max(0, Math.min(f.rect.x - pad, view.width - 200)), y = Math.max(0, Math.min(f.rect.y - pad, view.height - 100));
  const clip = { x, y, width: Math.min(view.width - x, f.rect.width + pad * 2), height: Math.min(view.height - y, f.rect.height + pad * 2) };
  if (f.type === "edge-gap") Object.assign(clip, { x: 0, width: view.width });
  await page.screenshot({ path: path.join(shots, `${name}--${id}-${seen[count]}.jpg`), type: "jpeg", quality: 80, clip, timeout: 20_000 }).catch(() => {});
}

if (shots) await mkdir(shots, { recursive: true });
const seen = {};
for (const { name, view } of jobs) {
  if (low) break;
  const dir = path.join(root, name);
  const started = Date.now();
  const browser = await launch();
  const stop = () => browser.close().catch(() => {});
  const timer = setTimeout(stop, TIMEOUT_MS);
  const guard = setInterval(() => { if (low) stop(); }, 1000);
  let row = { name, width: view.width, rules };
  try {
    const { weight, ...scan } = await scanFinish(dir, { browser, views: [view], onFinding: shots && ((p, f) => shoot(name, seen, p, f)) });
    row = { ...row, ...scan };
    // The first width also carries what does not depend on the width.
    if (view === VIEWS[0]) Object.assign(row, { weight, placeholders: await placeholders(dir), styles: await styles(dir) });
  } catch (e) {
    row.error = e.message.slice(0, 200);
  } finally {
    clearTimeout(timer);
    clearInterval(guard);
    await stop();
  }
  row.ms = Date.now() - started;
  if (low) { console.log(`内存不足 800 MB,${name} ${view.width}px 没跑完,不记录`); break; }
  if (row.error && row.ms >= TIMEOUT_MS) row.error = `超时 ${TIMEOUT_MS / 1000}s`;
  if (bare) for (const f of [...(row.findings ?? []), ...(row.placeholders ?? []), ...(row.styles ?? [])]) { delete f.text; delete f.by; }
  await appendFile(out, `${JSON.stringify(row)}\n`);
  const tally = {};
  for (const f of row.findings ?? []) tally[f.type] = (tally[f.type] ?? 0) + 1;
  console.log(name, `${view.width}px`, `${Math.round(row.ms / 1000)}s`, row.error ?? "", JSON.stringify(tally));
}
clearInterval(watch);
