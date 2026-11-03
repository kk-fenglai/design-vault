// 没有 Playwright MCP 的环境(云端会话)里,用 playwright-core 直接跑 site-to-template 的探针脚本
//
// 用法:node run-probe.mjs <探针.js> <网址或 file://> <输出.json> [--mode evaluate|page] [--mobile] [--wait 4000] [--scroll]
//   --mode evaluate(默认):探针是裸函数表达式(extract.js、scroll-probe.js、detect-3d.js),打开页面、等待、关 cookie 条,
//                          再 page.evaluate 它,返回值写成 JSON
//   --mode page:探针是完整的 async (page) => {} 并含 __URL__(interaction-probe.js、pinned-probe.js),
//               换掉 __URL__ 后由探针自己 goto
//   --mobile:390×844 + 手机 UA;--scroll:evaluate 之前先整页滚一遍(触发懒加载,extract.js 之前要)
// 截图不归它管,用 Playwright 单独截(见 references/brief.md)。
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(here, "..", "..", "site-to-template", "scripts", "package.json"));
const { chromium, devices } = require("playwright-core");

const args = process.argv.slice(2);
const [probe, url, out] = args;
if (!probe || !url || !out) { console.error("用法:node run-probe.mjs <探针.js> <网址> <输出.json> [--mode evaluate|page] [--mobile] [--wait ms] [--scroll]"); process.exit(1); }
const opt = (k, d) => { const i = args.indexOf(k); return i > -1 && args[i + 1] ? args[i + 1] : d; };
const mode = opt("--mode", "evaluate"), wait = Number(opt("--wait", 4000)), mobile = args.includes("--mobile"), scroll = args.includes("--scroll");
let src = readFileSync(probe, "utf8");

const launchOpts = { args: ["--no-sandbox"] };
if (process.platform === "linux" && existsSync("/opt/pw-browsers/chromium")) launchOpts.executablePath = "/opt/pw-browsers/chromium";
const browser = await chromium.launch(launchOpts);
const context = await browser.newContext(mobile ? { ...devices["iPhone 13"], viewport: { width: 390, height: 844 } } : { viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
try {
  let result;
  if (mode === "page") {
    const fn = eval("(" + src.slice(src.lastIndexOf("async (page)")).replaceAll("__URL__", url) + ")");
    result = await fn(page);
  } else {
    await page.goto(url, { waitUntil: "load", timeout: 90000 });
    await page.waitForTimeout(wait);
    for (const name of [/^(decline|deny|reject|refuse)( all)?$/i, /^(accept|accept all|allow all|ok|got it|close|×|x)$/i]) {
      const b = page.getByRole("button", { name }).first();
      if (await b.isVisible().catch(() => false)) { await b.click().catch(() => {}); await page.waitForTimeout(600); break; }
    }
    if (scroll) { await page.evaluate(async () => { const h = document.documentElement.scrollHeight; for (let y = 0; y < h; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); } scrollTo(0, 0); }); await page.waitForTimeout(800); }
    result = await page.evaluate("(" + src + ")()");
  }
  writeFileSync(out, JSON.stringify(result, null, 2));
  console.log(`${out} ${JSON.stringify(result).length} bytes`);
} catch (e) {
  console.error("ERR", e.message.split("\n")[0]);
  process.exitCode = 1;
}
await browser.close();
