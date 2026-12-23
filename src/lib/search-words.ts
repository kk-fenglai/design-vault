// 搜索用的词表:访客的说法 → 他要的是哪类模板。纯数据,匹配规则在 search.ts。
import type { INDUSTRIES, INNER_TYPES, Scope, SECTION_TYPES } from "./types.ts";

/** 一类模板:某个分类、整个大类(不写 category),或免费样板 */
export type Target = { scope: Scope; category?: string } | "free";

const site = (...categories: (typeof INDUSTRIES)[number][]): Target[] => categories.map((category) => ({ scope: "site", category }));
const section = (...categories: (typeof SECTION_TYPES)[number][]): Target[] => categories.map((category) => ({ scope: "section", category }));
const inner = (...categories: (typeof INNER_TYPES)[number][]): Target[] => categories.map((category) => ({ scope: "inner", category }));

export type Concept = {
  /** 同一个意思的说法(中英、常见错写) */
  words: string[];
  /** 相近但不等同的词,越靠前越接近 */
  near?: string[];
  /** 指的是哪类模板,越靠前越贴切;这些类排在碰巧写到同一个词的模板前面,没结果时也推荐它们 */
  targets: Target[];
  /** true:说的就是这一类,属于它就算命中。不写:还得在文字里找到依据,「花店」不会列出全部电商 */
  wholeType?: true;
};

export const CONCEPTS: Concept[] = [
  { words: ["免费", "免费样板", "样板", "免注册", "free", "free sample"], targets: ["free"], wholeType: true },
  { words: ["功能区", "区块", "组件", "section", "component"], targets: [{ scope: "section" }], wholeType: true },
  { words: ["内页", "inner page"], targets: [{ scope: "inner" }], wholeType: true },
  { words: ["行业整站", "整站", "industry site"], targets: [{ scope: "site" }], wholeType: true },

  { words: ["导航", "导航栏", "菜单栏", "顶栏", "navbar", "nav", "navigation", "header"], targets: section("导航栏"), wholeType: true },
  { words: ["首屏", "头图", "hero", "hero section"], targets: section("Hero 首屏"), wholeType: true },
  { words: ["功能介绍", "特性", "features", "feature section"], targets: section("功能介绍"), wholeType: true },
  { words: ["产品网格", "作品网格", "产品展示", "作品展示", "product grid", "gallery"], targets: section("产品/作品网格"), wholeType: true },
  { words: ["数据展示", "统计", "stats", "statistics", "metrics"], targets: section("数据展示"), wholeType: true },
  { words: ["用户评价", "评价", "口碑", "testimonial", "review"], targets: section("用户评价"), wholeType: true },
  { words: ["定价", "价格", "价格表", "价目表", "套餐", "报价", "pricing", "price", "pricing table"], targets: section("价格表"), wholeType: true },
  { words: ["常见问题", "faq"], targets: section("FAQ"), wholeType: true },
  { words: ["行动号召", "横幅", "cta", "call to action", "banner"], targets: section("CTA 横幅"), wholeType: true },
  {
    words: ["表单", "登录", "注册", "订阅", "form", "login", "sign in", "sign up", "signup", "newsletter"],
    targets: section("表单/登录"),
    wholeType: true,
  },
  { words: ["页脚", "底栏", "footer"], targets: section("页脚"), wholeType: true },

  { words: ["仪表盘", "数据看板", "管理后台", "dashboard", "admin panel"], targets: inner("仪表盘"), wholeType: true },
  { words: ["聊天", "对话", "chat", "chatbot"], targets: inner("AI 对话"), wholeType: true },
  { words: ["收件箱", "inbox"], targets: inner("消息/收件箱"), wholeType: true },
  { words: ["购物车", "结账", "cart", "checkout"], targets: inner("购物车/结账"), wholeType: true },
  { words: ["个人主页", "profile"], targets: [...inner("个人主页"), ...site("作品集")], wholeType: true },

  {
    words: [
      "产品官网", "产品网站", "软件", "应用", "开发者工具", "开发工具", "创业", "独立开发", "独立开发者",
      "saas", "sass", "software", "app", "startup", "developer tool", "dev tool", "product website", "product site",
    ],
    targets: site("SaaS", "AI"),
    wholeType: true,
  },
  {
    words: ["ai", "人工智能", "大模型", "智能体", "gpt", "llm", "ai agent", "artificial intelligence"],
    targets: [...site("AI"), ...inner("AI 对话")],
    wholeType: true,
  },
  {
    words: ["企业", "公司", "企业官网", "公司官网", "b2b", "company", "corporate", "business", "enterprise"],
    targets: site("SaaS", "金融科技", "AI", "Web3"),
    wholeType: true,
  },
  { words: ["金融科技", "金融", "理财", "银行", "支付", "fintech", "finance", "bank", "banking", "payment"], targets: site("金融科技"), wholeType: true },
  { words: ["区块链", "加密货币", "web3", "crypto", "blockchain"], targets: site("Web3"), wholeType: true },
  { words: ["游戏", "game", "gaming"], targets: site("游戏"), wholeType: true },
  { words: ["作品集", "个人网站", "简历", "portfolio", "personal website", "personal site", "resume"], targets: site("作品集"), wholeType: true },
  { words: ["餐饮", "food & drink"], targets: site("餐饮"), wholeType: true },
  { words: ["教育", "education"], targets: site("教育"), wholeType: true },
  { words: ["医疗健康", "医疗", "健康", "health"], targets: site("医疗健康"), wholeType: true },
  { words: ["房地产", "real estate"], targets: site("房地产"), wholeType: true },

  {
    words: ["奶茶", "茶饮", "茶馆", "茶叶", "tea", "boba"],
    near: ["咖啡", "cafe", "饮品", "beverage", "餐饮"],
    targets: site("餐饮"),
  },
  { words: ["咖啡", "coffee", "cafe", "espresso"], near: ["饮品", "beverage", "餐饮"], targets: site("餐饮") },
  {
    words: ["蛋糕", "面包", "烘焙", "甜品", "甜点", "糕点", "cake", "bakery", "dessert", "pastry"],
    near: ["餐饮"],
    targets: site("餐饮"),
  },
  {
    words: ["酒吧", "酒馆", "葡萄酒", "红酒", "啤酒", "精酿", "wine", "beer", "brewery", "cocktail"],
    near: ["餐饮"],
    targets: site("餐饮", "电商"),
  },
  {
    words: ["餐厅", "饭店", "餐馆", "小吃", "火锅", "烧烤", "快餐", "外卖", "美食", "restaurant", "bistro", "food"],
    near: ["餐饮"],
    targets: site("餐饮"),
  },
  {
    words: ["超市", "便利店", "杂货", "生鲜", "水果店", "果蔬", "supermarket", "grocery"],
    near: ["农产品", "食品", "零售"],
    targets: site("电商", "餐饮"),
  },
  {
    words: ["理发", "美发", "发廊", "发型", "剪发", "hair", "hairdresser", "salon", "barber", "barbershop"],
    near: ["美容", "beauty", "spa"],
    targets: site("医疗健康"),
  },
  {
    words: ["美容", "美甲", "美睫", "护肤", "化妆", "按摩", "beauty", "spa", "nail", "skincare", "makeup", "massage"],
    targets: site("医疗健康"),
  },
  {
    words: ["服装", "时装", "服饰", "衣服", "女装", "男装", "童装", "鞋店", "fashion", "apparel", "clothing", "clothes", "boutique"],
    near: ["外套", "outerwear", "球鞋", "sneaker"],
    targets: site("电商"),
  },
  { words: ["珠宝", "首饰", "饰品", "jewelry", "jewellery"], targets: site("电商") },
  { words: ["香水", "香氛", "蜡烛", "perfume", "fragrance", "candle"], targets: site("电商") },
  { words: ["花店", "鲜花", "花艺", "花束", "florist", "flower", "bouquet"], targets: site("电商") },
  { words: ["宠物", "猫咪", "狗狗", "pet", "dog", "cat"], targets: site("电商") },
  {
    words: ["酒店", "民宿", "客栈", "旅馆", "旅游", "旅行", "hotel", "hostel", "homestay", "resort", "travel", "tourism"],
    near: ["度假", "retreat"],
    targets: site("旅行"),
  },
  { words: ["健身", "瑜伽", "舞蹈", "gym", "fitness", "yoga", "pilates"], targets: site("医疗健康") },
  {
    words: ["诊所", "牙科", "口腔", "医院", "中医", "药店", "clinic", "dentist", "dental", "doctor", "pharmacy"],
    near: ["医疗", "medical"],
    targets: site("医疗健康"),
  },
  {
    words: ["培训", "补习", "辅导", "幼儿园", "学校", "课程", "kindergarten", "school", "tutor", "course"],
    near: ["教育"],
    targets: site("教育"),
  },
  {
    words: ["房产", "装修", "家装", "室内设计", "家具", "interior", "furniture", "renovation", "realtor"],
    near: ["房地产"],
    targets: site("房地产"),
  },
  { words: ["摄影", "照相馆", "写真", "婚纱", "photographer", "photography", "wedding"], targets: site("作品集") },
  { words: ["电商", "网店", "电子商务", "商城", "e-commerce", "ecommerce", "online store", "online shop"], targets: site("电商"), wholeType: true },
  {
    words: ["小店", "店铺", "商店", "门店", "开店", "零售", "shop", "store", "retail", "small business"],
    near: ["网店", "电商"],
    targets: site("电商", "餐饮"),
  },
];

/** 和别的词一起搜时不参与匹配:「coffee shop」按 coffee 搜 */
export const FILLER_WORDS = ["小店", "店铺", "网站", "官网", "网页", "shop", "store", "website", "site", "web", "page"];

/** 任何时候都不参与匹配:这里的东西全是模板 */
export const NOISE_WORDS = ["模板", "template", "for", "a", "an", "the", "and", "my", "with"];

/** 查询认不出类型时推荐的分类 */
export const DEFAULT_TARGETS = site("电商", "餐饮", "SaaS", "AI", "教育", "作品集");
