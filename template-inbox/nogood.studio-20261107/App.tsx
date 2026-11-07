/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400&family=Pixelify+Sans:wght@400&family=JetBrains+Mono:wght@400&family=Noto+Sans+SC:wght@400&family=ZCOOL+QingKe+HuangYou&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-pixel: "Pixelify Sans", "Noto Sans SC", ui-monospace, monospace;
  --font-display: "Pixelify Sans", "ZCOOL QingKe HuangYou", "Noto Sans SC", monospace;
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-lime: #d0fa66;
  --color-ink: #1c1c1c;
  --color-ink2: #2c2c2c;
  --color-cream: #fbfaf3;
  --color-sand: #e9e5db;
  --color-signal: #e94736;
  --color-ember: #f2762e;
  --color-slate: #677483;
  --color-moss: #4caf50;
  --color-gold: #c9a45c;
}
html { background: #d0fa66; color: #1c1c1c; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2 { line-height: 1.3 !important; }
html[lang="zh-CN"] .keep { word-break: keep-all; }

.marquee-track { display: flex; width: max-content; animation: marquee var(--dur, 45s) linear infinite; }
@keyframes marquee { to { transform: translateX(-50%); } }
@keyframes spin { to { transform: rotate(360deg); } }
.badge-spin { animation: spin 24s linear infinite; }
@keyframes blink { 50% { opacity: 0; } }
.blink { animation: blink 1s steps(1) infinite; }
@keyframes soundbar { 0%, 100% { transform: scaleY(0.3); } 50% { transform: scaleY(1); } }
.soundbar { transform-origin: bottom; animation: soundbar 1.6s ease-in-out infinite; }
@keyframes slide-a { 0% { opacity: 1; } 50% { opacity: 0; } }
@keyframes slide-b { 0% { opacity: 0; } 50% { opacity: 1; } }
.slide-a { animation: slide-a 8s steps(1) infinite; }
.slide-b { animation: slide-b 8s steps(1) infinite; }
.lang-btn { font-family: "Pixelify Sans", "Noto Sans SC", monospace; font-size: 16px; line-height: 16px; padding: 3px 6px; border-radius: 2px; color: #1c1c1c; transition: background-color 0.2s ease, color 0.2s ease; }
.lang-btn[aria-pressed="true"] { background: #1c1c1c; color: #d0fa66; }
.lang-btn:hover { color: #677483; }
.lang-btn[aria-pressed="true"]:hover { color: #d0fa66; }
@media (prefers-reduced-motion: reduce) {
  .marquee-track, .badge-spin, .blink, .soundbar, .slide-a, .slide-b { animation: none; }
  .slide-b { opacity: 0; }
}
*/

import { createContext, useContext, useEffect, useState, type ComponentType, type CSSProperties, type ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";
import { Menu, Play, SkipBack, SkipForward } from "lucide-react";

// ---------- language ----------
type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Offkey — Illustration Studio": "Offkey — 插画工作室",
  "A 240-page art book — numbered run of 300": "240 页画集——限量编号 300 册",
  "Volume one is shipping now —": "第一卷现已发货——",
  "Get your copy": "立即入手",
  "Work": "作品",
  "Sketches": "速写",
  "Shop": "商店",
  "About": "关于",
  "Now": "近况",
  "Offkey radio": "Offkey 电台",
  "Print queue": "打印队列",
  "idle": "空闲",
  "Mail orders": "邮购订单",
  "paused": "暂停",
  "online": "在线",
  "Cart €0.00": "购物车 €0.00",
  "Drawings built from old machines, night radio and the open internet.": "用旧机器、深夜电台和开放互联网拼出来的画。",
  "I'm Ines, drawing as Offkey from a small studio in Lisbon. The alias started in 2020 as a place to try things out and make work that actually felt like mine.": "我是 Ines，在里斯本的小工作室里以 Offkey 之名画画。这个化名始于 2020 年，起初只是试验的地方，后来成了真正属于我自己的创作。",
  "System log": "系统日志",
  "Project": "项目",
  "Signal Fair Poster": "信号集市海报",
  "Product": "产品",
  "The Offkey Book": "Offkey 画集",
  "Extra": "附加",
  "Book press pack": "画集媒体包",
  "Status": "状态",
  "Packed, signed, posted": "已打包、签名、寄出",
  "Phone Wallpaper / Nov '26": "手机壁纸 / 26 年 11 月",
  "Phone Wallpaper / November '26": "手机壁纸 / 26 年 11 月",
  "I opened a Patreon and, as usual, it became my newest fixation. Commissions are slow, so I'm spending the month on": "我开了 Patreon，果然又成了新的执念。最近委托不多，这个月就专心推",
  ".": "。",
  "Read more": "阅读更多",
  "> Latest": "> 最新",
  "The Offkey Book — €65": "Offkey 画集 — €65",
  "Recent supporters": "最近的支持者",
  "3 coffees": "3 杯咖啡",
  "1 coffee": "1 杯咖啡",
  "5 coffees": "5 杯咖啡",
  "2 coffees": "2 杯咖啡",
  "Paper Moth Club": "纸蛾俱乐部",
  "Featured work": "精选作品",
  "All work": "全部作品",
  "My drawings, through the patched-up gadgets and hand-wired machines they show, keep asking who gets to own, fix and share our tools.": "我画里那些修修补补的小玩意和手工接线的机器，一直在追问：工具该归谁所有、由谁修理、又该怎样分享。",
  "Open for commissions": "接受委托",
  "Low Battery": "低电量",
  "Night Shift": "夜班",
  "Signal Fair": "信号集市",
  "Signal Fair 5": "信号集市 5",
  "Copper Mine": "铜矿",
  "Repair Shop": "修理铺",
  "Solder Sunday": "焊锡星期天",
  "Ad campaign": "广告企划",
  "Event poster": "活动海报",
  "Editorial": "杂志插画",
  "Illustration": "插画",
  "A self-published art book collecting five years of commissions and personal work, with notes on the ideas and machines behind each piece.": "一本自费出版的画集，收录五年来的委托与个人创作，并附上每幅画背后的想法和机器。",
  "Collector's edition": "收藏版",
  "Sold out": "已售罄",
  "Signed & numbered — 61 / 300 left": "签名编号——剩 61 / 300 册",
  "+ shipping": "+ 运费",
  "Reserve a copy": "预订一本",
  "Back Offkey on": "在",
  "and help me draw more of my own work.": "支持 Offkey，让我画更多自己想画的东西。",
  "is where I post sketches, process notes and the long story behind each piece, plus the odd rant about the gadgets I can't stop drawing.": "是我发草图、过程笔记和每幅画背后长故事的地方，偶尔也吐槽那些让我停不下笔的小玩意。",
  "Join on Patreon": "去 Patreon 加入",
  "Latest on Patreon": "Patreon 最新",
  "One of the last pieces from The Offkey Book, reworked as a bright phone wallpaper and a dark desktop version.": "Offkey 画集里最后几幅之一，改成了明亮的手机壁纸和深色的桌面版。",
  "The Monthly Notes / October '26": "月度笔记 / 26 年 10 月",
  "Hello from Offkey Patreon": "来自 Offkey Patreon 的问候",
  "Offkey Radio": "Offkey 电台",
  "12 listening": "12 人在听",
  "Up 6 days": "已运行 6 天",
  "A round-the-clock pirate station built from spare parts, broadcasting from a cellar nobody can find.": "一座用零件拼起来的全天候海盗电台，从一个谁也找不到的地下室向外广播。",
  "Low Tide Club — Slow Static": "低潮俱乐部 — 慢静电",
  "Latest radio tips": "最新电台打赏",
  "On air": "直播中",
  "Now playing": "正在播放",
  "Prev": "上一首",
  "Play": "播放",
  "Next": "下一首",
  "Live": "直播",
  "Shop Offkey goods": "逛逛 Offkey 周边",
  "Small batches, printed nearby. Packed by hand and posted from the Lisbon studio.": "小批量，就近印制。在里斯本工作室手工打包、亲自寄出。",
  "Night Market Print — 50x70cm — €110": "夜市版画 — 50x70cm — €110",
  "Gold Line Print — 50x70cm — Sold out": "金线版画 — 50x70cm — 已售罄",
  "Repair Club Tee — Black — €32": "修理俱乐部 T 恤 — 黑色 — €32",
  "Freelance drawings built from old machines, night radio and the open internet.": "自由接案插画：用旧机器、深夜电台和开放互联网拼出来的画。",
  "Say hello —": "打个招呼 —",
  "Radio": "电台",
  "Studio node offline": "工作室节点离线",
  "Terms": "条款",
  "Privacy": "隐私",
  "Stats": "统计",
  "Offkey home": "Offkey 首页",
  "Language": "语言",
  "Open menu": "打开菜单",
  "Black and white desk with a keyboard, a mug and a hand on the mouse": "黑白桌面：键盘、马克杯和握着鼠标的手",
  "Three stacked orange copies of the art book": "三本叠放的橙色画集",
  "Headphones, glasses and a watch laid out on grey felt": "摆在灰色毛毡上的耳机、眼镜和手表",
  "Abstract poster: a cream cube split by orange lightning on black": "抽象海报：黑底上被橙色闪电劈开的米色立方体",
  "Abstract poster: a black monitor showing a pixel moon on neon green": "抽象海报：荧光绿底上显示像素月亮的黑色显示器",
  "Desk seen from above with a monitor, tablet, keyboard and notebook": "俯拍的桌面：显示器、平板、键盘和笔记本",
  "Abstract poster: a black radio mast sending rings under a green sun": "抽象海报：绿色太阳下发出同心圆的黑色电台铁塔",
  "Abstract poster: a soldering iron over circuit lines on sand": "抽象海报：沙色底上的电烙铁与电路线",
  "Eight copies of the art book stacked on a dark table": "深色桌面上叠放的八本画集",
  "An open book lying on a wooden table": "摊开在木桌上的书",
  "Line drawing of an old monitor, keyboard and speakers joined by cables": "线稿：用线缆连在一起的旧显示器、键盘和音箱",
  "A phone lying face up on a desk": "平放在桌上的手机",
  "An office tower at night with rows of lit windows": "夜里亮着一排排窗户的办公楼",
  "Three orange copies of the art book fanned out": "扇形摊开的三本橙色画集",
  "A framed green print with black squares and a ring": "装框的绿色版画，上面是黑色方块和圆环",
  "A dark framed print drawn in thin gold lines": "用细金线绘制的深色装框版画",
  "A black T-shirt with a green geometric print": "印有绿色几何图案的黑色 T 恤",
  "A collage of black stickers with green line patterns": "带绿色线条图案的黑色贴纸拼贴"
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem("lang") === "zh" ? "zh" : "en";
    } catch {
      return "en";
    }
  });
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* storage unavailable */
    }
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Offkey — Illustration Studio"] : "Offkey — Illustration Studio";
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

// ---------- data ----------
const NAV = [
  { label: "Work", href: "#work" },
  { label: "Sketches", href: "#work" },
  { label: "Shop", href: "#shop" },
  { label: "About", href: "#patreon" },
  { label: "Now", href: "#radio" },
];
const STATUS = [
  { label: "Print queue", value: "idle", dot: "bg-signal" },
  { label: "Mail orders", value: "paused", dot: "bg-signal" },
  { label: "Offkey radio", value: "online", dot: "bg-moss" },
];
const LOG = [
  { label: "Project", value: "Signal Fair Poster", href: "#work" },
  { label: "Product", value: "The Offkey Book", href: "#book" },
  { label: "Extra", value: "Book press pack", href: "#book" },
  { label: "Status", value: "Packed, signed, posted", href: "#shop" },
  { label: "Patreon", value: "Phone Wallpaper / Nov '26", href: "#patreon" },
];
const SUPPORTERS = [
  { name: "Juno Park", amount: "3 coffees" },
  { name: "teo_draws", amount: "1 coffee" },
  { name: "Bas", amount: "5 coffees" },
  { name: "Paper Moth Club", amount: "1 coffee" },
  { name: "rr91", amount: "1 coffee" },
];
const RADIO_TIPS = [
  { name: "Mo Okafor", amount: "2 coffees" },
  { name: "lena.k", amount: "1 coffee" },
  { name: "Pixel Pantry", amount: "5 coffees" },
  { name: "Dario", amount: "1 coffee" },
  { name: "nightowl_7", amount: "1 coffee" },
];
const PROJECTS = ["Low Battery", "Night Shift", "Signal Fair", "Copper Mine", "Repair Shop", "Solder Sunday"];

type Tile = { title: string; client: string; tag: string; ratio: string; bg?: string; photo?: { src: string; alt: string }; art?: ComponentType<ArtProps>; label?: string; delay: number };
const WORK: Tile[][] = [
  [
    { title: "Low Battery", client: "Halcyon Audio", tag: "Ad campaign", ratio: "aspect-[0.8]", bg: "bg-ember", photo: { src: "https://picsum.photos/id/26/920/1150", alt: "Headphones, glasses and a watch laid out on grey felt" }, delay: 0 },
    { title: "Copper Mine", client: "Ferrous Radio", tag: "Event poster", ratio: "aspect-[0.67]", art: ArtCube, label: "Abstract poster: a cream cube split by orange lightning on black", delay: 0.1 },
  ],
  [
    { title: "Night Shift", client: "Grainline", tag: "Editorial", ratio: "aspect-[0.84]", art: ArtMonitor, label: "Abstract poster: a black monitor showing a pixel moon on neon green", delay: 0.1 },
    { title: "Repair Shop", client: "Openbench", tag: "Illustration", ratio: "aspect-[0.67]", bg: "bg-lime", photo: { src: "https://picsum.photos/id/60/920/1373", alt: "Desk seen from above with a monitor, tablet, keyboard and notebook" }, delay: 0.2 },
  ],
  [
    { title: "Signal Fair 5", client: "Fairground Co.", tag: "Event poster", ratio: "aspect-[0.67]", art: ArtMast, label: "Abstract poster: a black radio mast sending rings under a green sun", delay: 0.2 },
    { title: "Solder Sunday", client: "Wirehouse", tag: "Illustration", ratio: "aspect-[0.84]", art: ArtSolder, label: "Abstract poster: a soldering iron over circuit lines on sand", delay: 0.3 },
  ],
];
const PRODUCTS = [
  { caption: "The Offkey Book — €65", bg: "bg-sand", art: ArtProductBook, label: "Three orange copies of the art book fanned out" },
  { caption: "Night Market Print — 50x70cm — €110", bg: "bg-sand", art: ArtProductPrint, label: "A framed green print with black squares and a ring" },
  { caption: "Gold Line Print — 50x70cm — Sold out", bg: "bg-ink", art: ArtProductGold, label: "A dark framed print drawn in thin gold lines" },
  { caption: "Repair Club Tee — Black — €32", bg: "bg-sand", art: ArtProductTee, label: "A black T-shirt with a green geometric print" },
];

// ---------- artwork (self-drawn SVG) ----------
type ArtProps = { className?: string; label?: string };
function ArtLogo({ className, label }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 80 32" width="80" height="32" aria-hidden="true"><g transform="rotate(-5 40 16)"><rect x="3" y="5" width="74" height="22" fill="#1c1c1c"/><rect x="7" y="9" width="66" height="14" fill="none" stroke="#d0fa66" strokeWidth="1"/><text x="40" y="21" textAnchor="middle" fontFamily="Pixelify Sans, monospace" fontSize="13" letterSpacing="1.5" fill="#d0fa66">OFFKEY</text></g></svg>
  );
}
function ArtBadge({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <defs><path id="ring" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"/></defs>
          <circle cx="60" cy="60" r="58" fill="#1c1c1c"/>
          <text fontFamily="Pixelify Sans, monospace" fontSize="13" letterSpacing="2.2" fill="#fbfaf3"><textPath href="#ring">OFFKEY ✶ OFFKEY ✶ OFFKEY ✶</textPath></text>
          <rect x="42" y="42" width="36" height="36" fill="#d0fa66"/>
          <rect x="49" y="50" width="6" height="6" fill="#1c1c1c"/><rect x="65" y="50" width="6" height="6" fill="#1c1c1c"/>
          <rect x="49" y="64" width="4" height="4" fill="#1c1c1c"/><rect x="53" y="67" width="14" height="4" fill="#1c1c1c"/><rect x="67" y="64" width="4" height="4" fill="#1c1c1c"/>
        </svg>
  );
}
function ArtLatestBook({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 300 300" className={className} role="img" aria-label={label}>
            <rect width="300" height="300" fill="#2c2c2c"/>
            <g transform="rotate(-10 150 150)"><rect x="70" y="50" width="150" height="200" fill="#c9561f"/></g>
            <g transform="rotate(-4 150 150)"><rect x="78" y="52" width="150" height="200" fill="#e0682a"/></g>
            <g transform="rotate(3 150 150)"><rect x="86" y="54" width="150" height="200" fill="#f2762e"/><rect x="100" y="70" width="122" height="22" fill="#1c1c1c"/><circle cx="161" cy="160" r="38" fill="none" stroke="#1c1c1c" strokeWidth="8"/><rect x="141" y="140" width="40" height="40" fill="#d0fa66"/><rect x="100" y="222" width="54" height="14" fill="#1c1c1c"/></g>
          </svg>
  );
}
function ArtCube({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={label}>
            <rect width="400" height="600" fill="#1c1c1c"/>
            <polygon points="0,120 150,60 110,250 260,180 70,600 0,600" fill="#f2762e"/>
            <polygon points="400,40 300,260 380,230 280,520 400,420" fill="#f2762e"/>
            <polygon points="200,170 320,230 200,290 80,230" fill="#fbfaf3"/>
            <polygon points="80,230 200,290 200,430 80,370" fill="#e9e5db"/>
            <polygon points="320,230 200,290 200,430 320,370" fill="#2c2c2c" stroke="#fbfaf3" strokeWidth="3"/>
            <circle cx="140" cy="330" r="34" fill="none" stroke="#1c1c1c" strokeWidth="10"/>
            <circle cx="140" cy="330" r="10" fill="#f2762e"/>
            <rect x="228" y="300" width="70" height="10" fill="#f2762e"/><rect x="228" y="322" width="50" height="10" fill="#f2762e"/>
            <rect x="40" y="500" width="120" height="14" fill="#fbfaf3"/><rect x="40" y="524" width="80" height="14" fill="#fbfaf3"/>
            <rect x="300" y="520" width="60" height="40" fill="none" stroke="#fbfaf3" strokeWidth="4"/>
          </svg>
  );
}
function ArtMonitor({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 400 476" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={label}>
            <rect width="400" height="476" fill="#d0fa66"/>
            <rect x="60" y="70" width="280" height="210" rx="14" fill="#1c1c1c"/>
            <rect x="80" y="90" width="240" height="150" fill="#2c2c2c"/>
            <g fill="#d0fa66"><rect x="170" y="110" width="20" height="20"/><rect x="150" y="130" width="20" height="20"/><rect x="150" y="150" width="20" height="20"/><rect x="150" y="170" width="20" height="20"/><rect x="170" y="190" width="20" height="20"/><rect x="190" y="200" width="20" height="20"/><rect x="210" y="190" width="20" height="20"/></g>
            <g fill="#fbfaf3"><rect x="260" y="110" width="8" height="8"/><rect x="110" y="200" width="8" height="8"/><rect x="280" y="190" width="8" height="8"/></g>
            <rect x="180" y="280" width="40" height="40" fill="#1c1c1c"/>
            <rect x="120" y="320" width="160" height="16" fill="#1c1c1c"/>
            <rect x="70" y="360" width="260" height="60" fill="none" stroke="#1c1c1c" strokeWidth="6"/>
            <g fill="#1c1c1c"><rect x="86" y="374" width="24" height="12"/><rect x="118" y="374" width="24" height="12"/><rect x="150" y="374" width="24" height="12"/><rect x="182" y="374" width="24" height="12"/><rect x="214" y="374" width="24" height="12"/><rect x="246" y="374" width="24" height="12"/><rect x="278" y="374" width="36" height="12"/><rect x="86" y="394" width="228" height="12"/></g>
          </svg>
  );
}
function ArtMast({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={label}>
            <rect width="400" height="600" fill="#f2762e"/>
            <g fill="none" stroke="#1c1c1c" strokeWidth="6"><circle cx="200" cy="170" r="60"/><circle cx="200" cy="170" r="100"/><circle cx="200" cy="170" r="140"/><circle cx="200" cy="170" r="180"/></g>
            <circle cx="200" cy="170" r="30" fill="#d0fa66"/>
            <polygon points="200,200 140,520 260,520" fill="#1c1c1c"/>
            <g stroke="#f2762e" strokeWidth="4"><line x1="186" y1="270" x2="214" y2="270"/><line x1="172" y1="340" x2="228" y2="340"/><line x1="158" y1="410" x2="242" y2="410"/><line x1="146" y1="480" x2="254" y2="480"/><line x1="186" y1="270" x2="228" y2="340"/><line x1="214" y1="270" x2="172" y2="340"/><line x1="172" y1="340" x2="242" y2="410"/><line x1="228" y1="340" x2="158" y2="410"/></g>
            <rect y="520" width="400" height="80" fill="#1c1c1c"/>
            <g fill="#d0fa66"><rect x="30" y="548" width="24" height="24"/><rect x="64" y="548" width="24" height="24"/><rect x="98" y="548" width="24" height="24"/><rect x="300" y="548" width="70" height="24"/></g>
          </svg>
  );
}
function ArtSolder({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 400 476" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={label}>
            <rect width="400" height="476" fill="#e9e5db"/>
            <rect width="400" height="110" fill="#f2762e"/>
            <g fill="none" stroke="#1c1c1c" strokeWidth="5"><path d="M40 300 H150 V200 H260"/><path d="M40 360 H210 V260 H360"/><path d="M120 430 V330 H300 V420"/></g>
            <g fill="#1c1c1c"><circle cx="40" cy="300" r="10"/><circle cx="260" cy="200" r="10"/><circle cx="360" cy="260" r="10"/><circle cx="120" cy="430" r="10"/><circle cx="300" cy="420" r="10"/></g>
            <rect x="150" y="300" width="110" height="80" fill="#1c1c1c"/>
            <g fill="#1c1c1c"><rect x="160" y="384" width="8" height="16"/><rect x="180" y="384" width="8" height="16"/><rect x="200" y="384" width="8" height="16"/><rect x="220" y="384" width="8" height="16"/><rect x="240" y="384" width="8" height="16"/></g>
            <rect x="172" y="320" width="66" height="10" fill="#d0fa66"/>
            <g transform="rotate(35 300 120)"><rect x="200" y="108" width="140" height="24" fill="#1c1c1c"/><rect x="340" y="114" width="70" height="12" fill="#fbfaf3" stroke="#1c1c1c" strokeWidth="3"/></g>
          </svg>
  );
}
function ArtBookStack({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 860 860" className={className} role="img" aria-label={label}>
          <rect width="860" height="860" fill="#2c2c2c"/>
          <g transform="rotate(-2 430 230)"><rect x="200" y="200" width="470" height="56" fill="#fbfaf3"/><rect x="200" y="200" width="470" height="8" fill="#f2762e"/><rect x="200" y="242" width="470" height="5" fill="#d0fa66"/><g fill="#1c1c1c"><rect x="230" y="218" width="70" height="16"/><rect x="420" y="218" width="40" height="16"/><rect x="540" y="218" width="90" height="16"/></g></g>
          <g transform="rotate(1.5 430 290)"><rect x="170" y="262" width="480" height="56" fill="#fbfaf3"/><rect x="170" y="262" width="480" height="8" fill="#f2762e"/><rect x="170" y="304" width="480" height="5" fill="#d0fa66"/><g fill="#1c1c1c"><rect x="200" y="280" width="70" height="16"/><rect x="390" y="280" width="40" height="16"/><rect x="510" y="280" width="90" height="16"/></g></g>
          <g transform="rotate(-1 430 350)"><rect x="215" y="324" width="460" height="56" fill="#fbfaf3"/><rect x="215" y="324" width="460" height="8" fill="#f2762e"/><rect x="215" y="366" width="460" height="5" fill="#d0fa66"/><g fill="#1c1c1c"><rect x="245" y="342" width="70" height="16"/><rect x="435" y="342" width="40" height="16"/><rect x="555" y="342" width="90" height="16"/></g></g>
          <g transform="rotate(3 430 410)"><rect x="160" y="386" width="490" height="56" fill="#fbfaf3"/><rect x="160" y="386" width="490" height="8" fill="#f2762e"/><rect x="160" y="428" width="490" height="5" fill="#d0fa66"/><g fill="#1c1c1c"><rect x="190" y="404" width="70" height="16"/><rect x="380" y="404" width="40" height="16"/><rect x="500" y="404" width="90" height="16"/></g></g>
          <g transform="rotate(-2.5 430 470)"><rect x="205" y="448" width="470" height="56" fill="#fbfaf3"/><rect x="205" y="448" width="470" height="8" fill="#f2762e"/><rect x="205" y="490" width="470" height="5" fill="#d0fa66"/><g fill="#1c1c1c"><rect x="235" y="466" width="70" height="16"/><rect x="425" y="466" width="40" height="16"/><rect x="545" y="466" width="90" height="16"/></g></g>
          <g transform="rotate(1 430 530)"><rect x="185" y="510" width="480" height="56" fill="#fbfaf3"/><rect x="185" y="510" width="480" height="8" fill="#f2762e"/><rect x="185" y="552" width="480" height="5" fill="#d0fa66"/><g fill="#1c1c1c"><rect x="215" y="528" width="70" height="16"/><rect x="405" y="528" width="40" height="16"/><rect x="525" y="528" width="90" height="16"/></g></g>
          <g transform="rotate(-1.5 430 590)"><rect x="175" y="572" width="500" height="56" fill="#fbfaf3"/><rect x="175" y="572" width="500" height="8" fill="#f2762e"/><rect x="175" y="614" width="500" height="5" fill="#d0fa66"/><g fill="#1c1c1c"><rect x="205" y="590" width="70" height="16"/><rect x="395" y="590" width="40" height="16"/><rect x="515" y="590" width="90" height="16"/></g></g>
          <g transform="rotate(0.5 430 650)"><rect x="195" y="634" width="470" height="56" fill="#fbfaf3"/><rect x="195" y="634" width="470" height="8" fill="#f2762e"/><rect x="195" y="676" width="470" height="5" fill="#d0fa66"/><g fill="#1c1c1c"><rect x="225" y="652" width="70" height="16"/><rect x="415" y="652" width="40" height="16"/><rect x="535" y="652" width="90" height="16"/></g></g>
        </svg>
  );
}
function ArtLineDrawing({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 484 712" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={label}>
          <rect width="484" height="712" fill="#1c1c1c"/>
          <g fill="none" stroke="#fbfaf3" strokeWidth="3" strokeLinejoin="round">
            <rect x="112" y="150" width="260" height="210" rx="22"/>
            <path d="M190 360 L170 410 H314 L294 360"/>
            <rect x="96" y="430" width="292" height="64" rx="6"/>
            <path d="M112 452 H372 M112 472 H372 M150 430 V494 M190 430 V494 M230 430 V494 M270 430 V494 M310 430 V494 M350 430 V494"/>
            <path d="M372 280 C440 300 440 420 410 520 S330 600 300 640"/>
            <path d="M112 300 C40 330 40 480 80 560"/>
            <rect x="34" y="560" width="120" height="110" rx="4"/><circle cx="94" cy="600" r="22"/><circle cx="94" cy="648" r="10"/>
            <rect x="270" y="610" width="170" height="70" rx="4"/><circle cx="304" cy="645" r="16"/><path d="M336 630 H420 M336 645 H420 M336 660 H400"/>
            <path d="M242 150 L242 70 M242 70 L212 40 M242 70 L272 40"/>
          </g>
          <rect x="136" y="172" width="212" height="164" rx="12" fill="#d0fa66"/>
          <g fill="#1c1c1c"><rect x="196" y="220" width="16" height="16"/><rect x="272" y="220" width="16" height="16"/><rect x="190" y="270" width="12" height="12"/><rect x="202" y="282" width="80" height="12"/><rect x="282" y="270" width="12" height="12"/></g>
        </svg>
  );
}
function ArtThumbNotes({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true"><rect width="48" height="48" fill="#f2762e"/><rect x="10" y="10" width="28" height="6" fill="#1c1c1c"/><rect x="10" y="22" width="20" height="6" fill="#1c1c1c"/><rect x="30" y="30" width="8" height="8" fill="#d0fa66"/></svg>
  );
}
function ArtThumbHello({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true"><rect width="48" height="48" fill="#e9e5db"/><circle cx="24" cy="24" r="14" fill="none" stroke="#1c1c1c" strokeWidth="4"/><rect x="18" y="18" width="12" height="12" fill="#f2762e"/></svg>
  );
}
function ArtProductBook({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 500 500" className={className} role="img" aria-label={label}>
            <rect width="500" height="500" fill="#e9e5db"/>
            <g transform="rotate(-9 250 250)"><rect x="130" y="95" width="230" height="310" fill="#c9561f"/></g>
            <g transform="rotate(-4 250 250)"><rect x="140" y="95" width="230" height="310" fill="#e0682a"/></g>
            <g transform="rotate(2 250 250)"><rect x="150" y="95" width="230" height="310" fill="#f2762e"/><rect x="172" y="120" width="186" height="34" fill="#1c1c1c"/><circle cx="265" cy="255" r="58" fill="none" stroke="#1c1c1c" strokeWidth="12"/><rect x="235" y="225" width="60" height="60" fill="#d0fa66"/><rect x="172" y="360" width="80" height="20" fill="#1c1c1c"/></g>
          </svg>
  );
}
function ArtProductPrint({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 500 500" className={className} role="img" aria-label={label}>
            <rect width="500" height="500" fill="#fbfaf3"/>
            <rect x="110" y="55" width="280" height="390" fill="#1c1c1c"/>
            <rect x="124" y="69" width="252" height="362" fill="#fbfaf3"/>
            <rect x="150" y="95" width="200" height="310" fill="#d0fa66"/>
            <rect x="175" y="125" width="150" height="150" fill="none" stroke="#1c1c1c" strokeWidth="10"/>
            <rect x="205" y="155" width="90" height="90" fill="#1c1c1c"/>
            <circle cx="250" cy="200" r="22" fill="#f2762e"/>
            <rect x="175" y="305" width="150" height="12" fill="#1c1c1c"/><rect x="175" y="327" width="100" height="12" fill="#1c1c1c"/><rect x="175" y="365" width="30" height="20" fill="#1c1c1c"/>
          </svg>
  );
}
function ArtProductGold({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 500 500" className={className} role="img" aria-label={label}>
            <rect width="500" height="500" fill="#1c1c1c"/>
            <rect x="120" y="60" width="260" height="380" fill="#2c2c2c" stroke="#111111" strokeWidth="10"/>
            <g fill="none" stroke="#c9a45c" strokeWidth="3"><circle cx="250" cy="190" r="70"/><circle cx="250" cy="190" r="40"/><path d="M160 300 H340 M160 330 H340 M200 360 H300"/><rect x="190" y="130" width="120" height="120"/><path d="M180 120 L320 260 M320 120 L180 260"/></g>
          </svg>
  );
}
function ArtProductTee({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 500 500" className={className} role="img" aria-label={label}>
            <rect width="500" height="500" fill="#e9e5db"/>
            <path d="M185 70 Q250 105 315 70 L420 120 L385 210 L345 192 V430 H155 V192 L115 210 L80 120 Z" fill="#1c1c1c"/>
            <rect x="195" y="160" width="110" height="130" fill="#d0fa66"/>
            <polygon points="215,270 250,180 285,270" fill="#1c1c1c"/>
            <rect x="238" y="232" width="24" height="24" fill="#d0fa66"/>
            <rect x="210" y="300" width="80" height="8" fill="#fbfaf3"/>
          </svg>
  );
}
function ArtCollage({ className, label }: ArtProps) {
  return (
    <svg viewBox="0 0 1420 473" className={className} role="img" aria-label={label}>
      <rect width="1420" height="473" fill="#d0fa66"/>
      <g stroke="#d0fa66" strokeWidth="5" fill="#1c1c1c">
        <g transform="rotate(-12 170 130)"><rect x="30" y="40" width="290" height="170" rx="18"/><rect x="60" y="70" width="110" height="110" rx="6" fill="none"/><path d="M200 80 H290 M200 110 H290 M200 140 H260" fill="none"/></g>
        <circle cx="690" cy="120" r="150"/><circle cx="690" cy="120" r="110" fill="none"/><path d="M660 60 V170 M690 60 V170 M720 60 V170" fill="none" strokeWidth="12"/>
        <g transform="rotate(8 1000 150)"><rect x="900" y="-20" width="210" height="320" rx="14"/><path d="M920 40 L1090 200 M920 100 L1090 260 M920 160 L1040 270" fill="none"/></g>
        <g transform="rotate(4 450 330)"><rect x="300" y="250" width="320" height="180" rx="20"/><circle cx="390" cy="340" r="36" fill="none"/><circle cx="530" cy="340" r="36" fill="none"/><rect x="420" y="320" width="80" height="40" fill="none"/></g>
        <g transform="rotate(-22 700 380)"><rect x="620" y="260" width="170" height="260" rx="10"/><rect x="645" y="285" width="120" height="60" fill="none"/><path d="M650 380 h20 m15 0 h20 m15 0 h20 M650 410 h20 m15 0 h20 m15 0 h20 M650 440 h20 m15 0 h20 m15 0 h20" fill="none"/></g>
        <polygon points="1120,473 1300,180 1420,380 1420,473"/>
        <path d="M1200 420 L1300 260 L1360 360" fill="none"/>
        <g transform="rotate(14 1320 90)"><rect x="1220" y="10" width="220" height="150" rx="12"/><path d="M1245 50 H1410 M1245 85 H1380 M1245 120 H1330" fill="none"/></g>
        <circle cx="160" cy="380" r="95"/><path d="M110 380 H210 M160 330 V430" fill="none"/><circle cx="160" cy="380" r="60" fill="none"/>
        <polygon points="860,300 940,300 900,360 960,360 840,470 880,385 830,385" strokeWidth="4"/>
        <g transform="rotate(-6 1070 390)"><rect x="960" y="320" width="230" height="130" rx="65"/><path d="M1000 385 H1150" fill="none" strokeWidth="8"/></g>
        <polygon points="560,20 585,75 645,80 600,118 615,175 560,145 505,175 520,118 475,80 535,75" strokeWidth="4"/>
      </g>
    </svg>
  );
}

// ---------- shared bits ----------
const Soundbars = ({ className = "h-[9px]", bar = "bg-current" }: { className?: string; bar?: string }) => (
  <span className={`flex items-end gap-[2px] ${className}`} aria-hidden="true">
    {[0, -0.4, -0.8].map((d) => (
      <i key={d} className={`soundbar block w-[2px] h-full ${bar}`} style={{ animationDelay: `${d}s` }} />
    ))}
  </span>
);

function Marquee({ items, dur, ul, className, hidden = false, linkLast }: { items: string[]; dur: string; ul: string; className: string; hidden?: boolean; linkLast?: boolean }) {
  const t = useT();
  const list = (copy: number) => (
    <ul key={copy} className={ul} aria-hidden={copy === 1 ? true : undefined}>
      {items.map((s, i) =>
        linkLast && i % 2 === 1 ? (
          <li key={i}>
            <span>{t(s)}</span>{" "}
            <a href="#book" tabIndex={copy === 1 ? -1 : undefined} className="text-lime underline underline-offset-2 hover:text-cream transition-colors">
              {t("Get your copy")}
            </a>
          </li>
        ) : (
          <li key={i}>{t(s)}</li>
        ),
      )}
    </ul>
  );
  return (
    <div className={className} aria-hidden={hidden || undefined}>
      <div className="marquee-track" style={{ "--dur": dur } as CSSProperties}>
        {list(0)}
        {list(1)}
      </div>
    </div>
  );
}

const RowList = ({ rows }: { rows: { name: string; amount: string }[] }) => {
  const t = useT();
  return (
    <>
      {rows.map((r) => (
        <li key={r.name} className="flex items-center justify-between h-[31px] px-[10px] border border-ink rounded-[2px]">
          <span className="text-[16px]">{t(r.name)}</span>
          <span className="font-pixel text-[12px] uppercase">{t(r.amount)}</span>
        </li>
      ))}
    </>
  );
};

// ---------- sections ----------
function Announcement() {
  return (
    <Marquee
      className="h-[34px] overflow-hidden bg-ink text-cream flex items-center"
      ul="flex shrink-0 items-center gap-[48px] pr-[48px] font-pixel text-[13px] uppercase tracking-[0.8px] whitespace-nowrap"
      dur="45s"
      linkLast
      items={["A 240-page art book — numbered run of 300", "Volume one is shipping now —", "A 240-page art book — numbered run of 300", "Volume one is shipping now —"]}
    />
  );
}

function Nav() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav className="h-[57px] bg-lime border-b border-ink flex items-stretch">
        <a href="#" aria-label={t("Offkey home")} className="flex items-center px-[10px] border-r border-ink">
          <ArtLogo />
        </a>
        <div className="hidden md:flex items-center gap-[15px] px-[20px] text-[16px]">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} className="underline underline-offset-[3px] hover:text-slate transition-colors">
              {t(n.label)}
            </a>
          ))}
        </div>
        <div className="ml-auto flex items-stretch">
          <div className="hidden md:flex items-center px-[20px]">
            <a href="#radio" className="inline-flex items-center gap-[8px] h-[22px] px-[14px] rounded-full border border-ink font-pixel text-[12px] uppercase tracking-[0.8px] hover:bg-ink hover:text-lime transition-colors">
              <Soundbars />
              <span>{t("Offkey radio")}</span>
            </a>
          </div>
          <div role="group" aria-label={t("Language")} className="flex items-center gap-[2px] px-[10px] border-l border-ink">
            {(["en", "zh"] as const).map((l) => (
              <button key={l} type="button" data-lang={l} className="lang-btn" aria-pressed={lang === l} onClick={() => setLang(l)}>
                {l === "en" ? "EN" : "中文"}
              </button>
            ))}
          </div>
          <div className="hidden lg:grid grid-cols-[auto_auto] content-center gap-x-[14px] gap-y-[1px] px-[12px] border-l border-ink font-mono text-[10px] leading-[14px] uppercase">
            {STATUS.map((s) => (
              <span key={s.label} className="contents">
                <span className="flex items-center gap-[6px]">
                  <i className={`block size-[5px] rounded-[50%] ${s.dot}`} />
                  {t(s.label)}
                </span>
                <span className="normal-case text-right">{t(s.value)}</span>
              </span>
            ))}
          </div>
          <a href="#shop" className="hidden md:flex items-center px-[20px] border-l border-ink font-pixel text-[16px] uppercase tracking-[0.8px] hover:text-slate transition-colors">
            {t("Cart €0.00")}
          </a>
          <button type="button" aria-label={t("Open menu")} aria-expanded={open} onClick={() => setOpen((o) => !o)} className="md:hidden flex items-center px-[16px] border-l border-ink">
            <Menu size={22} />
          </button>
        </div>
      </nav>
      {open && (
        <div className="md:hidden bg-lime border-b border-ink flex flex-col">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} onClick={() => setOpen(false)} className="px-[10px] py-[12px] border-t border-ink text-[20px] underline underline-offset-[3px]">
              {t(n.label)}
            </a>
          ))}
          <a href="#shop" onClick={() => setOpen(false)} className="px-[10px] py-[12px] border-t border-ink font-pixel text-[16px] uppercase">
            {t("Cart €0.00")}
          </a>
        </div>
      )}
    </>
  );
}

function Hero() {
  const t = useT();
  const link = "underline underline-offset-[3px] hover:text-slate transition-colors";
  const label = "font-pixel text-[16px] uppercase tracking-[0.8px]";
  return (
    <section className="grid md:grid-cols-[55%_1fr] lg:grid-cols-[50%_1fr_20%] bg-lime border-b border-ink">
      <div className="p-[10px] md:border-r border-ink">
        <div className="relative aspect-[0.73] overflow-hidden bg-sand">
          <img src="https://picsum.photos/id/366/800/1100" alt={t("Black and white desk with a keyboard, a mug and a hand on the mouse")} className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply" />
          <ArtBadge className="badge-spin absolute right-[9%] bottom-[30%] w-[17%] h-auto" />
        </div>
      </div>
      <div className="flex flex-col lg:border-r border-ink">
        <div className="p-[10px]">
          <h1 className="text-[28.8px] leading-[28.8px] md:text-[48px] md:leading-[48px] tracking-[-0.48px] max-w-[400px]">{t("Drawings built from old machines, night radio and the open internet.")}</h1>
        </div>
        <p className="mt-[40px] md:mt-auto p-[10px] text-[16px] leading-[24px] md:text-[20.8px] md:leading-[30.4px] tracking-[-0.16px]">
          {t("I'm Ines, drawing as Offkey from a small studio in Lisbon. The alias started in 2020 as a place to try things out and make work that actually felt like mine.")}
        </p>
        <div className="border-t border-ink">
          <div className="px-[10px] pt-[10px] pb-[28px] font-pixel text-[16px] uppercase tracking-[0.8px]">
            <span>{t("System log")}</span>
            <span className="blink" aria-hidden="true">_</span>
          </div>
          {LOG.map((r) => (
            <div key={r.label} className="grid grid-cols-[96px_1fr] items-center gap-[10px] h-[32px] px-[10px] border-t border-ink">
              <span className="font-pixel text-[12.8px] uppercase tracking-[0.8px]">{t(r.label)}</span>
              <a href={r.href} className={`text-right text-[16px] truncate ${link}`}>{t(r.value)}</a>
            </div>
          ))}
        </div>
      </div>
      <div className="hidden lg:flex flex-col">
        <div className="p-[10px] border-b border-ink">
          <div className={label}>{t("Now")}</div>
          <p className="mt-[4px] text-[16px] leading-[24px]">
            <span>{t("I opened a Patreon and, as usual, it became my newest fixation. Commissions are slow, so I'm spending the month on")}</span>{" "}
            <a href="#book" className={link}>{t("The Offkey Book")}</a>
            <span>{t(".")}</span>
          </p>
          <a href="#patreon" className={`inline-block mt-[24px] text-[16px] ${link}`}>{t("Read more")}</a>
        </div>
        <div className="p-[10px] border-b border-ink">
          <div className={label}>
            <a href="#shop" className={link}>{t("Shop")}</a> <span>{t("> Latest")}</span>
          </div>
          <a href="#shop" className="block mt-[10px] aspect-square bg-ink2 overflow-hidden" aria-label={t("The Offkey Book — €65")}>
            <ArtLatestBook className="w-full h-full" label={t("Three stacked orange copies of the art book")} />
          </a>
          <a href="#shop" className={`inline-block mt-[8px] text-[16px] ${link}`}>{t("The Offkey Book — €65")}</a>
        </div>
        <div className="mt-auto p-[10px]">
          <div className={`${label} mb-[10px]`}>{t("Recent supporters")}</div>
          <ul className="flex flex-col gap-[6px]">
            <RowList rows={SUPPORTERS} />
          </ul>
        </div>
      </div>
    </section>
  );
}

function FeaturedStrip() {
  const t = useT();
  return (
    <section className="grid md:grid-cols-2 bg-ink text-cream border-b border-ink2">
      <div className="p-[10px]">
        <h3 className="font-pixel text-[24px] leading-[24px] uppercase tracking-[0.8px]">
          <span>{t("Featured work")}</span> / <a href="#work" className="underline underline-offset-[3px] hover:text-lime transition-colors">{t("All work")}</a>
        </h3>
      </div>
      <div className="flex flex-col p-[10px] md:min-h-[227px]">
        <h2 className="text-[22px] leading-[26px] md:text-[32px] md:leading-[35.2px] tracking-[-0.32px]">
          {t("My drawings, through the patched-up gadgets and hand-wired machines they show, keep asking who gets to own, fix and share our tools.")}
        </h2>
        <div className="mt-auto pt-[24px] grid grid-cols-2 gap-[16px] items-center md:flex">
          <span className="inline-flex w-fit items-center h-[22px] px-[8px] border border-cream rounded-[2px] font-pixel text-[12.8px] uppercase tracking-[0.8px]">{t("Open for commissions")}</span>
          <a href="#" className="text-[16px] underline underline-offset-[3px] hover:text-lime transition-colors truncate">hello@offkey.example</a>
        </div>
      </div>
    </section>
  );
}

function WorkTile({ tile }: { tile: Tile }) {
  const t = useT();
  const Art = tile.art;
  return (
    <motion.article
      className="p-[10px] border-b border-ink2"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: tile.delay }}
    >
      <div className={`relative ${tile.ratio} overflow-hidden ${tile.bg ?? ""}`}>
        {tile.photo && <img src={tile.photo.src} alt={t(tile.photo.alt)} loading="lazy" className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply" />}
        {Art && <Art className="absolute inset-0 w-full h-full" label={t(tile.label ?? "")} />}
      </div>
      <div className="flex items-center gap-[10px] pt-[10px]">
        <span className="flex-1 font-pixel text-[13px] uppercase tracking-[0.5px]">
          <span>{t(tile.title)}</span> / <span className="font-sans normal-case tracking-normal text-[14px]">{tile.client}</span>
        </span>
        <a href="#work" className="inline-flex items-center h-[18px] px-[6px] rounded-[2px] bg-cream text-ink font-pixel text-[10px] uppercase tracking-[0.5px] hover:bg-lime transition-colors">
          {t(tile.tag)}
        </a>
      </div>
    </motion.article>
  );
}

function WorkGrid() {
  return (
    <section id="work" className="grid md:grid-cols-3 bg-ink text-cream">
      {WORK.map((col, i) => (
        <div key={i} className={`flex flex-col ${i < 2 ? "md:border-r border-ink2" : ""}`}>
          {col.map((tile) => (
            <WorkTile key={tile.title} tile={tile} />
          ))}
        </div>
      ))}
    </section>
  );
}

function Book() {
  const t = useT();
  return (
    <div id="book" className="flex flex-col md:flex-row bg-ink text-cream">
      <div className="md:w-[39.5%] flex flex-col p-[10px] pb-[24px] md:pb-[10px] md:border-r border-ink2">
        <h1 className="keep font-display text-[72px] leading-[64.8px] md:text-[88px] md:leading-[79.2px] uppercase text-lime">{t("The Offkey Book")}</h1>
        <p className="mt-[64px] md:mt-auto text-[16px] leading-[24px] md:text-[20.8px] md:leading-[30.4px] tracking-[-0.16px]">
          {t("A self-published art book collecting five years of commissions and personal work, with notes on the ideas and machines behind each piece.")}
        </p>
        <div className="mt-[24px] grid grid-cols-2 gap-[10px] py-[8px] border-t border-ink2 font-pixel text-[16px] uppercase tracking-[0.8px]">
          <span>{t("Collector's edition")}</span>
          <span className="text-right">{t("Sold out")}</span>
        </div>
        <div className="grid grid-cols-2 gap-[10px] py-[8px] border-t border-ink2">
          <span className="text-[16px]">{t("The Offkey Book")}</span>
          <span className="text-right font-pixel text-[16px]">€65</span>
        </div>
        <div className="grid grid-cols-2 gap-[10px] pb-[10px] font-mono text-[12px]">
          <span>{t("Signed & numbered — 61 / 300 left")}</span>
          <span className="text-right">{t("+ shipping")}</span>
        </div>
        <a href="#shop" className="flex items-center justify-center h-[30px] rounded-[2px] bg-cream text-ink font-pixel text-[16px] uppercase tracking-[0.8px] hover:bg-lime transition-colors">
          {t("Reserve a copy")}
        </a>
      </div>
      <div className="flex-1 p-[10px]">
        <div className="relative aspect-square overflow-hidden bg-ink2">
          <ArtBookStack className="slide-a absolute inset-0 w-full h-full" label={t("Eight copies of the art book stacked on a dark table")} />
          <div className="slide-b absolute inset-0 bg-ember">
            <img src="https://picsum.photos/id/24/1200/1200" alt={t("An open book lying on a wooden table")} loading="lazy" className="w-full h-full object-cover grayscale contrast-125 mix-blend-multiply" />
          </div>
        </div>
      </div>
    </div>
  );
}

function PatreonBlock() {
  const t = useT();
  const link = "underline underline-offset-[3px] hover:text-slate transition-colors";
  return (
    <section id="patreon" className="grid md:grid-cols-[40%_35%_1fr] border-y border-ink">
      <div className="flex flex-col p-[10px] md:border-r border-ink">
        <h1 className="text-[28.8px] leading-[28.8px] md:text-[48px] md:leading-[48px] tracking-[-0.48px]">
          <span>{t("Back Offkey on")}</span> <a href="#patreon" className="underline underline-offset-[4px] hover:text-slate transition-colors">Patreon</a> <span>{t("and help me draw more of my own work.")}</span>
        </h1>
        <p className="mt-[32px] md:mt-auto text-[16px] leading-[24px] md:text-[20.8px] md:leading-[30.4px] tracking-[-0.16px]">
          <a href="#patreon" className={link}>Patreon</a> <span>{t("is where I post sketches, process notes and the long story behind each piece, plus the odd rant about the gadgets I can't stop drawing.")}</span>
        </p>
        <a href="#patreon" className="mt-[16px] flex items-center justify-center h-[30px] rounded-[2px] bg-ink text-cream font-pixel text-[16px] uppercase tracking-[0.8px] hover:bg-slate transition-colors">
          {t("Join on Patreon")}
        </a>
      </div>
      <div className="p-[10px] md:border-r border-ink">
        <div className="aspect-[0.68] bg-ink overflow-hidden">
          <ArtLineDrawing className="w-full h-full" label={t("Line drawing of an old monitor, keyboard and speakers joined by cables")} />
        </div>
      </div>
      <div className="hidden md:flex flex-col gap-[10px] p-[10px]">
        <div className="font-pixel text-[16px] uppercase tracking-[0.8px]">{t("Latest on Patreon")}</div>
        <a href="#patreon" className="group block border border-ink rounded-[2px] p-[10px]">
          <div className="relative aspect-[1.67] overflow-hidden bg-lime">
            <img src="https://picsum.photos/id/160/680/408" alt={t("A phone lying face up on a desk")} loading="lazy" className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply transition-transform duration-[400ms] ease-in-out group-hover:scale-[1.03]" />
          </div>
          <span className="block mt-[18px] text-[16px] underline underline-offset-[3px]">{t("Phone Wallpaper / November '26")}</span>
          <span className="block mt-[18px] text-[15px] leading-[24px]">{t("One of the last pieces from The Offkey Book, reworked as a bright phone wallpaper and a dark desktop version.")}</span>
          <span className="block mt-[18px] font-mono text-[12px]">02/11/2026</span>
        </a>
        {[
          { title: "The Monthly Notes / October '26", date: "30/10/2026", Thumb: ArtThumbNotes },
          { title: "Hello from Offkey Patreon", date: "27/10/2026", Thumb: ArtThumbHello },
        ].map(({ title, date, Thumb }) => (
          <a key={title} href="#patreon" className="flex items-center gap-[12px] border border-ink rounded-[2px] p-[10px]">
            <Thumb className="size-[48px] shrink-0" />
            <span>
              <span className="block text-[16px] underline underline-offset-[3px]">{t(title)}</span>
              <span className="block font-mono text-[12px] mt-[4px]">{date}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function RadioHeader() {
  const t = useT();
  return (
    <section id="radio" className="grid md:grid-cols-[30%_45%_1fr] bg-lime border-b border-ink">
      <div className="flex flex-col p-[10px] md:border-r border-ink md:min-h-[247px]">
        <h1 className="keep font-display text-[56px] leading-[50.4px] md:text-[88px] md:leading-[79.2px] uppercase">{t("Offkey Radio")}</h1>
        <div className="mt-[16px] md:mt-auto flex w-fit gap-[8px]">
          <span className="inline-flex items-center h-[18px] px-[6px] rounded-[2px] bg-ink text-lime font-pixel text-[10px] uppercase tracking-[0.5px]">{t("12 listening")}</span>
          <span className="inline-flex items-center h-[18px] px-[6px] rounded-[2px] border border-ink font-pixel text-[10px] uppercase tracking-[0.5px]">{t("Up 6 days")}</span>
        </div>
      </div>
      <div className="flex flex-col p-[10px] md:border-r border-ink">
        <h2 className="text-[22px] leading-[26px] md:text-[32px] md:leading-[35.2px] tracking-[-0.32px] max-w-[560px]">
          {t("A round-the-clock pirate station built from spare parts, broadcasting from a cellar nobody can find.")}
        </h2>
        <div className="mt-[20px] md:mt-auto flex items-center gap-[8px]">
          <Soundbars className="h-[11px]" bar="bg-ink" />
          <a href="#radio" className="text-[16px] underline underline-offset-[3px] hover:text-slate transition-colors">{t("Low Tide Club — Slow Static")}</a>
        </div>
      </div>
      <div className="hidden md:flex flex-col gap-[6px] p-[10px]">
        <div className="font-pixel text-[16px] uppercase tracking-[0.8px] mb-[2px]">{t("Latest radio tips")}</div>
        <ul className="contents">
          <RowList rows={RADIO_TIPS} />
        </ul>
      </div>
    </section>
  );
}

function RadioVisual() {
  const t = useT();
  const cell = "md:w-[160px] h-[44px] grid place-items-center bg-ink font-pixel text-[13px] uppercase tracking-[0.8px]";
  const btn = `${cell} text-cream hover:text-lime transition-colors`;
  return (
    <div className="bg-lime p-[10px] border-b border-ink">
      <div className="relative aspect-[0.9] md:aspect-[1.78] overflow-hidden bg-lime">
        <img src="https://picsum.photos/id/1078/1600/900" alt={t("An office tower at night with rows of lit windows")} loading="lazy" className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply" />
        <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-[#1c1c1c]/70 to-transparent" />
        <div className="absolute left-[12px] top-[12px] md:left-[24px] md:top-[24px] w-[calc(100%-24px)] md:w-[340px] bg-ink text-cream border border-cream">
          <div className="flex items-center justify-between h-[26px] px-[10px] border-b border-cream font-pixel text-[12.8px] uppercase tracking-[0.8px]">
            <span className="flex-1">{t("Offkey radio")}</span>
            <span className="flex items-center gap-[6px]">
              <i className="blink block size-[6px] rounded-[50%] bg-signal" />
              <span>{t("On air")}</span>
            </span>
          </div>
          <div className="p-[10px] font-mono text-[12px] leading-[18px]">
            <div className="uppercase">{t("Now playing")}</div>
            <div className="text-lime">{t("Low Tide Club — Slow Static")}</div>
            <div className="mt-[10px] h-[6px] bg-ink2">
              <div className="h-full w-[38%] bg-lime" />
            </div>
            <div className="mt-[6px]">01:42 / 04:31</div>
          </div>
        </div>
        <div className="absolute left-[12px] right-[12px] bottom-[12px] md:left-[24px] md:right-auto md:bottom-[24px] flex gap-[2px]">
          <button type="button" className={`hidden md:grid ${btn}`}>
            <span className="inline-flex items-center gap-[8px]"><SkipBack size={16} /><span>{t("Prev")}</span></span>
          </button>
          <button type="button" className={`flex-1 md:flex-none ${btn}`}>
            <span className="inline-flex items-center gap-[8px]"><Play size={16} /><span>{t("Play")}</span></span>
          </button>
          <button type="button" className={`hidden md:grid ${btn}`}>
            <span className="inline-flex items-center gap-[8px]"><SkipForward size={16} /><span>{t("Next")}</span></span>
          </button>
          <span className={`hidden md:grid ${cell} text-lime`}>
            <span className="inline-flex items-center gap-[8px]"><i className="blink block size-[8px] rounded-[50%] bg-signal" /><span>{t("Live")}</span></span>
          </span>
        </div>
      </div>
    </div>
  );
}

function Shop() {
  const t = useT();
  return (
    <div id="shop" className="flex flex-col md:flex-row border-b border-ink">
      <div className="md:w-[30%] p-[10px] md:border-r border-ink">
        <p className="md:sticky md:top-[10px] text-[28px] leading-[32px] md:text-[32px] md:leading-[35.2px] tracking-[-0.32px]">
          {t("Small batches, printed nearby. Packed by hand and posted from the Lisbon studio.")}
        </p>
      </div>
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-[10px] p-[10px]">
        {PRODUCTS.map(({ caption, bg, art: Art, label }) => (
          <a key={caption} href="#shop" className="group block">
            <div className={`aspect-square overflow-hidden ${bg}`}>
              <Art className="w-full h-full transition-transform duration-[400ms] ease-in-out group-hover:scale-[1.03]" label={t(label)} />
            </div>
            <span className="block mt-[8px] font-pixel text-[16px] uppercase tracking-[0.8px] underline underline-offset-[3px]">{t(caption)}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

function Footer() {
  const t = useT();
  const link = "underline underline-offset-[3px] hover:text-slate transition-colors";
  const col = "flex flex-col justify-end md:items-end gap-[2px] font-pixel text-[20px] leading-[28px] uppercase tracking-[0.8px]";
  return (
    <footer className="bg-lime">
      <div className="p-[10px]">
        <ArtCollage className="block w-full h-auto" label={t("A collage of black stickers with green line patterns")} />
      </div>
      <div className="grid md:grid-cols-[1fr_200px_288px] gap-y-[24px] px-[10px] pb-[14px]">
        <div className="flex flex-col">
          <h1 className="font-display text-[32px] leading-[32px] md:text-[48px] md:leading-[48px] uppercase max-w-[460px]">{t("Freelance drawings built from old machines, night radio and the open internet.")}</h1>
          <p className="mt-[40px] text-[16px]">
            <span>{t("Say hello —")}</span> <a href="#" className={link}>hello@offkey.example</a>
          </p>
        </div>
        <ul className={col}>
          {[["Work", "#work"], ["Shop", "#shop"], ["About", "#patreon"], ["Now", "#radio"], ["Radio", "#radio"]].map(([l, h]) => (
            <li key={l}><a href={h} className={link}>{t(l)}</a></li>
          ))}
        </ul>
        <ul className={col}>
          {[["Mastodon", "#"], ["Bluesky", "#"], ["Patreon", "#patreon"], ["X", "#"], ["Instagram", "#"]].map(([l, h]) => (
            <li key={l}><a href={h} className={link}>{l}</a></li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-[8px] min-h-[37px] px-[10px] py-[6px] border-t border-ink text-[12.8px]">
        <span className="inline-flex items-center h-[16px] px-[6px] border border-ink rounded-[2px] font-pixel uppercase tracking-[0.5px]">{t("Studio node offline")}</span>
        <span>
          <a href="#" className="underline hover:text-slate transition-colors">{t("Terms")}</a> — <a href="#" className="underline hover:text-slate transition-colors">{t("Privacy")}</a> —{" "}
          <a href="#" className="underline hover:text-slate transition-colors">{t("Stats")}</a> — Offkey © 2026
        </span>
      </div>
    </footer>
  );
}

function Page() {
  return (
    <div className="mx-auto max-w-[1728px] min-[1729px]:border-x border-ink min-h-screen bg-cream text-ink font-sans">
      <Announcement />
      <Nav />
      <main>
        <Hero />
        <FeaturedStrip />
        <Marquee
          hidden
          className="h-[66px] overflow-hidden bg-ink text-cream border-b border-ink2 flex items-center"
          ul="flex shrink-0 items-center gap-[56px] pr-[56px] font-display text-[52px] leading-none uppercase whitespace-nowrap"
          dur="30s"
          items={PROJECTS}
        />
        <WorkGrid />
        <Book />
        <PatreonBlock />
        <RadioHeader />
        <RadioVisual />
        <Marquee
          hidden
          className="h-[77px] overflow-hidden bg-cream border-b border-ink flex items-center"
          ul="flex shrink-0 items-center gap-[56px] pr-[56px] font-display text-[56px] leading-none uppercase whitespace-nowrap"
          dur="20s"
          items={["Shop Offkey goods", "Shop Offkey goods", "Shop Offkey goods"]}
        />
        <Shop />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <MotionConfig reducedMotion="user">
        <Page />
      </MotionConfig>
    </LangProvider>
  );
}
