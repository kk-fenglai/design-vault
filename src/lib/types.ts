export type ItemKind = "html" | "site" | "media" | "snippet";
export type SourceLang = "tsx" | "jsx" | "vue" | "html";
export type Status = "published" | "draft";

export interface VaultItem {
  id: string;
  title: string;
  description: string;
  /** 中文版标题 / 简介 / 标签(可选):title、description、tags 存英文,中文界面优先显示这三项,没填就退回英文 */
  titleZh?: string;
  descriptionZh?: string;
  tagsZh?: string[];
  /** 行业整站 / 功能区 / 内页,见 SCOPES */
  scope: Scope;
  /** 取 SCOPE_CATEGORIES[scope] 里的一项 */
  category: string;
  tags: string[];
  /** 决定预览方式:html/site 用 iframe,media 用图片视频,snippet 只有文本 */
  kind: ItemKind;
  /** html/site:入口 HTML 在条目目录内的相对路径 */
  entry?: string;
  /** 原始上传文件(用于下载),条目目录内相对路径 */
  file?: string;
  /** 卡片预览媒体,条目目录内相对路径 */
  cover?: string;
  coverType?: "image" | "video";
  /** 可下载的 3D 模型(glb/gltf/fbx/obj/zip),条目目录内相对路径 model-<时间>.<ext> */
  model?: string;
  /** 3D 模型的原始文件名,下载时用 */
  modelName?: string;
  /** 按 docs/design-prompt-spec.md 写的设计提示词 */
  prompt?: string;
  /** 参考源码,默认 React + Tailwind */
  source?: { code: string; lang: SourceLang };
  /** 草稿只在后台可见 */
  status: Status;
  featured: boolean;
  views: number;
  createdAt: string;
  /** 第一次发布的时间,只由 publish.ts 的 setStatus() 写,下架再发布不变;旧数据没有,显示和排序用 addedAt() */
  publishedAt?: string;
}

export const SECTION_TYPES = [
  "导航栏",
  "Hero 首屏",
  "功能介绍",
  "产品/作品网格",
  "数据展示",
  "用户评价",
  "价格表",
  "FAQ",
  "CTA 横幅",
  "表单/登录",
  "页脚",
] as const;

export const INDUSTRIES = [
  "电商",
  "AI",
  "SaaS",
  "金融科技",
  "作品集",
  "教育",
  "医疗健康",
  "旅行",
  "餐饮",
  "房地产",
  "游戏",
  "Web3",
  "其他",
] as const;

export const INNER_TYPES = [
  "AI 对话",
  "仪表盘",
  "数据表格/列表",
  "详情页",
  "编辑器/画布",
  "设置与账号",
  "消息/收件箱",
  "个人主页",
  "购物车/结账",
  "文档/阅读",
  "其他",
] as const;

/** 模板类型注册表;顺序也是后台下拉、筛选的显示顺序 */
export const SCOPES = ["site", "section", "inner"] as const;
export type Scope = (typeof SCOPES)[number];

export const SCOPE_CATEGORIES: Record<Scope, readonly string[]> = {
  site: INDUSTRIES,
  section: SECTION_TYPES,
  inner: INNER_TYPES,
};

export const SCOPE_PATH: Record<Scope, string> = {
  site: "/sites",
  section: "/sections",
  inner: "/inner",
};

/** 接口、上传脚本收到的 scope 在这里解析,不认识的值返回 undefined */
export function parseScope(value: unknown): Scope | undefined {
  return SCOPES.find((s) => s === value);
}

/** 分类不在当前 scope 的列表里时,回退到列表最后一项(页脚 / 其他) */
export function normalizeCategory(scope: Scope, category: string) {
  const list = SCOPE_CATEGORIES[scope];
  return list.includes(category) ? category : list[list.length - 1];
}

export const SOURCE_LANGS: SourceLang[] = ["tsx", "jsx", "vue", "html"];

/** 中英文是否填齐:标题两种语言都必填;简介、标签可以不填,但填了一种语言就要两种都填(发布和表单保存都检查) */
export function hasBilingualText(i: { title: string; titleZh?: string; description: string; descriptionZh?: string; tags: string[]; tagsZh?: string[] }) {
  const titles = Boolean(i.title.trim() && i.titleZh?.trim());
  const descriptions = Boolean(i.description.trim()) === Boolean(i.descriptionZh?.trim());
  const tags = i.tags.length > 0 === Boolean(i.tagsZh?.length);
  return titles && descriptions && tags;
}

/** 单页 HTML 下载后的文件名。预览栏和「HTML」标签两个下载按钮共用,不要各写各的 */
export const htmlFilename = (item: Pick<VaultItem, "title">) => `${item.title}.html`;

/** 条目内文件的访问地址;base 是站长预览草稿用的签名前缀(auth.ts 的 draftFilesBase) */
export function fileUrl(id: string, rel: string, base = `/files/${id}`) {
  return `${base}/${rel.split("/").map(encodeURIComponent).join("/")}`;
}

/** 模板有没有预览(页面、截图或录屏)。预览面板的「没有预览」和使用步骤都用它,不要各写各的 */
export const hasPreview = (item: Pick<VaultItem, "entry" | "cover">) => Boolean(item.entry || item.cover);

/**
 * 模板页面在预览框和新窗口里的地址。中文界面带上 ?lang=zh,模板打开就是中文;沙箱里读不到本站的 cookie,只能靠地址传。
 * 模板页面默认英文,所以英文不带参数。version 变化时换地址,替换文件后强制刷新
 */
export function previewPageUrl(fileAddress: string, locale: "zh" | "en", version?: number) {
  const query = new URLSearchParams();
  if (version) query.set("v", String(version));
  if (locale === "zh") query.set("lang", "zh");
  return query.size ? `${fileAddress}?${query}` : fileAddress;
}

/**
 * 列表页用的精简字段,也是 db.json 里每条记录的样子;
 * 提示词和源码全文另存在 content/<id>.json,只有详情页和后台编辑才读
 */
export type ItemSummary = Omit<VaultItem, "prompt" | "source"> & {
  hasPrompt: boolean;
  hasSource: boolean;
  /** 卡片文本预览:提示词或源码的开头,只给既没封面也没 HTML 预览的模板,而且只在后台有(listItems 的 includeDrafts) */
  excerpt?: string;
};

export function summarize(item: VaultItem | ItemSummary): ItemSummary {
  if ("hasPrompt" in item) return item;
  const { prompt, source, ...rest } = item;
  return {
    ...rest,
    hasPrompt: Boolean(prompt),
    hasSource: Boolean(source),
    excerpt: rest.cover || rest.entry ? undefined : (prompt ?? source?.code)?.slice(0, 600),
  };
}

/** 搜索结果只需要这几个字段 */
export type SearchHit = Pick<ItemSummary, "id" | "title" | "titleZh" | "category" | "scope" | "kind" | "tags" | "tagsZh">;

export type CategoryRef = { scope: Scope; category: string };

/** 列表页的某个分类 */
export function categoryPath({ scope, category }: CategoryRef) {
  return `${SCOPE_PATH[scope]}?cat=${encodeURIComponent(category)}`;
}

/** 访客搜「行业 + 区块」、但没有两样都符合的模板时:认出的两个分类(按中文存储),和实际列出了哪几组替代 */
export type NearMiss = { section: string; industry: string; lists: "both" | "section" | "site" };

/** GET /api/search 的响应 */
export type SearchResult = {
  items: SearchHit[];
  /** 命中总数,可能比 items 多 */
  total: number;
  /** 结果没列全时可以去看全部的分类:超过一半结果所在的那个;nearMiss 时是没列全的那一组 */
  mainCategory?: CategoryRef;
  /** 有它就表示结果都不是完全匹配:界面要说明,按回车不打开 */
  nearMiss?: NearMiss;
  /** 没有结果时推荐的分类 */
  suggestions: CategoryRef[];
};
