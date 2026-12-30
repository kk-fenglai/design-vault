/* index.css
@import url("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500&family=Newsreader:opsz,wght@6..72,500;6..72,600&family=DM+Mono:wght@500&display=swap");
@import url("https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css");
@import "tailwindcss";
@theme inline {
  --font-display: "Fraunces", "LXGW WenKai", serif;
  --font-serif: "Newsreader", "LXGW WenKai", serif;
  --font-mono: "DM Mono", "LXGW WenKai", monospace;
  --color-background: #f9f5ee;
  --color-sand: #f4ebde;
  --color-foreground: #3a6443;
  --color-accent: #29a45a;
  --color-rose: #f8d1b2;
  --color-sunshine: #f1e776;
}
html { background: #f9f5ee; color: #3a6443; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .font-display { line-height: 1.3; }

.hero-tint { position: absolute; inset: 0; background: rgba(58, 100, 67, 0.35); mix-blend-mode: multiply; pointer-events: none; }
.site-header { background: transparent; color: #f9f5ee; transition: background-color 0.3s ease-in-out, color 0.3s ease-in-out; }
.site-header.is-scrolled { background: #f9f5ee; color: #3a6443; }
.lang-switch [aria-pressed="true"] { background: currentColor; }
.lang-switch [aria-pressed="true"] span { color: #3a6443; }
.site-header.is-scrolled .lang-switch [aria-pressed="true"] span { color: #f9f5ee; }
@media (max-width: 767px) { .site-header { background: #f9f5ee; color: #3a6443; } .lang-switch [aria-pressed="true"] span { color: #f9f5ee; } }
.acc-panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.3s ease-in-out; }
.acc-panel.open { grid-template-rows: 1fr; }
.acc-panel > div { overflow: hidden; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
*/

import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { motion } from "motion/react";
import { ArrowRight, Instagram, Menu, Plus, X } from "lucide-react";

/* ---------- language ---------- */

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Wine clubs": "酒友会",
  "Bottle shop": "瓶装酒铺",
  About: "关于我们",
  Journal: "手记",
  "Cart (0)": "购物车（0）",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Welcome to Fernglass": "欢迎来到 Fernglass",
  "Natural wine and botanical drinks that are kind to the land and kinder to you": "善待土地、也善待你的自然酒与草本饮品",
  "Shop bottles": "选购单瓶",
  "Shop clubs": "加入酒友会",
  "What we are pouring": "本周我们在倒什么",
  Previous: "上一组",
  Next: "下一组",
  "Hands holding a bunch of dark grapes": "双手捧着一串深色葡萄",
  "Two bottles of rosé on a concrete stool beside a palm": "棕榈旁混凝土凳上的两瓶桃红酒",
  "Green wine bottle with a magenta label on a wooden table": "木桌上贴着洋红标签的绿色酒瓶",
  "Wine bottle with a yellow label on a marble board": "大理石托盘上贴黄色标签的酒瓶",
  "Bottle of light red wine on a sandy rock by the sea": "海边沙石上的一瓶淡红酒",
  "Dark bottle beside a stone cup and a glass of red": "深色酒瓶，旁边是石杯和一杯红酒",
  "Close-up of a dark bottle with a white label": "贴白色标签的深色酒瓶特写",
  "Amber glass demijohn on a wooden shelf": "木格架上的琥珀色大玻璃酒瓶",
  "The Low & No Club": "低酒精 & 无酒精俱乐部",
  "Unwind without the hangover": "放松，不留宿醉",
  "Pét-Nat Rosé 2024": "2024 自然起泡桃红",
  "Field Blend 2023": "2023 田野混酿",
  "Skin Contact 2023": "2023 橙酒",
  "Chilled Red 2024": "2024 冰镇红",
  "Herbal Tonic No. 2": "草本汤力 2 号",
  "Village White 2023": "2023 村庄白",
  "Amber Dry 2022": "2022 琥珀干型",
  "Select options": "选择规格",
  "Add to cart": "加入购物车",
  "Not sure where to begin? Take the taste quiz": "不知从何开始？做个口味小测",
  "Wine club": "酒友会",
  "Chosen by hand, shipped every month": "亲手挑选，月月送",
  "Every month we pick three bottles from growers we have visited ourselves, pack them with tasting notes, a recipe and one idea for a slow evening.":
    "每个月，我们从亲自走访过的酒农那里挑出三瓶，附上品鉴笔记、一道食谱，和一个慢慢度过夜晚的点子。",
  "Join the club": "加入酒友会",
  "Browse collections": "按场合挑选",
  "Sips for any evening": "每个夜晚都有一瓶",
  "Cookies and daffodils on a dark table": "深色桌面上的饼干与水仙花",
  "Glass teapot and a yellow flower": "玻璃茶壶与一朵黄花",
  "Red onion and herbs on a chopping board": "砧板上的紫洋葱与香草",
  "Raspberries on a ledge in warm light": "暖光下窗台上的树莓",
  "Crates of fresh strawberries": "一箱箱新鲜草莓",
  "Roasted coffee beans on a wooden board": "木板上的烘焙咖啡豆",
  "Slow Sunday": "慢周日",
  "Soft reds and gentle finishes": "柔和红酒与温润尾韵",
  "Garden Party": "花园聚会",
  "Bright whites and cool coolers": "明亮白酒与清爽冷饮",
  "Long Table": "长桌晚餐",
  "Earthy reds for sharing plates": "适合分享餐的土壤系红酒",
  "Golden Hour": "黄昏时分",
  "Herbal tonics and low-alcohol sips": "草本汤力与低酒精小酌",
  "Picnic Blanket": "野餐毯",
  "Chillable reds and fizzy pét-nats": "可冰镇的红酒与起泡自然酒",
  "Late Night": "深夜",
  "Amber wines and digestif pours": "琥珀酒与餐后一杯",
  "Our standards": "我们的标准",
  "Low intervention. High spirits.": "低干预，高兴致。",
  "Nothing added": "不添加",
  "No commercial yeasts, no fining agents, no added sulphur beyond a trace at bottling.": "不用商业酵母、不下胶，装瓶时除微量二氧化硫外不再添加。",
  "Family growers": "家庭酒农",
  "Every bottle comes from a farm we have walked, run by people we can call.": "每一瓶都来自我们走过的农场，打个电话就能找到人。",
  "Organic fruit": "有机果实",
  "Vineyards farmed without synthetic sprays, most of them certified organic or biodynamic.": "葡萄园不打化学农药，大多数已获有机或生物动力认证。",
  "Made slowly": "慢慢酿",
  "Wild ferments, long lees ageing and bottling when the wine says so.": "野生发酵、长时间带酒泥陈酿，等酒自己说可以了再装瓶。",
  "Learn more": "了解更多",
  "A cup of raspberries on a wooden table": "木桌上的一杯树莓",
  "The journal": "手记",
  "New reads and recipes": "新文章与食谱",
  "Yoghurt bowl with strawberries": "放了草莓的酸奶碗",
  "Honey dripping into a ceramic cup": "蜂蜜滴入陶杯",
  "Grower spotlight": "酒农故事",
  "1 min read": "1 分钟阅读",
  "Meet the two sisters farming our favourite hillside": "认识一下打理我们最爱那片山坡的两姐妹",
  "News & updates": "新闻与动态",
  "2 min read": "2 分钟阅读",
  "Introducing the Low & No club": "低酒精 & 无酒精俱乐部上线",
  "Read more": "阅读更多",
  Instagram: "Instagram",
  FAQ: "常见问题",
  People: "团队",
  "Subscribe to our newsletter": "订阅我们的通讯",
  "you@example.com": "you@example.com",
  "Submit email": "提交邮箱",
  "© 2026 Fernglass. All rights reserved.": "© 2026 Fernglass 保留所有权利。",
  "Privacy policy": "隐私政策",
  "Terms of service": "服务条款",
  "Shipping policy": "配送政策",
  "Manage subscription": "管理订阅",
  "Are you 21 years of age or older?": "你已年满 21 岁了吗？",
  Yes: "是",
  No: "否",
  "Sorry, you must be 21 or older to enter.": "抱歉，需年满 21 岁才能进入。",
  "By entering this site you are agreeing to the Terms of Use and Privacy Policy.": "进入本站即表示你同意使用条款与隐私政策。",
  Language: "语言",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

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
      /* ignore */
    }
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

/* ---------- data ---------- */

const NAV_LINKS = ["Wine clubs", "Bottle shop", "About", "Journal"];

const PRODUCTS = [
  { name: "The Low & No Club", maker: "Unwind without the hangover", price: "$125.00", cta: "Select options", src: "https://picsum.photos/id/674/540/600", alt: "Hands holding a bunch of dark grapes" },
  { name: "Pét-Nat Rosé 2024", maker: "Hillside Sisters", price: "$54.00", cta: "Add to cart", src: "https://images.unsplash.com/photo-1616186560838-d08a27a023e7?w=540&h=600&fit=crop&q=80", alt: "Two bottles of rosé on a concrete stool beside a palm" },
  { name: "Field Blend 2023", maker: "Stone Terrace", price: "$87.00", cta: "Add to cart", src: "https://images.unsplash.com/photo-1592119748016-a61c40a44320?w=540&h=600&fit=crop&q=80", alt: "Green wine bottle with a magenta label on a wooden table" },
  { name: "Skin Contact 2023", maker: "Orchard Row", price: "$44.00", cta: "Add to cart", src: "https://images.unsplash.com/photo-1592361557595-f5f00f8e0ecb?w=540&h=600&fit=crop&q=80", alt: "Wine bottle with a yellow label on a marble board" },
  { name: "Chilled Red 2024", maker: "River Bend", price: "$39.00", cta: "Add to cart", src: "https://images.unsplash.com/photo-1676024461918-ecf0b55674c7?w=540&h=600&fit=crop&q=80", alt: "Bottle of light red wine on a sandy rock by the sea" },
  { name: "Herbal Tonic No. 2", maker: "Fernglass Botanicals", price: "$28.00", cta: "Add to cart", src: "https://images.unsplash.com/photo-1577996947118-d820138a697e?w=540&h=600&fit=crop&q=80", alt: "Dark bottle beside a stone cup and a glass of red" },
  { name: "Village White 2023", maker: "Old Mill", price: "$46.00", cta: "Add to cart", src: "https://images.unsplash.com/photo-1553703189-2f8ce8a11bcc?w=540&h=600&fit=crop&q=80", alt: "Close-up of a dark bottle with a white label" },
  { name: "Amber Dry 2022", maker: "Quiet Vale", price: "$61.00", cta: "Add to cart", src: "https://images.unsplash.com/photo-1786282667688-742dd35b3747?w=540&h=600&fit=crop&q=80", alt: "Amber glass demijohn on a wooden shelf" },
];

const COLLECTIONS = [
  { src: "https://picsum.photos/id/835/520/720", alt: "Cookies and daffodils on a dark table", title: "Slow Sunday", caption: "Soft reds and gentle finishes" },
  { src: "https://picsum.photos/id/225/520/720", alt: "Glass teapot and a yellow flower", title: "Garden Party", caption: "Bright whites and cool coolers" },
  { src: "https://picsum.photos/id/292/520/720", alt: "Red onion and herbs on a chopping board", title: "Long Table", caption: "Earthy reds for sharing plates" },
  { src: "https://picsum.photos/id/102/520/720", alt: "Raspberries on a ledge in warm light", title: "Golden Hour", caption: "Herbal tonics and low-alcohol sips" },
  { src: "https://picsum.photos/id/1080/520/720", alt: "Crates of fresh strawberries", title: "Picnic Blanket", caption: "Chillable reds and fizzy pét-nats" },
  { src: "https://picsum.photos/id/425/520/720", alt: "Roasted coffee beans on a wooden board", title: "Late Night", caption: "Amber wines and digestif pours" },
];

const STANDARDS = [
  { title: "Nothing added", body: "No commercial yeasts, no fining agents, no added sulphur beyond a trace at bottling." },
  { title: "Family growers", body: "Every bottle comes from a farm we have walked, run by people we can call." },
  { title: "Organic fruit", body: "Vineyards farmed without synthetic sprays, most of them certified organic or biodynamic." },
  { title: "Made slowly", body: "Wild ferments, long lees ageing and bottling when the wine says so." },
];

const POSTS = [
  { src: "https://picsum.photos/id/493/660/450", alt: "Yoghurt bowl with strawberries", chip: "Grower spotlight", chipClass: "bg-sunshine", time: "1 min read", title: "Meet the two sisters farming our favourite hillside" },
  { src: "https://picsum.photos/id/312/660/450", alt: "Honey dripping into a ceramic cup", chip: "News & updates", chipClass: "bg-rose", time: "2 min read", title: "Introducing the Low & No club" },
];

const FOOTER_LISTS = [
  ["The journal", "About", "FAQ"],
  ["Bottle shop", "People"],
];
const LEGAL_LINKS = ["Privacy policy", "Terms of service", "Shipping policy", "Manage subscription"];

/* ---------- shared pieces ---------- */

const fade = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.3, ease: "easeInOut" as const },
};

const eyebrowClass = "font-mono text-xs font-medium uppercase leading-none tracking-[0.02em]";
const sectionH2 = "font-display mt-6 text-[32px] font-medium leading-[0.9] tracking-[-0.02em]";
const bigH2 = "font-display mt-6 text-[44px] font-medium leading-[0.9] tracking-[-0.02em] md:text-[64px]";
const primaryCard =
  "mt-5 inline-flex h-[60px] w-full items-center justify-center rounded-lg border border-accent bg-accent px-5 font-mono text-sm font-medium uppercase tracking-[0.02em] text-background transition-[background-color,color,border-color] duration-300 ease-in-out hover:border-foreground hover:bg-background hover:text-foreground";
const outlinePill =
  "inline-flex h-[60px] items-center justify-center rounded-[100%] border border-foreground bg-background px-11 font-mono text-sm font-medium uppercase tracking-[0.02em] text-foreground transition-[background-color,color] duration-300 ease-in-out hover:bg-foreground hover:text-background";

function LogoMark({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className={className}>
      <g>
        {Array.from({ length: 12 }, (_, i) => (
          <ellipse key={i} cx="16" cy="8" rx="2.6" ry="8" transform={`rotate(${i * 30} 16 16)`} />
        ))}
      </g>
    </svg>
  );
}

function CircleArrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="20" cy="20" r="19" />
      {dir === "left" ? (
        <>
          <path d="M26 20H14" />
          <path d="m19 15-5 5 5 5" />
        </>
      ) : (
        <>
          <path d="M14 20h12" />
          <path d="m21 15 5 5-5 5" />
        </>
      )}
    </svg>
  );
}

function ScrollArrows({ target }: { target: RefObject<HTMLDivElement | null> }) {
  const t = useT();
  const scrollRow = (dir: number) => {
    const row = target.current;
    if (!row || !row.firstElementChild) return;
    row.scrollBy({ left: (row.firstElementChild.getBoundingClientRect().width + 16) * dir, behavior: "smooth" });
  };
  const cls = "grid size-10 place-items-center transition-colors duration-300 ease-in-out hover:text-accent";
  return (
    <div className="hidden items-center gap-2 md:flex">
      <button type="button" aria-label={t("Previous")} onClick={() => scrollRow(-1)} className={cls}>
        <CircleArrow dir="left" />
      </button>
      <button type="button" aria-label={t("Next")} onClick={() => scrollRow(1)} className={cls}>
        <CircleArrow dir="right" />
      </button>
    </div>
  );
}

/* ---------- 14. age gate ---------- */

function AgeGate({ open, onYes }: { open: boolean; onYes: () => void }) {
  const t = useT();
  const [refused, setRefused] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  if (!open) return null;
  const btn =
    "h-10 w-[157px] border border-foreground bg-white font-serif text-base font-medium text-foreground transition-colors duration-300 ease-in-out hover:bg-foreground hover:text-white";
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="age-q" className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(42,64,46,0.78)] px-4">
      <div className="w-full max-w-[400px] bg-white p-8 text-center text-foreground">
        <div className="mx-auto grid aspect-square w-full max-w-[300px] place-items-center bg-accent">
          <LogoMark className="size-56 text-background" />
        </div>
        <p id="age-q" className="font-serif mt-8 text-base font-medium leading-[1.14] tracking-[-0.02em]">
          {t("Are you 21 years of age or older?")}
        </p>
        <div className="mt-5 flex justify-center gap-5">
          <button type="button" className={btn} onClick={onYes}>
            {t("Yes")}
          </button>
          <button type="button" className={btn} onClick={() => setRefused(true)}>
            {t("No")}
          </button>
        </div>
        {refused && <p className="mt-4 font-mono text-xs uppercase tracking-[0.02em] text-accent">{t("Sorry, you must be 21 or older to enter.")}</p>}
        <p className="font-serif mt-6 text-[11px] font-medium leading-[1.4]">{t("By entering this site you are agreeing to the Terms of Use and Privacy Policy.")}</p>
      </div>
    </div>
  );
}

/* ---------- 5. header ---------- */

function Header() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const linkCls = "font-mono text-sm font-medium uppercase tracking-[0.02em]";
  const langBtn = "h-7 whitespace-nowrap rounded-[100%] border border-current px-3 transition-colors duration-300 ease-in-out max-[389px]:px-2";
  return (
    <>
      <header className={`site-header sticky top-0 z-40 h-[60px] px-[14px] md:h-20 ${scrolled ? "is-scrolled" : ""}`}>
        <div className="flex h-full items-center justify-between">
          <button type="button" aria-label={t("Open menu")} className="lg:hidden" onClick={() => setMenuOpen(true)}>
            <Menu size={24} />
          </button>
          <a href="#" className="flex items-center gap-2">
            <LogoMark className="size-8 shrink-0" />
            <h1 className="font-display text-[18px] font-medium italic leading-none tracking-[-0.02em] md:text-[26px]">Fernglass</h1>
          </a>
          <nav className={`hidden items-center gap-[60px] lg:flex xl:gap-[120px] ${linkCls}`}>
            {NAV_LINKS.map((l) => (
              <a key={l} href="#" className="transition-colors duration-300 ease-in-out">
                {t(l)}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4 max-[389px]:gap-2 md:gap-6">
            <div role="group" aria-label={t("Language")} className={`lang-switch flex items-center gap-1 ${linkCls}`}>
              <button type="button" data-lang="en" aria-pressed={lang === "en"} className={langBtn} onClick={() => setLang("en")}>
                <span>EN</span>
              </button>
              <button type="button" data-lang="zh" aria-pressed={lang === "zh"} className={langBtn} onClick={() => setLang("zh")}>
                <span>中文</span>
              </button>
            </div>
            <a href="#" className={`whitespace-nowrap ${linkCls}`}>
              {t("Cart (0)")}
            </a>
          </div>
        </div>
      </header>
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-background font-mono text-sm uppercase tracking-[0.02em] text-foreground">
          <button type="button" aria-label={t("Close menu")} className="absolute right-[14px] top-4" onClick={() => setMenuOpen(false)}>
            <X size={24} />
          </button>
          {NAV_LINKS.map((l) => (
            <a key={l} href="#" onClick={() => setMenuOpen(false)}>
              {t(l)}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

/* ---------- 6. hero ---------- */

function Hero() {
  const t = useT();
  const pill =
    "inline-flex h-20 items-center justify-center rounded-[100%] border px-6 font-mono text-sm font-medium uppercase tracking-[0.02em] transition-[background-color,color,border-color] duration-300 ease-in-out md:px-11";
  return (
    <section className="relative -mt-[60px] grid min-h-[480px] place-items-center overflow-hidden text-background max-md:mx-[14px] max-md:mt-0 max-md:rounded-[20px] max-md:py-5 md:-mt-20 md:min-h-screen">
      <motion.video
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="absolute inset-0 size-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        poster="https://assets.mixkit.co/videos/8292/8292-thumb-720-0.jpg"
        src="https://assets.mixkit.co/videos/8292/8292-720.mp4"
      />
      <div className="hero-tint" />
      <div className="relative z-10 mx-auto flex max-w-[900px] flex-col items-center px-4 text-center md:px-6">
        <p className={eyebrowClass}>{t("Welcome to Fernglass")}</p>
        <h2 className="font-display mt-10 text-[44px] font-medium leading-[0.9] tracking-[-0.02em] md:text-[64px]">
          {t("Natural wine and botanical drinks that are kind to the land and kinder to you")}
        </h2>
        <div className="mt-16 flex w-full flex-wrap items-center justify-center gap-3 md:gap-4">
          <a href="#" className={`${pill} border-accent bg-accent text-background hover:border-background hover:bg-background hover:text-foreground`}>
            {t("Shop bottles")}
          </a>
          <a href="#" className={`${pill} border-background bg-background text-foreground hover:border-accent hover:bg-accent hover:text-background`}>
            {t("Shop clubs")}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. favourites ---------- */

function Favourites() {
  const t = useT();
  const row = useRef<HTMLDivElement>(null);
  return (
    <>
      <div className="mb-6 mt-16 flex items-end justify-between px-[14px] md:mt-[154px]">
        <div>
          <p className={eyebrowClass}>{t("Bottle shop")}</p>
          <h2 className={sectionH2}>{t("What we are pouring")}</h2>
        </div>
        <ScrollArrows target={row} />
      </div>
      <section className="px-[14px] pb-14">
        <div ref={row} className="flex snap-x gap-4 overflow-x-auto scroll-smooth [scrollbar-width:none]">
          {PRODUCTS.map((p) => (
            <article key={p.name} className="flex w-[80vw] shrink-0 snap-start flex-col rounded-[20px] border border-foreground p-[18px_16px] text-center md:w-[calc((100vw-28px-48px)/4)]">
              <div className="mx-auto aspect-[0.9/1] w-[80%] overflow-hidden rounded-[20px]">
                <motion.img {...fade} src={p.src} alt={t(p.alt)} className="size-full object-cover" />
              </div>
              <h3 className="font-serif mt-5 text-2xl font-semibold leading-[0.95] tracking-[-0.02em]">{t(p.name)}</h3>
              <p className="font-serif mt-3 text-base font-medium leading-[1.14]">{t(p.maker)}</p>
              <p className="mt-1 font-mono text-xs font-medium uppercase tracking-[0.02em]">{p.price}</p>
              <a href="#" className={primaryCard}>
                {t(p.cta)}
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

/* ---------- 8. quiz banner ---------- */

function QuizBanner() {
  const t = useT();
  return (
    <section className="px-[14px] pb-14">
      <a href="#" className="group flex min-h-[60px] items-center justify-between rounded-[20px] border border-foreground px-6">
        <span className="block font-display text-[32px] font-medium leading-[0.9] tracking-[-0.02em] max-md:text-[clamp(20px,calc(100vw-368px),22px)]">{t("Not sure where to begin? Take the taste quiz")}</span>
        <span className="grid size-10 shrink-0 place-items-center text-foreground transition-colors duration-300 ease-in-out group-hover:text-accent">
          <CircleArrow dir="right" />
        </span>
      </a>
    </section>
  );
}

/* ---------- 9. wine club panel ---------- */

function WineClub() {
  const t = useT();
  return (
    <section className="px-[14px] pb-14">
      <div className="rounded-[20px] bg-sand px-6 py-16 text-center md:py-[100px]">
        <div className="mx-auto flex max-w-[520px] flex-col items-center">
          <p className={eyebrowClass}>{t("Wine club")}</p>
          <h2 className={bigH2}>{t("Chosen by hand, shipped every month")}</h2>
          <motion.div {...fade} className="mt-10 flex items-end justify-center gap-10 text-accent">
            <svg viewBox="0 0 110 180" fill="currentColor" className="h-[180px] w-auto" aria-hidden="true">
              <path d="M52 180h8V72h-8Z" />
              <path d="M56 70c-30-4-46-26-40-52 26 2 44 20 40 52Z" />
              <path d="M58 112c4-26 24-40 48-36-4 24-22 38-48 36Z" />
              <path d="M50 150c-6-24-24-36-46-34 4 22 20 34 46 34Z" />
            </svg>
            <svg viewBox="0 0 60 180" fill="currentColor" className="h-[180px] w-auto" aria-hidden="true">
              <path d="M22 0h16v34c0 6 4 10 8 16 6 8 10 18 10 30v86c0 8-6 14-14 14H18c-8 0-14-6-14-14V80c0-12 4-22 10-30 4-6 8-10 8-16Z" />
            </svg>
            <svg viewBox="0 0 150 180" fill="currentColor" className="h-[180px] w-auto" aria-hidden="true">
              <path d="M8 62c40-30 92-24 134 10-18 10-40 14-62 10 12 18 26 36 44 50-30 2-62-8-84-30 4 18 12 36 24 52C34 142 10 112 4 76c-2-6 0-10 4-14Z" />
            </svg>
          </motion.div>
          <p className="font-serif mt-10 text-base font-medium leading-[1.14] tracking-[-0.02em] md:text-2xl md:leading-8">
            {t("Every month we pick three bottles from growers we have visited ourselves, pack them with tasting notes, a recipe and one idea for a slow evening.")}
          </p>
          <a
            href="#"
            className="mt-10 inline-flex h-20 items-center justify-center rounded-[100%] border border-accent bg-accent px-11 font-mono text-sm font-medium uppercase tracking-[0.02em] text-background transition-[background-color,color,border-color] duration-300 ease-in-out hover:border-foreground hover:bg-background hover:text-foreground"
          >
            {t("Join the club")}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- 10. collections ---------- */

function Collections() {
  const t = useT();
  const row = useRef<HTMLDivElement>(null);
  return (
    <>
      <div className="mb-6 flex items-end justify-between px-[14px]">
        <div>
          <p className={eyebrowClass}>{t("Browse collections")}</p>
          <h2 className={sectionH2}>{t("Sips for any evening")}</h2>
        </div>
        <ScrollArrows target={row} />
      </div>
      <section className="px-[14px] pb-14">
        <div ref={row} className="flex snap-x gap-4 overflow-x-auto scroll-smooth [scrollbar-width:none]">
          {COLLECTIONS.map((c) => (
            <a key={c.title} href="#" className="relative aspect-[0.72/1] w-[80vw] shrink-0 snap-start overflow-hidden rounded-[20px] md:w-[calc((100vw-28px-48px)/4)]">
              <motion.img {...fade} src={c.src} alt={t(c.alt)} className="absolute inset-0 size-full object-cover" />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-background">
                <h3 className="font-display text-[44px] font-medium leading-[0.9] tracking-[-0.02em]">{t(c.title)}</h3>
                <p className="mt-6 font-mono text-xs font-medium uppercase leading-[1.3] tracking-[0.02em]">{t(c.caption)}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}

/* ---------- 11. standards ---------- */

function Standards() {
  const t = useT();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="px-[14px] pb-14">
      <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
        <div className="flex flex-col justify-center px-2 py-6 lg:w-[57%] lg:px-[100px] lg:py-[60px]">
          <p className={eyebrowClass}>{t("Our standards")}</p>
          <h2 className={bigH2}>{t("Low intervention. High spirits.")}</h2>
          <div className="mt-10 flex flex-col">
            {STANDARDS.map((s, i) => (
              <div key={s.title}>
                <button
                  type="button"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between border-b border-foreground py-5 text-left"
                >
                  <span className="font-display text-[32px] font-medium leading-[0.9] tracking-[-0.02em] max-md:text-[24px]">{t(s.title)}</span>
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full border border-foreground transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}>
                    <Plus size={16} />
                  </span>
                </button>
                <div className={`acc-panel ${open === i ? "open" : ""}`}>
                  <div>
                    <p className="font-serif pb-5 text-base font-medium leading-[1.3] tracking-[-0.02em]">{t(s.body)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <a href="#" className={`mt-10 w-fit ${outlinePill}`}>
            {t("Learn more")}
          </a>
        </div>
        <div className="hidden aspect-[0.79/1] overflow-hidden rounded-[20px] bg-sand lg:block lg:w-[43%]">
          <motion.img {...fade} src="https://picsum.photos/id/429/560/710" alt={t("A cup of raspberries on a wooden table")} className="size-full object-cover" />
        </div>
      </div>
    </section>
  );
}

/* ---------- 12. journal ---------- */

function JournalSection() {
  const t = useT();
  return (
    <section className="px-[14px] pb-20 pt-6 text-center">
      <div>
        <p className={eyebrowClass}>{t("The journal")}</p>
        <h2 className={bigH2}>{t("New reads and recipes")}</h2>
      </div>
      <div className="mt-12 grid gap-8 text-left md:grid-cols-3">
        {POSTS.map((p) => (
          <article key={p.title}>
            <div className="aspect-[1.47/1]">
              <motion.img {...fade} src={p.src} alt={t(p.alt)} className="size-full rounded-[20px] object-cover" />
            </div>
            <div className="mt-6 flex items-center gap-4 font-mono text-xs font-medium uppercase tracking-[0.02em]">
              <span className={`${p.chipClass} px-3 py-2`}>{t(p.chip)}</span>
              <span>{t(p.time)}</span>
            </div>
            <h3 className="font-display mt-5 text-[32px] font-medium leading-[0.9] tracking-[-0.02em]">{t(p.title)}</h3>
          </article>
        ))}
      </div>
      <div className="mt-12">
        <a href="#" className={outlinePill}>
          {t("Read more")}
        </a>
      </div>
    </section>
  );
}

/* ---------- 13. footer ---------- */

function Footer() {
  const t = useT();
  const link = "font-mono text-sm font-medium uppercase tracking-[0.02em]";
  return (
    <footer className="px-[14px] pb-6 pt-[72px]">
      <motion.div {...fade} className="flex justify-center">
        <LogoMark className="size-20 text-foreground" />
      </motion.div>
      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <a href="#" className={`${link} transition-colors duration-300 ease-in-out`}>
            hello@fernglass.example
          </a>{" "}
          <a href="#" aria-label={t("Instagram")} className="mt-4 inline-block transition-colors duration-300 ease-in-out">
            <Instagram size={18} />
          </a>
        </div>
        <div className={`grid gap-8 text-center lg:col-span-4 lg:col-start-5 md:grid-cols-2 ${link}`}>
          {FOOTER_LISTS.map((list) => (
            <ul key={list[0]} className="flex flex-col gap-3">
              {list.map((item) => (
                <li key={item}>
                  <a href="#" className="transition-colors duration-300 ease-in-out">
                    {t(item)}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
        <div className="lg:col-span-3 lg:col-start-10">
          <label htmlFor="newsletter" className={link}>
            {t("Subscribe to our newsletter")}
          </label>
          <form className="mt-4 flex items-center gap-3" onSubmit={(e) => e.preventDefault()}>
            <input
              id="newsletter"
              type="email"
              placeholder={t("you@example.com")}
              className="h-12 w-full rounded-lg border border-foreground bg-transparent px-4 font-mono text-xs uppercase tracking-[0.02em] placeholder:text-foreground/70 focus:outline-none"
            />
            <button type="submit" aria-label={t("Submit email")} className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-background transition-colors duration-300 ease-in-out hover:bg-foreground">
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>
      <div className="mt-12 flex flex-col gap-3 border-t border-foreground pt-4 font-mono text-xs font-medium uppercase tracking-[0.02em] md:flex-row md:items-center md:justify-between">
        <p>{t("© 2026 Fernglass. All rights reserved.")}</p>
        <div className="flex flex-wrap gap-6">
          {LEGAL_LINKS.map((l) => (
            <a key={l} href="#" className="transition-colors duration-300 ease-in-out">
              {t(l)}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ---------- app ---------- */

function Page() {
  const [gateOpen, setGateOpen] = useState(true);
  return (
    <main className="relative min-h-screen bg-background text-foreground font-serif">
      <AgeGate open={gateOpen} onYes={() => setGateOpen(false)} />
      <Header />
      <Hero />
      <Favourites />
      <QuizBanner />
      <WineClub />
      <Collections />
      <Standards />
      <JournalSection />
      <Footer />
    </main>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}
