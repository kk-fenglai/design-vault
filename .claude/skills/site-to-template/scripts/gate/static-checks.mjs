import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { unzipSync } from "fflate";
import { hasBilingualText, SCOPE_CATEGORIES } from "../../../../../src/lib/types.ts";
import { copiedCss } from "./copied-css.mjs";
import { DELIVERED } from "./fingerprint.mjs";
import { LEVELS, LIMITS } from "./limits.mjs";

const ALLOWED_FILES = new Set([...DELIVERED, "README.md", "design-map.json", "verdict.json"]);
const ALLOWED_DIRS = new Set(["assets"]);
const ADJECTIVES = /clean|modern|sleek|elegant|beautiful|premium|refined|minimal(ist)?|stunning|高级感|干净|现代感|简约/i;
const REQUIRED_SECTIONS = ["Scene and scale", "Design constraints", "Acceptance check"];

const result = (id, name, details, metrics) => ({ id, name, pass: details.length === 0, details, ...(metrics ? { metrics } : {}) });
const read = (dir, name) => readFile(path.join(dir, name), "utf8").catch(() => null);
const size = (dir, name) => stat(path.join(dir, name)).then((s) => s.size, () => null);

export function sourceUrl(readme) {
  const line = readme?.split("\n").find((l) => /^\s*来源\s*[:：]/.test(l));
  return line?.match(/https?:\/\/[^\s)（）]+/)?.[0] ?? null;
}

export function sourceDomain(readme) {
  const url = sourceUrl(readme);
  return url ? new URL(url).hostname.toLowerCase().replace(/^www\./, "") : null;
}

export function webpSize(buf) {
  if (buf.length < 30 || buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WEBP") return null;
  const chunk = buf.toString("ascii", 12, 16);
  if (chunk === "VP8X") return { width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
  if (chunk === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  if (chunk === "VP8L") {
    const bits = buf.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  return null;
}

async function packageCheck(dir) {
  const details = [];
  let meta;
  try {
    meta = JSON.parse(await read(dir, "meta.json"));
  } catch {
    return result(11, "package", ["meta.json 缺失或不是合法 JSON"]);
  }
  const scope = meta.scope ?? "site";
  const categories = SCOPE_CATEGORIES[scope];
  if (!categories) details.push(`meta.json:scope「${scope}」不在 ${Object.keys(SCOPE_CATEGORIES).join(" / ")} 里`);
  else if (!categories.includes(meta.category)) details.push(`meta.json:category「${meta.category}」不在 ${scope} 的分类表里`);
  if (meta.status !== "draft") details.push(`meta.json:status 要是 draft,现在是 ${meta.status}`);
  const text = {
    title: String(meta.title ?? "").trim(),
    titleZh: String(meta.titleZh ?? "").trim(),
    description: String(meta.description ?? "").trim(),
    descriptionZh: String(meta.descriptionZh ?? "").trim(),
    tags: (meta.tags ?? []).map(String).filter(Boolean),
    tagsZh: (meta.tagsZh ?? []).map(String).filter(Boolean),
  };
  if (!hasBilingualText(text)) details.push("meta.json:标题中英文都必填;简介、标签填了一种语言就要两种都填");
  if (meta.i18nAllow !== undefined && !(Array.isArray(meta.i18nAllow) && meta.i18nAllow.every((s) => typeof s === "string" && s.trim()))) {
    details.push("meta.json:i18nAllow 要是字符串数组(只放品牌名和人名)");
  }
  const lang = meta.sourceLang ?? "tsx";
  if (!["tsx", "html"].includes(lang)) details.push(`meta.json:sourceLang 只能是 tsx 或 html,现在是 ${lang}`);
  else if ((await size(dir, `App.${lang}`)) === null) details.push(`缺少 App.${lang}`);
  for (const need of ["prompt.md", "README.md"]) if ((await size(dir, need)) === null) details.push(`缺少 ${need}`);
  if ((await size(dir, "preview.html")) === null && (await size(dir, "preview.zip")) === null) details.push("缺少 preview.html 或 preview.zip");

  const cover = await readFile(path.join(dir, "cover.webp")).catch(() => null);
  const dims = cover && webpSize(cover);
  if (!cover) details.push("缺少 cover.webp");
  else if (!dims) details.push("cover.webp 不是可读的 webp");
  else if (Math.abs(dims.width / dims.height - 1.6) > 0.01) details.push(`cover.webp 是 ${dims.width}×${dims.height},不是 16:10`);

  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const ok = entry.isDirectory() ? ALLOWED_DIRS.has(entry.name) : ALLOWED_FILES.has(entry.name);
    if (!ok) details.push(`目录里不该有 ${entry.name}${entry.isDirectory() ? "/" : ""}(原站截图、采集数据和临时文件都不能进模板包)`);
  }
  return result(11, "package", details);
}

function promptCheck(prompt, domain) {
  if (prompt === null) return result(10, "prompt", ["缺少 prompt.md"]);
  const details = [];
  const lines = prompt.split("\n");
  const adjectives = lines.filter((l) => ADJECTIVES.test(l));
  if (adjectives.length) details.push(`有 ${adjectives.length} 行形容词式描述:${adjectives.slice(0, 3).map((l) => l.trim().slice(0, 60)).join(" | ")}`);
  if (domain && prompt.toLowerCase().includes(domain)) details.push(`出现原站域名 ${domain}`);
  const headings = lines.filter((l) => l.startsWith("## "));
  if (headings.length < 6) details.push(`只有 ${headings.length} 个二级标题,至少 6 个`);
  for (const name of REQUIRED_SECTIONS) {
    if (!headings.some((h) => new RegExp(`^## ([0-9]+\\. )?${name}`, "i").test(h))) details.push(`缺少「## ${name}」一节`);
  }
  let heading = null, hasDigit = false;
  const empty = [];
  const close = () => { if (heading && !hasDigit && !/acceptance|constraints/i.test(heading)) empty.push(heading); };
  for (const l of lines) {
    if (l.startsWith("## ")) { close(); heading = l; hasDigit = false; }
    else if (/[0-9]/.test(l)) hasDigit = true;
  }
  close();
  if (empty.length) details.push(`这些节正文里没有任何数值:${empty.join("、")}`);
  return result(10, "prompt", details);
}

const SAY_CSS = {
  "css-cut": (f) => `App.tsx 第 ${f.line} 行:注释没有正常关上,用户复制后从这里起的样式会丢:「${f.text}」`,
  "css-missing": () => "App.tsx 里没有给用户复制的样式,或者取不出来:开头要有一段标题是 index.css 的注释,或者用 <style>{css}</style>",
  "css-text": (f) => `App.tsx 第 ${f.line} 行:样式里夹着不是 CSS 的文字,旁边的规则可能失效:「${f.text}」`,
  "css-text-known": (f) => `旧模板放行:App.tsx 第 ${f.line} 行,样式里夹着不是 CSS 的文字:「${f.text}」`,
  "css-known-fixed": () => "样式里已经没有普通文字了,请把这个模板从 gate/copied-css-known.mjs 的名单里删掉",
};

async function copiedCssCheck(dir) {
  const source = await read(dir, "App.tsx");
  if (source === null) return { ...result(22, "copied-css", []), skip: true, details: ["没有 App.tsx,没查。App.html 的样式在页面自己的 <style> 里,不用另外复制"] };
  const { from, findings } = await copiedCss(source, path.basename(path.resolve(dir)));
  const pass = LEVELS["copied-css"] !== "block" || findings.every((f) => f.kind === "css-text-known");
  return { id: 22, name: "copied-css", pass, warn: pass && findings.length > 0, details: findings.map((f) => SAY_CSS[f.kind](f)), metrics: { from } };
}

async function filesWithDomain(dir, domain) {
  if (!domain) return [];
  const hits = [];
  const walk = async (rel) => {
    for (const e of await readdir(path.join(dir, rel), { withFileTypes: true })) {
      const name = path.posix.join(rel, e.name);
      if (e.isDirectory()) await walk(name);
      else if (name === "README.md" || name === "verdict.json") continue;
      else if (name === "preview.zip") {
        for (const [entry, body] of Object.entries(unzipSync(await readFile(path.join(dir, name))))) {
          if (Buffer.from(body).toString("latin1").toLowerCase().includes(domain)) hits.push(`preview.zip:${entry}`);
        }
      } else if ((await readFile(path.join(dir, name))).toString("latin1").toLowerCase().includes(domain)) hits.push(name);
    }
  };
  await walk("");
  return hits;
}

export async function staticChecks(dir) {
  const domain = sourceDomain(await read(dir, "README.md"));
  const hits = await filesWithDomain(dir, domain);
  const sizes = { "preview.html": await size(dir, "preview.html"), "preview.zip": await size(dir, "preview.zip"), "cover.webp": await size(dir, "cover.webp") };
  const limits = { "preview.html": LIMITS.previewHtmlBytes, "preview.zip": LIMITS.previewZipBytes, "cover.webp": LIMITS.coverBytes };
  const over = Object.entries(sizes).filter(([n, s]) => s !== null && s > limits[n]).map(([n, s]) => `${n} ${s} 字节,上限 ${limits[n]}`);
  return [
    result(2, "source-domain-files", hits.map((h) => `${h} 里出现原站域名 ${domain}(只有 README 的来源行可以有)`), { sourceDomain: domain }),
    result(6, "size", over, sizes),
    promptCheck(await read(dir, "prompt.md"), domain),
    await packageCheck(dir),
    await copiedCssCheck(dir),
  ];
}
