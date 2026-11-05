// 从创意网站画廊里找候选网站
//
// 用法:node scout.mjs <输出.json> [--industry 餐饮,旅行] [--style typographic,interactive](httpster 风格页) [--pages 3-4](httpster / minimal 翻页) [--limit 40] [--source typewolf,hoverstates,dark,curated,sitesee,csswinner,httpster,saas,commerce,ecomm,brutalist]
//   默认来源按「出好看站的概率」排:typewolf(排版)、hoverstates(编辑感)、dark、curated、sitesee、csswinner、httpster(按行业)、saas;commerce / ecomm 是电商专站,brutalist 失效链接多,都要显式加
//                     [--exclude <gap.json>](跳过 done 里的域名)[--keyword "coffee,bakery"]
//                     [--section 导航栏,页脚,价格表,FAQ,用户评价](功能区模式:按功能区类型选专门画廊 navbar.gallery / footer.design / saaslandingpage 的分类页,
//                       候选带 sections 字段;没有专门画廊的类型(Hero、功能介绍、数据展示、CTA、表单、网格)照常从创意画廊找,靠 screen.mjs --sections 识别)
//   来源还有 navbar(navbar.gallery)、footer(footer.design)、saas:pricing / saas:faq / saas:testimonials(saaslandingpage 的分类页,外链是带那个区块的具体页面)
//
// 每个来源只取外链和标题 / 标签,不下载对方的图片。来源说明见 references/sources.md。
// 输出:[{ url, domain, title, source, tags[], industries[] }],按行业匹配度排序、按域名去重
import { readFileSync, writeFileSync } from "node:fs";
import { get, sleep, domainOf, guessIndustry } from "./lib.mjs";

const args = process.argv.slice(2);
const out = args[0];
if (!out || out.startsWith("--")) { console.error("用法:node scout.mjs <输出.json> [--industry 餐饮,旅行] [--limit 40] [--source …] [--exclude gap.json] [--keyword …]"); process.exit(1); }
const opt = (k, d) => { const i = args.indexOf(k); return i > -1 && args[i + 1] ? args[i + 1] : d; };
const want = opt("--industry", "").split(",").map((s) => s.trim()).filter(Boolean);
const limit = Number(opt("--limit", 40));
// 功能区类型 → 专门画廊;没列的类型没有专门画廊,用创意画廊 + screen.mjs --sections 识别
const SECTION_SOURCES = { 导航栏: ["navbar"], 页脚: ["footer"], 价格表: ["saas:pricing"], FAQ: ["saas:faq"], 用户评价: ["saas:testimonials"] };
const wantSections = opt("--section", "").split(",").map((s) => s.trim()).filter(Boolean);
const defaultSources = wantSections.length
  ? [...new Set([...wantSections.flatMap((w) => SECTION_SOURCES[w] || []), ...(wantSections.some((w) => !SECTION_SOURCES[w]) ? ["typewolf", "hoverstates", "minimal", "httpster", "saas"] : [])])].join(",")
  : "typewolf,hoverstates,dark,curated,sitesee,csswinner,httpster,saas";
const sources = opt("--source", defaultSources).split(",").map((s) => s.trim());
const keywords = opt("--keyword", "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
// httpster 的 /style/ 分类页(typographic、non-standard-layout、interactive、scrolling-behaviour、brutalist、print、retro……)比行业页更容易出高分站
const styles = opt("--style", "").split(",").map((s) => s.trim()).filter(Boolean);
// --pages 3-4:翻到风格页 / 行业页的第 3–4 页(前两页已经扫过时用)
const [pFrom, pTo] = opt("--pages", "1-2").split("-").map(Number);
const pageUrls = (base) => Array.from({ length: pTo - pFrom + 1 }, (_, i) => (pFrom + i === 1 ? base : `${base}page/${pFrom + i}/`));
const exclude = new Set();
const ex = opt("--exclude", "");
if (ex) { try { for (const d of JSON.parse(readFileSync(ex, "utf8")).done || []) exclude.add(d); } catch { console.error("读不到 --exclude 文件,忽略"); } }

// 画廊自己、建站平台、社交平台不算候选
const SKIP = /(^|\.)(navbar\.gallery|footer\.design|gmpg\.org|substack\.com|dub\.sh|saasinterface\.com|supercharged\.design|website-files\.com|googleapis\.com|gstatic\.com|httpster\.net|dark\.design|curated\.design|hoverstat\.es|saaslandingpage\.com|brutalistwebsites\.com|framer\.com|framer\.link|webflow\.com|vercel\.com|x\.com|twitter\.com|instagram\.com|linkedin\.com|dribbble\.com|behance\.net|github\.com|youtube\.com|vimeo\.com|plausible\.io|google\.com|apple\.com|readymag\.com|mobbin\.com|producthunt\.com|y5k\.design|motionsites\.ai|saasinterface\.com|nucleoapp\.com|dive\.club|craftwork\.design|typewolf\.com|sitesee\.co|commerce\.design|ecomm\.design|csswinner\.com|jeremiahshoaf\.com|minimal\.gallery)$/i;
// Design Vault 行业 → httpster 的 /type/ 分类
const HTTPSTER_TYPES = { 电商: ["online-store", "fashion", "beauty", "craft"], AI: ["application-or-software", "product"], SaaS: ["application-or-software", "product", "service"], 金融科技: ["finance"], 作品集: ["art-and-photography", "design-and-illustration", "showcase", "motion", "production", "architecture-and-industrial-design"], 教育: ["education"], 医疗健康: ["health", "beauty", "sport"], 旅行: ["travel"], 餐饮: ["food-drink"], 房地产: ["property", "architecture-and-industrial-design"], 游戏: ["product"], Web3: ["finance"] };

const found = new Map(); // domain → entry
function add(e) {
  const domain = domainOf(e.url);
  if (!domain || SKIP.test(domain) || exclude.has(domain) || found.has(domain) || /\.(png|jpe?g|webp|gif|svg|css|js|xml|json|woff2?|pdf)(\?|$)/i.test(e.url)) return;
  const text = `${e.title} ${e.tags.join(" ")} ${domain}`;
  e.domain = domain; e.url = e.url.replace(/[?&]ref=[^&]*$/, "").replace(/\?$/, "");
  e.industries = guessIndustry(text);
  if (e.sections) e.sections = [...new Set(e.sections)]; // 专门画廊给的功能区线索(导航栏 / 页脚 / 价格表……),screen.mjs --sections 再核实
  found.set(domain, e);
}
const attr = (html, re) => { const m = re.exec(html); return m ? m[1] : null; };
const title = (html) => (attr(html, /<title>([^<]*)<\/title>/i) || "").replace(/\s*[—|–-]\s*(Httpster|Dark|Curated|Hoverstates|SaaS Landing Page).*$/i, "").trim();
// 详情页里第一个指向站外、不是画廊 / 平台的链接
function outbound(html, selfRe) {
  for (const m of html.matchAll(/href="(https?:\/\/[^"#]+)"/g)) { const d = domainOf(m[1]); if (d && !selfRe.test(d) && !SKIP.test(d) && !/\.(png|jpg|jpeg|webp|svg|css|js|xml|json|woff2?)(\?|$)/i.test(m[1])) return m[1]; }
  return null;
}
async function details(name, urls, selfRe, tagRe) {
  let n = 0;
  for (const u of urls) {
    if (n >= limit) break; // 每个来源最多取 limit 个,后面按行业排序再截断
    const r = get(u); if (r.status !== 200) continue;
    const link = outbound(r.body, selfRe); if (!link) continue;
    const tags = tagRe ? [...new Set([...r.body.matchAll(tagRe)].map((m) => m[1]))] : [];
    add({ url: link, title: title(r.body), source: name, tags, via: u });
    n++; await sleep(300);
  }
  return n;
}

const log = (s) => console.log(s);
for (const s of sources) {
  const before = found.size;
  if (s === "httpster") {
    // 有 /websites.json 索引;按行业用 /type/<x>/ 列表页(前 2 页),没指定行业时用首页
    const lists = styles.length ? styles.flatMap((t) => pageUrls(`https://httpster.net/style/${t}/`)) : want.length ? want.flatMap((w) => (HTTPSTER_TYPES[w] || []).flatMap((t) => pageUrls(`https://httpster.net/type/${t}/`))) : pageUrls("https://httpster.net/");
    // 记住每个详情页是从哪个行业的 /type/ 列表来的,比标题关键词可靠
    const pages = new Map();
    for (const l of [...new Set(lists)]) {
      const ind = want.filter((w) => (HTTPSTER_TYPES[w] || []).some((t) => l.includes(`/type/${t}/`)));
      const r = get(l); if (r.status === 200) for (const m of r.body.matchAll(/href="(\/website\/[^"]+)"/g)) { const u = `https://httpster.net${m[1]}`; pages.set(u, [...new Set([...(pages.get(u) || []), ...ind])]); }
    }
    await details("httpster", [...pages.keys()], /httpster\.net$/i, /href="\/(?:type|style)\/([a-z0-9-]+)\/"[^>]*class="[^"]*(?:WebsiteView|tag)[^"]*"/g);
    for (const e of found.values()) if (e.source === "httpster" && pages.get(e.via)?.length) e.industries = [...new Set([...pages.get(e.via), ...e.industries.filter((i) => i !== "其他")])];
  } else if (s === "dark") {
    const pages = [];
    for (const l of ["https://www.dark.design/", "https://www.dark.design/?page=2", "https://www.dark.design/templates"]) { const r = get(l); if (r.status === 200) for (const m of r.body.matchAll(/href="(\/site\/[^"]+)"/g)) { const u = `https://www.dark.design${m[1]}`; if (!pages.includes(u)) pages.push(u); } }
    await details("dark.design", pages.slice(0, limit), /dark\.design$/i, null);
  } else if (s === "curated") {
    const pages = new Set();
    for (const p of ["https://www.curated.design/", "https://www.curated.design/sites/page/2/", "https://www.curated.design/sites/page/3/", "https://www.curated.design/sites/page/4/"]) { const r = get(p); if (r.status === 200) for (const m of r.body.matchAll(/href="(\/sites\/s\/\d+\/)"/g)) pages.add(`https://www.curated.design${m[1]}`); }
    await details("curated.design", [...pages].slice(0, limit), /curated\.design$/i, null);
  } else if (s === "hoverstates") {
    const r = get("https://www.hoverstat.es/"), r2 = get("https://www.hoverstat.es/archive/");
    r.body += r2.status === 200 ? r2.body : "";
    if (r.status === 200) for (const m of [...r.body.matchAll(/<a [^>]*href="(https?:\/\/[^"]+)"[^>]*rel="noopener noreferrer"[^>]*>/g)].slice(0, limit)) add({ url: m[1], title: domainOf(m[1]), source: "hoverstates", tags: ["editorial", "experimental"] });
  } else if (s === "saas") {
    const pages = new Set();
    for (const p of ["https://saaslandingpage.com/", "https://saaslandingpage.com/page/2/"]) { const r = get(p); if (r.status === 200) for (const m of r.body.matchAll(/href="(https:\/\/saaslandingpage\.com\/[a-z0-9-]+\/)"/g)) if (!/\/(category|tag|page|about|submit|newsletter|pricing|ads|privacy|terms|testimonials|templates|blog|login|signup)\/$/.test(m[1])) pages.add(m[1]); }
    await details("saaslandingpage", [...pages].slice(0, limit), /saaslandingpage\.com$/i, null);
    for (const e of found.values()) if (e.source === "saaslandingpage" && !e.industries.includes("SaaS")) e.industries.unshift("SaaS");
  } else if (s === "brutalist") {
    const r = get("https://brutalistwebsites.com/");
    if (r.status === 200) { let n = 0; for (const m of r.body.matchAll(/<a [^>]*href="(https?:\/\/[^"]+)"[^>]*>/g)) { if (n >= limit) break; const before = found.size; add({ url: m[1], title: domainOf(m[1]), source: "brutalistwebsites", tags: ["brutalist"] }); if (found.size > before) n++; } }
  } else if (s === "typewolf") {
    // 每日一站,全是排版讲究的站(审美分高的概率大);详情页里 rel="nofollow" 的外链就是原站
    const r = get("https://typewolf.com/site-of-the-day");
    const pages = [...new Set([...r.body.matchAll(/href="(\/site-of-the-day\/[a-z0-9-]+)"/g)].map((m) => `https://typewolf.com${m[1]}`))];
    await details("typewolf", pages.slice(0, limit), /typewolf\.com$/i, /class="highlight-color">([^<]{2,40})</g);
  } else if (s === "sitesee") {
    const r = get("https://sitesee.co/");
    const pages = [...new Set([...r.body.matchAll(/href="(\/entry\/[a-z0-9-]+)"/g)].map((m) => `https://sitesee.co${m[1]}`))];
    await details("sitesee", pages.slice(0, limit), /sitesee\.co$|do\.co$|openscreenshot\.app$/i, null);
  } else if (s === "commerce") {
    // 电商专站:列表链接本身就带原站域名 /websites/www.xxx.com
    for (const l of ["https://commerce.design/", "https://commerce.design/websites?page=2"]) { const r = get(l); if (r.status !== 200) continue; for (const m of r.body.matchAll(/href="\/websites\/([a-z0-9.-]+\.[a-z]+)"/g)) add({ url: `https://${m[1]}/`, title: m[1].replace(/^www\./, ""), source: "commerce.design", tags: ["ecommerce"] }); }
    for (const e of found.values()) if (e.source === "commerce.design" && !e.industries.includes("电商")) e.industries.unshift("电商");
  } else if (s === "ecomm") {
    const r = get("https://ecomm.design/");
    if (r.status === 200) for (const m of [...r.body.matchAll(/<a href="(https?:\/\/[^"?]+)\?ref=ecommdesign"[^>]*class="[^"]*site-link/g)].slice(0, limit)) add({ url: m[1], title: domainOf(m[1]), source: "ecomm.design", tags: ["ecommerce"] });
    for (const e of found.values()) if (e.source === "ecomm.design" && !e.industries.includes("电商")) e.industries.unshift("电商");
  } else if (s === "csswinner") {
    for (const l of ["https://www.csswinner.com/", "https://www.csswinner.com/winners", "https://www.csswinner.com/nominees"]) { const r = get(l); if (r.status !== 200) continue; for (const m of r.body.matchAll(/<a href="(https?:\/\/[^"]+)" class="view-site"/g)) add({ url: m[1], title: domainOf(m[1]), source: "csswinner", tags: [] }); }
  } else if (s === "minimal") {
    // minimal.gallery:/websites/ 列表页直接带外链(class="site-button" title="Visit website"),132 页;用 --pages 翻页
    for (const l of pageUrls("https://minimal.gallery/websites/")) {
      const r = get(l); if (r.status !== 200) continue;
      for (const m of r.body.matchAll(/<a href="(https?:\/\/[^"]+)"[^>]*class="site-button"[^>]*title="Visit website"[^>]*aria-label="Visit ([^"]*?) website"/g)) add({ url: m[1].replace(/\?ref=minimal\.gallery$/, ""), title: m[2], source: "minimal.gallery", tags: ["minimal"] });
      await sleep(300);
    }
  } else if (s === "navbar") {
    // navbar.gallery:首页直接列外链(Framer 站,翻页靠 JS,只取首页);全是导航栏专门收录
    const r = get("https://www.navbar.gallery/");
    if (r.status === 200) for (const m of [...r.body.matchAll(/href="(https?:\/\/[^"#?]+)"/g)].slice(0, limit * 3)) add({ url: m[1], title: domainOf(m[1]), source: "navbar.gallery", tags: ["navbar"], sections: ["导航栏"] });
  } else if (s === "footer") {
    // footer.design:首页 + /sites/<slug> 详情页都直接列外链(详情页里还有同类站);全是页脚专门收录
    const r = get("https://www.footer.design/");
    const pages = r.status === 200 ? [...new Set([...r.body.matchAll(/href="(\/sites\/[a-z0-9-]+)"/g)].map((m) => `https://www.footer.design${m[1]}`))] : [];
    const bodies = [r.body];
    for (const u of pages.slice(0, limit)) { const d = get(u); if (d.status === 200) bodies.push(d.body); await sleep(300); }
    for (const b of bodies) for (const m of b.matchAll(/href="(https?:\/\/[^"#?]+)"/g)) add({ url: m[1], title: domainOf(m[1]), source: "footer.design", tags: ["footer"], sections: ["页脚"] });
  } else if (s.startsWith("saas:")) {
    // saaslandingpage 的分类页:/pricing/、/faq/、/testimonials/(+ /page/N/),列表里的外链是带那个区块的具体页面(例如 xxx.com/pricing)
    const cat = s.slice(5);
    const secName = { pricing: "价格表", faq: "FAQ", testimonials: "用户评价" }[cat];
    if (!secName) { log(`未知 saas 分类 ${cat}(支持 pricing / faq / testimonials),跳过`); continue; }
    for (const l of pageUrls(`https://saaslandingpage.com/${cat}/`)) {
      const r = get(l); if (r.status !== 200) continue;
      let n = 0;
      for (const m of r.body.matchAll(/<a [^>]*href="(https?:\/\/[^"#]+)"[^>]*>/g)) { if (n >= limit) break; const before = found.size; add({ url: m[1].replace(/\?utm[^"]*$/, ""), title: domainOf(m[1]), source: `saaslandingpage/${cat}`, tags: ["saas", cat], sections: [secName] }); if (found.size > before) n++; }
      await sleep(300);
    }
    for (const e of found.values()) if (e.source === `saaslandingpage/${cat}` && !e.industries.includes("SaaS")) e.industries.unshift("SaaS");
  } else log(`未知来源 ${s},跳过`);
  log(`${s}: +${found.size - before}`);
}

let list = [...found.values()];
if (keywords.length) list = list.filter((e) => keywords.some((k) => `${e.title} ${e.tags.join(" ")} ${e.domain}`.toLowerCase().includes(k)));
const score = (e) => (want.length ? want.reduce((s, w, i) => s + (e.industries.includes(w) ? want.length - i : 0), 0) : 0) + (wantSections.length ? wantSections.reduce((s, w, i) => s + ((e.sections || []).includes(w) ? wantSections.length - i : 0), 0) : 0) + (e.tags.length ? 0.5 : 0);
list.sort((a, b) => score(b) - score(a));
list = list.slice(0, limit);
writeFileSync(out, JSON.stringify(list, null, 2));
log(`候选 ${list.length} 个(去重、排除已做过的 ${exclude.size} 个),写入 ${out}`);
for (const e of list.slice(0, 15)) log(`  ${e.domain.padEnd(32)} ${e.industries.join("/")}${e.sections ? "  [" + e.sections.join("/") + "]" : ""}  ${e.source}  ${e.title.slice(0, 40)}`);
