// 分类页的网址。slug 一旦上线就不要改:搜索引擎和外部链接已经记住它了
import { type CategoryRef, INDUSTRIES, INNER_TYPES, type ItemSummary, type Scope, SCOPE_CATEGORIES, SCOPE_PATH, SCOPES, SECTION_TYPES } from "./types.ts";

const SLUGS = {
  site: {
    电商: "ecommerce",
    AI: "ai",
    SaaS: "saas",
    金融科技: "fintech",
    作品集: "portfolio",
    教育: "education",
    医疗健康: "healthcare",
    旅行: "travel",
    餐饮: "food-and-drink",
    房地产: "real-estate",
    游戏: "gaming",
    Web3: "web3",
    其他: "other",
  } satisfies Record<(typeof INDUSTRIES)[number], string>,
  section: {
    导航栏: "navbar",
    "Hero 首屏": "hero",
    功能介绍: "features",
    "产品/作品网格": "product-grid",
    数据展示: "stats",
    用户评价: "testimonials",
    价格表: "pricing",
    FAQ: "faq",
    "CTA 横幅": "cta",
    "表单/登录": "forms",
    页脚: "footer",
  } satisfies Record<(typeof SECTION_TYPES)[number], string>,
  inner: {
    "AI 对话": "ai-chat",
    仪表盘: "dashboard",
    "数据表格/列表": "data-table",
    详情页: "detail-page",
    "编辑器/画布": "editor",
    设置与账号: "settings",
    "消息/收件箱": "inbox",
    个人主页: "profile",
    "购物车/结账": "checkout",
    "文档/阅读": "docs",
    其他: "other",
  } satisfies Record<(typeof INNER_TYPES)[number], string>,
};

/** 一个分类自己的页面,如 /sites/real-estate。列表页内的筛选仍是 types.ts 的 categoryPath() */
export function categoryPagePath({ scope, category }: CategoryRef) {
  const slug = (SLUGS[scope] as Record<string, string>)[category];
  return slug ? `${SCOPE_PATH[scope]}/${slug}` : SCOPE_PATH[scope];
}

export function categoryFromSlug(scope: Scope, slug: string): CategoryRef | null {
  const category = SCOPE_CATEGORIES[scope].find((c) => (SLUGS[scope] as Record<string, string>)[c] === slug);
  return category ? { scope, category } : null;
}

/** 少于这个数的分类内容太薄:页面照常能开,但不让搜索引擎收录,也不进 sitemap 和 llms */
const MIN_INDEXED = 3;
export const isIndexed = (count: number) => count >= MIN_INDEXED;

/** 可以收录的分类和它们的模板,顺序同分类表;items 要传已发布的 */
export function indexedCategories<T extends Pick<ItemSummary, "scope" | "category">>(items: T[]) {
  return SCOPES.flatMap((scope) => SCOPE_CATEGORIES[scope].map((category) => ({ scope, category, items: items.filter((i) => i.scope === scope && i.category === category) }))).filter((c) =>
    isIndexed(c.items.length),
  );
}
