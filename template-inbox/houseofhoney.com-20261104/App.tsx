/* index.css
@import url("https://fonts.googleapis.com/css2?family=Rammetto+One&family=Pinyon+Script&family=Libre+Caslon+Text:wght@400&family=Inter:wght@400&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Libre Caslon Text", "Noto Serif SC", serif;
  --font-display: "Rammetto One", "Noto Serif SC", serif;
  --font-script: "Pinyon Script", cursive;
  --color-blush: #edccbe;
  --color-wine: #331917;
  --color-pink: #fc72c4;
  --color-ink: #0e0e0e;
}
html { background: #0e0e0e; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { background: #0e0e0e; color: #331917; font-family: var(--font-sans); }
::selection { background: #fc72c4; color: #331917; }
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }

.chip { display: flex; height: 32px; align-items: center; background: #edccbe; padding: 0 12px; font-size: 15.7px; line-height: 1; color: #331917; border-radius: 0; transition: border-radius 0.4s cubic-bezier(0.65, 0.05, 0.36, 1), background-color 0.4s cubic-bezier(0.65, 0.05, 0.36, 1), color 0.4s cubic-bezier(0.65, 0.05, 0.36, 1); }
.chip:hover { border-radius: 25px; background-color: #fc72c4; color: #331917; }
.chip[aria-pressed="true"] { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px; }

.marquee { display: flex; width: max-content; }
.marquee-track { flex-shrink: 0; animation: marquee var(--dur) linear infinite; }
.marquee-word { display: block; white-space: nowrap; padding-right: 0.3em; font-family: var(--font-script); font-size: 31.6vw; line-height: 1; color: #fc72c4; }
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-100%); } }

.reveal { opacity: 0.001; transform: translateY(16px); transition: opacity 0.9s cubic-bezier(0.65, 0.05, 0.36, 1), transform 0.9s cubic-bezier(0.65, 0.05, 0.36, 1); }
.reveal.in { opacity: 1; transform: none; }
.reveal-fade { opacity: 0.001; transition: opacity 1.2s cubic-bezier(0.65, 0.05, 0.36, 1); }
.reveal-fade.in { opacity: 1; }

.intro { animation: intro-out 1.2s cubic-bezier(0.7, 0, 0.25, 1) 0.4s forwards; pointer-events: none; }
@keyframes intro-out { to { transform: translateY(-100%); } }
.hero-img { animation: hero-in 1.6s cubic-bezier(0.65, 0.05, 0.36, 1) 0.4s both; will-change: transform; }
@keyframes hero-in { from { transform: scale(1.07); } to { transform: scale(1); } }

.wordmark { display: flex; align-items: center; justify-content: space-between; height: 15.76vw; color: #331917; }
.wordmark .big { font-family: var(--font-display); font-size: 9.72vw; line-height: 1; letter-spacing: 0; }
.wordmark .of { font-family: var(--font-script); font-size: 13.2vw; line-height: 1; transform: translateY(-0.04em); }

html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .font-serif { line-height: 1.3; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .reveal, .reveal-fade { opacity: 1; transform: none; }
  .intro { display: none; }
}
*/
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import Lenis from "lenis";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Rooms of Rouge — Interior Design Studio": "Rooms of Rouge — 室内设计工作室",
  "Language": "语言",
  "Rooms of Rouge home": "Rooms of Rouge 首页",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Studio": "工作室",
  "Rooms": "空间",
  "The Ledger": "手记",
  "Dear Rouge": "亲爱的 Rouge",
  "Press Notes": "媒体报道",
  "Book a Visit": "预约到访",
  "Pigment, Fabric": "颜料、织物",
  "& Lived-in Rooms": "与有人味的房间",
  "Composed": "以色彩",
  "with Colour": "谱写空间",
  "Pigment, fabric & lived-in rooms, composed with colour.": "颜料、织物与有人味的房间，以色彩谱写。",
  "A sprig in a glass on a pale blue table": "淡蓝色桌上，玻璃杯里插着一枝绿叶",
  "Rooms of Rouge is a small studio of colourists and makers who build homes that feel warm, worn-in and unmistakably yours": "Rooms of Rouge 是一间由配色师与手艺人组成的小工作室，我们打造温暖、耐住、一眼就认得出是你的家",
  "We collect odd objects and keep a soft spot for the second glance": "我们收集古怪的小物件，也偏爱那些值得多看一眼的细节",
  "A glass vase of white blossoms on a balcony table": "阳台桌上插着白花的玻璃花瓶",
  "A green mug beside a rumpled linen bed": "揉皱的亚麻床边放着一只绿色马克杯",
  "A capsule made with the Linden Loom workshop, bringing handwoven texture to garden rooms and terraces": "与 Linden Loom 织坊合作的限量系列，把手织的肌理带进花园房与露台",
  "Explore the Terrace Edit made with Linden Loom": "探索与 Linden Loom 合作的露台系列",
  "Projects": "项目",
  "Rooms with Memory": "有记忆的房间",
  "The Lantern Barn": "灯笼谷仓",
  "Garden Window Loft": "花园窗阁楼",
  "The Glass Stair": "玻璃楼梯间",
  "The Spiral Atrium": "螺旋中庭",
  "Linen Curtain Cottage": "亚麻窗帘小屋",
  "Long Table Hall": "长桌大厅",
  "Sunlight pouring through the door of a stone barn": "阳光从石砌谷仓的门口倾泻进来",
  "A gridded window opening onto spring trees": "格子窗外是春天的树",
  "A stairwell seen through a narrow window": "从窄窗里望见的楼梯间",
  "White spiral balconies under a glass dome": "玻璃穹顶下的白色螺旋回廊",
  "A sheer curtain and a slatted chair by a window": "窗边的纱帘与一把板条椅",
  "Rows of wooden benches in a sunlit hall": "洒满阳光的大厅里一排排木长椅",
  "View All Rooms": "查看全部空间",
  "A design column, unvarnished": "一个不加修饰的设计专栏",
  "Low sun crossing a vaulted stone corridor": "低斜的阳光穿过拱顶石廊",
  "02 · NOV · 26": "2026 · 11 · 02",
  "How I learned to love a dark, quiet hallway": "我是如何爱上一条幽暗安静的走廊的",
  "Read more": "阅读全文",
  "All Letters": "全部来信",
  "A pour-over coffee bar with glass carafes": "摆着玻璃壶的手冲咖啡台",
  "An iron-and-glass hall roof above a carved kiosk": "铁架玻璃大厅顶棚下的雕花小亭",
  "Commissions open for spring 2027": "2027 年春季项目开放预约",
  "We would love to hear about your rooms": "很想听听你家房间的故事",
  "Careers": "加入我们",
  "88 Alder Lane,": "阿尔德巷 88 号，",
  "Hollis Bay, CA 90471": "加州霍利斯湾 90471",
  "14 Quarry Row,": "采石巷 14 号，",
  "Westmere, NY 12093": "纽约州韦斯特米尔 12093",
  "© Rooms of Rouge 2026 · All rights reserved": "© Rooms of Rouge 2026 · 版权所有",
  "Privacy Policy": "隐私政策",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

const NAV = ["Studio", "Rooms", "The Ledger", "Dear Rouge", "Press Notes"];

const IMG = {
  hero: { src: "https://picsum.photos/id/305/1920/1400", alt: "A glass vase of white blossoms on a balcony table" },
  collabBg: { src: "https://picsum.photos/id/1068/1920/990", alt: "A sprig in a glass on a pale blue table" },
  collabThumb: { src: "https://picsum.photos/id/691/224/280", alt: "A green mug beside a rumpled linen bed" },
  journal: { src: "https://picsum.photos/id/546/1920/1200", alt: "Low sun crossing a vaulted stone corridor" },
  visitBg: { src: "https://picsum.photos/id/1060/1920/990", alt: "A pour-over coffee bar with glass carafes" },
  visitThumb: { src: "https://picsum.photos/id/616/224/280", alt: "An iron-and-glass hall roof above a carved kiosk" },
};

const PROJECTS = [
  { name: "The Lantern Barn", coords: "43.7696° N, 11.2558° E", src: "https://picsum.photos/id/775/960/1200", alt: "Sunlight pouring through the door of a stone barn" },
  { name: "Garden Window Loft", coords: "52.3676° N, 4.9041° E", src: "https://picsum.photos/id/208/960/1200", alt: "A gridded window opening onto spring trees" },
  { name: "The Glass Stair", coords: "36.4618° N, 25.3753° E", src: "https://picsum.photos/id/954/960/1200", alt: "A stairwell seen through a narrow window" },
  { name: "The Spiral Atrium", coords: "34.0522° N, 118.2437° W", src: "https://picsum.photos/id/949/960/1200", alt: "White spiral balconies under a glass dome" },
  { name: "Linen Curtain Cottage", coords: "57.4778° N, 4.2247° W", src: "https://picsum.photos/id/311/960/1200", alt: "A sheer curtain and a slatted chair by a window" },
  { name: "Long Table Hall", coords: "48.8566° N, 2.3522° E", src: "https://picsum.photos/id/153/960/1200", alt: "Rows of wooden benches in a sunlit hall" },
];

const FOOTER_LINKS = [
  ["Studio", "Rooms", "The Ledger"],
  ["Dear Rouge", "Press Notes", "Book a Visit"],
];

const delay = (s: number): CSSProperties => ({ transitionDelay: `${s}s` });

function Monogram({ width = 40, height = 20, fill = "currentColor" }: { width?: number; height?: number; fill?: string }) {
  return (
    <svg viewBox="0 0 40 20" width={width} height={height} fill={fill} aria-hidden="true" className="block">
      <path d="M0 20V8a8 8 0 0 1 16 0v12z" />
      <path fillRule="evenodd" d="M30 0a10 10 0 1 1 0 20a10 10 0 0 1 0-20zm0 6a4 4 0 1 0 0 8a4 4 0 0 0 0-8z" />
    </svg>
  );
}

// lucide-react no longer ships brand icons, so the camera glyph is inlined
function InstagramGlyph() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function ArrowChip({ up = false, light = false, className = "" }: { up?: boolean; light?: boolean; className?: string }) {
  const Icon = up ? ArrowUpRight : ArrowRight;
  return (
    <span className={`flex size-6 items-center justify-center ${light ? "bg-blush text-wine" : "bg-wine/20"} ${className}`}>
      <Icon size={14} />
    </span>
  );
}

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="flex">
      <button type="button" data-lang="en" className="chip" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
        EN
      </button>
      <button type="button" data-lang="zh" className="chip" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>
        中文
      </button>
    </div>
  );
}

function Marquee({ word, dur }: { word: string; dur: string }) {
  return (
    <div className="marquee" style={{ "--dur": dur } as CSSProperties}>
      <div className="marquee-track">
        <span className="marquee-word">{word}</span>
      </div>
      <div className="marquee-track">
        <span className="marquee-word">{word}</span>
      </div>
    </div>
  );
}

function Intro() {
  return (
    <div aria-hidden="true" className="intro fixed inset-0 z-[60] flex items-center justify-center bg-wine">
      <Monogram width={80} height={40} fill="#edccbe" />
    </div>
  );
}

function Header() {
  const t = useT();
  return (
    <header className="fixed inset-x-0 top-0 z-20 h-0 lg:top-2">
      <div className="absolute inset-x-0 lg:inset-x-2">
        <div className="hidden h-8 items-center justify-between lg:flex">
          <div className="flex h-8 items-center">
            <a href="#" aria-label="Rooms of Rouge" className="flex h-8 w-[54px] items-center justify-center rounded-full bg-blush text-wine">
              <Monogram />
            </a>
            <nav className="flex h-full">
              {NAV.map((l) => (
                <a key={l} href="#" className="chip">
                  {t(l)}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex h-8 items-center gap-2">
            <LangSwitch />
            <a href="#" className="chip gap-3 pr-1">
              {t("Book a Visit")} <ArrowChip />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

function MenuPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useT();
  return (
    <div id="menu" className={`fixed inset-0 z-50 flex-col bg-blush px-2 pt-2 text-wine ${open ? "flex" : "hidden"}`}>
      <div className="flex items-start justify-between">
        <Monogram width={80} height={40} />
        <button type="button" aria-label={t("Close menu")} onClick={onClose} className="flex size-10 items-center justify-center">
          <X size={22} />
        </button>
      </div>
      <nav className="mt-12 flex flex-col gap-3">
        {NAV.map((l) => (
          <a key={l} href="#" className="font-serif text-[40px] uppercase leading-none tracking-[-0.02em]">
            {t(l)}
          </a>
        ))}
      </nav>
      <a href="#" className="chip mt-10 w-fit gap-3 pr-1">
        {t("Book a Visit")} <ArrowChip />
      </a>
    </div>
  );
}

function Wordmark({ onMenu }: { onMenu: () => void }) {
  const t = useT();
  return (
    <section className="bg-blush px-2 pb-4 pt-2 text-wine lg:pb-4 lg:pt-[72px]">
      <div className="relative mb-6 lg:hidden">
        <Monogram width={80} height={40} />
        <div className="absolute right-0 top-0 flex items-center gap-1">
          <LangSwitch />
          <button type="button" aria-label={t("Open menu")} onClick={onMenu} className="flex size-10 items-center justify-center">
            <Menu size={22} />
          </button>
        </div>
      </div>
      <a href="#" aria-label={t("Rooms of Rouge home")} className="wordmark">
        <span className="big">ROOMS</span>
        <span className="of">of</span>
        <span className="big">ROUGE</span>
      </a>
      <div className="hidden items-start justify-between gap-20 lg:flex">
        <p className="font-serif text-[31px] uppercase leading-none tracking-[-0.02em]">
          {t("Pigment, Fabric")}
          <br />
          {t("& Lived-in Rooms")}
        </p>
        <p className="text-right font-serif text-[31px] uppercase leading-none tracking-[-0.02em]">
          {t("Composed")}
          <br />
          {t("with Colour")}
        </p>
      </div>
      <p className="mt-6 font-serif text-[24px] uppercase leading-none tracking-[-0.02em] lg:hidden">
        {t("Pigment, fabric & lived-in rooms, composed with colour.")}
      </p>
    </section>
  );
}

function HeroPhoto() {
  const t = useT();
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const onScroll = () => {
      if (ref.current) ref.current.style.translate = `0 ${Math.min(window.scrollY, window.innerHeight) * 0.25}px`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <section className="relative h-[80svh] overflow-hidden bg-ink lg:h-screen">
      <img ref={ref} className="hero-img absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover" src={IMG.hero.src} alt={t(IMG.hero.alt)} />
    </section>
  );
}

function Statement() {
  const t = useT();
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-wine px-6 py-[102px] text-center text-blush">
      <div className="relative z-10">
        <p className="reveal text-[14px] uppercase leading-[1.3] lg:text-[17.7px]">{t("Studio")}</p>
        <h2 className="reveal mx-auto mt-6 max-w-[1054px] font-serif text-[24px] uppercase leading-none tracking-[-0.02em] lg:text-[45px]" style={delay(0.1)}>
          {t("Rooms of Rouge is a small studio of colourists and makers who build homes that feel warm, worn-in and unmistakably yours")}
        </h2>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2">
        <Marquee word="Rooms of Rouge" dur="112s" />
      </div>
      <div className="reveal-fade relative z-10 max-w-[1054px] font-serif text-[16px] uppercase leading-[1.3] tracking-[-0.02em] lg:text-[21.5px]">
        {t("We collect odd objects and keep a soft spot for the second glance")}
      </div>
    </section>
  );
}

function FloatingCard({ bg, thumb, lead, title, link, up, cols }: { bg: { src: string; alt: string }; thumb: { src: string; alt: string }; lead: string; title: string; link: string; up?: boolean; cols: "collab" | "visit" }) {
  const t = useT();
  const collab = cols === "collab";
  return (
    <section
      className={
        collab
          ? "relative grid grid-cols-1 gap-4 overflow-hidden px-2 py-[64px] lg:grid-cols-12 lg:py-[102px]"
          : "relative grid grid-cols-2 gap-4 overflow-hidden px-2 py-[80px] lg:grid-cols-12 lg:py-[102px]"
      }
    >
      <img className="absolute inset-0 size-full object-cover" src={bg.src} alt={t(bg.alt)} loading="lazy" />
      <div className={`relative flex flex-col bg-blush p-4 text-wine lg:col-span-10 lg:col-start-2 lg:h-[378px] ${collab ? "" : "col-span-2"}`}>
        <div className="flex items-start justify-between gap-6">
          <p className={`reveal text-[14px] uppercase leading-[1.3] lg:text-[17.7px] ${collab ? "max-w-[1000px]" : ""}`}>{t(lead)}</p>
          <img className="h-[140px] w-[112px] shrink-0 object-cover" src={thumb.src} alt={t(thumb.alt)} loading="lazy" />
        </div>
        <h2
          className={`reveal mt-10 font-serif text-[24px] uppercase leading-none tracking-[-0.02em] lg:mt-auto lg:text-[45px] ${collab ? "" : "max-w-[640px]"}`}
          style={delay(0.1)}
        >
          {t(title)}
        </h2>
        <a href="#" className="mt-[29px] flex items-center justify-between border-t border-wine pt-[10px] text-[16px] lg:text-[19.7px]">
          {t(link)}
          <ArrowChip up={up} />
        </a>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, word, dur, top, py }: { eyebrow: string; title: string; word: string; dur: string; top: string; py: string }) {
  const t = useT();
  return (
    <section className={`relative overflow-hidden px-4 text-center ${py}`}>
      <div className="relative z-10">
        <p className="reveal text-[14px] uppercase leading-[1.3] lg:text-[17.7px]">{t(eyebrow)}</p>
        <h2 className="reveal mt-6 font-serif text-[40px] uppercase leading-none tracking-[-0.02em] lg:text-[61px]" style={delay(0.1)}>
          {t(title)}
        </h2>
      </div>
      <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 ${top}`}>
        <Marquee word={word} dur={dur} />
      </div>
    </section>
  );
}

function Projects() {
  const t = useT();
  return (
    <div className="flow-root bg-blush text-wine">
      <SectionTitle eyebrow="Projects" title="Rooms with Memory" word="Rooms with memory" dur="122s" top="top-[52%]" py="py-[165px] lg:py-[264px]" />
      <div className="grid grid-cols-1 gap-x-2 gap-y-[62px] px-2 lg:grid-cols-3 lg:gap-y-[96px]">
        {PROJECTS.map((p) => (
          <a key={p.name} href="#" className="block">
            <div className="aspect-[4/5] overflow-hidden bg-ink">
              <img className="size-full object-cover" src={p.src} alt={t(p.alt)} loading="lazy" />
            </div>
            <h3 className="mt-[18px] text-[16px] uppercase leading-[1.3] lg:text-[17.7px]">{t(p.name)}</h3>
            <p className="mt-2 text-[12px] leading-[1.3] text-wine/60 lg:text-[15.7px]">{p.coords}</p>
          </a>
        ))}
      </div>
      <a href="#" className="mx-2 mb-[56px] mt-[132px] flex items-center justify-between border-t border-wine pb-1 pt-[10px] text-[16px] text-wine lg:text-[17.7px]">
        {t("View All Rooms")}
        <ArrowChip />
      </a>
    </div>
  );
}

function Journal() {
  const t = useT();
  return (
    <div className="bg-wine text-blush">
      <SectionTitle eyebrow="A design column, unvarnished" title="Dear Rouge" word="Dear Rouge" dur="90s" top="top-[38%]" py="py-[168px] lg:py-[264px]" />
      <section className="px-2 pb-[102px]">
        <a href="#" className="relative block h-[380px] overflow-hidden bg-ink lg:h-[901px]">
          <img className="absolute inset-0 size-full object-cover" src={IMG.journal.src} alt={t(IMG.journal.alt)} loading="lazy" />
          <div className="absolute inset-0 bg-wine/50" />
          <div className="relative flex h-full flex-col justify-between px-6 pb-6 pt-6">
            <div className="border-t border-blush/30 pt-6">
              <div className="flex gap-6 text-[14px] text-blush/70 lg:text-[17.7px]">
                <p>N°012</p>
                <p>{t("02 · NOV · 26")}</p>
              </div>
            </div>
            <div className="lg:pl-[72px]">
              <h3 className="reveal font-serif text-[24px] uppercase leading-none tracking-[-0.02em] lg:text-[45px]">{t("How I learned to love a dark, quiet hallway")}</h3>
              <p className="mt-3 text-[14px] text-blush/70 lg:text-[17.7px]">{t("Read more")}</p>
            </div>
          </div>
        </a>
        <a href="#" className="mx-2 mt-[72px] grid grid-cols-2 gap-6 border-t border-blush pt-[10px] text-[16px] lg:mt-[102px] lg:text-[19.7px]">
          <span>{t("All Letters")}</span>
          <ArrowChip light className="justify-self-end" />
        </a>
      </section>
    </div>
  );
}

function FadeItem({ i, children, className = "inline-flex items-center gap-2" }: { i: number; children: ReactNode; className?: string }) {
  return (
    <span className={`reveal-fade ${className}`} style={delay(i * 0.04)}>
      {children}
    </span>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="bg-wine px-2 pb-3 pt-2 text-blush">
      <div>
        <svg viewBox="0 0 1424 702" className="block h-auto w-full" fill="#edccbe" aria-hidden="true">
          <path d="M0 702V269a269 269 0 0 1 538 0v433z" />
          <path fillRule="evenodd" d="M1074.5 1.5a349.5 349.5 0 1 1 0 699a349.5 349.5 0 0 1 0-699zm0 199.5a150 150 0 1 0 0 300a150 150 0 0 0 0-300z" />
        </svg>
        <div className="mt-9 grid grid-cols-2 gap-x-4 text-[16px] leading-[1.6] lg:text-[19.7px]">
          <div className="grid grid-cols-1 gap-x-4 gap-y-6 lg:grid-cols-2 lg:gap-y-0">
            {FOOTER_LINKS.map((col, c) => (
              <div key={c}>
                {col.map((l, i) => (
                  <a key={l} href="#" className="block text-blush/60">
                    <FadeItem i={c * 3 + i}>{t(l)}</FadeItem>
                  </a>
                ))}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-x-4 gap-y-6 lg:grid-cols-2 lg:gap-y-0">
            <div>
              <p className="flex items-center gap-2">
                <FadeItem i={6}>
                  <InstagramGlyph /> Instagram
                </FadeItem>
              </p>
              <a href="#" className="block text-blush/60">
                <FadeItem i={7}>@roomsofrouge</FadeItem>
              </a>
            </div>
            <div>
              <p>
                <FadeItem i={8}>{t("Careers")}</FadeItem>
              </p>
              <a href="#" className="block text-blush/60">
                <FadeItem i={9} className="inline-block max-w-full break-all">
                  studio@roomsofrouge.com
                </FadeItem>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-blush/30 pt-6 text-[16px] leading-[1.6] lg:grid-cols-4 lg:text-[17.7px]">
        <div className="reveal-fade">
          <p>
            {t("88 Alder Lane,")}
            <br />
            {t("Hollis Bay, CA 90471")}
          </p>
          <a href="#" className="text-blush/60">(310) 555-0142</a>
        </div>
        <div className="reveal-fade" style={delay(0.1)}>
          <p>
            {t("14 Quarry Row,")}
            <br />
            {t("Westmere, NY 12093")}
          </p>
          <a href="#" className="text-blush/60">(518) 555-0187</a>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between text-[12px] uppercase lg:text-[15.5px]">
        <span>{t("© Rooms of Rouge 2026 · All rights reserved")}</span>
        <a href="#" className="chip">
          {t("Privacy Policy")}
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  const reduce = useReducedMotion();
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem("lang") === "zh" ? "zh" : "en";
    } catch {
      return "en";
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* storage blocked */
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const title = "Rooms of Rouge — Interior Design Studio";
    document.title = lang === "zh" ? ZH[title] : title;
  }, [lang]);

  // Lenis smooth scroll (default options)
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis();
    let id = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, [reduce]);

  // Reveal on scroll: add `in` once
  useEffect(() => {
    const els = document.querySelectorAll(".reveal, .reveal-fade");
    if (reduce) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [reduce]);

  // Mobile menu: Escape closes, body scroll locked while open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <Intro />
      <Header />
      <MenuPanel open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Wordmark onMenu={() => setMenuOpen(true)} />
        <HeroPhoto />
        <Statement />
        <FloatingCard
          cols="collab"
          bg={IMG.collabBg}
          thumb={IMG.collabThumb}
          lead="A capsule made with the Linden Loom workshop, bringing handwoven texture to garden rooms and terraces"
          title="Explore the Terrace Edit made with Linden Loom"
          link="Linden Loom"
          up
        />
        <Projects />
        <Journal />
        <FloatingCard
          cols="visit"
          bg={IMG.visitBg}
          thumb={IMG.visitThumb}
          lead="Commissions open for spring 2027"
          title="We would love to hear about your rooms"
          link="Book a Visit"
        />
      </main>
      <Footer />
    </LangContext.Provider>
  );
}
