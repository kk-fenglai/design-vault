// 把 preview.html 里的 Tailwind Play CDN(浏览器里现场编译,只适合开发)换成预编译好的 CSS,
// 并给首屏以下的图片加 loading="lazy" decoding="async"。
//
// 用法:
//   node compile-preview.mjs <preview.html> [输出.html]      不给输出就原地覆盖
//
// 做法:读出页面里的 `tailwind.config = {…}`,用同版本的 Tailwind v3 CLI 按这个页面的内容生成 CSS,
// 插在 </head> 前(Play CDN 也是把样式追加到 head 末尾,层叠顺序不变),再删掉 CDN 脚本和 config 脚本。
// 只处理 site-to-template 自己生成的页面(config 是普通对象字面量)。没有 Play CDN 的页面原样跳过。

import { execFileSync } from "node:child_process";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const CLI = path.join(here, "node_modules", "tailwindcss", "lib", "cli.js");
const EAGER_IMAGES = 3; // 文档里前 3 张图视为首屏,不懒加载

const [input, output = input] = process.argv.slice(2);
if (!input) {
  console.error("用法:node compile-preview.mjs <preview.html> [输出.html]");
  process.exit(1);
}

let html = await fs.readFile(input, "utf8");
const before = Buffer.byteLength(html);
const cdnTag = /<script[^>]*src="https:\/\/cdn\.tailwindcss\.com[^"]*"[^>]*><\/script>\s*/i;
if (!cdnTag.test(html)) {
  console.log(JSON.stringify({ input, skipped: "没有 Tailwind Play CDN" }));
  process.exit(0);
}

// 取出 tailwind.config = { … } 的对象字面量(按括号配对),以及包着它的 <script>
function extractConfig(src) {
  const at = src.search(/tailwind\.config\s*=/);
  if (at < 0) return null;
  const open = src.indexOf("{", at);
  let depth = 0, i = open, quote = null;
  for (; i < src.length; i++) {
    const ch = src[i];
    if (quote) {
      if (ch === "\\") i++;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") quote = ch;
    else if (ch === "{") depth++;
    else if (ch === "}" && --depth === 0) break;
  }
  const literal = src.slice(open, i + 1);
  const scriptStart = src.lastIndexOf("<script", at);
  const scriptEnd = src.indexOf("</script>", i) + "</script>".length;
  const script = src.slice(scriptStart, scriptEnd);
  // 同一个 <script> 里如果还有别的代码,就只删 config 这一句,保留其余
  const rest = script
    .replace(/^<script[^>]*>/, "")
    .replace(/<\/script>$/, "")
    .replace(src.slice(at, i + 1), "")
    .replace(/^\s*;?\s*/, "")
    .trim();
  return { literal, script, replacement: rest ? `<script>${rest}</script>` : "" };
}

const cfg = extractConfig(html);
const config = cfg ? new Function(`return (${cfg.literal})`)() : {};

const tmp = await fs.mkdtemp(path.join(os.tmpdir(), "s2t-tw-"));
try {
  const page = path.join(tmp, "page.html");
  await fs.writeFile(page, html);
  const configFile = path.join(tmp, "tailwind.config.cjs");
  await fs.writeFile(configFile, `module.exports = ${JSON.stringify({ ...config, content: [page.replace(/\\/g, "/")] })};`);
  const inCss = path.join(tmp, "in.css");
  await fs.writeFile(inCss, "@tailwind base;\n@tailwind components;\n@tailwind utilities;\n");
  const outCss = path.join(tmp, "out.css");
  execFileSync(process.execPath, [CLI, "-c", configFile, "-i", inCss, "-o", outCss, "--minify"], { stdio: "pipe" });
  const css = await fs.readFile(outCss, "utf8");

  html = html.replace(cdnTag, "");
  if (cfg) html = html.replace(cfg.script, cfg.replacement);
  html = html.replace(/<\/head>/i, `<style data-tailwind="precompiled v3.4.17">${css}</style>\n</head>`);

  // 首屏以下的图片懒加载
  let n = 0, lazied = 0;
  html = html.replace(/<img\b[^>]*>/gi, (tag) => {
    n++;
    if (n <= EAGER_IMAGES || /\sloading=/i.test(tag)) return tag;
    lazied++;
    return tag.replace(/<img\b/i, '<img loading="lazy" decoding="async"');
  });

  await fs.writeFile(output, html);
  console.log(JSON.stringify({ output, cssKB: Math.round(css.length / 1024), htmlKB: [Math.round(before / 1024), Math.round(Buffer.byteLength(html) / 1024)], lazyImages: lazied }));
} finally {
  await fs.rm(tmp, { recursive: true, force: true });
}
