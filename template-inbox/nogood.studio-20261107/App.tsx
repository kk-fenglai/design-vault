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

import { createContext, useContext, useEffect, useState, type CSSProperties, type ReactNode } from "react";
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
  "A hand sketching with a pencil": "握着铅笔画速写的手",
  "An old writing desk under framed sketches": "挂满装框速写的老式书桌",
  "Vintage headphones on a desk": "桌上的复古耳机",
  "An old television on a stool against a brick wall": "砖墙前小凳上的老电视",
  "A studio microphone lit up at night": "夜里亮着灯的录音棚话筒",
  "A repairer soldering a circuit board under a magnifier": "戴着放大镜焊电路板的维修师",
  "A radio mast rising out of the haze": "从薄雾里升起的广播塔",
  "A soldering iron tip with a wisp of smoke": "冒着细烟的电烙铁头",
  "Pulling a screen print by hand": "手工刷丝网印刷",
  "A desk under a wall of animal sketches": "贴满动物速写的墙下的工作台",
  "A pencil portrait drawing in a sketchbook": "速写本里的铅笔肖像",
  "A cassette tape with loose ribbon on orange": "橙色背景上散开磁带的卡带",
  "A wall stacked with vintage radios": "堆满一整面墙的老收音机",
  "A sketchbook and pencil on a wooden table": "木桌上的速写本和铅笔",
  "Two framed prints on a white wall": "白墙上的两幅装框画",
  "A framed grid of yellow artworks": "装框的黄色格子装饰画",
  "A plain black T-shirt": "一件黑色 T 恤",
  "Wooden letterpress type spread across a table": "摊满桌面的木活字"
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

type Tile = { title: string; client: string; tag: string; ratio: string; bg: string; photo: { src: string; alt: string }; delay: number };
const WORK: Tile[][] = [
  [
    { title: "Low Battery", client: "Halcyon Audio", tag: "Ad campaign", ratio: "aspect-[0.8]", bg: "bg-ember", photo: { src: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=920&h=1150&q=80&auto=format&fit=crop", alt: "Vintage headphones on a desk" }, delay: 0 },
    { title: "Copper Mine", client: "Ferrous Radio", tag: "Event poster", ratio: "aspect-[0.67]", bg: "bg-lime", photo: { src: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=920&h=1373&q=80&auto=format&fit=crop", alt: "An old television on a stool against a brick wall" }, delay: 0.1 },
  ],
  [
    { title: "Night Shift", client: "Grainline", tag: "Editorial", ratio: "aspect-[0.84]", bg: "bg-lime", photo: { src: "https://images.unsplash.com/photo-1688039763740-9036cb5d566e?w=920&h=1095&q=80&auto=format&fit=crop", alt: "A studio microphone lit up at night" }, delay: 0.1 },
    { title: "Repair Shop", client: "Openbench", tag: "Illustration", ratio: "aspect-[0.67]", bg: "bg-ember", photo: { src: "https://images.unsplash.com/photo-1676630444903-163fe485c5d1?w=920&h=1373&q=80&auto=format&fit=crop", alt: "A repairer soldering a circuit board under a magnifier" }, delay: 0.2 },
  ],
  [
    { title: "Signal Fair 5", client: "Fairground Co.", tag: "Event poster", ratio: "aspect-[0.67]", bg: "bg-ember", photo: { src: "https://images.unsplash.com/photo-1764151825324-4be510cd1e0f?w=920&h=1373&q=80&auto=format&fit=crop", alt: "A radio mast rising out of the haze" }, delay: 0.2 },
    { title: "Solder Sunday", client: "Wirehouse", tag: "Illustration", ratio: "aspect-[0.84]", bg: "bg-sand", photo: { src: "https://images.unsplash.com/photo-1581090465980-58ea88b43443?w=920&h=1095&q=80&auto=format&fit=crop", alt: "A soldering iron tip with a wisp of smoke" }, delay: 0.3 },
  ],
];
const PRODUCTS = [
  { caption: "The Offkey Book — €65", bg: "bg-sand", src: "https://images.unsplash.com/photo-1483546416237-76fd26bbcdd1?w=1000&h=1000&q=80&auto=format&fit=crop", label: "A sketchbook and pencil on a wooden table" },
  { caption: "Night Market Print — 50x70cm — €110", bg: "bg-lime", src: "https://images.unsplash.com/photo-1452457005517-a0dd81caca2a?w=1000&h=1000&q=80&auto=format&fit=crop", label: "Two framed prints on a white wall" },
  { caption: "Gold Line Print — 50x70cm — Sold out", bg: "bg-ember", src: "https://images.unsplash.com/photo-1558882224-dda166733046?w=1000&h=1000&q=80&auto=format&fit=crop", label: "A framed grid of yellow artworks" },
  { caption: "Repair Club Tee — Black — €32", bg: "bg-sand", src: "https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?w=1000&h=1000&q=80&auto=format&fit=crop", label: "A plain black T-shirt" },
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
          <img src="https://images.unsplash.com/photo-1635183783375-98e857771351?w=800&h=1100&q=80&auto=format&fit=crop" alt={t("A hand sketching with a pencil")} className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply" />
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
          <a href="#shop" className="relative block mt-[10px] aspect-square bg-ember overflow-hidden" aria-label={t("The Offkey Book — €65")}>
            <img src="https://images.unsplash.com/photo-1693513190160-53065d2b982c?w=600&h=600&q=80&auto=format&fit=crop" alt={t("An old writing desk under framed sketches")} className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply" />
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
  return (
    <motion.article
      className="p-[10px] border-b border-ink2"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: tile.delay }}
    >
      <div className={`relative ${tile.ratio} overflow-hidden ${tile.bg}`}>
        <img src={tile.photo.src} alt={t(tile.photo.alt)} loading="lazy" className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply" />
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
          <div className="slide-a absolute inset-0 bg-lime"><img src="https://images.unsplash.com/photo-1456456496250-d5e7c0a9b44d?w=1200&h=1200&q=80&auto=format&fit=crop" alt={t("Pulling a screen print by hand")} loading="lazy" className="w-full h-full object-cover grayscale contrast-125 mix-blend-multiply" /></div>
          <div className="slide-b absolute inset-0 bg-ember">
            <img src="https://images.unsplash.com/photo-1670830977838-d56c4af8e97e?w=1200&h=1200&q=80&auto=format&fit=crop" alt={t("A desk under a wall of animal sketches")} loading="lazy" className="w-full h-full object-cover grayscale contrast-125 mix-blend-multiply" />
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
        <div className="relative aspect-[0.68] bg-sand overflow-hidden">
          <img src="https://images.unsplash.com/photo-1593472807861-5bb884af28f6?w=900&h=1324&q=80&auto=format&fit=crop" alt={t("A pencil portrait drawing in a sketchbook")} loading="lazy" className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply" />
        </div>
      </div>
      <div className="hidden md:flex flex-col gap-[10px] p-[10px]">
        <div className="font-pixel text-[16px] uppercase tracking-[0.8px]">{t("Latest on Patreon")}</div>
        <a href="#patreon" className="group block border border-ink rounded-[2px] p-[10px]">
          <div className="relative aspect-[1.67] overflow-hidden bg-lime">
            <img src="https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=680&h=408&q=80&auto=format&fit=crop" alt={t("A cassette tape with loose ribbon on orange")} loading="lazy" className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply transition-transform duration-[400ms] ease-in-out group-hover:scale-[1.03]" />
          </div>
          <span className="block mt-[18px] text-[16px] underline underline-offset-[3px]">{t("Phone Wallpaper / November '26")}</span>
          <span className="block mt-[18px] text-[15px] leading-[24px]">{t("One of the last pieces from The Offkey Book, reworked as a bright phone wallpaper and a dark desktop version.")}</span>
          <span className="block mt-[18px] font-mono text-[12px]">02/11/2026</span>
        </a>
        {[
          { title: "The Monthly Notes / October '26", date: "30/10/2026", thumb: "https://images.unsplash.com/photo-1501618669935-18b6ecb13d6d?w=96&h=96&q=80&auto=format&fit=crop" },
          { title: "Hello from Offkey Patreon", date: "27/10/2026", thumb: "https://images.unsplash.com/photo-1585298723682-7115561c51b7?w=96&h=96&q=80&auto=format&fit=crop" },
        ].map(({ title, date, thumb }) => (
          <a key={title} href="#patreon" className="flex items-center gap-[12px] border border-ink rounded-[2px] p-[10px]">
            <img src={thumb} alt="" loading="lazy" className="size-[48px] shrink-0 object-cover grayscale contrast-125" />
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
        <img src="https://images.unsplash.com/photo-1633294666093-ab54f43a947a?w=1600&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.8" alt={t("A wall stacked with vintage radios")} loading="lazy" className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply" />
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
        {PRODUCTS.map(({ caption, bg, src, label }) => (
          <a key={caption} href="#shop" className="group block">
            <div className={`aspect-square overflow-hidden ${bg}`}>
              <img src={src} alt={t(label)} loading="lazy" className="w-full h-full object-cover grayscale contrast-125 mix-blend-multiply transition-transform duration-[400ms] ease-in-out group-hover:scale-[1.03]" />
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
        <img src="https://images.unsplash.com/photo-1436918898788-ebce04d38e46?w=2840&h=946&q=80&auto=format&fit=crop" alt={t("Wooden letterpress type spread across a table")} width={1420} height={473} loading="lazy" className="block w-full h-auto grayscale contrast-125 mix-blend-multiply" />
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
