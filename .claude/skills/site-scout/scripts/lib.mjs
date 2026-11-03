// site-scout 公共工具:用 curl 取网页(走系统代理,Node 的 fetch 不读 HTTPS_PROXY)、分类表、行业猜测
import { execFileSync } from "node:child_process";

export const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36";

/** GET 一个地址,返回 { status, body };失败返回 status 0 */
export function get(url, { timeout = 30 } = {}) {
  try {
    const out = execFileSync("curl", ["-sS", "-L", "--max-time", String(timeout), "-A", UA, "-w", "\n@@STATUS@@%{http_code}", url], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] });
    const i = out.lastIndexOf("\n@@STATUS@@");
    return { status: Number(out.slice(i + 11)) || 0, body: out.slice(0, i) };
  } catch {
    return { status: 0, body: "" };
  }
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function domainOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return "";
  }
}

// 和 design-vault/src/lib/types.ts 保持一致
export const INDUSTRIES = ["电商", "AI", "SaaS", "金融科技", "作品集", "教育", "医疗健康", "旅行", "餐饮", "房地产", "游戏", "Web3", "其他"];
export const SECTION_TYPES = ["导航栏", "Hero 首屏", "功能介绍", "产品/作品网格", "数据展示", "用户评价", "价格表", "FAQ", "CTA 横幅", "表单/登录", "页脚"];
// llms.txt 里的英文标题 → 中文分类(同 src/lib/i18n.ts 的 CATEGORY_EN)
export const CATEGORY_EN = {
  导航栏: "Navbar", "Hero 首屏": "Hero", 功能介绍: "Features", "产品/作品网格": "Product / work grid", 数据展示: "Stats", 用户评价: "Testimonials", 价格表: "Pricing", FAQ: "FAQ", "CTA 横幅": "CTA banner", "表单/登录": "Forms / login", 页脚: "Footer",
  电商: "E-commerce", AI: "AI", SaaS: "SaaS", 金融科技: "Fintech", 作品集: "Portfolio", 教育: "Education", 医疗健康: "Health", 旅行: "Travel", 餐饮: "Food & drink", 房地产: "Real estate", 游戏: "Gaming", Web3: "Web3", 其他: "Other",
};
export const CATEGORY_ZH = Object.fromEntries(Object.entries(CATEGORY_EN).map(([zh, en]) => [en.toLowerCase(), zh]));

// 画廊的类型标签 / 标题关键词 → 行业。只是排序用的线索,最终分类由 Claude 看过页面再定
const HINTS = [
  ["电商", /\b(shop|store|commerce|boutique|retail|merch|apparel|sneaker|jewel|perfume|skincare|beauty|fashion|online-store|product)\b/i],
  ["AI", /\b(ai|gpt|llm|agent|neural|machine learning|copilot|assistant)\b/i],
  ["SaaS", /\b(saas|app|software|platform|dashboard|workflow|analytics|api|developer|tool|startup|application-or-software)\b/i],
  ["金融科技", /\b(bank|pay|payment|finance|fintech|invest|wallet|card|insurance|capital|fund)\b/i],
  ["Web3", /\b(web3|crypto|nft|dao|blockchain|token|defi|chain)\b/i],
  ["作品集", /\b(studio|portfolio|designer|photograph|agency|film|director|creative|illustrat|art-and-photography|design-and-illustration|showcase|motion|production|architect)\b/i],
  ["教育", /\b(school|course|learn|academy|education|university|class|tutor|bootcamp)\b/i],
  ["医疗健康", /\b(health|clinic|care|medical|therapy|dental|wellness|pharma|hospital|fitness)\b/i],
  ["旅行", /\b(travel|hotel|trip|resort|tour|flight|destination|villa|camp)\b/i],
  ["餐饮", /\b(restaurant|coffee|cafe|food|wine|bakery|drink|kitchen|bar|brew|chef|food-drink)\b/i],
  ["房地产", /\b(estate|property|realty|apartment|residence|housing|interior|living)\b/i],
  ["游戏", /\b(game|gaming|play|esports|arcade|studio games)\b/i],
];
export function guessIndustry(text) {
  const hits = HINTS.filter(([, re]) => re.test(text)).map(([k]) => k);
  return hits.length ? hits : ["其他"];
}
