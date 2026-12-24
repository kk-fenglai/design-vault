// 逐个打开下载好的预览,用 quality-scan.mjs 检查,每个模板的原始结果写到 <输出目录>/<编号>.ndjson。
//   node live-scan-check.mjs <下载目录> <输出目录> [--minutes 100]
// 每个模板单独一个进程:页面能让检查进程崩溃,不能连累后面的模板。它的输出全部丢掉,里面可能有页面内容。
import { spawnSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCANNER = fileURLToPath(new URL("../.claude/skills/site-to-template/scripts/quality-scan.mjs", import.meta.url));
/** 5 个宽度,每个最多 120 秒(quality-scan 的默认值),另留 1 分钟开关浏览器 */
const TEMPLATE_MS = 11 * 60_000;

const scan = (args, options) => spawnSync(process.execPath, [SCANNER, ...args, "--bare"], options);

/** 先查一张自带的页面。浏览器打不开时在这里停下并显示原因;模板的报错是不显示的 */
export async function selfCheck(out, runScan = scan) {
  const dir = path.join(out, "self", "page");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "preview.html"), "<!doctype html><title>self</title><p>Lorem ipsum</p>");
  const result = path.join(out, "self", "result.ndjson");
  runScan([path.dirname(dir), "--out", result, "--limit", "1"], { stdio: "inherit", timeout: 180_000 });
  const row = JSON.parse((await readFile(result, "utf8").catch(() => "")) || "{}");
  return !row.error && row.placeholders?.[0]?.kind === "placeholder-text";
}

export async function run({ input, out, minutes, log, runScan = scan, now = Date.now }) {
  if (!(await selfCheck(out, runScan))) {
    log("自检没有通过:浏览器没能打开自带的测试页面,原因见上面的输出。没有打开任何模板");
    return 1;
  }
  const end = now() + minutes * 60_000;
  const { templates } = JSON.parse(await readFile(path.join(input, "manifest.json"), "utf8"));
  for (const [i, id] of templates.entries()) {
    const started = now();
    if (started >= end) {
      log(`到了 ${minutes} 分钟的上限,剩下 ${templates.length - i} 个留到下次`);
      break;
    }
    // 先建空文件:区分「开始了但没有结果」和「没轮到」
    const raw = path.join(out, `${id}.ndjson`);
    await writeFile(raw, "");
    runScan([path.join(input, "previews"), "--out", raw, "--only", id], { stdio: "ignore", timeout: Math.min(TEMPLATE_MS, end - started) });
    log(`${i + 1}/${templates.length} ${id} ${Math.round((now() - started) / 1000)} 秒`);
  }
  return 0;
}

if (import.meta.main !== false) {
  const [input, out, , minutes = "100"] = process.argv.slice(2);
  process.exitCode = await run({ input, out, minutes: Number(minutes), log: console.log });
}
