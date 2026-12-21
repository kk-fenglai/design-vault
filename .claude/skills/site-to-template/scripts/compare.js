#!/usr/bin/env node
// 量化验收:对比「原站」和「preview.html」两份 extract.js 的输出,打印差异表和得分。
//
// 用法:node compare.js <original.json> <preview.json> [--mobile <original-390.json> <preview-390.json>]
//          [--map "1:0,2:1,3:2"] [--mobile-map "…"] [--pinned <original-pinned.json> <preview-pinned.json>]
// --pinned:钉屏站(每一幕 sticky 钉在视口里、下一幕用 clip-path 擦进来)用 pinned-probe.js 按幕采集的两份结果。
//          给了它且两边都 pinned: true 时,「区块」组改成按幕比(幕数、轨道高度、底色、文字色、标题、擦除形状 / 方向 / 进度、
//          可见列数、滚动驱动元素),手机端只比导航折叠和 h1 字号;extract.js 的区块切分在这种站上量到的是隐藏层,不再计分。
// --map:两边区块切分不一样时(原站把导航算一块、把 Hero 和下一屏合成一块……),按序号比较会整体错位。
//        看着两边的 section-<i>.jpeg 写「原站序号:预览序号」对照表,只比较对上的区块;原站没对上的区块记一条 WARN。
//        给了 --map 时不再比 roleGuess(角色已经由人看图对齐)。
// --contrast <adjustments.json>:[{ from, to, where }],为了对比度达标改过的颜色;原站色板里 from 那一项的 WARN 不扣分。
// --json <out.json>:把得分、结论、WARN 项写成 JSON,给 gate.mjs compare 记进 verdict.json。
// 退出码:量化达标 0,未达标 2;看打印出来的表,WARN 的项逐个回头改提示词 / 预览。
//
// 对比的不是像素,而是视觉语言:色板、字号阶梯、容器宽度、导航、区块数量与列数、按钮形态、圆角、动效有无。
// 文案和图片本来就不同,不在对比范围内。

const fs = require("node:fs");

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error("用法:node compare.js <original.json> <preview.json> [--mobile <orig-390.json> <preview-390.json>] [--pinned <orig-pinned.json> <preview-pinned.json>]");
  process.exit(0);
}
const load = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const A = load(args[0]);
const B = load(args[1]);
const mi = args.indexOf("--mobile");
const AM = mi > -1 && args[mi + 1] ? load(args[mi + 1]) : null;
const BM = mi > -1 && args[mi + 2] ? load(args[mi + 2]) : null;
const parseMap = (flag) => {
  const i = args.indexOf(flag);
  if (i < 0 || !args[i + 1]) return null;
  return args[i + 1].split(",").map((p) => p.split(":").map(Number)).filter(([a, b]) => Number.isInteger(a) && Number.isInteger(b));
};
// 恒等映射(0:0,1:1…)且两边块数相同:根本没有错位,--map 只会把角色检查去掉,所以忽略,照序号计分
const notes = [];
const realMap = (map, flag, lenA, lenB) => {
  if (!map) return null;
  if (lenA === lenB && map.every(([a, b]) => a === b)) {
    notes.push(`${flag} 是恒等映射,两边都是 ${lenA} 块,没有错位,已忽略,按序号计分`);
    return null;
  }
  return map;
};
const MAP = realMap(parseMap("--map"), "--map", (A.sections || []).length, (B.sections || []).length);
const pi = args.indexOf("--pinned");
const AP = pi > -1 && args[pi + 1] ? load(args[pi + 1]) : null;
const BP = pi > -1 && args[pi + 2] ? load(args[pi + 2]) : null;
const PINNED = Boolean(AP?.pinned && BP?.pinned);
if (AP && !PINNED) notes.push(`--pinned 给了但 ${AP.pinned ? "预览" : "原站"} 不是钉屏站(少于 3 幕),按区块计分`);
const MMAP = realMap(parseMap("--mobile-map"), "--mobile-map", (AM?.sections || []).length, (BM?.sections || []).length);

// ---------- helpers ----------
const rows = [];
const add = (group, item, original, preview, ok, note = "") => rows.push({ group, item, original: String(original ?? "—"), preview: String(preview ?? "—"), ok, note });

const parseHex = (str) => {
  const m = /^#([0-9a-f]{6})(?:\s*@(\d+)%)?/i.exec(String(str || "").trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255, a: m[2] ? parseInt(m[2], 10) / 100 : 1 };
};
// 粗略的颜色距离:RGB 欧氏距离 + 透明度差
const colorDist = (x, y) => {
  const a = parseHex(x), b = parseHex(y);
  if (!a || !b) return Infinity;
  return Math.hypot(a.r - b.r, a.g - b.g, a.b - b.b) + Math.abs(a.a - b.a) * 120;
};
const nearest = (color, list) => {
  let best = null, bd = Infinity;
  for (const c of list || []) {
    const d = colorDist(color, c);
    if (d < bd) { bd = d; best = c; }
  }
  return { best, dist: bd };
};
const num = (v) => parseFloat(String(v ?? "").replace(/[^\d.]/g, "")) || 0;
const within = (a, b, pct) => (Number.isFinite(a) && a === b) || (a > 0 && b > 0 && Math.abs(a - b) / a <= pct);
// 9999px 和 50%/100% 都是正圆/胶囊
const isPill = (r) => (/%\s*$/.test(String(r)) ? num(r) >= 50 : num(r) >= 999);

// ---------- 色板 ----------
const palette = (d) => [d.tokens.pageBackground, ...(d.tokens.backgroundColors || [])].filter(Boolean);
const bgA = palette(A), bgB = palette(B);
{
  const { best, dist } = nearest(bgA[0], bgB);
  add("色板", "页面背景", bgA[0], best, dist < 30, dist >= 30 ? `色差 ${Math.round(dist)}` : "");
}
(A.tokens.backgroundColors || []).slice(0, 3).forEach((c, i) => {
  const { best, dist } = nearest(c, bgB);
  add("色板", `背景色 ${i + 1}`, c, best, dist < 40, dist >= 40 ? `色差 ${Math.round(dist)}` : "");
});
(A.tokens.textColors || []).slice(0, 3).forEach((c, i) => {
  const { best, dist } = nearest(c, B.tokens.textColors || []);
  add("色板", `文字色 ${i + 1}`, c, best, dist < 40, dist >= 40 ? `色差 ${Math.round(dist)}` : "");
});
(A.tokens.accentColors || []).slice(0, 2).forEach((c, i) => {
  const { best, dist } = nearest(c, [...(B.tokens.accentColors || []), ...(B.tokens.backgroundColors || [])]);
  add("色板", `强调色 ${i + 1}`, c, best, dist < 40, dist >= 40 ? `色差 ${Math.round(dist)}` : "");
});

// ---------- 字号阶梯 ----------
const skipped = [];
const notCompared = [];
for (const k of ["h1", "h2", "h3", "body", "small", "button"]) {
  const a = A.tokens.type?.[k], b = B.tokens.type?.[k];
  if (!a) {
    notCompared.push(`${k} 字号(原站没读到)`);
    continue;
  }
  // 原站这个值取自没设字体的元素(family 是浏览器默认的 sans-serif 等),不是设计 token,不计分
  if (/^(sans-serif|serif|monospace|system-ui|-apple-system)$/i.test(String(a.family || "").trim())) {
    skipped.push(`${k} 字号:原站取自未设字体的元素(${a.size}, ${a.family}),不计分`);
    continue;
  }
  const sa = num(a.size), sb = num(b?.size);
  add("字体", `${k} 字号`, a.size, b?.size, within(sa, sb, 0.12));
  if (a.weight && b?.weight) add("字体", `${k} 字重`, a.weight, b.weight, Math.abs(num(a.weight) - num(b.weight)) <= 100);
}

// ---------- 布局 ----------
add("布局", "容器宽度", A.tokens.containerMaxWidth, B.tokens.containerMaxWidth, within(num(A.tokens.containerMaxWidth), num(B.tokens.containerMaxWidth), 0.12));
add("布局", "页面总高", A.pageHeight, B.pageHeight, within(A.pageHeight, B.pageHeight, 0.3), "±30% 内即可,文案不同高度会变");
if (A.nav?.present) {
  add("导航", "高度", A.nav.height, B.nav?.height, B.nav?.present && within(A.nav.height, B.nav.height, 0.25));
  add("导航", "定位", A.nav.position, B.nav?.position, A.nav.position === B.nav?.position);
  add("导航", "链接数", A.nav.visibleLinks, B.nav?.visibleLinks, Math.abs((A.nav.visibleLinks || 0) - (B.nav?.visibleLinks || 0)) <= 2);
  const blurA = A.nav.backdropFilter !== "none", blurB = (B.nav?.backdropFilter || "none") !== "none";
  add("导航", "背景模糊", blurA ? "有" : "无", blurB ? "有" : "无", blurA === blurB);
}

// ---------- 区块 / 幕 ----------
if (PINNED) {
  const sa = AP.scenes || [], sb = BP.scenes || [];
  add("幕", "幕数", sa.length, sb.length, Math.abs(sa.length - sb.length) <= 1);
  for (let i = 0; i < Math.min(sa.length, sb.length); i++) {
    const a = sa[i], b = sb[i];
    add("幕", `#${i} 轨道高度`, a.trackHeight, b.trackHeight, within(a.trackHeight, b.trackHeight, 0.2), "含和下一幕重叠的钉住时间");
    if (a.background) { const { best, dist } = nearest(a.background, [b.background].filter(Boolean)); add("幕", `#${i} 底色`, a.background, best, dist < 40, dist >= 40 && best ? `色差 ${Math.round(dist)}` : ""); }
    if (a.textColors?.[0]) { const { best, dist } = nearest(a.textColors[0], b.textColors || []); add("幕", `#${i} 文字色`, a.textColors[0], best, dist < 40, dist >= 40 && best ? `色差 ${Math.round(dist)}` : ""); }
    if (a.heading) {
      add("幕", `#${i} 标题字号`, a.heading.size, b.heading?.size, b.heading && within(num(a.heading.size), num(b.heading.size), 0.12));
      if (b.heading) add("幕", `#${i} 标题字重`, a.heading.weight, b.heading.weight, Math.abs(num(a.heading.weight) - num(b.heading.weight)) <= 100);
    }
    if (a.wipe) {
      add("幕", `#${i} 擦除顶点`, a.wipe.vertices, b.wipe?.vertices, b.wipe && a.wipe.vertices === b.wipe.vertices, "多边形顶点数 = 擦除形状");
      add("幕", `#${i} 擦除方向`, a.wipe.direction, b.wipe?.direction, b.wipe && a.wipe.direction === b.wipe.direction);
      add("幕", `#${i} 擦完进度`, a.wipe.doneAt, b.wipe?.doneAt, b.wipe && Math.abs(a.wipe.doneAt - b.wipe.doneAt) <= 0.2, "占轨道的比例");
    } else if (b.wipe) add("幕", `#${i} 擦除`, "无", "有", false, "原站这一幕没有擦除");
    add("幕", `#${i} 可见列数`, a.columns, b.columns, a.columns === b.columns);
    if (a.scrollDriven > 0) add("幕", `#${i} 滚动驱动`, `${a.scrollDriven} 个`, `${b.scrollDriven} 个`, b.scrollDriven > 0, "走马灯 / 滚入的内容");
    const imgA = (a.counts?.images || 0) + (a.counts?.videos || 0) > 0, imgB = (b.counts?.images || 0) + (b.counts?.videos || 0) > 0;
    if (imgA) add("幕", `#${i} 图片 / 视频`, "有", imgB ? "有" : "无", imgB);
    if ((a.counts?.buttons || 0) > 0) add("幕", `#${i} 按钮`, a.counts.buttons, b.counts?.buttons, (b.counts?.buttons || 0) > 0);
  }
} else {
const secA = A.sections || [], secB = B.sections || [];
const pairs = MAP || Array.from({ length: Math.min(secA.length, secB.length) }, (_, i) => [i, i]);
if (MAP) {
  const missing = secA.map((_, i) => i).filter((i) => !MAP.some(([a]) => a === i));
  add("区块", "对上的区块", `${secA.length} 块`, `${MAP.length} 块对上`, missing.length <= 1, missing.length ? `原站 #${missing.join(", #")} 没有对应` : "按 --map 人工对齐");
} else {
  add("区块", "数量", secA.length, secB.length, Math.abs(secA.length - secB.length) <= 1);
}
for (const [ia, ib] of pairs) {
  const a = secA[ia], b = secB[ib];
  if (!a || !b) continue;
  const i = MAP ? `${ia}→${ib}` : ia;
  const roleA = a.roleGuess || a.role, roleB = b.roleGuess || b.role;
  if (!MAP) add("区块", `#${i} 角色`, roleA, roleB, roleA === roleB, roleA !== roleB ? "规则猜的,看截图确认" : "");
  add("区块", `#${i} 列数`, a.layout?.columns, b.layout?.columns, a.layout?.columns === b.layout?.columns);
  add("区块", `#${i} 高度`, a.height, b.height, within(a.height, b.height, 0.35));
  const cardsA = a.counts?.cards || 0, cardsB = b.counts?.cards || 0;
  if (cardsA >= 2 || cardsB >= 2) add("区块", `#${i} 卡片数`, cardsA, cardsB, cardsA === cardsB);
  const animA = Boolean(a.effects?.animated), animB = Boolean(b.effects?.animated);
  if (animA) add("区块", `#${i} 动效`, "有", animB ? "有" : "无", animB);
}

}

// ---------- 按钮与圆角 ----------
for (const k of ["primary", "secondary"]) {
  const a = A.buttons?.[k], b = B.buttons?.[k];
  if (!a) {
    notCompared.push(`${k} 按钮(原站没读到)`);
    continue;
  }
  add("按钮", `${k} 高度`, a.height, b?.height, b && within(a.height, b.height, 0.15));
  add("按钮", `${k} 圆角`, a.radius, b?.radius, b && (isPill(a.radius) === isPill(b.radius)) && (isPill(a.radius) || within(num(a.radius), num(b.radius), 0.5)));
  const { best, dist } = nearest(a.background, [b?.background].filter(Boolean));
  add("按钮", `${k} 底色`, a.background, best, dist < 40);
  const hoverA = (A.interactions?.targets || []).find((t) => t.kind === `${k}-button`)?.hover?.length > 0;
  const hoverB = (B.interactions?.targets || []).find((t) => t.kind === `${k}-button`)?.hover?.length > 0;
  if (hoverA) add("按钮", `${k} 悬停`, "有", hoverB ? "有" : "无", hoverB);
}
if (A.tokens.radii?.[0]) add("圆角", "最常用", A.tokens.radii[0], B.tokens.radii?.[0], B.tokens.radii?.[0] && (isPill(A.tokens.radii[0]) === isPill(B.tokens.radii[0])) && (isPill(A.tokens.radii[0]) || within(num(A.tokens.radii[0]), num(B.tokens.radii[0]), 0.5)));
const shadowA = (A.tokens.shadows || []).length > 0, shadowB = (B.tokens.shadows || []).length > 0;
add("阴影", "是否使用", shadowA ? "有" : "无", shadowB ? "有" : "无", shadowA === shadowB, "克制项:原站没有阴影,预览也不该有");
const gradA = (A.effects?.gradients || []).length > 0, gradB = (B.effects?.gradients || []).length > 0;
add("渐变", "是否使用", gradA ? "有" : "无", gradB ? "有" : "无", gradA === gradB || gradB, gradB && !gradA ? "预览用渐变占位图片,允许" : "");

// ---------- 手机端 ----------
if (AM && BM) {
  add("手机", "导航折叠", AM.nav?.hasMenuButton ? "菜单按钮" : `${AM.nav?.visibleLinks ?? 0} 个链接`, BM.nav?.hasMenuButton ? "菜单按钮" : `${BM.nav?.visibleLinks ?? 0} 个链接`, Boolean(AM.nav?.hasMenuButton) === Boolean(BM.nav?.hasMenuButton));
  const mpairs = PINNED ? [] : MMAP || Array.from({ length: Math.min((AM.sections || []).length, (BM.sections || []).length) }, (_, i) => [i, i]);
  for (const [ia, ib] of mpairs) {
    const ca = AM.sections[ia]?.layout?.columns, cb = BM.sections[ib]?.layout?.columns;
    if (ca == null || cb == null) continue;
    if (ca !== 1 || cb !== 1) add("手机", `#${MMAP ? `${ia}→${ib}` : ia} 列数`, ca, cb, ca === cb);
  }
  const h1a = num(AM.tokens.type?.h1?.size), h1b = num(BM.tokens.type?.h1?.size);
  if (h1a) add("手机", "h1 字号", AM.tokens.type.h1.size, BM.tokens.type?.h1?.size, within(h1a, h1b, 0.15));
}

// ---------- 对比度调整 ----------
// 为了对比度达标改过的颜色(gate.mjs compare --contrast 传进来):原站这个颜色对应的色板 WARN 不扣分,逐条打印
const ci = args.indexOf("--contrast");
const contrast = ci > -1 && args[ci + 1] ? load(args[ci + 1]) : [];
const hex6 = (s) => /#[0-9a-f]{6}/i.exec(String(s || ""))?.[0].toLowerCase();
const excused = [];
for (const r of rows) {
  if (r.ok || r.group !== "色板") continue;
  const adj = contrast.find((a) => hex6(a.from) && hex6(a.from) === hex6(r.original));
  if (!adj) continue;
  r.ok = true;
  r.note = `对比度调整 ${adj.from} → ${adj.to}(${adj.where})`;
  excused.push({ item: r.item, ...adj });
}

// ---------- 输出 ----------
const pad = (s, w) => String(s).padEnd(w).slice(0, w);
let passed = 0;
console.log("");
console.log(`${pad("", 6)} ${pad("组", 6)} ${pad("项", 14)} ${pad("原站", 24)} ${pad("预览", 24)} 备注`);
console.log("-".repeat(96));
let lastGroup = "";
for (const r of rows) {
  if (r.ok) passed++;
  const g = r.group === lastGroup ? "" : r.group;
  lastGroup = r.group;
  console.log(`${pad(r.ok ? "PASS" : "WARN", 6)} ${pad(g, 6)} ${pad(r.item, 14)} ${pad(r.original, 24)} ${pad(r.preview, 24)} ${r.note}`);
}
console.log("-".repeat(96));
const score = rows.length ? Math.round((passed / rows.length) * 100) : 0;
for (const n of notes) console.log(`NOTE   ${n}`);
for (const n of skipped) console.log(`SKIP   ${n}`);
if (MAP) notCompared.push("区块角色(用了 --map)");
if (notCompared.length) console.log(`未比较 ${notCompared.join("、")}。这些项不进分数,要按 verify.md 第 7 节手量或看图补上`);
console.log(`得分 ${score} / 100(${passed} / ${rows.length} 项通过,计分方式:${PINNED ? "钉屏模式(按幕)" : MAP ? "--map 人工对齐" : "按序号"})。WARN 项逐个回看,不是每项都必须一致。`);

// 上传门槛(用户 2026-10-24 定):得分 ≥ 98,且色板、字号、区块数量没有 WARN。按未四舍五入的分数判断
const MIN_SCORE = 98;
const exact = rows.length ? (passed / rows.length) * 100 : 0;
const blocking = rows.filter(
  (r) => !r.ok && (r.group === "色板" || (r.group === "字体" && r.item.endsWith("字号")) || (r.group === "区块" && r.item === "数量") || (r.group === "幕" && r.item === "幕数")),
);
const reasons = [];
if (exact < MIN_SCORE) reasons.push(`得分 ${exact.toFixed(1)} < ${MIN_SCORE}`);
if (blocking.length) reasons.push(`关键项 WARN:${blocking.map((r) => `${r.group}/${r.item}`).join("、")}`);
console.log(
  reasons.length
    ? `结论   未达标,不能上传(${reasons.join(";")})`
    : `结论   量化达标(${score} ≥ ${MIN_SCORE},色板 / 字号 / 区块数量无 WARN);还要过 verify.md 第 7 节的人工检查才能上传`,
);
process.exitCode = reasons.length ? 2 : 0;
const ji = args.indexOf("--json");
if (ji > -1 && args[ji + 1]) {
  fs.writeFileSync(args[ji + 1], JSON.stringify({
    score: exact, rounded: score, pass: !reasons.length, reasons, mode: PINNED ? "pinned" : MAP ? "map" : "index",
    warns: rows.filter((r) => !r.ok).map((r) => `${r.group}/${r.item}`), excused, notCompared,
  }, null, 2));
}
