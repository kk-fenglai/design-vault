/* index.css
@import url("https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;700;800&family=Noto+Sans+SC:wght@400;700;900&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Anton", "Noto Sans SC", sans-serif;
  --color-background: #fff8e7;
  --color-cream: #fff8e7;
  --color-ink: #000000;
  --color-accent: #c00121;
}
html, body { overflow-x: clip; }
html { background: #fff8e7; color: #000000; -webkit-font-smoothing: antialiased; }
@layer components { .font-display { text-transform: uppercase; letter-spacing: -0.04em; } }
html[lang="zh-CN"] [class*="tracking-"], html[lang="zh-CN"] .font-display { letter-spacing: 0; }
html[lang="zh-CN"] .font-display { line-height: 1.3; font-weight: 900; }
html[lang="zh-CN"] .font-display.hero-title { line-height: 1.25; }

@keyframes scrolling-left { from { transform: translateX(0); } to { transform: translateX(-100%); } }
.marquee { display: flex; overflow: hidden; white-space: nowrap; }
@layer components { .marquee > * { flex: 0 0 auto; display: flex; align-items: center; animation: scrolling-left var(--marquee-dur, 20s) linear infinite; } }
.stripes-h { background: repeating-linear-gradient(180deg, #fff8e7 0 26px, #000000 26px 52px); }
.stripes-d { background: repeating-linear-gradient(45deg, #fff8e7 0 22px, #000000 22px 44px); }
.stripes-v { position: relative; overflow: hidden; background: repeating-linear-gradient(90deg, #fff8e7 0 60px, #000000 60px 120px); }
.jar { position: relative; width: 150px; height: 210px; background: #fff8e7; border: 2px solid #000000; border-radius: 20px; display: flex; align-items: center; justify-content: center; }
.jar::before { content: ""; position: absolute; left: 16px; right: 16px; top: -8px; height: 10px; background: #000000; border-radius: 6px 6px 0 0; }
.jar-label { width: 110px; padding: 10px 8px; background: #000000; color: #fff8e7; text-align: center; }
.carton { width: 190px; height: 190px; background: #000000; display: flex; align-items: center; justify-content: center; }
.carton-label { width: 150px; padding: 18px 10px; background: #fff8e7; color: #000000; text-align: center; }
.knob { position: absolute; top: -46px; left: 50%; width: 56px; height: 56px; margin-left: -28px; border-radius: 9999px; background: #c00121; }
.lang-group { display: inline-flex; border: 1px solid #000000; border-radius: 9999px; overflow: hidden; }
.lang-group button { height: 32px; padding: 0 10px; white-space: nowrap; font: 800 12px/1 "Inter", "Noto Sans SC", sans-serif; color: #000000; background: transparent; cursor: pointer; transition: background-color 0.15s, color 0.15s; }
.lang-group button[aria-pressed="true"] { background: #000000; color: #fff8e7; }
.rail { scroll-snap-type: x mandatory; scrollbar-width: none; }
.rail::-webkit-scrollbar { display: none; }
@media (prefers-reduced-motion: reduce) { .marquee > * { animation: none; } }
*/

import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ChevronDown, ChevronLeft, ChevronRight, Coffee, Facebook, Flame, Hand, Instagram, Menu, Minus, Music2, Plus, Search,
  ShoppingBag, Star, Twitter, User, X, Youtube, type LucideIcon,
} from "lucide-react";

// ---------- Language ----------
type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Noon Ritual · Red & Cream Candle Shop": "Noon Ritual · 红米白香氛蜡烛商店",
  "REST ROOTED IN SCENT, SOUND & SLOWNESS.": "以香气、声音与慢节奏为根的休息。",
  "Shop": "商店",
  "About": "关于",
  "The Studio": "工作室",
  "Journal": "日志",
  "Account": "账户",
  "Search": "搜索",
  "Cart": "购物袋",
  "Menu": "菜单",
  "Language": "语言",
  "SMALL RITUALS FOR THE DAYS THAT ASK TOO MUCH OF YOU.": "给那些要求太多的日子，一点小小的仪式。",
  "Start your ritual": "开始你的仪式",
  "THIS IS NOT A WELLNESS BRAND.": "这不是一个养生品牌。",
  "Rest by flame": "以火休息",
  "Rest by steam": "以蒸汽休息",
  "Rest by hand": "以双手休息",
  "Shop all": "查看全部",
  "PORTLAND": "波特兰",
  "$42.00": "¥298.00",
  "Quick add": "快速加入",
  "See the full shelf": "查看整个货架",
  "THIS IS DOWNTIME, TURNED ALL THE WAY UP.": "这是把音量开到最大的休息时间。",
  "CHOOSE YOUR PAUSE": "选择你的暂停",
  "There is more than one way to come down from a day. Pick the ritual that fits the room you are in, or the one you wish you were in.": "从一天里缓过来，不止一种方式。挑一个适合你此刻所在房间的仪式，或者你想去的那个房间。",
  "Browse the rituals": "浏览全部仪式",
  "By flame": "以火",
  "By steam": "以蒸汽",
  "By hand": "以双手",
  "Strike a match. Let the room change before you do.": "划一根火柴，让房间先于你改变。",
  "A cup that takes ten minutes to drink, on purpose.": "一杯故意要喝上十分钟的茶。",
  "Oils and balms for the parts of you that carry the day.": "给替你扛了一整天的身体，一点油与膏。",
  "QUIET PRAISE": "安静的好评",
  "128 reviews": "128 条评价",
  "Previous reviews": "上一组评价",
  "Next reviews": "下一组评价",
  "Finally slept through": "终于一觉到天亮",
  "Lit it at nine, asleep by ten. That has not happened in months.": "九点点上，十点睡着。这几个月都没有过。",
  "Smells like a day off": "闻起来像休息日",
  "The whole apartment turns into a Sunday afternoon.": "整个公寓都变成了周日的下午。",
  "Worth it": "值得",
  "Worth every cent.": "每一分钱都值。",
  "My new evening rule": "我的新晚间规矩",
  "No screens once the wick is lit. Best rule I have made.": "点上烛芯就不看屏幕。这是我定过最好的规矩。",
  "Calmer mornings": "更平静的早晨",
  "I start the day with the steam ritual and it sets the tone.": "用蒸汽仪式开始一天，整天的基调就定了。",
  "Gift that landed": "送对了的礼物",
  "Bought one for my sister and she ordered two more that week.": "给姐姐买了一个，她当周就又订了两个。",
  "Quiet, not boring": "安静，但不无聊",
  "The scent is subtle but it fills the room.": "香气很淡，却能填满整个房间。",
  "Big jar, slow burn": "大罐子，慢慢烧",
  "Six weeks in and the wick is still going.": "六周过去了，烛芯还在燃。",
  "Good for the dark months": "适合天黑得早的月份",
  "Winter evenings feel less heavy with this on the table.": "桌上有它，冬天的夜晚没那么沉。",
  "Steam ritual convert": "被蒸汽仪式收服",
  "I was a coffee person. Now I take the ten minutes.": "我本来只喝咖啡，现在愿意花这十分钟。",
  "Packaging is art": "包装就是艺术",
  "The carton sits on my shelf after the candle is gone.": "蜡烛烧完了，纸盒还留在我的架子上。",
  "Hands feel human again": "双手又有了人味",
  "The balm is the only thing that survives my dish habit.": "这款膏是唯一能扛过我洗碗习惯的东西。",
  "Ritual stuck": "仪式留下来了",
  "Three months of the same evening routine and counting.": "同样的晚间流程坚持了三个月，还在继续。",
  "Smells like a record store": "闻起来像唱片店",
  "Warm, a little smoky, and oddly comforting.": "温暖，带点烟熏，莫名让人安心。",
  "Shared it with my roommate": "和室友一起用",
  "We now fight over who gets to light it.": "我们现在会抢着点它。",
  "Would buy again": "会回购",
  "Already have, twice.": "已经回购两次了。",
  "Review for Slow Sunday": "评价对象：Slow Sunday",
  "Review for Loud Quiet": "评价对象：Loud Quiet",
  "Collected in-store and online": "来自门店与线上的评价",
  "FEATURED IN": "媒体报道",
  "ACCOLADES": "获奖记录",
  "3 Packaging Design Awards": "3 项包装设计奖",
  "Best Of The Shelf 2025": "2025 年度货架之选",
  "Editors' Pick For Scent": "编辑香气之选",
  "2 Indie Maker Awards": "2 项独立品牌奖",
  "OUR WHY": "我们的初衷",
  "WHY NOON?": "为什么是 NOON？",
  "NOON RITUAL BEGAN WITH A BURNOUT—AND A QUESTION ABOUT WHAT THE RUSH IS REALLY COSTING US.": "NOON RITUAL 始于一次倦怠——和一个问题：匆忙到底让我们付出了什么。",
  "Read our story": "读我们的故事",
  "JOIN THE SLOW LIST:": "加入慢邮件列表：",
  "TAKE 10% OFF": "订阅慢邮件，",
  "YOUR FIRST ORDER WHEN YOU SIGN UP FOR SLOW MAIL.": "首单立减 10%。",
  "Email": "邮箱",
  "Subscribe": "订阅",
  "By signing up you agree to our": "注册即表示你同意我们的",
  "Terms": "条款",
  "&": "与",
  "Privacy Policy.": "隐私政策。",
  "ABOUT": "关于",
  "Learn more": "了解更多",
  "QUICK LINKS": "快速链接",
  "FAQ": "常见问题",
  "Contact": "联系我们",
  "Shipping": "配送",
  "Terms of Service": "服务条款",
  "Privacy Policy": "隐私政策",
  "© 2026 Noon Ritual.": "© 2026 Noon Ritual 版权所有。",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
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
      /* ignore */
    }
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Noon Ritual · Red & Cream Candle Shop"] : "Noon Ritual · Red & Cream Candle Shop";
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div className={`lang-group ${className}`} role="group" aria-label={t("Language")}>
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

// ---------- Motion helpers ----------
const EASE = [0.3, 1, 0.3, 1] as const;

function Reveal({ children, className = "", delay = 0, style }: { children: ReactNode; className?: string; delay?: number; style?: CSSProperties }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={style}
      initial={reduce ? false : { opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

// ---------- Data ----------
const NAV = ["Shop", "About", "The Studio", "Journal", "Account", "Search"];
const TABS = ["Rest by flame", "Rest by steam", "Rest by hand"];
const PRODUCTS = [
  { name: "Slow Sunday", price: "$42.00" },
  { name: "Loud Quiet", price: "$42.00" },
];
const ACCORDION: { title: string; icon: LucideIcon; body: string }[] = [
  { title: "By flame", icon: Flame, body: "Strike a match. Let the room change before you do." },
  { title: "By steam", icon: Coffee, body: "A cup that takes ten minutes to drink, on purpose." },
  { title: "By hand", icon: Hand, body: "Oils and balms for the parts of you that carry the day." },
];
const REVIEWS: [string, string, string, string][] = [
  ["Finally slept through", "Lit it at nine, asleep by ten. That has not happened in months.", "Mara K", "Slow Sunday"],
  ["Smells like a day off", "The whole apartment turns into a Sunday afternoon.", "Jonah P", "Slow Sunday"],
  ["Worth it", "Worth every cent.", "Tess R", "Loud Quiet"],
  ["My new evening rule", "No screens once the wick is lit. Best rule I have made.", "Priya S", "Slow Sunday"],
  ["Calmer mornings", "I start the day with the steam ritual and it sets the tone.", "Dev M", "Loud Quiet"],
  ["Gift that landed", "Bought one for my sister and she ordered two more that week.", "Lena O", "Slow Sunday"],
  ["Quiet, not boring", "The scent is subtle but it fills the room.", "Marcus B", "Loud Quiet"],
  ["Big jar, slow burn", "Six weeks in and the wick is still going.", "Hana T", "Slow Sunday"],
  ["Good for the dark months", "Winter evenings feel less heavy with this on the table.", "Finn D", "Loud Quiet"],
  ["Steam ritual convert", "I was a coffee person. Now I take the ten minutes.", "Rosa L", "Loud Quiet"],
  ["Packaging is art", "The carton sits on my shelf after the candle is gone.", "Theo W", "Slow Sunday"],
  ["Hands feel human again", "The balm is the only thing that survives my dish habit.", "Ivy C", "Loud Quiet"],
  ["Ritual stuck", "Three months of the same evening routine and counting.", "Noah G", "Slow Sunday"],
  ["Smells like a record store", "Warm, a little smoky, and oddly comforting.", "Sam Q", "Loud Quiet"],
  ["Shared it with my roommate", "We now fight over who gets to light it.", "Ada N", "Slow Sunday"],
  ["Would buy again", "Already have, twice.", "Leo V", "Loud Quiet"],
];
const PRESS: [string, string][] = [
  ["The Hush", "font-display text-[30px]"],
  ["VELLUM", "text-[22px] font-extrabold tracking-[0.3em]"],
  ["Night Shift", "font-display text-[30px] italic"],
  ["PARLOR", "text-[26px] font-bold tracking-[0.12em]"],
  ["Dusk & Dawn", "text-[26px] font-extrabold"],
  ["STILL LIFE", "font-display text-[28px] tracking-[0.08em]"],
  ["Candlewick Quarterly", "text-[20px] font-bold uppercase"],
  ["Small Hours", "font-display text-[30px]"],
];
const AWARDS: [string, string, string][] = [
  ["stripes-h", "Slow Sunday", "3 Packaging Design Awards"],
  ["stripes-h", "Low Tide", "Best Of The Shelf 2025"],
  ["stripes-h", "Late Light", "Editors' Pick For Scent"],
  ["stripes-d", "Loud Quiet", "2 Indie Maker Awards"],
];
const QUICK_LINKS = ["About", "FAQ", "Contact", "Shipping", "Terms of Service", "Privacy Policy"];
const SOCIAL: [string, LucideIcon][] = [["Facebook", Facebook], ["Twitter", Twitter], ["Instagram", Instagram], ["YouTube", Youtube], ["TikTok", Music2]];

const BTN_PRIMARY = "inline-flex h-12 items-center rounded-[24px] bg-accent px-10 text-[16px] font-extrabold capitalize text-cream transition-colors duration-300";
const H2 = "font-display text-[60px] leading-[72px] tracking-[-0.04em] max-lg:text-[48px] max-lg:leading-[57px]";
const H3_FOOT = "font-display text-[40px] leading-[48px] tracking-[-0.04em] max-lg:text-[32px]";

// ---------- Sections ----------
function Announcement() {
  const t = useT();
  const track = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} className="flex items-center gap-[60px] pr-[60px]">
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i} className="font-display text-[28px] max-lg:text-[22px] leading-none">{t("REST ROOTED IN SCENT, SOUND & SLOWNESS.")}</span>
      ))}
    </div>
  );
  return (
    <div className="marquee h-[56px] bg-ink text-cream max-lg:h-[40px]" style={{ "--marquee-dur": "20s" } as CSSProperties}>
      {track(false)}
      {track(true)}
    </div>
  );
}

function Logo() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="inline-block size-7 align-[-4px] mr-2 max-lg:hidden">
      <circle cx="16" cy="16" r="14" stroke="#c00121" strokeWidth="3" />
      <rect x="11" y="4" width="10" height="24" fill="#c00121" />
    </svg>
  );
}

function Header() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <div className="sticky top-0 z-40 h-[84px] bg-cream max-lg:h-[85px]">
      <header className="relative grid h-full grid-cols-[1fr_auto_1fr] items-center px-[50px] max-lg:grid-cols-[auto_1fr_auto] max-lg:px-[15px]">
        <button ref={button} type="button" aria-label={t("Menu")} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)} className="-ml-2.5 flex size-11 items-center justify-center max-lg:col-start-1 max-lg:row-start-1 lg:hidden">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <h1 className="font-display whitespace-nowrap text-[40px] leading-[48px] tracking-[-0.04em] max-lg:text-[30px] max-lg:leading-[38px] max-lg:justify-self-center max-lg:col-start-2 max-lg:row-start-1">
          <a href="#" className="text-accent"><Logo />NOON RITUAL</a>
        </h1>
        <nav className="hidden lg:flex items-center gap-[30px]">
          {NAV.map((n) => (
            <a key={n} href="#" className="group font-display text-[15px] leading-none text-ink transition-colors duration-150 hover:text-accent">
              {t(n)}
              {n === "Shop" && <ChevronDown size={14} className="ml-1 inline transition-transform duration-150 group-hover:rotate-180" />}
            </a>
          ))}
        </nav>
        <div className="flex items-center justify-end gap-[18px] max-lg:gap-[10px] max-lg:col-start-3 max-lg:row-start-1">
          <button type="button" aria-label={t("Search")} className="font-sans text-[16px] font-normal max-lg:hidden"><Search size={22} /></button>
          <a href="#" aria-label={t("Account")}><User size={22} /></a>
          <a href="#" aria-label={t("Cart")}><ShoppingBag size={22} /></a>
          <LangSwitch className="ml-2" />
        </div>
      </header>
      {open && (
        <nav id="site-menu" aria-label={t("Menu")} className="absolute inset-x-0 top-full max-h-[calc(100dvh-100%)] overflow-y-auto border-y border-ink bg-cream px-[15px] pb-6 lg:hidden">
          {NAV.map((n) => (
            <a key={n} href="#" onClick={() => setOpen(false)} className="block border-b border-ink/[0.08] py-4 font-display text-[32px] leading-none text-ink transition-colors duration-150 hover:text-accent">{t(n)}</a>
          ))}
        </nav>
      )}
    </div>
  );
}

function Hero() {
  const t = useT();
  const reduce = useReducedMotion();
  return (
    <section className="relative h-[650px] overflow-hidden bg-ink max-md:h-[340px]">
      <motion.img
        className="absolute inset-0 h-full w-full object-cover"
        src="https://picsum.photos/id/1060/1440/650"
        alt=""
        initial={reduce ? false : { opacity: 0, scale: 1.3 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
      />
      <div className="absolute bottom-[50px] left-[50px] right-[50px] max-md:bottom-[24px] max-lg:left-[15px] max-lg:right-[15px]">
        <h2 className="font-display hero-title text-[60px] leading-[72px] tracking-[-0.04em] text-cream max-lg:text-[48px] max-lg:leading-[57px]">
          {t("SMALL RITUALS FOR THE DAYS THAT ASK TOO MUCH OF YOU.")}
        </h2>
        <a href="#" className={`mt-6 ${BTN_PRIMARY}`}>{t("Start your ritual")}</a>
      </div>
    </section>
  );
}

function RedMarquee() {
  const t = useT();
  const track = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} className="flex items-center gap-[80px] pr-[80px]">
      {Array.from({ length: 3 }, (_, i) => (
        <span key={i} className="contents">
          <span className="font-display text-[34px] leading-[0.85] text-ink w-[150px] whitespace-normal">NOON RITUAL</span>
          <span className="text-[32px] font-extrabold max-lg:text-[28px]">{t("THIS IS NOT A WELLNESS BRAND.")}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee h-[82px] bg-accent text-cream max-lg:h-[102px]" style={{ "--marquee-dur": "20s" } as CSSProperties}>
      {track(false)}
      {track(true)}
    </div>
  );
}

function Tabs() {
  const t = useT();
  const [active, setActive] = useState(0);
  return (
    <div className="flex h-[62px] items-center justify-between bg-ink px-[50px] text-cream max-lg:h-[72px] max-lg:overflow-x-auto max-lg:px-[15px]">
      <div className="flex items-center gap-[32px]">
        {TABS.map((n, i) => (
          <button
            key={n}
            type="button"
            onClick={() => setActive(i)}
            className={`font-display text-[24px] leading-none whitespace-nowrap transition-colors duration-150 hover:text-cream ${i === active ? "text-cream" : "text-cream/[0.33]"}`}
          >
            {t(n)}
          </button>
        ))}
      </div>
      <a href="#" className="font-display text-[15px] underline underline-offset-4 whitespace-nowrap max-lg:hidden">{t("Shop all")}</a>
    </div>
  );
}

function Carton({ name }: { name: string }) {
  const t = useT();
  return (
    <div className="carton">
      <div className="carton-label">
        <span className="font-display block text-[34px] leading-[0.9]">{name}</span>
        <span className="mt-3 block text-[11px] font-bold">NOON RITUAL</span>
        <span className="block text-[9px]">{t("PORTLAND")}</span>
      </div>
    </div>
  );
}

function Jar({ name, knob = false, className = "" }: { name: string; knob?: boolean; className?: string }) {
  return (
    <div className={`jar ${className}`}>
      {knob && <div className="knob" />}
      <div className="jar-label">
        <span className="font-display block text-[22px] leading-[0.9]">{name}</span>
        <span className="mt-2 block text-[8px] font-bold">NOON RITUAL</span>
      </div>
    </div>
  );
}

function Products() {
  const t = useT();
  return (
    <section className="bg-ink px-[50px] pb-0 pt-[10px] max-lg:px-[15px] max-lg:pt-[48px]">
      <div className="grid grid-cols-2 gap-[10px] max-lg:flex max-lg:gap-[32px] max-lg:overflow-x-auto">
        {PRODUCTS.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08} className="max-lg:w-[80%] max-lg:shrink-0">
            <article className="flex h-[775px] flex-col justify-between rounded-[20px] bg-cream p-[25px] text-ink max-lg:h-[430px] max-lg:p-[15px]">
              <div className="flex flex-1 items-center justify-center gap-[30px] max-md:gap-[12px] max-md:scale-[0.55]">
                <Carton name={p.name} />
                <Jar name={p.name} />
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <h3 className="font-display text-[17.92px] font-bold leading-[28px] tracking-[-0.04em]">{p.name}</h3>
                  <p className="mt-1 text-[16px]">{t(p.price)}</p>
                </div>
                <a href="#" className="inline-flex h-12 items-center rounded-[24px] bg-accent px-6 text-[16px] font-extrabold capitalize text-cream transition-colors duration-300">{t("Quick add")}</a>
              </div>
            </article>
          </Reveal>
        ))}
        <a href="#" className="lg:hidden flex h-[430px] w-[80%] shrink-0 items-center justify-center text-center font-display text-[32px] text-cream">{t("See the full shelf")}</a>
      </div>
    </section>
  );
}

function RedBand({ text, className }: { text: string; className: string }) {
  const t = useT();
  return (
    <div className="bg-accent px-[50px] py-[30px] text-center text-cream max-lg:px-[15px]">
      <div className={className}>{t(text)}</div>
    </div>
  );
}

function Pause() {
  const t = useT();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-ink px-[50px] pb-[100px] pt-[60px] text-cream max-lg:px-[15px] max-lg:pb-[40px] max-lg:pt-[24px]">
      <div className="grid grid-cols-2 gap-[16px] lg:grid-cols-[1fr_440px_1fr] lg:gap-[60px] lg:items-start">
        <Reveal className="col-span-2 lg:col-span-1">
          <h2 className={H2}>{t("CHOOSE YOUR PAUSE")}</h2>
          <p className="mt-5 max-w-[340px] text-[19.2px] leading-[30px] max-lg:mt-4 max-lg:text-[16px] max-lg:leading-[24px]">
            {t("There is more than one way to come down from a day. Pick the ritual that fits the room you are in, or the one you wish you were in.")}
          </p>
          <a href="#" className={`mt-8 max-lg:mt-6 ${BTN_PRIMARY}`}>{t("Browse the rituals")}</a>
        </Reveal>
        <Reveal delay={0.08} className="col-span-2 lg:col-span-1 aspect-square w-full overflow-hidden rounded-[20px] bg-cream max-md:w-[280px]">
          <img className="h-full w-full object-cover" src="https://picsum.photos/id/835/880/880" alt="" />
        </Reveal>
        <Reveal delay={0.16} className="col-span-2 lg:col-span-1 flex flex-col gap-[12px] max-md:gap-[8px]">
          {ACCORDION.map((item, i) => {
            const isOpen = open === i;
            const Icon = item.icon;
            return (
              <div key={item.title} className={`rounded-[20px] ${isOpen ? "bg-cream text-ink" : ""}`}>
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between px-6 py-5 text-left max-lg:py-4">
                  <span className="flex items-center gap-3">
                    <Icon size={28} strokeWidth={1.5} />
                    <h2 className="font-display text-[18px] leading-none tracking-[-0.04em] transition-colors duration-150 hover:text-accent">{t(item.title)}</h2>
                  </span>
                  {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                </button>
                {isOpen && (
                  <div className="border-t border-ink/[0.08] mx-6 py-4 max-lg:py-3">
                    <p className="text-[16px] leading-[26px]">{t(item.body)}</p>
                  </div>
                )}
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

function Reviews() {
  const t = useT();
  const rail = useRef<HTMLDivElement>(null);
  const shift = (dir: number) => rail.current?.scrollBy({ left: 291 * dir, behavior: "smooth" });
  return (
    <section className="relative bg-cream px-[50px] pb-[20px] pt-[20px] text-ink max-lg:px-[15px]">
      <div className="text-center text-[24px] font-bold uppercase">{t("QUIET PRAISE")}</div>
      <div className="mt-1 flex items-center justify-center gap-2 text-[19.2px]">
        <span className="flex items-center gap-1 max-lg:flex-1 max-lg:justify-end">4.9 <Star size={16} fill="#c00121" stroke="#c00121" /></span>
        <span className="max-lg:hidden">|</span>
        <span className="max-lg:flex-1">{t("128 reviews")}</span>
      </div>
      <button type="button" aria-label={t("Previous reviews")} onClick={() => shift(-1)} className="absolute left-[8px] top-1/2 -translate-y-1/2"><ChevronLeft size={28} /></button>
      <button type="button" aria-label={t("Next reviews")} onClick={() => shift(1)} className="absolute right-[8px] top-1/2 -translate-y-1/2"><ChevronRight size={28} /></button>
      <Reveal>
        <div ref={rail} className="rail mt-6 flex gap-[16px] overflow-x-auto">
          {REVIEWS.map(([title, body, name, product]) => (
            <article key={name} className="flex w-[275px] shrink-0 snap-start flex-col items-center rounded-[8px] border border-ink/[0.08] bg-ink px-4 py-6 text-center text-cream transition-[transform,box-shadow] duration-200">
              <div className="flex gap-1">
                {Array.from({ length: 5 }, (_, i) => <Star key={i} size={20} fill="#c00121" stroke="#c00121" />)}
              </div>
              <div className="mt-5 text-[18px] font-bold">{t(title)}</div>
              <p className="mt-3 text-[16px] leading-[24px]">{t(body)}</p>
              <div className="mt-4 text-[16px] font-bold">{name}</div>
              <div className="mt-1 text-[13px]">{t(`Review for ${product}`)}</div>
            </article>
          ))}
        </div>
      </Reveal>
      <div className="mt-5 text-center text-[13px]">{t("Collected in-store and online")}</div>
    </section>
  );
}

function Press() {
  const track = (hidden: boolean, extra = "") => (
    <div aria-hidden={hidden || undefined} className={`${extra} flex items-center gap-[120px] pr-[120px] max-lg:gap-[60px] max-lg:pr-[60px]`}>
      {PRESS.map(([name, cls]) => <span key={name} className={cls}>{name}</span>)}
    </div>
  );
  return (
    <Reveal className="marquee h-[140px] bg-cream text-ink max-lg:h-[110px]" style={{ "--marquee-dur": "30s" } as CSSProperties}>
      {track(false)}
      {track(true)}
      {track(true, "max-md:hidden")}
    </Reveal>
  );
}

function Accolades() {
  const t = useT();
  return (
    <section className="bg-ink px-[50px] pb-[60px] pt-[20px] text-center text-cream max-lg:px-[15px] max-lg:pb-[30px]">
      <h2 className={H2}>{t("ACCOLADES")}</h2>
      <div className="mx-auto mt-[40px] grid max-w-[1340px] grid-cols-4 gap-[20px] max-md:grid-cols-[repeat(4,42%)] max-md:gap-[8px] max-md:overflow-x-auto">
        {AWARDS.map(([stripes, jar, caption], i) => (
          <Reveal key={caption} delay={i * 0.08}>
            <figure className="m-0 rounded-[20px]">
              <div className={`relative flex aspect-[0.8] w-full items-center justify-center overflow-hidden rounded-[20px] ${stripes}`}>
                <Jar name={jar} knob className="scale-[0.9] max-md:scale-[0.55]" />
              </div>
              <figcaption>
                <h3 className="font-display mt-[24px] text-[28px] leading-[34px] tracking-[-0.04em] max-md:text-[22.4px] max-md:leading-[28px]">{t(caption)}</h3>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Story() {
  const t = useT();
  const reduce = useReducedMotion();
  return (
    <section className="bg-ink px-[50px] py-[100px] text-cream max-lg:px-[15px] max-lg:py-[60px]">
      <Reveal className="grid overflow-hidden rounded-[20px] lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-accent px-[80px] py-[100px] max-lg:px-[24px] max-lg:py-[48px]">
          <p className="text-[16px] uppercase">{t("OUR WHY")}</p>
          <h2 className="font-display mt-6 text-[48px] leading-[58px] tracking-[-0.04em] max-lg:text-[38.4px] max-lg:leading-[46px]">{t("WHY NOON?")}</h2>
          <p className="mt-6 max-w-[500px] text-[16px] uppercase leading-[22px]">{t("NOON RITUAL BEGAN WITH A BURNOUT—AND A QUESTION ABOUT WHAT THE RUSH IS REALLY COSTING US.")}</p>
          <a href="#" className="mt-8 inline-flex h-12 w-fit items-center rounded-[24px] bg-ink px-10 text-[16px] font-extrabold capitalize text-cream transition-colors duration-300">{t("Read our story")}</a>
        </div>
        <div className="aspect-[1.22] overflow-hidden max-md:aspect-[0.87]">
          <motion.img
            className="h-full w-full object-cover"
            src="https://picsum.photos/id/823/1340/1100"
            alt=""
            initial={reduce ? false : { opacity: 0, scale: 1.3 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: EASE }}
          />
        </div>
      </Reveal>
    </section>
  );
}

function StripeBand() {
  const reduce = useReducedMotion();
  return (
    <Reveal className="stripes-v h-[323px] max-md:h-[88px]">
      <div aria-hidden="true" className="absolute -left-[120px] -top-[420px] h-[560px] w-[520px] rounded-full bg-ink" />
      <motion.div
        aria-hidden="true"
        className="absolute -right-[160px] top-[60px] h-[700px] w-[850px] rounded-full bg-ink"
        initial={reduce ? false : { x: 80 }}
        whileInView={{ x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: EASE }}
      />
    </Reveal>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="bg-ink px-[50px] pb-[70px] pt-[78px] text-cream max-lg:px-[15px] max-lg:pb-[32px] max-lg:pt-[32px]">
      <Reveal className="mx-auto grid max-w-[1340px] grid-cols-3 gap-[32px] lg:flex lg:items-start lg:gap-0">
        <div className="col-span-3 lg:w-[465px]">
          <h3 className={H3_FOOT}>{t("JOIN THE SLOW LIST:")}</h3>
          <p className="mt-4 text-[16px] uppercase leading-[26px]"><strong className="font-extrabold">{t("TAKE 10% OFF")}</strong> {t("YOUR FIRST ORDER WHEN YOU SIGN UP FOR SLOW MAIL.")}</p>
          <form className="mt-5 flex h-12 items-center rounded-[24px] bg-accent pl-4 pr-2" onSubmit={(e: { preventDefault(): void }) => e.preventDefault()}>
            <input type="email" placeholder={t("Email")} className="h-full flex-1 bg-transparent text-[16px] text-cream placeholder:text-cream/80 outline-none" />
            <button type="button" aria-label={t("Subscribe")} className="flex size-8 items-center justify-center"><ChevronRight size={20} /></button>
          </form>
          <p className="mt-4 text-[13px]">{t("By signing up you agree to our")} <a href="#" className="underline">{t("Terms")}</a> {t("&")} <a href="#" className="underline">{t("Privacy Policy.")}</a></p>
        </div>
        <div className="col-span-3 lg:ml-[97px] lg:w-[343px]">
          <h3 className={H3_FOOT}>{t("ABOUT")}</h3>
          <p className="mt-4 text-[16px] font-bold uppercase leading-[26px]">{t("REST ROOTED IN SCENT, SOUND & SLOWNESS.")}</p>
          <a href="#" className="mt-4 inline-block border-b-2 border-cream text-[16px] font-bold uppercase">{t("Learn more")}</a>
        </div>
        <div className="col-span-3 lg:ml-auto lg:w-[260px]">
          <h3 className={H3_FOOT}>{t("QUICK LINKS")}</h3>
          <ul className="mt-4 flex flex-col gap-3 text-[16px] uppercase">
            {QUICK_LINKS.map((n) => (
              <li key={n}><a href="#" className="transition-colors duration-150 hover:text-accent">{t(n)}</a></li>
            ))}
          </ul>
        </div>
      </Reveal>
      <Reveal className="mx-auto mt-[90px] max-w-[1340px] max-lg:mt-[48px]">
        <ul className="inline-flex items-center gap-[20px]">
          {SOCIAL.map(([label, Icon]) => (
            <li key={label}><a href="#" aria-label={label} className="transition-colors duration-150 hover:text-accent"><Icon size={20} /></a></li>
          ))}
        </ul>
        <p className="mt-[30px] text-[16px] uppercase">{t("© 2026 Noon Ritual.")}</p>
      </Reveal>
    </footer>
  );
}

// ---------- App ----------
export default function App() {
  return (
    <LangProvider>
      <main className="relative min-h-screen bg-background text-ink font-sans">
        <Announcement />
        <Header />
        <Hero />
        <RedMarquee />
        <Tabs />
        <Products />
        <div className="h-[100px] bg-ink max-lg:h-[132px]" />
        <RedBand text="THIS IS DOWNTIME, TURNED ALL THE WAY UP." className="font-display text-[60px] leading-[60px] tracking-[-0.04em] max-lg:text-[48px] max-lg:leading-[57px]" />
        <Pause />
        <Reviews />
        <RedBand text="FEATURED IN" className="font-display text-[60px] leading-[72px] tracking-[-0.04em] max-lg:text-[48px] max-lg:leading-[34px]" />
        <Press />
        <Accolades />
        <Story />
        <StripeBand />
        <Footer />
      </main>
    </LangProvider>
  );
}
