export type Locale = 'en' | 'zh';

/**
 * English labels for the Chinese category keys. Mirrors CATEGORY_EN in src/lib/i18n.ts of the website,
 * which is not exported and sits in a 1,100-line client dictionary the app should not pull in.
 * Keep the two in sync when a category is added to SECTION_TYPES or INDUSTRIES in src/lib/types.ts.
 */
export const CATEGORY_EN: Record<string, string> = {
  导航栏: 'Navbar',
  'Hero 首屏': 'Hero',
  功能介绍: 'Features',
  '产品/作品网格': 'Product / work grid',
  数据展示: 'Stats',
  用户评价: 'Testimonials',
  价格表: 'Pricing',
  FAQ: 'FAQ',
  'CTA 横幅': 'CTA banner',
  '表单/登录': 'Forms / login',
  页脚: 'Footer',
  电商: 'E-commerce',
  AI: 'AI',
  SaaS: 'SaaS',
  金融科技: 'Fintech',
  作品集: 'Portfolio',
  教育: 'Education',
  医疗健康: 'Health',
  旅行: 'Travel',
  餐饮: 'Food & drink',
  房地产: 'Real estate',
  游戏: 'Gaming',
  Web3: 'Web3',
  其他: 'Other',
};

export const categoryEn = (category: string) => CATEGORY_EN[category] ?? category;

export function categoryLabel(category: string, locale: Locale): string {
  return locale === 'en' ? categoryEn(category) : category;
}

type ItemTextSource = { title: string; description?: string; tags?: string[]; titleZh?: string; descriptionZh?: string; tagsZh?: string[] };

/** Same rule as itemText() on the website: Chinese fields when the UI is Chinese and they are filled, else English. */
export function itemText(item: ItemTextSource, locale: Locale) {
  const zh = locale === 'zh';
  return {
    title: (zh && item.titleZh) || item.title,
    description: (zh && item.descriptionZh) || item.description || '',
    tags: zh && item.tagsZh?.length ? item.tagsZh : (item.tags ?? []),
  };
}

const en = {
  home: 'Home',
  saved: 'Saved',
  new: 'New',
  profile: 'Profile',
  searchPlaceholder: 'Search templates…',
  sort: 'Sort',
  sortBy: 'Sort by',
  sort_featured: 'Featured',
  sort_newest: 'Newest',
  sort_popular: 'Most viewed',
  type_all: 'All',
  type_section: 'Sections',
  type_site: 'Industries',
  type_featured: 'Featured',
  all: 'All',
  surprise: 'Surprise me',
  views: 'views',
  badge3d: '3D',
  share: 'Share',
  noMatch: 'No templates match.',
  openPreview: 'Open live preview',
  noPreview: 'This template has no live preview.',
  similar: 'Similar templates',
  seeAll: 'See all',
  uploaded: 'Uploaded',
  back: 'Back',
  close: 'Close',
  newSubtitle: 'Every template as it is published.',
  newDot: 'new',
  savedSubtitle: 'Kept on this phone. Works offline, no account needed.',
  savedSoon: 'Saving templates arrives in the next update. Until then, use Share to send a template to yourself.',
  profileSoon: 'Signing in, unlocking prompts and source, and your invite link arrive in the next update.',
  guest: 'Guest',
  browsingGuest: 'Browsing without an account',
  settings: 'Settings',
  language: 'Language',
  about: 'About',
  aboutDv: 'About Design Vault',
  privacy: 'Privacy Policy',
  terms: 'Terms of Service',
  version: 'Version',
  offline: 'Offline. Showing the templates saved from your last visit.',
  loadFailed: 'Could not load templates.',
  notFound: 'This template is not available.',
  retry: 'Try again',
  loading: 'Loading…',
};

export type MessageKey = keyof typeof en;

const zh: Record<MessageKey, string> = {
  home: '首页',
  saved: '收藏',
  new: '动态',
  profile: '我的',
  searchPlaceholder: '搜索模板…',
  sort: '排序',
  sortBy: '排序方式',
  sort_featured: '精选',
  sort_newest: '最新',
  sort_popular: '最热',
  type_all: '全部',
  type_section: '功能区',
  type_site: '行业',
  type_featured: '精选',
  all: '全部',
  surprise: '随便看看',
  views: '次浏览',
  badge3d: '3D',
  share: '分享',
  noMatch: '没有符合条件的模板。',
  openPreview: '打开在线预览',
  noPreview: '这个模板没有在线预览。',
  similar: '同类模板',
  seeAll: '查看全部',
  uploaded: '上传于',
  back: '返回',
  close: '关闭',
  newSubtitle: '每个新发布的模板都在这里。',
  newDot: '新',
  savedSubtitle: '存在这台手机上，断网也能看，不用登录。',
  savedSoon: '收藏功能下个版本上线。在那之前，可以用「分享」把模板发给自己。',
  profileSoon: '登录、解锁提示词和源码、邀请链接，都在下个版本上线。',
  guest: '访客',
  browsingGuest: '未登录浏览中',
  settings: '设置',
  language: '语言',
  about: '关于',
  aboutDv: '关于 Design Vault',
  privacy: '隐私政策',
  terms: '服务条款',
  version: '版本',
  offline: '离线中，显示的是上次打开时保存的模板。',
  loadFailed: '模板加载失败。',
  notFound: '这个模板不存在或已下架。',
  retry: '重试',
  loading: '加载中…',
};

export const messages: Record<Locale, Record<MessageKey, string>> = { en, zh };

export function formatDate(iso: string, locale: Locale): string {
  const d = new Date(iso);
  return locale === 'zh' ? `${d.getMonth() + 1} 月 ${d.getDate()} 日` : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatViews(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(n);
}
