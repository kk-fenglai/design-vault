/* index.css
@import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;700&family=Plus+Jakarta+Sans:wght@800&family=Noto+Sans+SC:wght@400;500;700;900&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Manrope", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Plus Jakarta Sans", "Noto Sans SC", ui-sans-serif, sans-serif;
  --color-cream: #fff5e9;
  --color-peach: #ffe7d2;
  --color-ink: #201100;
  --color-orange: #ff6500;
  --color-line: #ededed;
  --color-mist: #d9d9d9;
  --color-muted: #7a7a7a;
}
html, body { overflow-x: clip; }
html { background: #fff5e9; color: #201100; -webkit-font-smoothing: antialiased; }
.marquee-track { animation: marquee 20s linear infinite; }
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.lang-switch { display: inline-flex; height: 40px; align-items: center; gap: 2px; border-radius: 5px; border: 1px solid rgba(32,17,0,0.15); padding: 3px; }
.lang-switch button { height: 32px; min-width: 34px; border-radius: 3px; padding: 0 6px; font-size: 12px; font-weight: 700; color: #201100; white-space: nowrap; transition: background-color .15s, color .15s; }
.lang-switch button[aria-pressed="true"] { background: #201100; color: #ffffff; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .h-display { line-height: 1.3; font-weight: 900; }
html[lang="zh-CN"] h1 { word-break: keep-all; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
*/
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import {
  AlignJustify, AtSign, Backpack, Bike, Camera, ChevronLeft, ChevronRight, CircleHelp, CirclePlay, CreditCard,
  Footprints, Gift, Hammer, Heart, Landmark, Mail, MessageCircle, Mountain, Package, Plus, Rocket, Route, ScanLine,
  Search, ShoppingBag, Smartphone, Sparkles, Timer, TreePine, Truck, Wallet, type LucideIcon,
} from "lucide-react";

/* ---------- EN / 中文 ---------- */
const ZH: Record<string, string> = {
  "Burlwood · Engraved wooden race trophies": "Burlwood · 雕刻木质赛事奖杯",
  "Launch offer: every engraved trophy 49 € instead of 59 €": "上新优惠：每座雕刻奖杯只要 49 €，原价 59 €",
  "Make a trophy": "定制奖杯",
  "Trophies": "奖杯",
  "Our story": "品牌故事",
  "Questions?": "有疑问？",
  "Search": "搜索",
  "Cart": "购物车",
  "This year, give them their race — every kilometre, engraved in wood": "今年，把 TA 跑过的每一公里，刻进一块木头里",
  "Their route, their finish time and your note on a trophy made by hand. Order by 19 December and it is under the tree.": "路线、完赛成绩，再加一句你的话，刻在手工制作的奖杯上。12 月 19 日前下单，节前就能送到。",
  "Design a custom trophy": "设计专属奖杯",
  "Browse official races": "浏览官方赛事",
  "Works with any GPX file": "支持任意 GPX 文件",
  "1% of every sale funds trail restoration": "每笔订单的 1% 用于修复山野步道",
  "Wood from sustainably managed forests": "木材来自可持续经营的森林",
  "Precision laser engraving": "高精度激光雕刻",
  "Designed and made in our own workshop": "自家工坊设计、自家工坊制作",
  "Shipped in 72 working hours": "72 个工作小时内发货",
  "Delivered before the holidays: only": "节前送达：截单倒计时",
  "42d": "42 天",
  "11h": "11 小时",
  "left to order": "抓紧下单",
  "Ships in 72 h": "72 小时发货",
  "Free gift wrap": "免费礼品包装",
  "The gift guide": "送礼指南",
  "Find the trophy that fits them": "挑一座最像 TA 的奖杯",
  "For the ones who eat up kilometres": "送给把公里数当饭吃的人",
  "Marathon, half, 10K: harbour cities, capitals, lakeshores… the official route is already loaded.": "全马、半马、10 公里：港口城市、首都、湖畔赛道……官方路线都已备好。",
  "See marathon routes →": "查看马拉松路线 →",
  "For the ones who live for elevation": "送给为爬升而活的人",
  "Trail and ultra: every metre of climbing engraved in wood, for good.": "越野跑、超级越野：每一米爬升都永远刻在木头上。",
  "See trail routes →": "查看越野路线 →",
  "Best": "销量",
  "seller": "第一",
  "For the ones who have everything": "送给什么都不缺的人",
  "Their ride, their GPX file, any race at all: a trophy that exists only once.": "一次骑行、一份 GPX、任何一场比赛：独一无二的那一座。",
  "Design from scratch →": "从零开始设计 →",
  "For the ones who collect climbs": "送给专门收集爬坡的人",
  "Legendary passes and long rides, traced line by line.": "传奇山口与长距离骑行，一笔一笔描出来。",
  "See rides →": "查看骑行 →",
  "For the ones who head off on adventures": "送给说走就走去冒险的人",
  "A long-distance hike or a traverse of their own, stage by stage.": "长距离徒步，或自己规划的穿越，一段一段记下来。",
  "See hikes →": "查看徒步 →",
  "For the ones who keep their races secret": "送给不肯透露比赛的人",
  "No idea which race? Send a gift card and they design their own trophy.": "不知道 TA 跑了哪场？送一张礼品卡，让 TA 自己设计。",
  "from": "低至",
  "Gift a card →": "送礼品卡 →",
  "Sport trophies, fully personalised": "运动奖杯，全部可定制",
  "Official races with the route already loaded, ready in two minutes": "官方赛事路线已内置，两分钟就能定制完成",
  "Route, finish time, details and message: you decide what goes on your trophy.": "路线、成绩、细节和留言：奖杯上刻什么，由你决定。",
  "Personalise": "开始定制",
  "Run": "跑步",
  "Trail": "越野",
  "Ride": "骑行",
  "Hike": "徒步",
  "Any route": "任意路线",
  "Custom trophy with your own GPX route": "上传自己的 GPX 路线定制奖杯",
  "Any sport · Upload your file": "不限运动 · 上传你的文件",
  "now": "现价",
  "Road race": "路跑",
  "Official 2026": "2026 官方",
  "Harbour City Marathon & Half finisher": "港城马拉松与半马完赛奖杯",
  "Harbourside · Marathon / Half": "港湾区 · 全马 / 半马",
  "Ultra": "超越野",
  "4 distances": "4 个距离",
  "Ridgeback Ultra Trail finisher": "山脊超级越野完赛奖杯",
  "Highlands · 92 km / 56 km / 31 km / 18 km": "高地 · 92 km / 56 km / 31 km / 18 km",
  "River Loop Run finisher": "环河跑完赛奖杯",
  "Riverside · 10K / Half": "河畔 · 10 公里 / 半马",
  "Northgate Marathon finisher": "北门马拉松完赛奖杯",
  "Northgate · Marathon": "北门 · 全马",
  "Canyon Rim Ultra finisher": "峡谷边缘超越野完赛奖杯",
  "Red Canyon · 100 km / 80 km / 50 km": "红峡谷 · 100 km / 80 km / 50 km",
  "Lakeshore Marathon finisher": "湖岸马拉松完赛奖杯",
  "Lakeshore · Marathon": "湖岸 · 全马",
  "Volcano Island Ultra finisher": "火山岛超越野完赛奖杯",
  "Island loop · 165 km / 110 km": "环岛 · 165 km / 110 km",
  "Old Town Night Run finisher": "老城夜跑完赛奖杯",
  "Old Town · Marathon / Half": "老城 · 全马 / 半马",
  "Capital Marathon finisher": "首都马拉松完赛奖杯",
  "Capital · Marathon": "首都 · 全马",
  "See all products": "查看全部商品",
  "How do I make one?": "怎么定制一座？",
  "Ready in under two minutes": "不到两分钟就搞定",
  "Our builder turns a race or an adventure into a keepsake in a few clicks.": "点几下，定制器就能把一场比赛或一次冒险变成纪念品。",
  "Pick the race you want, or upload your GPX file": "选一场比赛，或上传你的 GPX 文件",
  "Adjust the stats and the details": "调整数据和细节",
  "Add a message or your own artwork": "加一句留言或自己的图案",
  "Choose the colour of the base": "选底座颜色",
  "Start building your trophy": "开始定制你的奖杯",
  "Their sport, their challenge, their trophy": "TA 的运动，TA 的挑战，TA 的奖杯",
  "Ready to build your trophy?": "准备好定制你的奖杯了吗？",
  "49 € · Ships within 72 working hours · Portugal, Spain, France, Belgium, UK": "49 € · 72 个工作小时内发货 · 葡萄牙、西班牙、法国、比利时、英国",
  "Design your own": "自己设计",
  "The perfect gift for an athlete": "送给运动员的理想礼物",
  "Why order a personalised trophy?": "为什么要定制一座奖杯？",
  "To remember road races, half marathons, marathons, trails, hikes or long bike rides.": "记住每一场路跑、半马、全马、越野、徒步或长途骑行。",
  "Remember a big effort": "记住一次全力以赴",
  "Make a piece for the shelf": "给书架添一件摆设",
  "Give a gift that sticks": "送一份留得住的礼物",
  "Customer reviews": "顾客评价",
  "Rated 4.8/5 by our customers": "顾客评分 4.8/5",
  "1,240 verified reviews, 91% of them five stars.": "1,240 条真实评价，91% 是五星。",
  "Read all reviews": "查看全部评价",
  "A gift that landed": "送到心坎上",
  "Unique piece, lovely to look at and it made his week!": "独一无二，好看极了，他开心了一整周！",
  "Flawless from start to finish": "从下单到收货都挑不出毛病",
  "Ordering was simple and the finish is spotless. Highly recommended!": "下单简单，做工无可挑剔，强烈推荐！",
  "Excellent": "非常棒",
  "4.8 out of 5": "4.8 分（满分 5 分）",
  "Based on 1,240 reviews": "基于 1,240 条评价",
  "We found Burlwood after the harbour marathon. A great way to keep a memory of the race: solid wood, well made and fully personalised. My partner loved it!": "跑完港城马拉松后发现了 Burlwood。用来纪念比赛再合适不过：实木、做工扎实、完全定制。另一半爱不释手！",
  "Really good": "真的很好",
  "It was a present for my brother after his first marathon. He was thrilled with his little trophy, the details are spot on.": "弟弟跑完第一个全马，我送了他这个。他特别喜欢这座小奖杯，细节都很到位。",
  "Great experience, great keepsake": "体验好，纪念品也好",
  "The route preview made it easy to check every detail before ordering.": "有路线预览，下单前每个细节都能核对清楚。",
  "A very cool trophy": "很酷的一座奖杯",
  "Arrived quickly, nicely wrapped, and the engraving is crisp.": "到得很快，包装用心，雕刻也很清晰。",
  "Super": "超赞",
  "Exactly as shown on the site. It now sits on the bookshelf.": "和网站上一模一样，现在摆在书架上。",
  "Proud on the shelf": "摆在架上很骄傲",
  "My daughter's first trail race, now engraved for good. Thank you!": "女儿的第一场越野赛，从此刻在木头上了。谢谢！",
  "Lovely object": "很美的物件",
  "The grain looks great and the base colour matches our living room.": "木纹很漂亮，底座颜色和客厅也很搭。",
  "Perfect gift": "完美的礼物",
  "Ordered on a Monday, it was ready for his birthday that Friday.": "周一下单，周五他生日时就送到了。",
  "Frequently asked questions": "常见问题",
  "We can't run the race for you, but we can answer your questions.": "比赛得你自己跑，问题我们来回答。",
  "Who is Burlwood for?": "Burlwood 适合谁？",
  "For anyone who wants to keep a big day: runners, trail lovers, cyclists, hikers, and everyone who buys them presents.": "适合每个想留住重要一天的人：跑者、越野爱好者、骑行者、徒步者，以及给他们挑礼物的人。",
  "Is it only for marathons?": "只能做马拉松吗？",
  "Not at all. Any route works: a 10K, an ultra, a mountain pass, a weekend hike or a ride with friends.": "完全不是。任何路线都行：10 公里、超级越野、山口、周末徒步，或和朋友的一次骑行。",
  "How does it work?": "怎么定制？",
  "Pick an official race or upload your GPX file, adjust the details and the message, choose the base colour and order.": "选一场官方赛事或上传 GPX 文件，调整细节和留言，选好底座颜色就能下单。",
  "Which data do you take from my GPX file?": "会从我的 GPX 文件读取哪些数据？",
  "Only the trace, the distance and the elevation. You can edit or hide every number before it is engraved.": "只读取轨迹、距离和海拔。雕刻前每个数字都可以修改或隐藏。",
  "What if I don't track my runs?": "我平时不记录运动怎么办？",
  "Choose an official race: the route is already loaded. You can also draw a route on the map in the builder.": "选官方赛事就行，路线已经备好。也可以在定制器的地图上自己画一条。",
  "Can I give it as a gift?": "可以拿来送礼吗？",
  "Yes. Every trophy ships in gift packaging, and the gift card lets them design their own trophy later.": "可以。每座奖杯都用礼品包装寄出；送礼品卡的话，对方之后可以自己设计。",
  "Isn't it a bit pricey?": "是不是有点贵？",
  "Each piece is cut, engraved and finished by hand in our workshop from responsibly sourced solid wood.": "每一座都在我们的工坊里，用来源可靠的实木手工切割、雕刻和打磨。",
  "Explore the full FAQ": "查看全部问答",
  "Burlwood, makers of keepsakes": "Burlwood，做纪念品的手艺人",
  "Burlwood began where a love of sport met a woodworking bench: we wanted a simple object to hold the memory of a big day.": "Burlwood 诞生在运动热情和木工台相遇的地方：我们想用一件简单的物件，留住重要的一天。",
  "Discover the workshop": "走进工坊",
  "Secure payment with 3D Secure": "3D Secure 安全支付",
  "Careful packaging, ready to gift": "用心包装，拿到就能送",
  "Made fast, shipped in 72 working hours": "快速制作，72 小时内发货",
  "Customer care that actually answers": "客服真的会回复你",
  "Follow us on": "关注我们",
  "Our products": "我们的商品",
  "Custom trophy": "定制奖杯",
  "Gift card": "礼品卡",
  "Official races": "官方赛事",
  "Sports": "运动",
  "Running": "跑步",
  "Cycling": "骑行",
  "Hiking": "徒步",
  "Collections": "系列",
  "Marathon": "全程马拉松",
  "Half marathon": "半程马拉松",
  "Ultra trail": "超级越野",
  "Legendary climbs": "传奇爬坡",
  "Big city marathons": "大城市马拉松",
  "Island races": "海岛赛事",
  "Information": "信息",
  "Shipping & delivery": "配送与物流",
  "Become a partner": "成为合作伙伴",
  "Help": "帮助",
  "Help / FAQ": "帮助 / 常见问题",
  "Find my GPX file": "如何找到我的 GPX 文件",
  "Contact": "联系我们",
  "My account": "我的账户",
  "Track my order": "查询订单",
  "Legal notice": "法律声明",
  "Terms of sale": "销售条款",
  "Privacy policy": "隐私政策",
  "© 2026 Burlwood. All rights reserved.": "© 2026 Burlwood. 保留所有权利。",
  "Credits": "致谢",
  "Burlwood home": "Burlwood 首页",
  "Shop categories": "商品分类",
  "Language": "语言",
  "Parcels tied with string next to old photographs": "用麻绳捆好的包裹和几张老照片",
  "Wooden trophy engraved with a race route": "刻有比赛路线的木质奖杯",
  "A hiker looking over a misty mountain valley": "徒步者俯瞰雾气弥漫的山谷",
  "Wooden board and tools laid out on a dark table": "深色桌面上摆着木板和工具",
  "A father carrying his child along a beach": "父亲抱着孩子走在海滩上",
  "5 stars": "5 星",
  "Previous review": "上一条评价",
  "Next review": "下一条评价",
  "Hiking boots on a rocky summit": "岩石山顶上的登山靴",
  "Paddling a canoe on a turquoise lake": "在碧绿湖面上划独木舟",
  "Sitting above a sea of clouds": "坐在云海之上",
  "Jumping at sunset on a hilltop": "日落时在山顶跃起",
  "Walking across a sunny park": "走过阳光下的公园",
  "Old wooden floorboards": "老旧的木地板",
  "Holding wild flowers in a field": "在田野里手捧野花",
  "Arms raised at the foot of a waterfall": "在瀑布脚下张开双臂",
  "Standing by a mountain river": "站在山间河边",
  "Resting in tall grass with a dog": "和狗一起在高草丛里歇脚",
  "Granite cliffs above a forest river": "林间河流上方的花岗岩峭壁",
  "Looking down a deep blue fjord": "俯瞰深蓝色的峡湾",
  "Golden light over a meadow": "草地上的金色阳光",
  "Previous photo": "上一张照片",
  "Next photo": "下一张照片",
  "Old hand tools laid out on a wooden workbench": "木工台上摆开的老式手工具",
  "Photo channel": "图片频道",
  "Video channel": "视频频道",
  "Community": "社区",
  "Newsletter": "订阅通讯",
  "Card": "银行卡",
  "Wallet": "电子钱包",
  "Mobile pay": "手机支付",
  "Bank transfer": "银行转账",
  "Go to slide 1": "跳到第 1 张",
  "Go to slide 2": "跳到第 2 张",
  "Go to slide 3": "跳到第 3 张",
  "Go to slide 4": "跳到第 4 张",
  "Go to slide 5": "跳到第 5 张",
  "Go to slide 6": "跳到第 6 张",
  "Go to slide 7": "跳到第 7 张",
  "Go to slide 8": "跳到第 8 张",
  "Go to slide 9": "跳到第 9 张",
  "Go to slide 10": "跳到第 10 张",
  "Go to slide 11": "跳到第 11 张",
  "Go to slide 12": "跳到第 12 张",
  "Go to slide 13": "跳到第 13 张",
  "Yann B. — Apr 2026": "Yann B. — 2026 年 4 月",
  "Greta D. — Feb 2026": "Greta D. — 2026 年 2 月",
  "Estelle A. — Apr 2026": "Estelle A. — 2026 年 4 月",
  "Ade — Apr 2026": "Ade — 2026 年 4 月",
  "Marco T. — Mar 2026": "Marco T. — 2026 年 3 月",
  "Lena K. — Mar 2026": "Lena K. — 2026 年 3 月",
  "Hugo P. — Jan 2026": "Hugo P. — 2026 年 1 月",
  "Claire M. — Jan 2026": "Claire M. — 2026 年 1 月",
  "Tomás R. — Dec 2025": "Tomás R. — 2025 年 12 月",
  "Ines V. — Dec 2025": "Ines V. — 2025 年 12 月",
};
type Lang = "en" | "zh";
type T = (s: string) => string;
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

/* ---------- shared class strings ---------- */
const BTN_BASE = "btn inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[5px] px-[15px] text-[14px] font-bold";
const BTN_INK = `${BTN_BASE} bg-ink text-white transition-colors duration-150 hover:bg-orange`;
const BTN_ORANGE = `${BTN_BASE} bg-orange text-white transition-colors duration-150 hover:bg-[#3b2208]`;
const BTN_WHITE = `${BTN_BASE} border border-mist bg-white text-ink shadow-[inset_0_0_0_0_rgba(32,17,0,0)] transition-[box-shadow] duration-150 hover:shadow-[inset_0_0_0_2px_#201100]`;
const H2 = "font-display text-[30px] font-extrabold leading-[36px] tracking-[-0.02em] h-display";
const EYEBROW = "text-[13px] font-bold leading-[18px]";
const GRID = "mx-auto grid max-w-[1680px] grid-cols-24 gap-x-[15px]";
const PAD = "px-[15px] md:px-[45px]";

/* ---------- self-drawn illustrations ---------- */
const svgUri = (svg: string) => "data:image/svg+xml," + encodeURIComponent(svg);
const starburst = (cx: number, cy: number, r1: number, r2: number, n: number) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 === 0 ? r1 : r2;
    const a = (Math.PI * i) / n - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

type Base = "orange" | "ink" | "white" | "pink";
const BASES: Record<Base, [string, string]> = { orange: ["#ff6500", "#d95600"], ink: ["#201100", "#120900"], white: ["#f7f7f7", "#e2e2e2"], pink: ["#f4a7d8", "#e48cc4"] };
const trophy = (route: [number, number][], base: Base) => {
  const [b, s] = BASES[base];
  const pts = route.map(([x, y]) => `${50 + x},${70 + y}`).join(" ");
  return svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 260">` +
      `<ellipse cx="120" cy="240" rx="92" ry="11" fill="#ededed"/>` +
      `<polygon points="40,70 120,98 120,230 40,204" fill="#ecd2ae"/>` +
      `<polygon points="120,98 200,70 200,204 120,230" fill="#dfbd92"/>` +
      `<polygon points="40,70 120,42 200,70 120,98" fill="#f4e2c6"/>` +
      `<polygon points="40,184 120,212 120,230 40,204" fill="${b}"/>` +
      `<polygon points="120,212 200,184 200,204 120,230" fill="${s}"/>` +
      `<g transform="matrix(1 0.35 0 1 0 0)">` +
      `<polyline points="${pts}" fill="none" stroke="#7a4a1e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>` +
      `<rect x="52" y="146" width="22" height="3" rx="1.5" fill="#b98a5a"/><rect x="80" y="146" width="22" height="3" rx="1.5" fill="#b98a5a"/>` +
      `<rect x="52" y="154" width="16" height="3" rx="1.5" fill="#b98a5a"/><rect x="80" y="154" width="16" height="3" rx="1.5" fill="#b98a5a"/></g>` +
      `<g transform="matrix(1 -0.35 0 1 0 0)">` +
      `<rect x="134" y="196" width="52" height="3" rx="1.5" fill="#a87a4c"/><rect x="138" y="204" width="44" height="3" rx="1.5" fill="#a87a4c"/>` +
      `<rect x="142" y="212" width="36" height="3" rx="1.5" fill="#a87a4c"/><rect x="148" y="246" width="24" height="4" rx="2" fill="#a87a4c"/></g>` +
      `<path d="M150 104 L190 90 M150 132 L192 117 M148 160 L186 147" stroke="#d2ad80" stroke-width="1.5" fill="none"/></svg>`,
  );
};

const STEP_SVGS = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220"><rect x="30" y="30" width="140" height="160" rx="10" fill="#2e1a05"/><polyline points="52,160 70,120 92,132 104,90 130,100 148,60" fill="none" stroke="#ff6500" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="52" cy="160" r="7" fill="#ffe7d2"/><circle cx="148" cy="60" r="7" fill="#ff6500"/><rect x="52" y="44" width="56" height="6" rx="3" fill="#ffe7d2" opacity=".5"/></svg>`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220"><rect x="30" y="30" width="140" height="160" rx="10" fill="#2e1a05"/><rect x="50" y="64" width="100" height="6" rx="3" fill="#ffe7d2" opacity=".35"/><circle cx="118" cy="67" r="9" fill="#ff6500"/><rect x="50" y="108" width="100" height="6" rx="3" fill="#ffe7d2" opacity=".35"/><circle cx="74" cy="111" r="9" fill="#ff6500"/><rect x="50" y="152" width="100" height="6" rx="3" fill="#ffe7d2" opacity=".35"/><circle cx="136" cy="155" r="9" fill="#ff6500"/></svg>`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220"><polygon points="40,70 100,48 160,70 100,92" fill="#f4e2c6"/><polygon points="40,70 100,92 100,190 40,168" fill="#ecd2ae"/><polygon points="100,92 160,70 160,168 100,190" fill="#dfbd92"/><g transform="matrix(1 -0.367 0 1 0 0)"><rect x="110" y="150" width="40" height="5" rx="2.5" fill="#7a4a1e"/><rect x="114" y="161" width="32" height="5" rx="2.5" fill="#7a4a1e"/><rect x="118" y="172" width="24" height="5" rx="2.5" fill="#7a4a1e"/></g><path d="M150 40 l14 -14 M164 40 l6 -6" stroke="#ff6500" stroke-width="4" stroke-linecap="round"/></svg>`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220"><polygon points="50,60 100,42 150,60 100,78" fill="#f4e2c6"/><polygon points="50,60 100,78 100,160 50,142" fill="#ecd2ae"/><polygon points="100,78 150,60 150,142 100,160" fill="#dfbd92"/><polygon points="50,128 100,146 100,160 50,142" fill="#ff6500"/><polygon points="100,146 150,128 150,142 100,160" fill="#d95600"/><circle cx="58" cy="190" r="10" fill="#ff6500"/><circle cx="86" cy="190" r="10" fill="#201100" stroke="#ffe7d2" stroke-width="2"/><circle cx="114" cy="190" r="10" fill="#f7f7f7"/><circle cx="142" cy="190" r="10" fill="#f4a7d8"/></svg>`,
];

/* An image that fades in (opacity 0 → 1, 0.1s) once it is in view */
function FadeImg({ className, ...rest }: React.ImgHTMLAttributes<HTMLImageElement> & { className?: string }) {
  return (
    <motion.img
      {...(rest as object)}
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.1, ease: "easeOut" }}
    />
  );
}

function Logo({ textClass, markClass }: { textClass: string; markClass: string }) {
  return (
    <>
      <svg viewBox="0 0 32 32" className={markClass} aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#ff6500" />
        <polyline points="7,22 12,14 17,18 21,9 25,13" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={textClass}>burlwood</span>
    </>
  );
}

const MARQUEE: [LucideIcon, string][] = [
  [Heart, "1% of every sale funds trail restoration"],
  [TreePine, "Wood from sustainably managed forests"],
  [ScanLine, "Precision laser engraving"],
  [Hammer, "Designed and made in our own workshop"],
  [Truck, "Shipped in 72 working hours"],
];
function Marquee({ round }: { round: string }) {
  const t = useT();
  const row = (hidden: boolean) =>
    MARQUEE.map(([Icon, text]) => (
      <div key={text + hidden} aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-[12px] pr-[24px]">
        <Icon size={26} className="text-ink" />
        <span className="text-[14px] font-bold text-ink">{t(text)}</span>
        <span className="text-[14px] font-bold text-ink">•</span>
      </div>
    ));
  return (
    <div className={`flex h-[69px] items-center overflow-hidden bg-orange ${round}`}>
      <div className="marquee-track flex w-max">{row(false)}{row(true)}</div>
    </div>
  );
}

/* ---------- Header ---------- */
function Header() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const [open, setOpen] = useState(false);
  const link = "text-[15px] font-bold text-ink transition-colors duration-150 hover:text-orange";
  const util = "hidden items-center gap-[6px] text-[14px] font-bold text-ink transition-colors duration-150 hover:text-orange md:inline-flex";
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="flex h-[30px] items-center justify-center gap-[6px] bg-ink px-[15px] text-white">
        <Rocket size={14} className="shrink-0 text-orange" />
        <p className="truncate text-[12px] font-medium leading-[16.8px] tracking-[-0.01em]">{t("Launch offer: every engraved trophy 49 € instead of 59 €")}</p>
      </div>
      <div className={PAD}>
        <div className={`${GRID} h-[70px] items-center md:h-[100px]`}>
          <div className="col-span-9 hidden items-center gap-[15px] md:flex">
            <a href="#create" className={BTN_ORANGE}>{t("Make a trophy")}</a>
            <a href="#trophies" className={link}>{t("Trophies")}</a>
            <a href="#story" className={link}>{t("Our story")}</a>
          </div>
          <a href="#" className="col-span-9 flex items-center gap-[6px] md:col-span-6 md:justify-center" aria-label={t("Burlwood home")}>
            <Logo textClass="font-display text-[22px] font-extrabold leading-none tracking-[-0.05em] text-ink md:text-[40px]" markClass="size-[24px] md:size-[36px]" />
          </a>
          <div className="col-span-15 flex items-center justify-end gap-[5px] md:col-span-9 md:gap-[15px]">
            <a href="#faq" className={util}><CircleHelp size={16} />{t("Questions?")}</a>
            <a href="#" className={util}><Search size={16} />{t("Search")}</a>
            <button type="button" aria-expanded={open} aria-controls="drawer" aria-label={t("Shop categories")} onClick={() => setOpen(!open)} className="inline-flex size-10 items-center justify-center rounded-[5px] bg-orange text-white md:hidden">
              <AlignJustify size={20} />
            </button>
            <button type="button" aria-label={t("Search")} className="inline-flex size-10 items-center justify-center rounded-[5px] bg-ink text-white md:hidden">
              <Search size={18} />
            </button>
            <a href="#" className={`${BTN_INK} gap-[6px] max-md:w-10 max-md:px-0`}>
              <ShoppingBag size={16} />
              <span className="hidden md:inline">{t("Cart")}</span>
              <sup className="hidden text-[10px] md:inline">(0)</sup>
            </a>
            <div role="group" aria-label={t("Language")} className="lang-switch">
              <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
              <button type="button" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
            </div>
          </div>
        </div>
      </div>
      {open && (
        <nav id="drawer" className="mx-[15px] rounded-[10px] bg-white p-[15px] md:hidden">
          {[["#create", "Make a trophy"], ["#trophies", "Trophies"], ["#story", "Our story"], ["#faq", "Questions?"]].map(([href, label]) => (
            <a key={href} href={href} className="block py-[10px] text-[15px] font-bold text-ink">{t(label)}</a>
          ))}
        </nav>
      )}
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const t = useT();
  return (
    <section className={PAD}>
      <div className="mx-auto max-w-[1680px]">
        <div className="relative">
          <div className="relative z-10 flex flex-col items-center px-[5px] pb-[20px] pt-[10px] text-center text-ink md:absolute md:inset-x-0 md:bottom-[76px] md:p-0 md:text-white">
            <h1 className="font-display text-[30px] font-extrabold leading-[36px] tracking-[-0.02em] h-display md:max-w-[560px]">{t("This year, give them their race — every kilometre, engraved in wood")}</h1>
            <p className="mt-[16px] max-w-[440px] text-[14px] font-medium leading-[20px]">{t("Their route, their finish time and your note on a trophy made by hand. Order by 19 December and it is under the tree.")}</p>
            <div className="mt-[20px] flex w-full flex-col items-center gap-[10px] md:flex-row md:justify-center">
              <a href="#create" className={BTN_ORANGE}>{t("Design a custom trophy")}</a>
              <a href="#trophies" className={BTN_WHITE}>{t("Browse official races")}</a>
            </div>
          </div>
          <div className="relative h-[380px] overflow-hidden rounded-t-[10px] md:h-[max(650px,calc(100vh-250px))]">
            <FadeImg src="https://picsum.photos/id/998/1600/800" alt={t("Parcels tied with string next to old photographs")} className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-ink/30" />
            <svg viewBox="0 0 130 120" className="absolute bottom-[110px] left-[24px] w-[110px] -rotate-[8deg] md:bottom-auto md:left-[64%] md:top-[130px] md:w-[96px]" aria-hidden="true">
              <polygon points={starburst(72, 66, 50, 41, 18)} fill="#ff6500" />
              <text x="72" y="77" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="30" fill="#ffffff">49 €</text>
              <polygon points={starburst(30, 26, 25, 20, 14)} fill="#201100" />
              <text x="30" y="31" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="13" fill="#ffffff">59 €</text>
              <line x1="16" y1="34" x2="44" y2="20" stroke="#ff6500" strokeWidth="2.5" />
            </svg>
            <p className="absolute inset-x-0 bottom-[30px] text-center text-[10px] font-bold uppercase tracking-[0.18em] text-white">{t("Works with any GPX file")}</p>
          </div>
        </div>
        <Marquee round="rounded-b-[10px]" />
      </div>
    </section>
  );
}

function Countdown() {
  const t = useT();
  const chip = "inline-flex items-center gap-[6px] rounded-[5px] bg-white/10 px-[12px] py-[6px] text-[12px] font-bold";
  return (
    <div className={`${PAD} pb-[2px] pt-[15px]`}>
      <div className="mx-auto max-w-[1680px]">
        <div className="flex flex-col gap-[12px] rounded-[10px] bg-ink px-[20px] py-[16px] text-white md:h-[57px] md:flex-row md:items-center md:justify-between md:px-[30px] md:py-0">
          <p className="flex flex-wrap items-center gap-[8px] font-display text-[20px] font-extrabold leading-[28px] tracking-[-0.02em] h-display md:text-[24px]">
            <span>{t("Delivered before the holidays: only")}</span>
            <span className="rounded-[5px] bg-orange px-[8px]">{t("42d")}</span>
            <span className="rounded-[5px] bg-orange px-[8px]">{t("11h")}</span>
            <span>{t("left to order")}</span>
          </p>
          <div className="flex gap-[10px]">
            <span className={chip}><Package size={14} />{t("Ships in 72 h")}</span>
            <span className={chip}><Gift size={14} />{t("Free gift wrap")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Gift guide ---------- */
const FEATURES: { icon: LucideIcon; title: string; text: string; price: string; pre?: string; cta: string; dark?: boolean }[] = [
  { icon: Footprints, title: "For the ones who eat up kilometres", text: "Marathon, half, 10K: harbour cities, capitals, lakeshores… the official route is already loaded.", price: "49 €", cta: "See marathon routes →" },
  { icon: Mountain, title: "For the ones who live for elevation", text: "Trail and ultra: every metre of climbing engraved in wood, for good.", price: "49 €", cta: "See trail routes →" },
  { icon: Sparkles, title: "For the ones who have everything", text: "Their ride, their GPX file, any race at all: a trophy that exists only once.", price: "49 €", cta: "Design from scratch →", dark: true },
  { icon: Bike, title: "For the ones who collect climbs", text: "Legendary passes and long rides, traced line by line.", price: "49 €", cta: "See rides →" },
  { icon: Backpack, title: "For the ones who head off on adventures", text: "A long-distance hike or a traverse of their own, stage by stage.", price: "49 €", cta: "See hikes →" },
  { icon: Gift, title: "For the ones who keep their races secret", text: "No idea which race? Send a gift card and they design their own trophy.", price: "30 €", pre: "from", cta: "Gift a card →" },
];
function GiftGuide() {
  const t = useT();
  return (
    <div className={PAD}>
      <div id="create" className={`${GRID} py-[60px]`}>
        <p className={`col-span-24 text-center ${EYEBROW}`}>{t("The gift guide")}</p>
        <h2 className={`col-span-24 mx-auto mb-[45px] mt-[8px] max-w-[600px] text-center ${H2}`}>{t("Find the trophy that fits them")}</h2>
        {FEATURES.map(({ icon: Icon, title, text, price, pre, cta, dark }) => (
          <article key={title} className={`relative col-span-24 mt-[15px] rounded-[10px] ${dark ? "bg-ink text-white" : "bg-white text-ink"} p-[30px] transition-transform duration-300 hover:-translate-y-[5px] md:col-span-8`}>
            {dark && (
              <svg viewBox="0 0 100 100" className="absolute -right-[12px] -top-[16px] w-[92px] rotate-[12deg]" aria-hidden="true">
                <polygon points={starburst(50, 50, 48, 40, 18)} fill="#ff6500" />
                <text x="50" y="47" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="15" fill="#ffffff">{t("Best")}</text>
                <text x="50" y="64" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="15" fill="#ffffff">{t("seller")}</text>
              </svg>
            )}
            <div className={`flex size-[56px] items-center justify-center rounded-[50%] ${dark ? "bg-white/10" : "bg-peach"} text-orange`}><Icon size={26} /></div>
            <h3 className="mt-[20px] max-w-[300px] font-display text-[24px] font-extrabold leading-[29px] tracking-[-0.02em] h-display">{t(title)}</h3>
            <p className={`mt-[10px] min-h-[40px] text-[14px] font-medium leading-[20px] ${dark ? "text-white/80" : "text-ink"}`}>{t(text)}</p>
            <div className="mt-[30px] flex items-center justify-between">
              <span className="whitespace-nowrap font-display text-[24px] font-extrabold text-orange">
                {pre && <span className="mr-[4px] text-[13px] font-bold text-ink">{t(pre)}</span>}
                {price}
              </span>
              <a href="#trophies" className={dark ? BTN_ORANGE : BTN_INK}>{t(cta)}</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ---------- Products ---------- */
const PRODUCTS: { title: string; chips: string[]; meta: string; base: Base; route: [number, number][] }[] = [
  { title: "Custom trophy with your own GPX route", chips: ["Run", "Trail", "Ride", "Hike", "Any route"], meta: "Any sport · Upload your file", base: "orange", route: [[4,40],[12,28],[20,34],[30,14],[40,22],[48,8],[56,18],[52,40],[36,50],[18,52],[4,40]] },
  { title: "Harbour City Marathon & Half finisher", chips: ["Road race", "Official 2026"], meta: "Harbourside · Marathon / Half", base: "ink", route: [[2,50],[10,44],[14,30],[24,26],[30,12],[42,10],[50,20],[58,16]] },
  { title: "Ridgeback Ultra Trail finisher", chips: ["Trail", "Ultra", "4 distances", "Official 2026"], meta: "Highlands · 92 km / 56 km / 31 km / 18 km", base: "white", route: [[4,10],[16,6],[22,18],[14,30],[26,38],[40,30],[52,40],[56,54]] },
  { title: "River Loop Run finisher", chips: ["Road race", "Official 2026"], meta: "Riverside · 10K / Half", base: "pink", route: [[6,30],[18,18],[32,22],[44,10],[56,24],[46,40],[30,48],[14,44],[6,30]] },
  { title: "Northgate Marathon finisher", chips: ["Road race", "Official 2026"], meta: "Northgate · Marathon", base: "orange", route: [[2,40],[12,46],[24,36],[32,40],[40,26],[50,30],[58,12]] },
  { title: "Canyon Rim Ultra finisher", chips: ["Trail", "Official 2026"], meta: "Red Canyon · 100 km / 80 km / 50 km", base: "ink", route: [[4,54],[8,38],[20,30],[18,16],[30,6],[44,14],[52,4]] },
  { title: "Lakeshore Marathon finisher", chips: ["Road race", "Official 2026"], meta: "Lakeshore · Marathon", base: "white", route: [[10,10],[30,8],[52,14],[56,32],[44,48],[22,52],[8,40],[10,10]] },
  { title: "Volcano Island Ultra finisher", chips: ["Trail", "Official 2026"], meta: "Island loop · 165 km / 110 km", base: "pink", route: [[30,4],[46,12],[56,30],[48,48],[30,56],[12,48],[4,30],[14,12],[30,4]] },
  { title: "Old Town Night Run finisher", chips: ["Road race", "Official 2026"], meta: "Old Town · Marathon / Half", base: "orange", route: [[4,24],[14,14],[26,20],[34,8],[46,16],[40,30],[52,40],[36,50],[20,42],[8,48]] },
  { title: "Capital Marathon finisher", chips: ["Road race", "Official 2026"], meta: "Capital · Marathon", base: "ink", route: [[6,46],[14,34],[28,40],[34,24],[48,28],[54,12],[40,6]] },
];
function Products() {
  const t = useT();
  return (
    <div className={PAD}>
      <div id="trophies" className={`${GRID} py-[60px]`}>
        <div className="col-span-24 text-center md:col-span-12 md:col-start-7">
          <p className={EYEBROW}>{t("Sport trophies, fully personalised")}</p>
          <h2 className={`mt-[8px] ${H2}`}>{t("Official races with the route already loaded, ready in two minutes")}</h2>
          <p className="mx-auto mt-[12px] max-w-[440px] text-[14px] font-medium leading-[20px]">{t("Route, finish time, details and message: you decide what goes on your trophy.")}</p>
        </div>
        <div className="col-span-24 h-[40px]" />
        {PRODUCTS.map((p) => (
          <article key={p.title} className="group col-span-24 mt-[20px] text-center md:col-span-6">
            <div className="relative flex aspect-[0.93] items-center justify-center rounded-[10px] bg-white">
              <FadeImg src={trophy(p.route, p.base)} alt={t("Wooden trophy engraved with a race route")} className="w-[70%]" />
              <a href="#" className={`${BTN_WHITE} invisible absolute bottom-[20px] group-hover:visible`}>{t("Personalise")}</a>
            </div>
            <div className="mt-[15px] flex flex-wrap justify-center gap-[5px]">
              {p.chips.map((c, k) => (
                <span key={c} className={`rounded-full ${k === 0 ? "bg-ink" : "bg-orange"} px-[8px] py-[2px] text-[11px] font-bold text-white`}>{t(c)}</span>
              ))}
            </div>
            <h3 className="mx-auto mt-[8px] max-w-[280px] font-display text-[20px] font-extrabold leading-[24px] tracking-[-0.02em] h-display">{t(p.title)}</h3>
            <p className="mt-[4px] text-[14px] font-medium text-muted">{t(p.meta)}</p>
            <p className="mt-[8px] text-[14px] font-bold"><s className="mr-[6px] font-medium">49 €</s><span className="sr-only">{t("now")}</span> 39 €</p>
            <div className="mt-[8px] flex justify-center gap-[6px]">
              {["#ff6500", "#201100", "#ffffff", "#f4a7d8"].map((c) => (
                <span key={c} className="size-[14px] rounded-[50%] border border-mist" style={{ background: c }} />
              ))}
            </div>
          </article>
        ))}
        <div className="col-span-24 mt-[40px] flex justify-center"><a href="#" className={BTN_ORANGE}>{t("See all products")}</a></div>
      </div>
    </div>
  );
}

/* ---------- Steps ---------- */
const STEPS = ["Pick the race you want, or upload your GPX file", "Adjust the stats and the details", "Add a message or your own artwork", "Choose the colour of the base"];
function Steps() {
  const t = useT();
  return (
    <div className={`bg-ink text-white ${PAD}`}>
      <div className={`${GRID} py-[60px]`}>
        <p className={`col-span-24 text-center ${EYEBROW}`}>{t("How do I make one?")}</p>
        <h2 className={`col-span-24 mt-[8px] text-center ${H2}`}>{t("Ready in under two minutes")}</h2>
        <p className="col-span-24 mx-auto mt-[12px] max-w-[480px] text-center text-[14px] font-medium leading-[20px]">{t("Our builder turns a race or an adventure into a keepsake in a few clicks.")}</p>
        {STEPS.map((s, k) => (
          <div key={s} className="col-span-24 mt-[60px] flex flex-col items-center text-center md:col-span-6">
            <span className="text-[13px] font-bold">0{k + 1}</span>
            <FadeImg src={svgUri(STEP_SVGS[k])} alt="" className="mt-[20px] aspect-[0.91] w-[245px]" />
            <h3 className="mt-[20px] max-w-[240px] text-[18px] font-bold leading-[22px]">{t(s)}</h3>
          </div>
        ))}
        <div className="col-span-24 mt-[40px] flex justify-center"><a href="#" className={BTN_ORANGE}>{t("Start building your trophy")}</a></div>
      </div>
    </div>
  );
}

/* ---------- Orange CTA ---------- */
function ReadyCta() {
  const t = useT();
  const card = "col-span-24 flex h-[198px] items-center justify-center rounded-[10px] bg-ink px-[30px] text-center transition-colors duration-150 hover:bg-[#c24d00] md:col-span-6";
  const title = "font-display text-[24px] font-extrabold leading-[29px] tracking-[-0.02em] h-display";
  return (
    <div className={`bg-orange text-white ${PAD}`}>
      <div className={`${GRID} py-[60px]`}>
        <p className={`col-span-24 text-center ${EYEBROW}`}>{t("Their sport, their challenge, their trophy")}</p>
        <h2 className={`col-span-24 mt-[8px] text-center ${H2}`}>{t("Ready to build your trophy?")}</h2>
        <p className="col-span-24 mt-[12px] text-center text-[14px] font-medium">{t("49 € · Ships within 72 working hours · Portugal, Spain, France, Belgium, UK")}</p>
        <a href="#trophies" className={`${card} mt-[70px] md:col-start-7`}><h3 className={title}>{t("Browse official races")}</h3></a>
        <a href="#create" className={`${card} mt-[15px] md:mt-[70px]`}><h3 className={title}>{t("Design your own")}</h3></a>
      </div>
    </div>
  );
}

/* ---------- Why order ---------- */
const WHY = [
  { id: 177, title: "Remember a big effort", alt: "A hiker looking over a misty mountain valley" },
  { id: 490, title: "Make a piece for the shelf", alt: "Wooden board and tools laid out on a dark table" },
  { id: 1001, title: "Give a gift that sticks", alt: "A father carrying his child along a beach" },
];
function WhyOrder() {
  const t = useT();
  return (
    <div className={PAD}>
      <div className={`${GRID} py-[60px]`}>
        <div className="col-span-24 text-center md:col-span-12 md:col-start-7">
          <p className={EYEBROW}>{t("The perfect gift for an athlete")}</p>
          <h2 className={`mx-auto mt-[8px] max-w-[420px] ${H2}`}>{t("Why order a personalised trophy?")}</h2>
          <p className="mx-auto mt-[12px] max-w-[440px] text-[14px] font-medium leading-[20px]">{t("To remember road races, half marathons, marathons, trails, hikes or long bike rides.")}</p>
        </div>
        {WHY.map((w, k) => (
          <div key={w.id} className={`relative col-span-24 mt-[60px] aspect-[0.86] overflow-hidden rounded-[10px] md:col-span-7 ${k === 0 ? "md:col-start-2" : ""}`}>
            <FadeImg src={`https://picsum.photos/id/${w.id}/800/930`} alt={t(w.alt)} className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink/25 px-[30px] text-center text-white">
              <p className="text-[13px] font-bold">0{k + 1}</p>
              <p className="mt-[4px] font-display text-[24px] font-extrabold leading-[29px] tracking-[-0.02em] h-display">{t(w.title)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Reviews ---------- */
function ReviewsHead() {
  const t = useT();
  return (
    <div className={PAD}>
      <div className={`${GRID} py-[60px]`}>
        <p className={`col-span-24 text-center ${EYEBROW}`}>{t("Customer reviews")}</p>
        <h2 className={`col-span-24 mt-[8px] text-center ${H2}`}>{t("Rated 4.8/5 by our customers")}</h2>
        <p className="col-span-24 mt-[12px] text-center text-[14px] font-medium">
          {t("1,240 verified reviews, 91% of them five stars.")}{" "}
          <a href="#" className="ml-[6px] text-[12px] font-bold underline-offset-2 hover:underline">{t("Read all reviews")}</a>
        </p>
      </div>
    </div>
  );
}

function Stars({ dark }: { dark?: boolean }) {
  const t = useT();
  return (
    <div className="flex justify-center gap-[3px]" aria-label={t("5 stars")}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`inline-flex size-[20px] items-center justify-center ${dark ? "bg-ink" : "bg-orange"} text-[13px] leading-none text-white`}>★</span>
      ))}
    </div>
  );
}

const REVIEWS: ([string, string, string] | null)[] = [
  ["A gift that landed", "Unique piece, lovely to look at and it made his week!", "Yann B. — Apr 2026"],
  ["Flawless from start to finish", "Ordering was simple and the finish is spotless. Highly recommended!", "Greta D. — Feb 2026"],
  null,
  ["Excellent", "We found Burlwood after the harbour marathon. A great way to keep a memory of the race: solid wood, well made and fully personalised. My partner loved it!", "Estelle A. — Apr 2026"],
  ["Really good", "It was a present for my brother after his first marathon. He was thrilled with his little trophy, the details are spot on.", "Ade — Apr 2026"],
  ["Great experience, great keepsake", "The route preview made it easy to check every detail before ordering.", "Marco T. — Mar 2026"],
  ["A very cool trophy", "Arrived quickly, nicely wrapped, and the engraving is crisp.", "Lena K. — Mar 2026"],
  ["Super", "Exactly as shown on the site. It now sits on the bookshelf.", "Hugo P. — Jan 2026"],
  ["Proud on the shelf", "My daughter's first trail race, now engraved for good. Thank you!", "Claire M. — Jan 2026"],
  ["Lovely object", "The grain looks great and the base colour matches our living room.", "Tomás R. — Dec 2025"],
  ["Perfect gift", "Ordered on a Monday, it was ready for his birthday that Friday.", "Ines V. — Dec 2025"],
];

const ARROW = "absolute top-1/2 z-10 -mt-[12px] inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-orange text-white transition-colors duration-150 hover:bg-[#3b2208]";

/* Carousel: the track starts at `start` px; arrows / dots move it by `step` px per item */
function Carousel({ as: Tag = "div", className, step, start, startIndex, count, labels, children }: {
  as?: "div" | "section"; className: string; step: number; start: number; startIndex: number; count: number; labels: [string, string]; children: ReactNode;
}) {
  const t = useT();
  const [i, setI] = useState(startIndex);
  const go = (k: number) => setI((k + count) % count);
  return (
    <Tag className={className}>
      <motion.div className="flex gap-[10px]" initial={false} animate={{ x: start - (i - startIndex) * step }} transition={{ duration: 0.5, ease: "easeOut" }}>
        {children}
      </motion.div>
      <button type="button" aria-label={t(labels[0])} onClick={() => go(i - 1)} className={`${ARROW} left-[15px]`}><ChevronLeft size={20} /></button>
      <button type="button" aria-label={t(labels[1])} onClick={() => go(i + 1)} className={`${ARROW} right-[15px]`}><ChevronRight size={20} /></button>
      <div className="mt-[25px] flex justify-center gap-[6px]">
        {Array.from({ length: count }, (_, k) => (
          <button key={k} type="button" aria-label={t(`Go to slide ${k + 1}`)} onClick={() => go(k)} className={`h-[2px] w-[24px] ${k === i ? "bg-orange" : "bg-mist"} transition-colors duration-150`} />
        ))}
      </div>
    </Tag>
  );
}

function Reviews() {
  const t = useT();
  const card = "flex h-[307px] w-[315px] shrink-0 flex-col items-center justify-center rounded-[10px] px-[30px] text-center";
  return (
    <Carousel className="relative overflow-hidden pb-[25px]" step={325} start={-88} startIndex={0} count={11} labels={["Previous review", "Next review"]}>
      {REVIEWS.map((r, k) =>
        r === null ? (
          <div key={k} className={`${card} bg-orange text-white`}>
            <Stars dark />
            <h2 className="mt-[14px] font-display text-[40px] font-extrabold leading-[48px] tracking-[-0.02em] h-display">{t("Excellent")}</h2>
            <p className="mt-[6px] text-[20px] font-bold">{t("4.8 out of 5")}</p>
            <p className="mt-[6px] text-[12px] font-bold">{t("Based on 1,240 reviews")}</p>
          </div>
        ) : (
          <div key={k} className={`${card} bg-white text-ink`}>
            <Stars />
            <h2 className="mt-[14px] text-[20px] font-bold leading-[24px]">{t(r[0])}</h2>
            <p className="mt-[10px] text-[12px] font-medium leading-[17px]">{t(r[1])}</p>
            <p className="mt-[14px] text-[12px] font-bold">{t(r[2])}</p>
          </div>
        ),
      )}
    </Carousel>
  );
}

const PHOTOS: [number, string][] = [
  [455, "Hiking boots on a rocky summit"], [1011, "Paddling a canoe on a turquoise lake"], [685, "Sitting above a sea of clouds"],
  [770, "Jumping at sunset on a hilltop"], [858, "Walking across a sunny park"], [307, "Old wooden floorboards"],
  [64, "Holding wild flowers in a field"], [1035, "Arms raised at the foot of a waterfall"], [1044, "Standing by a mountain river"],
  [1012, "Resting in tall grass with a dog"], [1043, "Granite cliffs above a forest river"], [1015, "Looking down a deep blue fjord"],
  [65, "Golden light over a meadow"],
];
function PhotoStrip() {
  const t = useT();
  return (
    <Carousel as="section" className="relative overflow-hidden py-[60px]" step={428} start={-361} startIndex={1} count={13} labels={["Previous photo", "Next photo"]}>
      {PHOTOS.map(([id, alt]) => (
        <FadeImg key={id} src={`https://picsum.photos/id/${id}/840/830`} alt={t(alt)} loading="lazy" className="aspect-[1.01] w-[418px] shrink-0 rounded-[10px] object-cover" />
      ))}
    </Carousel>
  );
}

/* ---------- FAQ ---------- */
const FAQ: [string, string][] = [
  ["Who is Burlwood for?", "For anyone who wants to keep a big day: runners, trail lovers, cyclists, hikers, and everyone who buys them presents."],
  ["Is it only for marathons?", "Not at all. Any route works: a 10K, an ultra, a mountain pass, a weekend hike or a ride with friends."],
  ["How does it work?", "Pick an official race or upload your GPX file, adjust the details and the message, choose the base colour and order."],
  ["Which data do you take from my GPX file?", "Only the trace, the distance and the elevation. You can edit or hide every number before it is engraved."],
  ["What if I don't track my runs?", "Choose an official race: the route is already loaded. You can also draw a route on the map in the builder."],
  ["Can I give it as a gift?", "Yes. Every trophy ships in gift packaging, and the gift card lets them design their own trophy later."],
  ["Isn't it a bit pricey?", "Each piece is cut, engraved and finished by hand in our workshop from responsibly sourced solid wood."],
];
function Faq() {
  const t = useT();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className={PAD}>
      <div id="faq" className={`${GRID} py-[60px]`}>
        <div className="col-span-24 text-center md:col-span-14 md:col-start-6">
          <p className={EYEBROW}>{t("Frequently asked questions")}</p>
          <h2 className={`mx-auto mt-[8px] max-w-[560px] ${H2}`}>{t("We can't run the race for you, but we can answer your questions.")}</h2>
        </div>
        <div className="col-span-24 mt-[45px] rounded-[10px] bg-white px-[20px] py-[15px] md:col-span-14 md:col-start-6 md:px-[35px]">
          {FAQ.map(([q, a], k) => (
            <div key={q} className={k < FAQ.length - 1 ? "border-b border-line" : ""}>
              <button type="button" aria-expanded={open === k} onClick={() => setOpen(open === k ? null : k)} className="flex w-full items-center justify-between gap-[20px] py-[24px] text-left text-[14px] font-bold">
                {t(q)}
                <Plus size={18} className={`shrink-0 transition-transform duration-200 ${open === k ? "rotate-45" : ""}`} />
              </button>
              {open === k && <p className="pb-[24px] pr-[40px] text-[14px] font-medium leading-[20px]">{t(a)}</p>}
            </div>
          ))}
        </div>
        <div className="col-span-24 mt-[45px] flex justify-center"><a href="#" className={BTN_INK}>{t("Explore the full FAQ")}</a></div>
      </div>
    </div>
  );
}

/* ---------- Story ---------- */
function Story() {
  const t = useT();
  return (
    <section id="story" className="grid bg-white md:h-[540px] md:w-[85%] md:grid-cols-2">
      <div className="flex flex-col items-center justify-center px-[30px] py-[60px] text-center md:px-[60px]">
        <p className={EYEBROW}>{t("Our story")}</p>
        <h2 className={`mt-[8px] max-w-[320px] ${H2}`}>{t("Burlwood, makers of keepsakes")}</h2>
        <p className="mt-[12px] max-w-[440px] text-[14px] font-medium leading-[20px]">{t("Burlwood began where a love of sport met a woodworking bench: we wanted a simple object to hold the memory of a big day.")}</p>
        <a href="#" className={`${BTN_ORANGE} mt-[20px]`}>{t("Discover the workshop")}</a>
      </div>
      <FadeImg src="https://picsum.photos/id/491/1210/1070" alt={t("Old hand tools laid out on a wooden workbench")} className="aspect-[1.13] w-full object-cover md:aspect-auto md:h-full" />
    </section>
  );
}

/* ---------- Footer ---------- */
const REASSURE: [LucideIcon, string][] = [
  [CreditCard, "Secure payment with 3D Secure"], [Package, "Careful packaging, ready to gift"],
  [Timer, "Made fast, shipped in 72 working hours"], [MessageCircle, "Customer care that actually answers"],
];
const COLS: [string, string[]][] = [
  ["Our products", ["Custom trophy", "Gift card", "Official races"]],
  ["Sports", ["Running", "Trail", "Cycling", "Hiking"]],
  ["Collections", ["Marathon", "Half marathon", "Ultra trail", "Legendary climbs", "Big city marathons", "Island races"]],
  ["Information", ["Our story", "Shipping & delivery", "Become a partner"]],
  ["Help", ["Help / FAQ", "Find my GPX file", "Contact", "My account", "Track my order"]],
];
const SOCIAL: [LucideIcon, string][] = [[Camera, "Photo channel"], [CirclePlay, "Video channel"], [AtSign, "Community"], [Mail, "Newsletter"]];
const PAYMENTS: [LucideIcon, string][] = [[CreditCard, "Card"], [Wallet, "Wallet"], [Smartphone, "Mobile pay"], [Landmark, "Bank transfer"]];
function Footer() {
  const t = useT();
  return (
    <footer className={`${GRID} ${PAD} text-[10px] leading-[15px]`}>
      <div className="col-span-24 grid grid-cols-2 gap-y-[30px] py-[50px] md:grid-cols-4">
        {REASSURE.map(([Icon, label]) => (
          <div key={label} className="flex flex-col items-center text-center">
            <Icon size={40} strokeWidth={1.5} className="text-orange" />
            <span className="mt-[12px] max-w-[200px] text-[14px] font-bold leading-[18px] text-ink">{t(label)}</span>
          </div>
        ))}
      </div>
      <div className="col-span-24"><Marquee round="rounded-t-[10px]" /></div>
      <div className="col-span-24 rounded-b-[10px] bg-ink px-[20px] py-[50px] text-white md:px-[45px]">
        <div className="flex flex-col gap-[20px] md:flex-row md:items-center md:justify-between">
          <a href="#" className="flex items-center gap-[8px]" aria-label={t("Burlwood home")}>
            <Logo textClass="font-display text-[36px] font-extrabold leading-none tracking-[-0.05em] text-[#fff5e9]" markClass="size-[32px]" />
          </a>
          <div className="flex items-center gap-[10px]">
            <span className="text-[12px] font-bold">{t("Follow us on")}</span>
            {SOCIAL.map(([Icon, label]) => (
              <a key={label} href="#" aria-label={t(label)} className="inline-flex size-10 items-center justify-center rounded-full bg-orange text-white transition-colors duration-150 hover:bg-[#c24d00]"><Icon size={18} /></a>
            ))}
          </div>
        </div>
        <div className="mt-[40px] grid grid-cols-2 gap-[30px] md:grid-cols-5">
          {COLS.map(([head, links]) => (
            <div key={head}>
              <p className="text-[13px] font-bold">{t(head)}</p>
              <ul className="mt-[12px] space-y-[8px]">
                {links.map((l) => (
                  <li key={l}><a href="#" className="text-[12px] font-medium text-white/80 transition-colors duration-150 hover:text-orange">{t(l)}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-[50px] flex items-center justify-end gap-[8px] text-[10px] font-bold uppercase tracking-[0.18em]">
          <Route size={16} className="text-orange" />{t("Works with any GPX file")}
        </div>
        <div className="mt-[30px] flex flex-col gap-[20px] border-t border-white/10 pt-[20px] md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-x-[16px] gap-y-[6px] text-[11px] font-medium text-white/80">
            {["Legal notice", "Terms of sale", "Privacy policy"].map((l) => <a key={l} href="#" className="hover:text-orange">{t(l)}</a>)}
            <span>{t("© 2026 Burlwood. All rights reserved.")}</span>
            <a href="#" className="hover:text-orange">{t("Credits")}</a>
          </div>
          <div className="flex gap-[6px]">
            {PAYMENTS.map(([Icon, label]) => (
              <span key={label} title={t(label)} className="inline-flex h-[24px] w-[38px] items-center justify-center rounded-[2px] bg-white text-ink"><Icon size={14} /></span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Page ---------- */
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
    document.title = lang === "zh" ? ZH["Burlwood · Engraved wooden race trophies"] : "Burlwood · Engraved wooden race trophies";
  }, [lang]);
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="min-h-screen bg-cream font-sans text-ink">
        <Header />
        <main className="pt-[100px] md:pt-[130px]">
          <Hero />
          <Countdown />
          <GiftGuide />
          <Products />
          <Steps />
          <ReadyCta />
          <WhyOrder />
          <ReviewsHead />
          <Reviews />
          <PhotoStrip />
          <Faq />
          <Story />
          <Footer />
        </main>
      </div>
    </LangContext.Provider>
  );
}
