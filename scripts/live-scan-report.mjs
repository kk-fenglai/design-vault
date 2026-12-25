// 把原始结果变成可以公开的结果:只留模板编号、宽度、语言、问题类型。
//   node live-scan-report.mjs <下载目录> <原始结果目录> <结果目录>
// 检查代码和模板的脚本在同一个页面里跑,原始结果的每个字段都可能被页面改过,
// 所以这里不挑「要删掉什么」,只从固定的几个取值里选,其余一律不读。
import { appendFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { LEVELS, LIMITS } from "../.claude/skills/site-to-template/scripts/gate/limits.mjs";

/** 和 gate/finish-checks.mjs 的 VIEWS、MIN_MARGIN 相同;那个文件要装 playwright 才能导入,由测试核对 */
export const WIDTHS = [1440, 1366, 1280, 768, 390];
export const ZH_WIDTHS = [1280, 390];
export const MIN_MARGIN = 12;

export const PROBLEMS = new Map([
  ["text-cut", { label: "文字被切", blocks: true }],
  ["edge-gap", { label: `正文贴边(小于 ${MIN_MARGIN}px)`, blocks: true }],
  ["placeholder-text", { label: "占位句没换", blocks: true }],
  ["css-cut", { label: "给用户复制的样式里注释没关好", blocks: true }],
  ["css-missing", { label: "App.tsx 里没有给用户复制的样式,或者取不出来", blocks: true }],
  ["css-text", { label: "给用户复制的样式里夹着普通文字", blocks: true }],
  ["css-known-fixed", { label: "样式已修好,要从 copied-css-known.mjs 的名单里删掉", blocks: true }],
  ["allow-lost", { label: "放行名单里的元素要刚好找到一个", blocks: true }],
  ["allow-unused", { label: "放行名单里有用不上的条目,要删掉", blocks: true }],
  ["text-cut-allowed", { label: "文字被切,主人同意放行", blocks: false }],
  ["edge-gap-allowed", { label: "正文贴边,主人同意放行", blocks: false }],
  ["allow-near", { label: "放行名单里的条目这次刚好没过线", blocks: false }],
  ["edge-gap-narrow", { label: "正文离屏幕边偏窄", blocks: false }],
  ["control-overlap", { label: "按钮压字", blocks: false }],
  ["text-overlap", { label: "两段字叠在一起", blocks: LEVELS["text-overlap"] === "block" }],
  ["label-wrap", { label: "短标签断行", blocks: false }],
  ["maybe-placeholder", { label: "像是占位句", blocks: false }],
  ["repeated-text", { label: "同一句重复 3 次以上", blocks: false }],
  ["page-weight", { label: "页面太大", blocks: false }],
  ["empty-description", { label: "简介没写全(中英文都要)", blocks: false }],
  ["internal-title", { label: "标题像内部名字", blocks: false }],
  ["css-text-known", { label: "给用户复制的样式里夹着普通文字(旧模板放行)", blocks: false }],
]);
export const NOTES = new Map([
  ["too-long", "页面超过 40 屏,只查了前面"],
  ["zh-not-checked", "没有找到中文切换按钮,只查了英文"],
]);
export const UNFINISHED = new Map([
  ["timeout", "打开超时"],
  ["error", "检查出错"],
  ["not-checked", "没有结果"],
  ["download-failed", "没有下载成功"],
]);

export const problemOf = (f) => (f.allowed ? `${f.type}-allowed` : f.type === "edge-gap" && !(f.amount < MIN_MARGIN) ? "edge-gap-narrow" : f.type);

export const parse = (line) => {
  try {
    return JSON.parse(line) ?? {};
  } catch {
    return {};
  }
};
const array = (value) => (Array.isArray(value) ? value.filter(Boolean) : []);

/** 一个模板的原始结果(ndjson 文本)→ [{ id, width, lang, type }] */
export function clean(id, text) {
  const rows = text.split("\n").filter(Boolean).map(parse);
  const lines = [];
  const add = (width, lang, type) => {
    if (!lines.some((l) => l.width === width && l.lang === lang && l.type === type)) lines.push({ id, width, lang, type });
  };
  for (const width of WIDTHS) {
    const row = rows.find((r) => r.width === width);
    if (!row) {
      add(width, null, "not-checked");
      continue;
    }
    if (row.error) add(width, null, /^超时|Timeout \d+ms exceeded/.test(row.error) ? "timeout" : "error");
    for (const f of array(row.findings)) {
      const type = problemOf(f);
      if (PROBLEMS.has(type)) add(width, f.lang === "zh" ? "zh" : "en", type);
    }
    for (const f of [...array(row.placeholders), ...array(row.styles)]) if (PROBLEMS.has(f.kind)) add(null, null, f.kind);
    if (row.weight?.total > LIMITS.pageWeightWarnBytes) add(null, null, "page-weight");
    if (array(row.truncated).length) add(width, null, "too-long");
    if (!row.error && ZH_WIDTHS.includes(width) && !array(row.views).includes(`${width}-zh`)) add(null, null, "zh-not-checked");
  }
  return lines;
}

const where = (lines) => {
  const places = lines.filter((l) => l.width).map((l) => `${l.width}${l.lang === "zh" ? " 中文" : ""}`);
  return places.length ? places.join("、") : "整页";
};

/**
 * @param rawById 编号 → 原始结果文本;没轮到的模板没有这一项
 * @returns {{ lines, text, complete }} lines 进结果文件,text 是给主人看的 Markdown
 */
export function report(manifest, rawById) {
  const notStarted = manifest.templates.filter((id) => !rawById.has(id));
  const lines = [
    ...[...rawById].flatMap(([id, raw]) => clean(id, raw)),
    ...manifest.failed.map((id) => ({ id, width: null, lang: null, type: "download-failed" })),
  ];
  const table = (types, label) => {
    const rows = [];
    for (const id of new Set(lines.map((l) => l.id))) {
      for (const type of types) {
        const hits = lines.filter((l) => l.id === id && l.type === type);
        if (hits.length) rows.push(`| ${id} | ${label(type)} | ${where(hits)} |`);
      }
    }
    return rows.length ? ["| 模板编号 | 类型 | 宽度 |", "|---|---|---|", ...rows] : ["没有"];
  };
  const problems = [...PROBLEMS.keys()];
  const label = (type) => PROBLEMS.get(type).label;
  const unfinished = [...new Set(lines.filter((l) => UNFINISHED.has(l.type)).map((l) => l.id))];
  const next = [...notStarted, ...manifest.rest];
  const started = manifest.templates.length - notStarted.length;
  const text = [
    `# 查了 ${started} 个线上模板,没查完 ${unfinished.length} 个,还没查 ${next.length} 个`,
    "",
    "## 要修的",
    ...table(problems.filter((t) => PROBLEMS.get(t).blocks), label),
    "",
    "## 只是提醒",
    ...table(problems.filter((t) => !PROBLEMS.get(t).blocks), label),
    "",
    "## 没查完",
    ...table([...UNFINISHED.keys()], (t) => UNFINISHED.get(t)),
    ...(unfinished.length ? ["", "想重查就把这些编号贴进 ids:", "```", unfinished.join(" "), "```"] : []),
    "",
    "## 说明",
    ...table([...NOTES.keys()], (t) => NOTES.get(t)),
    ...(manifest.noPage.length ? ["", `没有网页、不用查的:${manifest.noPage.join(" ")}`] : []),
    ...(next.length ? ["", "## 还没查", "下一次把这些编号贴进 ids,limit 选 all:", "```", next.join(" "), "```"] : []),
    "",
  ].join("\n");
  return { lines, text, complete: !unfinished.length && !notStarted.length };
}

export async function run({ input, raw, result, env, log }) {
  const manifest = JSON.parse(await readFile(path.join(input, "manifest.json"), "utf8"));
  const rawById = new Map();
  for (const id of manifest.templates) {
    const content = await readFile(path.join(raw, `${id}.ndjson`), "utf8").catch(() => null);
    if (content !== null) rawById.set(id, content);
  }
  const { lines, text, complete } = report(manifest, rawById);
  await mkdir(result, { recursive: true });
  await writeFile(path.join(result, "result.ndjson"), lines.map((l) => `${JSON.stringify(l)}\n`).join(""));
  await writeFile(path.join(result, "report.md"), text);
  if (env.GITHUB_STEP_SUMMARY) await appendFile(env.GITHUB_STEP_SUMMARY, text);
  log(text);
  if (!complete) log(`${env.GITHUB_ACTIONS ? "::error::" : ""}有模板没查完,编号在上面`);
  return complete ? 0 : 1;
}

if (import.meta.main !== false) {
  const [input, raw, result] = process.argv.slice(2);
  process.exitCode = await run({ input, raw, result, env: process.env, log: console.log });
}
