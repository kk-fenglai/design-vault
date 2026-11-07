/* index.css
@import url("https://fonts.googleapis.com/css2?family=Bowlby+One&family=Leckerli+One&family=Schibsted+Grotesk:wght@400;500&family=Young+Serif&family=Noto+Sans+SC:wght@400;500;700;900&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Schibsted Grotesk", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Young Serif", "Noto Sans SC", serif;
  --font-display: "Bowlby One", "Noto Sans SC", sans-serif;
  --font-script: "Leckerli One", "Noto Sans SC", cursive;
  --color-cream: #ffecbd;
  --color-tomato: #ff3409;
  --color-marigold: #f8a500;
  --color-honey: #eba900;
  --color-sofa: #f37121;
  --color-ink: #1a1a1a;
}
html, body { overflow-x: clip; }
html { background: #ffecbd; color: #000000; -webkit-font-smoothing: antialiased; }
.grain { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); opacity: 0.16; mix-blend-mode: multiply; }
.poster-type { -webkit-text-stroke: 3px #1a1a1a; paint-order: stroke fill; text-shadow: 1px 1px 0 #1a1a1a, 2px 2px 0 #1a1a1a, 3px 3px 0 #1a1a1a, 4px 4px 0 #1a1a1a, 5px 5px 0 #1a1a1a, 6px 6px 0 #1a1a1a, 7px 7px 0 #1a1a1a, 8px 8px 0 #1a1a1a; }
.poster-type-sm { -webkit-text-stroke: 2px #1a1a1a; paint-order: stroke fill; text-shadow: 1px 1px 0 #1a1a1a, 2px 2px 0 #1a1a1a, 3px 3px 0 #1a1a1a, 4px 4px 0 #1a1a1a; }
.script-type { -webkit-text-stroke: 3px #1a1a1a; paint-order: stroke fill; text-shadow: 2px 2px 0 #1a1a1a, 4px 4px 0 #1a1a1a, 6px 6px 0 #1a1a1a, 8px 8px 0 #1a1a1a; }
.corduroy { background-color: #f37121; background-image: radial-gradient(circle at 22% 24%, rgba(0,0,0,0.28) 0 7px, transparent 8px), radial-gradient(circle at 78% 24%, rgba(0,0,0,0.28) 0 7px, transparent 8px), linear-gradient(180deg, transparent 0 71%, rgba(0,0,0,0.22) 71% 72%, rgba(0,0,0,0.08) 72% 100%), repeating-linear-gradient(90deg, rgba(0,0,0,0.10) 0 3px, rgba(255,255,255,0.07) 3px 9px); }
@keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.marquee-a { animation: ticker 30s linear infinite; }
.marquee-b { animation: ticker 32s linear infinite; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
.promo-in { animation: fadeIn 0.6s ease-in-out both; }
.hero-in { animation: fadeIn 0.4s ease-out both; }
.cart-btn:hover { background-color: #eba900; border-color: #1a1a1a; text-decoration: none; }
.stage:hover { background-color: #fcecc2; }
.lang button { height: 30px; padding: 0 9px; border: 1px solid #000000; border-radius: 9999px; font-size: 14px; line-height: 28px; background: transparent; color: #000000; }
.lang button[aria-pressed="true"] { background: #1a1a1a; color: #ffecbd; }
@media (max-width: 1023px) { .lang button { height: 28px; padding: 0 7px; font-size: 13px; line-height: 26px; } }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .poster-type, html[lang="zh-CN"] .poster-type-sm, html[lang="zh-CN"] .script-type { line-height: 1.15; font-weight: 900; }
html[lang="zh-CN"] .script-type { font-family: "Noto Sans SC", sans-serif; font-size: 64px; margin-top: 8px; }
@media (min-width: 1024px) { html[lang="zh-CN"] .script-type { font-size: 108px; } }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
*/
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ChevronDown, Heart, MessageCircle, Search, X } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Now & Often, an independent online wine shop": "Now & Often 独立葡萄酒网店",
  "Now & Often — Independent Wine Shop": "Now & Often — 独立葡萄酒网店",
  "Spring Release": "春季新酒",
  "Red": "红葡萄",
  "White": "白葡萄",
  "Orange": "橙酒",
  "Rosé": "桃红",
  "Sparkling": "起泡",
  "Zero-Proof": "无醇",
  "Mixed Sixes": "任选六瓶",
  "Journal": "酒志",
  "Account": "账户",
  "Search": "搜索",
  "Wishlist": "心愿单",
  "Cart": "购物车",
  "Language": "语言",
  "Menu": "菜单",
  "Free shipping on every order over $99, Australia-wide*": "全澳订单满 $99 免运费*",
  "SPRING": "春季",
  "RELEASE": "新酒",
  "Party": "派对",
  "Shop the New Release": "选购春季新酒",
  "OFF": "立减",
  "ANY SIX": "任选六瓶",
  "OVER 900 BOTTLES": "900 多款酒",
  "NEW DROPS EVERY FRIDAY": "每周五上新",
  "MIX ANY SIX, SAVE 25%": "任选六瓶享七五折",
  "FREE TASTING NOTES": "附赠品鉴笔记",
  "SMALL GROWERS FIRST": "小农酒庄优先",
  "PICKED BY HUMANS": "真人挑选",
  "SHIPPED IN 2–4 DAYS": "2–4 天送达",
  "LOCAL & IMPORTED": "本地与进口",
  "TASTING BAR OPEN THURSDAYS": "周四品鉴吧开放",
  "NO CODE NEEDED": "无需优惠码",
  "RED": "红",
  "WHITE": "白",
  "ROSÉ": "桃红",
  "BUBBLY": "起泡",
  "RED WINE": "红葡萄酒",
  "WHITE WINE": "白葡萄酒",
  "ROSÉ WINE": "桃红葡萄酒",
  "SPARKLING WINE": "起泡酒",
  "CULT": "收藏级",
  "PICKS": "精选",
  "UNDER": "低于",
  "ORGANIC": "有机",
  "CULT PICKS": "收藏级精选",
  "WINES → UNDER FIFTY": "五十元以内的酒",
  "WINES → UNDER THIRTY": "三十元以内的酒",
  "ORGANIC WINES": "有机葡萄酒",
  "SHOP NOW": "去逛逛",
  "Best Sellers This Week": "本周热卖",
  "Lo-fi / Natural": "低干预 / 自然",
  "Classic": "经典",
  "Fresh Pick": "新鲜精选",
  "Last few!": "最后几瓶！",
  "Add to Cart": "加入购物车",
  "Save to wishlist": "收藏",
  "Stay in the loop!": "别错过！",
  "JOIN OUR LIST FOR FIRST DIBS ON NEW RELEASES, SMALL-BATCH ALLOCATIONS, TASTING NIGHTS AND THE ODD BOTTLE WE CAN'T STOP TALKING ABOUT.": "加入我们的邮件名单，抢先拿到新酒发布、小批量配额和品鉴夜邀请，还有那些让我们念念不忘的怪酒。",
  "Your email": "你的邮箱",
  "Sign Me Up!": "帮我订阅！",
  "One email a week, tops. Unsubscribe anytime and we'll still be friends.": "每周最多一封，随时退订，我们依然是朋友。",
  "Coffee cup on a red table": "红色桌面上的一杯咖啡",
  "FAQs": "常见问题",
  "How does the mix-six deal work?": "任选六瓶优惠怎么算？",
  "Add any six bottles to your cart and 25% comes off automatically at checkout. Mix reds, whites and bubbles however you like.": "购物车里放满任意六瓶，结账时自动减 25%。红、白、起泡随你搭配。",
  "Do I need a discount code?": "需要优惠码吗？",
  "Nope. The discount applies on its own once six bottles are in your cart.": "不需要。购物车凑满六瓶，折扣会自动生效。",
  "Can I combine it with other offers?": "能和其他优惠叠加吗？",
  "The mix-six deal can't be stacked with other codes, but it does work with free shipping over $99.": "任选六瓶不能和其他优惠码叠加，但满 $99 免运费照样有效。",
  "Will sold-out bottles come back?": "售罄的酒还会补货吗？",
  "Some do. Hit the heart on a bottle to save it and we'll email you when the next allocation lands.": "有些会。点酒款上的爱心收藏，下一批到货时我们发邮件告诉你。",
  "How long does delivery take?": "多久能送到？",
  "Most orders ship within one business day and arrive in 2–4 business days, depending on where you are.": "大多数订单一个工作日内发货，2–4 个工作日送达，具体看你所在的地区。",
  "What if I need my order sooner?": "急着要怎么办？",
  "Email us before 11am and we'll do our best to get it on the same-day courier in metro areas.": "上午 11 点前发邮件给我们，市区订单我们会尽量安排当日快递。",
  "About": "关于我们",
  "Shipping & Delivery": "配送说明",
  "Contact": "联系我们",
  "The Club": "会员俱乐部",
  "Wine Index": "酒款索引",
  "Privacy": "隐私政策",
  "Gift Cards": "礼品卡",
  "Terms": "条款",
  "Careers": "加入我们",
  "Now & Often supports the responsible service of alcohol.": "Now & Often 支持负责任地提供酒类。",
  "It is against the law to sell or supply alcohol to, or to obtain alcohol on behalf of, a person under the age of 18 years.": "向未满 18 岁的人出售或提供酒类，或替其购买酒类，均属违法。",
  "Liquor licence no. 00000000 (placeholder).": "酒类经营许可证号 00000000（占位）。",
  "We accept all major cards and digital wallets.": "支持主流银行卡和电子钱包付款。",
  "Your Cart": "购物车",
  "Close cart": "关闭购物车",
  "Six bottles unlocks 25% off. Keep adding!": "凑满六瓶立减 25%，继续加吧！",
  "Pair it with": "搭配推荐",
  "Add": "添加",
  "Subtotal": "小计",
  "Checkout →": "去结账 →",
  "Chat with us": "联系我们",
  "Paddock Lane Skin-Contact Riesling 2025": "帕多克巷 浸皮雷司令 2025",
  "Copperhill Adelaide Hills Chardonnay 2024": "铜丘 阿德莱德山 霞多丽 2024",
  "Little Comet Sparkling Brut NV": "小彗星 干型起泡酒 无年份",
  "Tidewater Pinot Noir 2025": "潮水 黑皮诺 2025",
  "Juniper Row Grenache Rosé 2025": "杜松小径 歌海娜桃红 2025",
  "Mossgate Field Blend 2024": "苔门 田间混酿 2024",
  "Sundial Fiano 2025": "日晷 菲亚诺 2025",
  "Hollow Oak Shiraz 2023": "空心橡木 西拉 2023",
  "Bluebell Pét-Nat Rosé 2025": "蓝铃花 自然起泡桃红 2025",
  "Stonefruit Club Sauvignon Blanc 2025": "核果俱乐部 长相思 2025",
  "Marigold Orange Pinot Gris 2025": "金盏花 橙酒灰皮诺 2025",
  "Night Heron Nebbiolo 2022": "夜鹭 内比奥罗 2022",
  "Ferris Wheel Lambrusco NV": "摩天轮 蓝布鲁斯科 无年份",
  "Saltbush Vermentino 2025": "滨藜 维蒙蒂诺 2025",
  "Red Kite Cabernet Sauvignon 2022": "红鸢 赤霞珠 2022",
  "Lemon Grove Spritz Can 4-Pack": "柠檬园 气泡酒罐装 四连包",
  "Quarry Road Chenin Blanc 2024": "采石路 白诗南 2024",
  "Velvet Hour Gamay 2025": "丝绒时刻 佳美 2025",
  "Wild Fennel Blanc de Blancs NV": "野茴香 白中白 无年份",
  "Dusty Boots Tempranillo 2023": "旧靴子 丹魄 2023",
  "Seaglass Albariño 2025": "海玻璃 阿尔巴利诺 2025",
  "Moth & Lantern Syrah 2024": "飞蛾与灯笼 西拉 2024",
  "Coral Bay Rosé 2025": "珊瑚湾 桃红 2025",
  "High Meadow Grüner Veltliner 2025": "高地草甸 绿维特利纳 2025",
  "Tin Roof Montepulciano 2024": "铁皮屋顶 蒙特布查诺 2024",
  "Honeycomb Late Harvest Semillon 2023": "蜂巢 晚收赛美蓉 2023",
  "Pepperberry Sangiovese 2024": "胡椒莓 桑娇维塞 2024",
  "Blood Orange Soda 4-Pack": "血橙苏打 四连包",
  "Bright Side Prosecco NV": "向阳面 普罗塞克 无年份",
  "Cinder Cone Mencía 2023": "火山锥 门西亚 2023",
  "Pale Moon Pinot Blanc 2025": "淡月 白皮诺 2025",
  "Old Fence Mataro 2022": "老篱笆 马塔罗 2022",
  "Cloudline Riesling 2024": "云线 雷司令 2024",
  "Kingfisher Chilled Red 2025": "翠鸟 冰镇红 2025",
  "Lighthouse Crémant Rosé NV": "灯塔 克雷芒桃红 无年份",
  "Field Day Zero-Alc Sparkling NV": "田野日 无醇起泡 无年份",
  "Picnic Rosé Can": "野餐桃红罐装",
  "Ginger Fizz Soda": "姜汁气泡苏打",
  "House Red 1L": "招牌红酒 1 升装",
  "Olive Oil Crisps": "橄榄油薯片",
  "Tinned Sardines": "罐装沙丁鱼"
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};
const CartContext = createContext<{ count: number; add: () => void; open: boolean; setOpen: (o: boolean) => void }>({ count: 0, add: () => {}, open: false, setOpen: () => {} });

/* ---------- data ---------- */
type BottleSpec = { kind: "bordeaux" | "burgundy" | "flute" | "hock" | "can"; glass: string; cap: string; label: "rect" | "arch" | "circle" | "oval" | "band" | "diamond"; labelColor: string; labelAccent: string };
type Product = BottleSpec & { name: string; was: string; now: string; tag: string; lastFew: boolean };

const NAV = [
  { label: "Spring Release", hi: true }, { label: "Red", hi: false }, { label: "White", hi: false }, { label: "Orange", hi: false },
  { label: "Rosé", hi: false }, { label: "Sparkling", hi: false }, { label: "Zero-Proof", hi: false }, { label: "Mixed Sixes", hi: true },
  { label: "Journal", hi: false }, { label: "Account", hi: false },
];
const MARQUEE_A = ["OVER 900 BOTTLES", "NEW DROPS EVERY FRIDAY", "MIX ANY SIX, SAVE 25%", "FREE TASTING NOTES", "SMALL GROWERS FIRST"];
const MARQUEE_B = ["PICKED BY HUMANS", "SHIPPED IN 2–4 DAYS", "LOCAL & IMPORTED", "TASTING BAR OPEN THURSDAYS", "NO CODE NEEDED"];
const CATEGORIES: { label: string; caption: string; bottle: BottleSpec }[] = [
  { label: "RED", caption: "RED WINE", bottle: { kind: "bordeaux", glass: "#2b1a1f", cap: "#d9a400", label: "rect", labelColor: "#2f9d8f", labelAccent: "#f8a500" } },
  { label: "WHITE", caption: "WHITE WINE", bottle: { kind: "hock", glass: "#e9d27c", cap: "#f6efe0", label: "arch", labelColor: "#ffffff", labelAccent: "#2f6fd6" } },
  { label: "ROSÉ", caption: "ROSÉ WINE", bottle: { kind: "bordeaux", glass: "#f2a08a", cap: "#d9a400", label: "oval", labelColor: "#f6efe0", labelAccent: "#1a1a1a" } },
  { label: "BUBBLY", caption: "SPARKLING WINE", bottle: { kind: "flute", glass: "#1d1a17", cap: "#1a1a1a", label: "band", labelColor: "#cce499", labelAccent: "#1a1a1a" } },
];
const BIG_CARDS: { lines: string[]; caption: string; color: string; bottle: BottleSpec }[] = [
  { lines: ["CULT", "PICKS"], caption: "CULT PICKS", color: "#1f9d45", bottle: { kind: "burgundy", glass: "#e3cf8a", cap: "#1a1a1a", label: "arch", labelColor: "#f6efe0", labelAccent: "#7a1020" } },
  { lines: ["UNDER", "$50"], caption: "WINES → UNDER FIFTY", color: "#9b5de5", bottle: { kind: "bordeaux", glass: "#1d1a17", cap: "#d72d1f", label: "band", labelColor: "#e63946", labelAccent: "#ffecbd" } },
  { lines: ["UNDER", "$30"], caption: "WINES → UNDER THIRTY", color: "#f8a500", bottle: { kind: "hock", glass: "#e6dc8a", cap: "#f6efe0", label: "circle", labelColor: "#cce499", labelAccent: "#1f9d45" } },
  { lines: ["ORGANIC"], caption: "ORGANIC WINES", color: "#1f9d45", bottle: { kind: "flute", glass: "#1d1a17", cap: "#1a1a1a", label: "rect", labelColor: "#5ab0c8", labelAccent: "#f8a500" } },
];
const TAG_BG: Record<string, string> = { "Lo-fi / Natural": "#cce499", Classic: "#fcecc2", "Fresh Pick": "#ffffff", "Zero-Proof": "#ffffff" };
const PRODUCTS: Product[] = [
  {name: "Paddock Lane Skin-Contact Riesling 2025", was: "$34.00", now: "$25.50", tag: "Lo-fi / Natural", kind: "hock", glass: "#e8c66a", cap: "#e9e2c8", label: "arch", labelColor: "#ffffff", labelAccent: "#ff3409", lastFew: false},
  {name: "Copperhill Adelaide Hills Chardonnay 2024", was: "$42.00", now: "$31.50", tag: "Classic", kind: "burgundy", glass: "#e3cf8a", cap: "#1a1a1a", label: "oval", labelColor: "#f6efe0", labelAccent: "#1a1a1a", lastFew: false},
  {name: "Little Comet Sparkling Brut NV", was: "$48.00", now: "$36.00", tag: "Classic", kind: "flute", glass: "#2f3b22", cap: "#d9a400", label: "rect", labelColor: "#d72d1f", labelAccent: "#f8a500", lastFew: false},
  {name: "Tidewater Pinot Noir 2025", was: "$31.00", now: "$23.25", tag: "Fresh Pick", kind: "burgundy", glass: "#1d1a17", cap: "#ff7a1a", label: "band", labelColor: "#ff8a1f", labelAccent: "#1a1a1a", lastFew: false},
  {name: "Juniper Row Grenache Rosé 2025", was: "$28.00", now: "$21.00", tag: "Lo-fi / Natural", kind: "bordeaux", glass: "#f2a08a", cap: "#f6efe0", label: "circle", labelColor: "#9b5de5", labelAccent: "#ffecbd", lastFew: true},
  {name: "Mossgate Field Blend 2024", was: "$36.00", now: "$27.00", tag: "Fresh Pick", kind: "burgundy", glass: "#4f5f2a", cap: "#1a1a1a", label: "diamond", labelColor: "#cce499", labelAccent: "#1a1a1a", lastFew: false},
  {name: "Sundial Fiano 2025", was: "$30.00", now: "$22.50", tag: "Fresh Pick", kind: "bordeaux", glass: "#e9d27c", cap: "#f8a500", label: "rect", labelColor: "#2f6fd6", labelAccent: "#ffecbd", lastFew: false},
  {name: "Hollow Oak Shiraz 2023", was: "$45.00", now: "$33.75", tag: "Classic", kind: "bordeaux", glass: "#1d1a17", cap: "#7a1020", label: "oval", labelColor: "#f6efe0", labelAccent: "#7a1020", lastFew: false},
  {name: "Bluebell Pét-Nat Rosé 2025", was: "$33.00", now: "$24.75", tag: "Lo-fi / Natural", kind: "flute", glass: "#f39a86", cap: "#2f6fd6", label: "arch", labelColor: "#2f6fd6", labelAccent: "#ffffff", lastFew: false},
  {name: "Stonefruit Club Sauvignon Blanc 2025", was: "$24.00", now: "$18.00", tag: "Fresh Pick", kind: "bordeaux", glass: "#e7dc8e", cap: "#cce499", label: "band", labelColor: "#f8a500", labelAccent: "#ff3409", lastFew: false},
  {name: "Marigold Orange Pinot Gris 2025", was: "$38.00", now: "$28.50", tag: "Lo-fi / Natural", kind: "hock", glass: "#e5902f", cap: "#1a1a1a", label: "circle", labelColor: "#ffecbd", labelAccent: "#e5902f", lastFew: false},
  {name: "Night Heron Nebbiolo 2022", was: "$64.00", now: "$48.00", tag: "Classic", kind: "burgundy", glass: "#1d1a17", cap: "#1a1a1a", label: "rect", labelColor: "#14213d", labelAccent: "#f8a500", lastFew: false},
  {name: "Ferris Wheel Lambrusco NV", was: "$26.00", now: "$19.50", tag: "Fresh Pick", kind: "flute", glass: "#1d1a17", cap: "#e63946", label: "circle", labelColor: "#e63946", labelAccent: "#ffffff", lastFew: false},
  {name: "Saltbush Vermentino 2025", was: "$29.00", now: "$21.75", tag: "Fresh Pick", kind: "hock", glass: "#e3d98c", cap: "#3a8f5c", label: "diamond", labelColor: "#ffffff", labelAccent: "#3a8f5c", lastFew: false},
  {name: "Red Kite Cabernet Sauvignon 2022", was: "$52.00", now: "$39.00", tag: "Classic", kind: "bordeaux", glass: "#1d1a17", cap: "#1a1a1a", label: "rect", labelColor: "#f6efe0", labelAccent: "#d72d1f", lastFew: false},
  {name: "Lemon Grove Spritz Can 4-Pack", was: "$18.00", now: "$13.50", tag: "Fresh Pick", kind: "can", glass: "#f6d23a", cap: "#ffffff", label: "band", labelColor: "#ffffff", labelAccent: "#ff3409", lastFew: false},
  {name: "Quarry Road Chenin Blanc 2024", was: "$35.00", now: "$26.25", tag: "Lo-fi / Natural", kind: "burgundy", glass: "#e6cf7a", cap: "#8a5a1c", label: "arch", labelColor: "#f8a500", labelAccent: "#1a1a1a", lastFew: false},
  {name: "Velvet Hour Gamay 2025", was: "$32.00", now: "$24.00", tag: "Fresh Pick", kind: "burgundy", glass: "#2b1a1f", cap: "#9b5de5", label: "oval", labelColor: "#9b5de5", labelAccent: "#ffecbd", lastFew: false},
  {name: "Wild Fennel Blanc de Blancs NV", was: "$72.00", now: "$54.00", tag: "Classic", kind: "flute", glass: "#2f3b22", cap: "#e9e2c8", label: "rect", labelColor: "#f6efe0", labelAccent: "#2f3b22", lastFew: true},
  {name: "Dusty Boots Tempranillo 2023", was: "$27.00", now: "$20.25", tag: "Classic", kind: "bordeaux", glass: "#1d1a17", cap: "#b5561d", label: "band", labelColor: "#b5561d", labelAccent: "#ffecbd", lastFew: false},
  {name: "Seaglass Albariño 2025", was: "$31.00", now: "$23.25", tag: "Fresh Pick", kind: "hock", glass: "#dcd98e", cap: "#5ab0c8", label: "circle", labelColor: "#5ab0c8", labelAccent: "#ffffff", lastFew: false},
  {name: "Moth & Lantern Syrah 2024", was: "$39.00", now: "$29.25", tag: "Lo-fi / Natural", kind: "burgundy", glass: "#1d1a17", cap: "#f8a500", label: "diamond", labelColor: "#1a1a1a", labelAccent: "#f8a500", lastFew: false},
  {name: "Coral Bay Rosé 2025", was: "$22.00", now: "$16.50", tag: "Fresh Pick", kind: "bordeaux", glass: "#f4a294", cap: "#ff3409", label: "oval", labelColor: "#ffffff", labelAccent: "#ff3409", lastFew: false},
  {name: "High Meadow Grüner Veltliner 2025", was: "$34.00", now: "$25.50", tag: "Classic", kind: "hock", glass: "#e2dc90", cap: "#1a1a1a", label: "rect", labelColor: "#cce499", labelAccent: "#1a1a1a", lastFew: false},
  {name: "Tin Roof Montepulciano 2024", was: "$25.00", now: "$18.75", tag: "Fresh Pick", kind: "bordeaux", glass: "#2b1a1f", cap: "#9aa3a8", label: "band", labelColor: "#9aa3a8", labelAccent: "#1a1a1a", lastFew: false},
  {name: "Honeycomb Late Harvest Semillon 2023", was: "$30.00", now: "$22.50", tag: "Classic", kind: "hock", glass: "#d99a2b", cap: "#f8a500", label: "arch", labelColor: "#ffecbd", labelAccent: "#d99a2b", lastFew: false},
  {name: "Pepperberry Sangiovese 2024", was: "$33.00", now: "$24.75", tag: "Lo-fi / Natural", kind: "burgundy", glass: "#2b1a1f", cap: "#d72d1f", label: "circle", labelColor: "#ffecbd", labelAccent: "#d72d1f", lastFew: false},
  {name: "Blood Orange Soda 4-Pack", was: "$16.00", now: "$12.00", tag: "Zero-Proof", kind: "can", glass: "#ff7a1a", cap: "#ffffff", label: "band", labelColor: "#ffecbd", labelAccent: "#7a1020", lastFew: false},
  {name: "Bright Side Prosecco NV", was: "$24.00", now: "$18.00", tag: "Fresh Pick", kind: "flute", glass: "#2f3b22", cap: "#f8a500", label: "oval", labelColor: "#f8a500", labelAccent: "#1a1a1a", lastFew: false},
  {name: "Cinder Cone Mencía 2023", was: "$41.00", now: "$30.75", tag: "Lo-fi / Natural", kind: "bordeaux", glass: "#1d1a17", cap: "#1a1a1a", label: "diamond", labelColor: "#ff3409", labelAccent: "#1a1a1a", lastFew: false},
  {name: "Pale Moon Pinot Blanc 2025", was: "$29.00", now: "$21.75", tag: "Fresh Pick", kind: "burgundy", glass: "#ece0a0", cap: "#cfd6e6", label: "circle", labelColor: "#14213d", labelAccent: "#ffecbd", lastFew: false},
  {name: "Old Fence Mataro 2022", was: "$46.00", now: "$34.50", tag: "Classic", kind: "bordeaux", glass: "#1d1a17", cap: "#5a3a1a", label: "rect", labelColor: "#e9d8b4", labelAccent: "#5a3a1a", lastFew: false},
  {name: "Cloudline Riesling 2024", was: "$27.00", now: "$20.25", tag: "Classic", kind: "hock", glass: "#e6dc8a", cap: "#5ab0c8", label: "band", labelColor: "#ffffff", labelAccent: "#5ab0c8", lastFew: false},
  {name: "Kingfisher Chilled Red 2025", was: "$28.00", now: "$21.00", tag: "Lo-fi / Natural", kind: "burgundy", glass: "#3a1a22", cap: "#2f9d8f", label: "arch", labelColor: "#2f9d8f", labelAccent: "#ffecbd", lastFew: false},
  {name: "Lighthouse Crémant Rosé NV", was: "$54.00", now: "$40.50", tag: "Classic", kind: "flute", glass: "#f2a08a", cap: "#f6efe0", label: "oval", labelColor: "#ffffff", labelAccent: "#e63946", lastFew: false},
  {name: "Field Day Zero-Alc Sparkling NV", was: "$20.00", now: "$15.00", tag: "Zero-Proof", kind: "flute", glass: "#2f3b22", cap: "#cce499", label: "rect", labelColor: "#cce499", labelAccent: "#2f3b22", lastFew: false},
];
const FAQS = [
  { q: "How does the mix-six deal work?", a: "Add any six bottles to your cart and 25% comes off automatically at checkout. Mix reds, whites and bubbles however you like." },
  { q: "Do I need a discount code?", a: "Nope. The discount applies on its own once six bottles are in your cart." },
  { q: "Can I combine it with other offers?", a: "The mix-six deal can't be stacked with other codes, but it does work with free shipping over $99." },
  { q: "Will sold-out bottles come back?", a: "Some do. Hit the heart on a bottle to save it and we'll email you when the next allocation lands." },
  { q: "How long does delivery take?", a: "Most orders ship within one business day and arrive in 2–4 business days, depending on where you are." },
  { q: "What if I need my order sooner?", a: "Email us before 11am and we'll do our best to get it on the same-day courier in metro areas." },
];
const FOOTER_LINKS = ["About", "Shipping & Delivery", "Contact", "The Club", "Wine Index", "Account", "Privacy", "Gift Cards", "Instagram", "Terms", "Careers"];
const SUGGESTIONS: { name: string; price: string; bottle: BottleSpec }[] = [
  { name: "Picnic Rosé Can", price: "$9.00", bottle: { kind: "bordeaux", glass: "#f2a08a", cap: "#f6efe0", label: "circle", labelColor: "#ffffff", labelAccent: "#ff3409" } },
  { name: "Ginger Fizz Soda", price: "$6.00", bottle: { kind: "hock", glass: "#e9d27c", cap: "#1a1a1a", label: "band", labelColor: "#f8a500", labelAccent: "#1a1a1a" } },
  { name: "House Red 1L", price: "$22.00", bottle: { kind: "burgundy", glass: "#2b1a1f", cap: "#d72d1f", label: "rect", labelColor: "#f6efe0", labelAccent: "#d72d1f" } },
  { name: "Olive Oil Crisps", price: "$7.50", bottle: { kind: "flute", glass: "#4f5f2a", cap: "#cce499", label: "oval", labelColor: "#cce499", labelAccent: "#1a1a1a" } },
  { name: "Tinned Sardines", price: "$12.00", bottle: { kind: "bordeaux", glass: "#5ab0c8", cap: "#1a1a1a", label: "diamond", labelColor: "#ffecbd", labelAccent: "#1a1a1a" } },
];

/* ---------- drawn art ---------- */
const INK = "#1a1a1a";
const SHAPES = {
  bordeaux: { d: "M50,20 H70 V115 C70,135 98,140 98,165 V342 Q98,352 88,352 H32 Q22,352 22,342 V165 C22,140 50,135 50,115 Z", nx: 50, nw: 20, top: 20, L: 22, R: 98, cap: 62 },
  burgundy: { d: "M51,20 H69 V100 C69,160 100,170 100,215 V342 Q100,352 90,352 H30 Q20,352 20,342 V215 C20,170 51,160 51,100 Z", nx: 51, nw: 18, top: 20, L: 20, R: 100, cap: 58 },
  flute: { d: "M48,20 H72 V105 C72,165 102,170 102,220 V342 Q102,354 90,354 H30 Q18,354 18,342 V220 C18,170 48,165 48,105 Z", nx: 48, nw: 24, top: 20, L: 18, R: 102, cap: 90 },
  hock: { d: "M53,10 H67 V110 C67,165 92,175 92,215 V344 Q92,352 84,352 H36 Q28,352 28,344 V215 C28,175 53,165 53,110 Z", nx: 53, nw: 14, top: 10, L: 28, R: 92, cap: 60 },
};

function Label({ shape, L, R, c, a }: { shape: BottleSpec["label"]; L: number; R: number; c: string; a: string }) {
  const bw = R - L;
  const edge = { stroke: INK, strokeWidth: 1.5 };
  if (shape === "rect") return (<><rect x={L + 8} y={230} width={bw - 16} height={88} rx={3} fill={c} {...edge} /><rect x={L + 16} y={246} width={bw - 32} height={8} fill={a} /><rect x={L + 16} y={262} width={(bw - 32) * 0.6} height={6} fill={a} /><circle cx={60} cy={296} r={10} fill={a} /></>);
  if (shape === "arch") { const r = (bw - 16) / 2; return (<><path d={`M${L + 8},318 V262 A${r},${r} 0 0 1 ${R - 8},262 V318 Z`} fill={c} {...edge} /><circle cx={60} cy={264} r={12} fill={a} /><rect x={L + 18} y={292} width={bw - 36} height={6} fill={a} /></>); }
  if (shape === "circle") { const r = Math.min(bw / 2 - 6, 38); return (<><circle cx={60} cy={272} r={r} fill={c} {...edge} /><circle cx={60} cy={272} r={r * 0.55} fill="none" stroke={a} strokeWidth={4} /><rect x={48} y={269} width={24} height={6} fill={a} /></>); }
  if (shape === "oval") { const rx = bw / 2 - 8; return (<><ellipse cx={60} cy={274} rx={rx} ry={46} fill={c} {...edge} /><rect x={60 - (rx - 12)} y={268} width={2 * (rx - 12)} height={10} fill={a} /><circle cx={60} cy={246} r={6} fill={a} /></>); }
  if (shape === "band") return (<><rect x={L} y={236} width={bw} height={70} fill={c} {...edge} /><rect x={L} y={248} width={bw} height={6} fill={a} /><rect x={L} y={290} width={bw} height={6} fill={a} /><circle cx={60} cy={271} r={9} fill={a} /></>);
  return (<><polygon points={`60,224 ${R - 6},274 60,324 ${L + 6},274`} fill={c} {...edge} /><polygon points={`60,250 ${60 + (R - 66) / 2},274 60,298 ${60 - (54 - L) / 2},274`} fill={a} /></>);
}

function Bottle({ spec, className }: { spec: BottleSpec; className: string }) {
  if (spec.kind === "can") {
    return (
      <svg viewBox="0 0 240 220" className={className} aria-hidden="true">
        {[16, 88, 160].map((x) => (
          <g key={x}>
            <rect x={x} y={50} width={64} height={150} rx={8} fill={spec.glass} stroke={INK} strokeWidth={2} />
            <rect x={x} y={104} width={64} height={46} fill={spec.labelColor} stroke={INK} strokeWidth={1.5} />
            <circle cx={x + 32} cy={127} r={11} fill={spec.labelAccent} />
            <rect x={x + 8} y={62} width={5} height={128} rx={2.5} fill="#ffffff" opacity={0.3} />
          </g>
        ))}
        <rect x={8} y={36} width={224} height={30} rx={6} fill="#c99a5b" stroke={INK} strokeWidth={2} />
        <rect x={100} y={44} width={40} height={12} rx={6} fill={INK} />
      </svg>
    );
  }
  const s = SHAPES[spec.kind];
  return (
    <svg viewBox="0 0 120 360" className={className} aria-hidden="true">
      <path d={s.d} fill={spec.glass} stroke={INK} strokeWidth={2} />
      <rect x={s.nx - 1} y={s.top} width={s.nw + 2} height={s.cap} rx={2} fill={spec.cap} stroke={INK} strokeWidth={2} />
      <rect x={s.L + 8} y={172} width={5} height={150} rx={2.5} fill="#ffffff" opacity={0.28} />
      <Label shape={spec.label} L={s.L} R={s.R} c={spec.labelColor} a={spec.labelAccent} />
    </svg>
  );
}

// 20-point starburst: alternating radius 50 / 41 around (50, 50), starting at the top
const BURST = Array.from({ length: 40 }, (_, i) => {
  const r = i % 2 === 0 ? 50 : 41;
  const ang = (Math.PI * i) / 20 - Math.PI / 2;
  return `${(50 + r * Math.cos(ang)).toFixed(1)},${(50 + r * Math.sin(ang)).toFixed(1)}`;
}).join(" ");
function Sticker({ className }: { className: string }) {
  const t = useT();
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g transform="rotate(-12 50 50)">
        <polygon points={BURST} fill="#1a1a1a" />
        <text x={50} y={44} textAnchor="middle" className="font-display" fontSize={21} fill="#f8a500">25%</text>
        <text x={50} y={63} textAnchor="middle" className="font-display" fontSize={17} fill="#f8a500">{t("OFF")}</text>
        <text x={50} y={77} textAnchor="middle" className="font-display" fontSize={9} fill="#f8a500">{t("ANY SIX")}</text>
      </g>
    </svg>
  );
}

function Logo() {
  return (
    <svg viewBox="0 0 104 40" className="h-[34px] w-auto lg:h-[40px]" aria-hidden="true">
      <text x={2} y={17} className="font-script" fontSize={18} fill="#1a1a1a">Now &amp;</text>
      <text x={24} y={37} className="font-script" fontSize={20} fill="#1a1a1a">Often</text>
    </svg>
  );
}

function CartStar() {
  return (
    <svg viewBox="0 0 48 48" className="absolute inset-0 m-auto h-[40px] w-[40px] lg:h-[52px] lg:w-[52px]" aria-hidden="true">
      <path d="M24 2 L29 19 L46 24 L29 29 L24 46 L19 29 L2 24 L19 19 Z" fill="#f37121" stroke="#1a1a1a" strokeWidth={1.5} strokeLinejoin="round" />
    </svg>
  );
}

// scroll reveal used by every image / bottle below the fold: opacity 0 (and scale 0.9 for bottles) -> visible, 0.2s ease
function Reveal({ children, className, zoom = false }: { children: ReactNode; className?: string; zoom?: boolean }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, scale: zoom ? 0.9 : 1 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "0px 0px -40px 0px" }} transition={{ duration: 0.2, ease: "easeInOut" }}>
      {children}
    </motion.div>
  );
}

/* ---------- sections ---------- */
function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="lang flex items-center gap-1 border-l border-black px-2 lg:px-3">
      <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      <button type="button" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

function Header() {
  const t = useT();
  const { count, setOpen } = useContext(CartContext);
  const [panel, setPanel] = useState(false);
  return (
    <header className="flex h-[52px] items-center border-b border-black bg-[#ffecbd] lg:h-[60px]">
      <h1 className="sr-only">{t("Now & Often, an independent online wine shop")}</h1>
      <a href="#" className="flex h-full shrink-0 items-center px-3 lg:px-5"><Logo /></a>
      <nav className="hidden flex-1 items-center justify-center gap-[26px] text-[16px] font-medium lg:flex">
        {NAV.map((n) => (<a key={n.label} href="#" className={n.hi ? "text-[#e63946]" : ""}>{t(n.label)}</a>))}
      </nav>
      <div className="ml-auto flex h-full items-stretch">
        <button type="button" aria-label={t("Search")} className="hidden w-[60px] items-center justify-center border-l border-black text-[20px] lg:flex"><Search size={22} strokeWidth={2.25} /></button>
        <a href="#" aria-label={t("Wishlist")} className="flex w-[44px] items-center justify-center border-l border-black lg:w-[60px]"><Heart size={22} /></a>
        <button type="button" aria-label={t("Cart")} onClick={() => setOpen(true)} className="relative flex w-[44px] items-center justify-center border-l border-black text-[20px] lg:w-[60px]">
          <CartStar /><span className="relative text-[16px] lg:text-[20px]">{count}</span>
        </button>
        <LangSwitch />
        <button type="button" aria-expanded={panel} onClick={() => setPanel(!panel)} className="flex items-center border-l border-black px-3 text-[16px] font-medium lg:hidden">{t("Menu")}</button>
      </div>
      {panel && (
        <div className="absolute inset-x-0 top-[52px] z-40 flex flex-col border-b border-black bg-[#ffecbd] text-[18px] font-medium lg:hidden">
          {NAV.map((n) => (<a key={n.label} href="#" className={`border-b border-black px-5 py-3 ${n.hi ? "text-[#e63946]" : ""}`}>{t(n.label)}</a>))}
        </div>
      )}
    </header>
  );
}

function PromoBar() {
  const t = useT();
  return (
    <div className="flex h-[42px] items-center justify-center whitespace-nowrap border-b border-black bg-[#f8a500] px-2 text-center font-serif text-[12px] lg:px-4 lg:text-[18px]">
      <span className="promo-in">{t("Free shipping on every order over $99, Australia-wide*")}</span>
    </div>
  );
}

function Hero() {
  const t = useT();
  return (
    <section className="px-3 pt-3 lg:px-5 lg:pt-5">
      <div className="relative flex h-[480px] flex-col items-center justify-center overflow-hidden rounded-[20px] bg-[#ff3409] lg:h-[clamp(580px,40.3vw,724px)]">
        <div className="hero-in relative flex min-w-[260px] flex-col items-center text-center lg:min-w-[560px]">
          <div className="poster-type font-display text-[56px] leading-[0.9] text-[#f8a500] lg:text-[110px]">{t("SPRING")}</div>
          <div className="poster-type font-display text-[56px] leading-[0.9] text-[#f8a500] lg:text-[110px]">{t("RELEASE")}</div>
          <div className="script-type font-script -mt-1 -rotate-6 text-[96px] leading-none text-[#fff3dc] lg:-mt-3 lg:text-[170px]">{t("Party")}</div>
          <Sticker className="absolute -bottom-8 -right-12 h-[78px] w-[78px] lg:-right-20 lg:bottom-0 lg:h-[160px] lg:w-[160px]" />
        </div>
        <a href="#" className="hero-in mt-4 flex h-[42px] w-[300px] items-center justify-center rounded-full border-2 border-black bg-[#f8a500] text-[18px] font-medium tracking-[-0.02em] transition-colors duration-300 hover:bg-[#d29700] lg:mt-6 lg:w-[364px] lg:text-[22px]">{t("Shop the New Release")}</a>
      </div>
    </section>
  );
}

function Marquee({ items, sep, trackClass, extra = "" }: { items: string[]; sep: string; trackClass: string; extra?: string }) {
  const t = useT();
  const run = items.flatMap((s, i) => [<span key={`t${i}`} className="px-4">{t(s)}</span>, <span key={`s${i}`} aria-hidden="true">{sep}</span>]);
  return (
    <div className={`flex h-[42px] items-center overflow-hidden border-y border-black bg-[#ff3409] ${extra}`}>
      <div className={`${trackClass} flex shrink-0 whitespace-nowrap font-medium uppercase`}>{run}{run.map((el, i) => <span key={`d${i}`}>{el}</span>)}</div>
    </div>
  );
}

function Categories() {
  const t = useT();
  const borders = ["border-r border-b lg:border-b-0", "lg:border-r border-b lg:border-b-0", "border-r", ""];
  return (
    <section className="flex flex-wrap border-b border-black">
      {CATEGORIES.map((c, i) => (
        <a key={c.label} href="#" className={`w-1/2 ${borders[i]} border-black p-3 lg:w-1/4 lg:p-5`}>
          <div className="relative aspect-square overflow-hidden rounded-[20px]">
            <Reveal className="absolute inset-0"><img src="https://picsum.photos/id/307/640/640" alt="" className="h-full w-full object-cover" loading="lazy" /></Reveal>
            <div className="absolute inset-0 bg-[#b4581f] opacity-60 mix-blend-multiply" />
            <div className="absolute inset-x-0 bottom-0 h-[28%] border-t border-black/30 bg-[#f2d21b]" />
            <Bottle spec={c.bottle} className="absolute bottom-[10%] left-1/2 h-[66%] w-auto -translate-x-1/2" />
            <span className="poster-type-sm font-display absolute inset-x-0 top-[52%] -translate-y-1/2 text-center text-[30px] leading-none text-[#f8a500] lg:text-[54px]">{t(c.label)}</span>
            <Sticker className="absolute right-2 top-2 h-[58px] w-[58px] lg:right-3 lg:top-3 lg:h-[100px] lg:w-[100px]" />
          </div>
          <h3 className="mt-4 text-[15px] font-medium uppercase leading-none lg:mt-5 lg:text-[25px]">{t(c.caption)}</h3>
          <span className="mt-4 block text-[15px] leading-none" aria-hidden="true">→ → →</span>
        </a>
      ))}
    </section>
  );
}

function BigCard({ i }: { i: number }) {
  const t = useT();
  const c = BIG_CARDS[i];
  return (
    <a href="#" className={`${i % 2 === 0 ? "border-b lg:border-b-0 lg:border-r" : ""} border-black p-3 lg:w-1/2 lg:p-5`}>
      <div className="relative aspect-square overflow-hidden rounded-[20px]">
        <div className="corduroy absolute inset-0" />
        <Reveal className="absolute bottom-[6%] left-1/2 h-[72%] -translate-x-1/2"><Bottle spec={c.bottle} className="h-full w-auto" /></Reveal>
        <div className="poster-type font-display absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[52px] leading-[0.92] lg:text-[112px]" style={{ color: c.color }}>
          {c.lines.map((l) => (<span key={l} className="block">{t(l)}</span>))}
        </div>
        <Sticker className="absolute right-[5%] top-[4%] h-[110px] w-[110px] lg:h-[190px] lg:w-[190px]" />
      </div>
      <h2 className="mt-4 text-[15px] font-medium uppercase leading-none lg:mt-5 lg:text-[25px]">{t(c.caption)}</h2>
      <span className="mt-2 block text-[13px] font-medium uppercase lg:text-[15px]">{t("SHOP NOW")}</span>
    </a>
  );
}

function ProductCard({ p }: { p: Product }) {
  const t = useT();
  const { add } = useContext(CartContext);
  const [saved, setSaved] = useState(false);
  return (
    <article className="relative flex h-[400px] w-1/2 flex-col border-b border-r border-black p-3 lg:h-[651px] lg:w-1/4 lg:p-5">
      <h4 className="pr-7 text-[13px] font-medium leading-[1.25] lg:text-[16px]">{t(p.name)}</h4>
      <div className="mt-1 flex gap-2 text-[13px] lg:text-[16px]"><s className="opacity-60">{p.was}</s><span className="font-medium">{p.now}</span></div>
      <span className="mt-2 self-start rounded-full border border-black px-2 text-[11px] leading-[18px] lg:text-[12px]" style={{ background: TAG_BG[p.tag] }}>{t(p.tag)}</span>
      <button type="button" aria-label={t("Save to wishlist")} aria-pressed={saved} onClick={() => setSaved(!saved)} className="absolute right-3 top-[58px] lg:right-5 lg:top-[66px]">
        <Heart size={18} fill={saved ? "#e63946" : "none"} stroke={saved ? "#e63946" : "currentColor"} />
      </button>
      <div className="stage relative mt-2 flex flex-1 items-center justify-center rounded-[20px] transition-colors duration-300">
        <Sticker className="absolute left-0 top-1 h-[52px] w-[52px] lg:h-[88px] lg:w-[88px]" />
        {p.lastFew && (<span className="absolute right-0 top-2 rotate-6 rounded-full border border-black bg-[#e63946] px-2.5 py-1 font-display text-[11px] uppercase leading-none text-[#ffecbd] lg:text-[13px]">{t("Last few!")}</span>)}
        <Reveal zoom className={p.kind === "can" ? "h-[150px] lg:h-[260px]" : "h-[230px] lg:h-[400px]"}><Bottle spec={p} className="h-full w-auto" /></Reveal>
      </div>
      <button type="button" onClick={add} className="cart-btn mx-auto mt-2 h-[47px] rounded-[30px] border border-transparent px-[15px] text-[15px] underline underline-offset-4 transition-colors duration-300 lg:h-[62px] lg:rounded-[40px] lg:px-5 lg:text-[20px]">{t("Add to Cart")}</button>
    </article>
  );
}

function BestSellers() {
  const t = useT();
  return (
    <>
      <h2 className="p-5 text-[32px] font-medium leading-[60px] tracking-[-0.02em] lg:text-[52px]">{t("Best Sellers This Week")}</h2>
      <section className="flex flex-wrap border-t border-black">
        {PRODUCTS.map((p) => (<ProductCard key={p.name} p={p} />))}
      </section>
    </>
  );
}

function Newsletter() {
  const t = useT();
  return (
    <section className="flex flex-col border-b border-black lg:flex-row">
      <div className="border-b border-black p-3 lg:w-1/2 lg:border-b-0 lg:border-r lg:p-5">
        <Reveal><img src="https://picsum.photos/id/63/1360/1360" alt={t("Coffee cup on a red table")} className="aspect-square w-full rounded-[20px] object-cover" loading="lazy" /></Reveal>
      </div>
      <div className="p-3 lg:w-1/2 lg:p-5">
        <h2 className="text-[45px] font-medium leading-none tracking-[-0.02em] lg:text-[60px]">{t("Stay in the loop!")}</h2>
        <h3 className="mt-6 text-[15px] font-medium uppercase leading-[1.05] lg:text-[25px]">{t("JOIN OUR LIST FOR FIRST DIBS ON NEW RELEASES, SMALL-BATCH ALLOCATIONS, TASTING NIGHTS AND THE ODD BOTTLE WE CAN'T STOP TALKING ABOUT.")}</h3>
        <form className="mt-6 flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder={t("Your email")} className="h-[47px] rounded-[40px] border border-black bg-transparent px-5 text-[15px] outline-none placeholder:text-black/50 lg:h-[62px] lg:text-[20px]" />
          <button type="submit" className="h-[47px] rounded-[40px] bg-[#eba900] text-[15px] transition-colors duration-300 hover:bg-[#d29700] lg:h-[62px] lg:text-[20px]">{t("Sign Me Up!")}</button>
        </form>
        <p className="mt-4 text-[15px] lg:text-[20px]">{t("One email a week, tops. Unsubscribe anytime and we'll still be friends.")}</p>
      </div>
    </section>
  );
}

function Faq() {
  const t = useT();
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  return (
    <section className="px-3 pb-5 pt-3 text-center text-[#1a1a1a] lg:px-5">
      <h2 className="text-[32px] font-medium leading-[1.2]">{t("FAQs")}</h2>
      <div className="mt-5 flex flex-col gap-3 text-left">
        {FAQS.map((f, i) => (
          <div key={f.q} className="rounded-[20px] border border-black bg-[#eba900]">
            <button type="button" aria-expanded={openIdx === i} onClick={() => setOpenIdx(openIdx === i ? null : i)} className="flex h-[62px] w-full items-center justify-between gap-4 px-5 text-left text-[15px] font-medium lg:text-[16px]">
              <span>{t(f.q)}</span>
              <ChevronDown size={20} strokeWidth={2.5} className={`transition-transform duration-300 ${openIdx === i ? "rotate-180" : ""}`} />
            </button>
            {openIdx === i && <p className="px-5 pb-5 text-[15px] leading-[1.4] lg:text-[17px]">{t(f.a)}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="border-t border-black px-5 py-10 text-center text-[#1a1a1a] lg:px-10">
      <div className="mx-auto w-full max-w-[1420px]">
        <ul className="flex flex-wrap justify-center gap-x-10 gap-y-3 text-[14px] lg:text-[15px]">
          {FOOTER_LINKS.map((l) => (<li key={l}><a href="#" className="hover:underline">{t(l)}</a></li>))}
        </ul>
        <p className="mt-8 font-serif text-[16px]">© 2026 Now &amp; Often</p>
        <div className="mt-8 space-y-1 text-[14px] leading-[1.45]">
          <p>{t("Now & Often supports the responsible service of alcohol.")}</p>
          <p>{t("It is against the law to sell or supply alcohol to, or to obtain alcohol on behalf of, a person under the age of 18 years.")}</p>
          <p>{t("Liquor licence no. 00000000 (placeholder).")}</p>
          <p>{t("We accept all major cards and digital wallets.")}</p>
        </div>
      </div>
    </footer>
  );
}

function CartDrawer() {
  const t = useT();
  const { count, add, open, setOpen } = useContext(CartContext);
  return (
    <>
      <div onClick={() => setOpen(false)} className={`fixed inset-0 z-40 bg-[rgba(89,97,29,0.5)] transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} />
      <aside aria-label={t("Cart")} className={`fixed right-0 top-0 z-50 flex h-full w-[92vw] max-w-[400px] flex-col border-l border-black bg-[#ffecbd] transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between border-b border-black px-5 py-4">
          <div className="text-[25px] font-medium leading-none">{t("Your Cart")} ({count})</div>
          <button type="button" aria-label={t("Close cart")} onClick={() => setOpen(false)}><X size={24} /></button>
        </div>
        <div className="px-5 py-4 text-[16px]">{t("Six bottles unlocks 25% off. Keep adding!")}</div>
        <div className="mx-5 h-[10px] overflow-hidden rounded-full border border-black">
          <div className="h-full bg-[#ff3409] transition-[width] duration-300" style={{ width: `${Math.min(100, (count / 6) * 100)}%` }} />
        </div>
        <div className="mt-6 px-5 pb-2 text-[16px] font-medium uppercase">{t("Pair it with")}</div>
        <ul className="flex-1 overflow-y-auto">
          {SUGGESTIONS.map((s) => (
            <li key={s.name} className="flex items-center gap-3 border-t border-black px-5 py-3">
              <Bottle spec={s.bottle} className="h-[48px] w-auto shrink-0" />
              <div className="flex-1 text-[15px] leading-tight"><div className="font-medium">{t(s.name)}</div><div>{s.price}</div></div>
              <button type="button" onClick={add} className="h-[31px] w-[120px] border border-[#eba900] bg-[#eba900] text-[15px] transition-colors duration-300 hover:bg-[#d29700]">{t("Add")}</button>
            </li>
          ))}
        </ul>
        <div className="border-t border-black p-5">
          <div className="mb-3 flex justify-between text-[16px]"><span>{t("Subtotal")}</span><span>$0.00</span></div>
          <button type="button" className="h-[48px] w-full rounded-full bg-[#eb6e15] text-[18px] text-[#ffecbd]">{t("Checkout →")}</button>
        </div>
      </aside>
    </>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>(() => {
    try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; }
  });
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* storage unavailable */ }
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  const add = () => { setCount((c) => c + 1); setOpen(true); };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <CartContext.Provider value={{ count, add, open, setOpen }}>
        <div className="relative min-h-screen bg-[#ffecbd] font-sans text-[20px] text-black">
          <div className="grain pointer-events-none absolute inset-0 z-[60]" aria-hidden="true" />
          <Header />
          <PromoBar />
          <main>
            <Hero />
            <Marquee items={MARQUEE_A} sep="★" trackClass="marquee-a text-[22px] lg:text-[26px]" extra="mt-5" />
            <Categories />
            <section className="flex flex-col border-b border-black lg:flex-row"><BigCard i={0} /><BigCard i={1} /></section>
            <section className="flex flex-col lg:flex-row"><BigCard i={2} /><BigCard i={3} /></section>
            <Marquee items={MARQUEE_B} sep="✦" trackClass="marquee-b text-[18px] tracking-[0.08em] lg:text-[22px]" />
            <BestSellers />
            <Newsletter />
            <Faq />
          </main>
          <Footer />
          <CartDrawer />
          <button type="button" aria-label={t_chat(lang)} className="fixed bottom-5 right-5 z-30 flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#eb6e15] text-[#ffecbd] shadow-[0_8px_24px_rgba(0,0,0,0.16)]"><MessageCircle size={26} /></button>
        </div>
      </CartContext.Provider>
    </LangContext.Provider>
  );
}

const t_chat = (lang: Lang) => (lang === "zh" ? ZH["Chat with us"] : "Chat with us");
