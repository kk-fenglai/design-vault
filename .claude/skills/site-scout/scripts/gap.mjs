// 仓库缺口:哪些分类模板最少,以及哪些域名已经做过(不要重复抽)
//
// 用法:node gap.mjs <design-vault 仓库根目录> <输出.json> [--site https://design-vault-chi.vercel.app]
//
// 数据来源:线上 /llms.txt(已发布模板,按分类列出)+ template-inbox/*/meta.json(做好还没上传的)
//         + template-inbox/*/README.md 的「来源:」行 + template-inbox/_scout/ledger.json(本 skill 的台账)
// 输出:{ site: { 分类: { online, inbox } }, section: {...}, thin: ["餐饮", "旅行", …](由少到多), done: ["onseis.com", …] }
import { readFileSync, readdirSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { get, INDUSTRIES, SECTION_TYPES, CATEGORY_ZH, domainOf } from "./lib.mjs";

const args = process.argv.slice(2);
const root = args[0], out = args[1];
if (!root || !out) { console.error("用法:node gap.mjs <仓库根目录> <输出.json> [--site <网址>]"); process.exit(1); }
const si = args.indexOf("--site");
const site = si > -1 ? args[si + 1] : "https://design-vault-chi.vercel.app";

const counts = { site: Object.fromEntries(INDUSTRIES.map((k) => [k, { online: 0, inbox: 0 }])), section: Object.fromEntries(SECTION_TYPES.map((k) => [k, { online: 0, inbox: 0 }])) };
const notes = [];

// 1. 线上
const r = get(`${site}/llms.txt`);
if (r.status === 200 && r.body.includes("## ")) {
  let scope = null, cat = null;
  for (const line of r.body.split("\n")) {
    if (/^## Industry Sites/i.test(line)) scope = "site";
    else if (/^## Section Templates/i.test(line)) scope = "section";
    else if (/^## /.test(line)) scope = null;
    else if (/^### /.test(line) && scope) cat = CATEGORY_ZH[line.slice(4).trim().toLowerCase()] ?? null;
    else if (/^- \[/.test(line) && scope && cat && counts[scope][cat]) counts[scope][cat].online++;
  }
} else notes.push(`线上 llms.txt 读不到(HTTP ${r.status}),只按 template-inbox 统计`);

// 2. template-inbox:meta.json 计数,README 来源行 + 台账收集已做过的域名
const inbox = join(root, "template-inbox");
const done = new Set();
if (existsSync(inbox)) {
  for (const d of readdirSync(inbox, { withFileTypes: true })) {
    if (!d.isDirectory() || d.name.startsWith("_")) continue;
    const meta = join(inbox, d.name, "meta.json"), readme = join(inbox, d.name, "README.md");
    if (existsSync(meta)) {
      try { const m = JSON.parse(readFileSync(meta, "utf8")); const sc = m.scope === "section" ? "section" : "site"; if (counts[sc][m.category]) counts[sc][m.category].inbox++; } catch { notes.push(`${d.name}/meta.json 不是合法 JSON`); }
    }
    if (existsSync(readme)) { const m = /来源[::]\s*(https?:\/\/\S+?)[)(\s]/.exec(readFileSync(readme, "utf8")); if (m) done.add(domainOf(m[1])); }
    done.add(d.name.replace(/-\d{8}$/, "").replace(/-(hero|nav|navbar|footer|pricing|faq|cta|features|grid|stats|testimonials|form)(-\d{8})?$/, ""));
  }
  const ledger = join(inbox, "_scout", "ledger.json");
  if (existsSync(ledger)) { try { for (const e of JSON.parse(readFileSync(ledger, "utf8"))) if (e.domain) done.add(e.domain); } catch { notes.push("ledger.json 不是合法 JSON"); } }
}

const thin = INDUSTRIES.filter((k) => k !== "其他").map((k) => [k, counts.site[k].online + counts.site[k].inbox]).sort((a, b) => a[1] - b[1]);
const thinSection = SECTION_TYPES.map((k) => [k, counts.section[k].online + counts.section[k].inbox]).sort((a, b) => a[1] - b[1]);
const result = { generatedAt: new Date().toISOString(), site, counts, thin: thin.map(([k]) => k), thinCounts: Object.fromEntries(thin), thinSection: thinSection.map(([k]) => k), done: [...done].filter(Boolean).sort(), notes };
writeFileSync(out, JSON.stringify(result, null, 2));
console.log("行业整站(线上+待传,由少到多):", thin.map(([k, n]) => `${k} ${n}`).join(" · "));
console.log("功能区:", thinSection.map(([k, n]) => `${k} ${n}`).join(" · "));
console.log(`已做过 ${done.size} 个域名;写入 ${out}`);
for (const n of notes) console.log("NOTE", n);
