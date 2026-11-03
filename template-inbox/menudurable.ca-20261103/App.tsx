/* index.css
@import "tailwindcss";
@theme inline {
  --font-sans: "Plus Jakarta Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-background: #fee4d1;
  --color-foreground: #231f20;
  --color-coral: #ff4d3c;
  --color-orange: #ff9f50;
  --color-salmon: #ef8187;
  --color-lilac: #c392ff;
  --color-violet: #956fde;
  --color-periwinkle: #7292f7;
  --color-sky: #40b5e0;
  --color-aqua: #77d7db;
  --color-mint: #44d19d;
  --color-yellow: #feda3c;
  --color-amber: #ffc120;
  --color-muted: #8c8688;
}
html, body { overflow-x: clip; }
html { background: #fee4d1; color: #231f20; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .display { line-height: 1.3; }

Google Fonts: https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700&family=Noto+Sans+SC:wght@400;500;700&display=swap

.wedge { position: relative; overflow: hidden; isolation: isolate; }
.wedge::before { content: ""; position: absolute; inset: 0; background: #ff4d3c; clip-path: polygon(0 0, 0 0, 0 100%); transition: clip-path 0.35s cubic-bezier(0.645, 0.045, 0.355, 1); z-index: -1; }
.wedge:hover::before { clip-path: polygon(0 0, 130% 0, 0 100%); }
.tile { position: relative; overflow: hidden; }
.tile-wipe { position: absolute; inset: -10% -20%; background: rgba(255,255,255,0.18); transform: translateX(-110%) skewX(-12deg); transition: transform 0.5s cubic-bezier(0.645, 0.045, 0.355, 1); pointer-events: none; }
.tile:hover .tile-wipe { transform: translateX(0) skewX(-12deg); }
.tile-mark { position: absolute; left: 40px; top: 36px; width: 64px; height: 64px; opacity: 0; transition: opacity 0.5s cubic-bezier(0.645, 0.045, 0.355, 1); color: rgba(255,255,255,0.55); }
.tile:hover .tile-mark { opacity: 1; }
@keyframes spin { to { transform: rotate(360deg); } }
.spin { animation: spin 10s linear infinite; transform-origin: 50% 50%; }
.shape { position: absolute; mix-blend-mode: multiply; }
.hexagon { clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
.parallelogram { clip-path: polygon(38% 0, 100% 0, 62% 100%, 0 100%); }
.rhombus { clip-path: polygon(22% 0, 100% 15%, 78% 100%, 0 85%); }
.site-header { transition: background-color 0.35s cubic-bezier(0.645, 0.045, 0.355, 1), height 0.35s cubic-bezier(0.645, 0.045, 0.355, 1); }
.site-header.is-scrolled { background-color: #ffc120; height: 74px; }
.site-header .logo-mark { transition: width 0.35s cubic-bezier(0.645, 0.045, 0.355, 1), height 0.35s cubic-bezier(0.645, 0.045, 0.355, 1); }
.site-header.is-scrolled .logo-mark { width: 60px; height: 60px; }
.site-header.is-scrolled .wordmark { display: none; }
.site-header .badge { transition: width 0.35s cubic-bezier(0.645, 0.045, 0.355, 1), height 0.35s cubic-bezier(0.645, 0.045, 0.355, 1); }
.site-header.is-scrolled .badge { width: 50px; height: 50px; }
.site-header.is-scrolled .badge-ring { display: none; }
@media (prefers-reduced-motion: reduce) { .spin { animation: none; } .shape { transform: none !important; } }
*/

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowRight, Download, Facebook, Linkedin, Menu, Search, X } from "lucide-react";

// ---------- Language ----------
type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Cook Forward · Field guide to low-waste kitchens": "换个做法 · 低浪费厨房实用指南",
  "Field guide": "低浪费厨房",
  "to low-waste": "实用指南",
  "kitchens": "分章手册",
  "Home": "首页",
  "Chapters": "章节",
  "FAQ": "常见问题",
  "Resources": "资源",
  "About": "关于",
  "Search": "搜索",
  "Language": "语言",
  "Get the guide • Get the guide •": "下载指南 • 下载指南 •",
  "Download the guide": "下载指南",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Cook Forward": "换个做法",
  "A chapter-by-chapter path to low-waste meals": "一章一步，减少每一餐的浪费",
  "Every tray served in a campus dining hall shapes student health, the kitchen budget and the footprint of the whole community. This guide turns that into small, doable steps.": "食堂里端出的每一份餐，都关系到学生的健康、厨房的预算和整个社区的环境足迹。这本指南把这些大问题拆成一步步做得到的小改变。",
  "Campus kitchens across the country prepare close to two million meals a day, and surveys of dining halls find that roughly a third of what is cooked never reaches a plate.": "全国的校园厨房每天要准备近两百万份餐食，而对各地食堂的调查发现，做出来的食物大约有三分之一从未上过餐盘。",
  "What this guide does": "这本指南做什么",
  "Give kitchen teams practical tools to plan low-waste menus, cut the climate cost of every meal and keep local growers in the loop.": "给厨房团队一套实用工具：规划低浪费菜单，降低每一餐的气候成本，并把本地种植者纳入供应。",
  "Who it is for": "写给谁看",
  "Dining managers, campus dietitians and food educators who want to rethink their menu one course at a time.": "食堂经理、校园营养师和食育老师——想一道菜一道菜地重新审视菜单的人。",
  "How to read this guide": "怎么使用这本指南",
  "Each chapter stands on its own. Start with the course you serve most, try one change, measure it, and come back for the next.": "每一章都可以单独阅读。从你最常供应的那道菜开始，试一个改变，量一量效果，再回来看下一章。",
  "Open chapter one": "打开第一章",
  "Start": "从小",
  "small": "做起",
  "Introduction": "导言",
  "Grains": "谷物",
  "Produce": "果蔬",
  "Proteins": "蛋白质",
  "Dairy and alternatives": "乳制品与替代品",
  "Beverages": "饮品",
  "Snacks and desserts": "零食与甜点",
  "Sauces, seasonings and oils": "酱料、调味与油脂",
  "Waste and composting": "厨余与堆肥",
  "an initiative led by": "发起单位",
  "Better food on campus": "让校园吃得更好",
  "Get the latest updates about the guide": "订阅指南的最新动态",
  "Subscribe to updates": "订阅更新",
  "Contacts": "联系我们",
  "Prefer a printed copy?": "想要纸质版？",
  "Email us!": "给我们写邮件！",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};
function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; }
  });
  const setLang = (l: Lang) => { setLangState(l); try { localStorage.setItem("lang", l); } catch {} };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Cook Forward · Field guide to low-waste kitchens"] : "Cook Forward · Field guide to low-waste kitchens";
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}
function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const cls = (on: boolean) => `h-9 border-b-2 text-[16px] font-medium text-foreground transition-colors duration-300 ${on ? "border-foreground" : "border-transparent"}`;
  return (
    <div role="group" aria-label={t("Language")} className="flex items-center gap-4">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} className={cls(lang === "en")} onClick={() => setLang("en")}>EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} className={cls(lang === "zh")} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

// ---------- Data ----------
const navLinks = ["Chapters", "FAQ", "Resources", "About"];
const chapters: { label: string; bg: string }[] = [
  { label: "Introduction", bg: "bg-coral" },
  { label: "Grains", bg: "bg-orange" },
  { label: "Produce", bg: "bg-salmon" },
  { label: "Proteins", bg: "bg-lilac" },
  { label: "Dairy and alternatives", bg: "bg-violet" },
  { label: "Beverages", bg: "bg-periwinkle" },
  { label: "Snacks and desserts", bg: "bg-sky" },
  { label: "Sauces, seasonings and oils", bg: "bg-aqua" },
  { label: "Waste and composting", bg: "bg-mint" },
  { label: "Download the guide", bg: "bg-yellow" },
];
// Hero shapes: positioned inside a 1440 × 420 stage. base = resting angle, factor = parallax, rot = tilt degrees at the viewport edge.
const heroShapes = [
  { cls: "left-[8px] top-[150px] h-[60px] w-[935px] bg-mint", base: -7, factor: 0.008, rot: 2 },
  { cls: "left-0 top-[315px] h-[140px] w-[445px] bg-yellow", base: 0, factor: 0.005, rot: 0 },
  { cls: "left-[380px] top-[105px] size-[310px] rounded-full bg-orange", base: 0, factor: 0.012, rot: 0 },
  { cls: "left-[640px] top-[70px] h-[330px] w-[330px] bg-coral", base: 32, factor: 0.008, rot: 4 },
  { cls: "hexagon left-[698px] top-[210px] h-[215px] w-[235px] bg-periwinkle", base: 0, factor: 0.012, rot: 0 },
  { cls: "parallelogram left-[955px] top-[205px] h-[215px] w-[450px] bg-mint", base: 0, factor: 0.005, rot: 0 },
  { cls: "left-[1010px] top-[0px] h-[205px] w-[425px] rounded-full bg-lilac", base: 0, factor: 0.008, rot: 3 },
];
// Seesaw shapes: positioned inside the 1100 × 500 stage of the stat block.
const seesawShapes = [
  { cls: "rhombus left-[15px] top-[70px] h-[105px] w-[120px] bg-periwinkle", base: 0, factor: 0.012, rot: 15 },
  { cls: "left-0 top-[180px] h-[62px] w-[1085px] bg-mint", base: -3, factor: 0.005, rot: 1 },
  { cls: "hexagon left-[455px] top-[240px] h-[150px] w-[150px] bg-orange", base: 0, factor: 0.005, rot: 0 },
  { cls: "left-[780px] top-[15px] h-[185px] w-[90px] bg-coral", base: 45, factor: -0.0024, rot: 6 },
  { cls: "left-[880px] top-[70px] size-[130px] rounded-full bg-yellow", base: 0, factor: 0.012, rot: 0 },
  { cls: "left-[950px] top-[0px] h-[205px] w-[125px] rounded-full bg-lilac", base: 15, factor: 0.0063, rot: 10 },
];

const EASE = [0.645, 0.045, 0.355, 1] as const;
const reveal = {
  initial: { opacity: 0, y: 100 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: EASE },
};

// ---------- Shared pieces ----------
function Mark({ className, strokeWidth = 3 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg className={className} viewBox="0 0 88 88" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="44" cy="44" r="41" /><path d="M44 8v72" /><path d="M44 27a17 17 0 1 0 17 17" /><path d="M53 38l8 6 7-9" />
    </svg>
  );
}
function Ring({ id, className }: { id: string; className?: string }) {
  const t = useT();
  return (
    <svg className={className} viewBox="0 0 143 143" aria-hidden="true">
      <defs><path id={id} d="M71.5 14a57.5 57.5 0 1 1 0 115a57.5 57.5 0 1 1 0-115" /></defs>
      <text fill="currentColor" fontSize="11.5" fontWeight="700" letterSpacing="2.2"><textPath href={`#${id}`}>{t("Get the guide • Get the guide •")}</textPath></text>
    </svg>
  );
}
function Shape({ cls, base, factor, rot, max, delay, enter }: { cls: string; base: number; factor: number; rot: number; max: number; delay?: number; enter?: boolean }) {
  const style = { rotate: `${base}deg` };
  if (enter) {
    return (
      <motion.div className={`shape ${cls}`} style={style} data-factor={factor} data-rot={rot} data-base={base} data-max={max}
        variants={{ hidden: { opacity: 0, y: 100 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay } } }} />
    );
  }
  return <div className={`shape ${cls}`} style={style} data-factor={factor} data-rot={rot} data-base={base} data-max={max} />;
}

// ---------- Sections ----------
function Header() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 flex h-[167px] items-center justify-between px-[55px] max-md:h-[88px] max-md:px-6 ${scrolled ? "is-scrolled" : ""}`}>
      <div className="flex items-center gap-[18px]">
        <a href="#" className="flex items-center gap-[18px]" aria-label={t("Home")}>
          <Mark className="logo-mark size-[87px] text-foreground max-md:size-[60px]" />
          <span className="wordmark flex flex-col text-[13px] font-bold uppercase leading-[1.1] tracking-[0.6px]">
            <span>{t("Field guide")}</span><span>{t("to low-waste")}</span><span>{t("kitchens")}</span>
          </span>
        </a>
      </div>
      <nav aria-label="Primary" className="hidden items-center gap-[64px] md:flex">
        {navLinks.map((l, i) => (
          <a key={l} href={i === 0 ? "#chapters" : "#"} className="text-[18px] font-medium tracking-[0.5px] text-foreground">
            {i === 0 && (
              <svg className="mr-3 inline-block h-5 w-9 align-middle" viewBox="0 0 36 20" aria-hidden="true">
                <rect x="5" y="1" width="26" height="5" fill="#c392ff" transform="skewX(-14)" /><rect x="4" y="7.5" width="26" height="5" fill="#44d19d" transform="skewX(-14)" /><rect x="6" y="14" width="26" height="5" fill="#ff9f50" transform="skewX(-14)" />
              </svg>
            )}
            {t(l)}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-8">
        <button type="button" className="hidden text-[16px] font-medium text-foreground md:inline-flex" aria-label={t("Search")}><Search size={20} strokeWidth={2.5} /></button>
        <LangSwitch />
        <a href="#" className="badge relative hidden size-[143px] items-center justify-center rounded-full bg-foreground text-white md:flex" aria-label={t("Download the guide")}>
          <Ring id="ring-nav" className="badge-ring spin absolute inset-0" />
          <Download size={36} strokeWidth={2} />
        </a>
        <button type="button" className={`relative z-50 inline-flex md:hidden ${open ? "text-white" : "text-foreground"}`} aria-label={open ? t("Close menu") : t("Open menu")} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-40 flex flex-col items-start justify-center gap-8 bg-foreground px-8 text-[36px] font-medium text-white">
          {[...navLinks, "Download the guide"].map((l, i) => (
            <a key={l} href={i === 0 ? "#chapters" : "#"} onClick={() => setOpen(false)}>{t(l)}</a>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
  const t = useT();
  return (
    <section className="relative h-[900px] overflow-hidden md:h-[62.5vw] max-md:h-[844px]">
      <motion.div initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}
        className="relative z-10 mx-auto flex w-full flex-col items-center px-6 pt-[335px] text-center md:pt-[23.26vw] max-md:pt-[300px]">
        <h1 className="display text-[10.2vw] font-bold leading-none tracking-[1.88px] text-white max-md:text-[48px]">{t("Cook Forward")}</h1>
        <h2 className="mt-5 text-[36px] font-medium leading-[1.45] tracking-[1.38px] text-foreground md:text-[2.5vw] max-md:text-[24px]">{t("A chapter-by-chapter path to low-waste meals")}</h2>
      </motion.div>
      <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
        className="absolute bottom-0 left-1/2 h-[420px] w-[1440px] origin-bottom -translate-x-1/2 md:[scale:calc(100vw/1440px)] max-md:scale-[0.6]" aria-hidden="true">
        {heroShapes.map((s) => <Shape key={s.cls} {...s} max={12} enter />)}
      </motion.div>
    </section>
  );
}

function Statement() {
  const t = useT();
  return (
    <section className="relative overflow-hidden bg-coral">
      <motion.div {...reveal} className="mx-auto w-full max-w-[1100px] px-6 pt-[240px] pb-[212px] lg:px-0 max-md:py-24">
        <p className="max-w-[1180px] text-[52px] font-medium leading-[1.25] text-foreground max-md:text-[30px]">
          {t("Every tray served in a campus dining hall shapes student health, the kitchen budget and the footprint of the whole community. This guide turns that into small, doable steps.")}
        </p>
        <Mark className="mt-24 ml-auto block size-[145px] text-foreground max-md:mt-10 max-md:size-[72px]" strokeWidth={2} />
      </motion.div>
    </section>
  );
}

function Stat() {
  const t = useT();
  return (
    <section className="relative overflow-hidden bg-background">
      <motion.div {...reveal} className="relative mx-auto w-full max-w-[1100px] px-6 pt-[140px] pb-[60px] lg:px-0 max-md:pt-20 max-md:pb-12">
        <p className="max-w-[720px] text-[30px] font-medium leading-[1.33] tracking-[1.15px] text-foreground max-md:text-[22px]">
          {t("Campus kitchens across the country prepare close to two million meals a day, and surveys of dining halls find that roughly a third of what is cooked never reaches a plate.")}
        </p>
        <div className="relative mt-[60px] h-[500px] w-full max-md:mt-6 max-md:h-[260px] max-md:origin-top-left max-md:scale-[0.5]" aria-hidden="true">
          {seesawShapes.map((s) => <Shape key={s.cls} {...s} max={40} />)}
        </div>
      </motion.div>
    </section>
  );
}

function Mission() {
  const t = useT();
  return (
    <section className="flex w-full max-md:flex-col">
      <div className="w-1/2 bg-periwinkle max-md:w-full">
        <motion.div {...reveal} className="px-[120px] pt-[130px] pb-[150px] max-md:px-6 max-md:py-20">
          <h2 className="text-[18px] font-medium uppercase tracking-[1.4px] text-foreground">{t("What this guide does")}</h2>
          <p className="mt-[170px] max-w-[480px] text-[30px] font-medium leading-[1.33] tracking-[1.15px] text-foreground max-md:mt-16 max-md:text-[22px]">
            {t("Give kitchen teams practical tools to plan low-waste menus, cut the climate cost of every meal and keep local growers in the loop.")}
          </p>
        </motion.div>
      </div>
      <div className="w-1/2 bg-orange max-md:w-full">
        <motion.div {...reveal} className="px-[120px] pt-[130px] pb-[150px] max-md:px-6 max-md:py-20">
          <h2 className="text-[18px] font-medium uppercase tracking-[1.4px] text-foreground">{t("Who it is for")}</h2>
          <p className="mt-[220px] max-w-[480px] text-[30px] font-medium leading-[1.33] tracking-[1.15px] text-foreground max-md:mt-16 max-md:text-[22px]">
            {t("Dining managers, campus dietitians and food educators who want to rethink their menu one course at a time.")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function HowTo() {
  const t = useT();
  return (
    <section className="relative overflow-hidden bg-mint">
      <motion.div {...reveal} className="relative mx-auto w-full max-w-[1100px] px-6 pt-[288px] pb-[160px] lg:px-0 max-md:py-24">
        <h2 className="text-[18px] font-medium uppercase tracking-[1.4px] text-foreground">{t("How to read this guide")}</h2>
        <p className="mt-[100px] max-w-[680px] text-[30px] font-medium leading-[1.33] tracking-[1.15px] text-foreground max-md:mt-12 max-md:text-[22px]">
          {t("Each chapter stands on its own. Start with the course you serve most, try one change, measure it, and come back for the next.")}
        </p>
        <a href="#chapters" className="wedge mt-16 inline-flex h-[60px] items-center gap-4 bg-yellow px-5 text-[16px] font-medium text-foreground">
          <span>{t("Open chapter one")}</span><ArrowRight size={22} strokeWidth={2} />
        </a>
        <div className="absolute bottom-[100px] right-[120px] flex items-center gap-4 text-white max-md:hidden">
          <span className="text-[32px] font-medium">{t("Start")}</span>
          <span className="relative block">
            <svg className="h-[245px] w-[125px]" viewBox="0 0 125 245" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M2 2v241" /><path d="M2 2a120.5 120.5 0 0 1 0 241" /><path d="M2 62a60.5 60.5 0 0 1 0 121" />
            </svg>
            <span className="absolute left-[22px] top-1/2 -translate-y-1/2 text-[32px] font-medium">{t("small")}</span>
          </span>
        </div>
      </motion.div>
    </section>
  );
}

function Chapters() {
  const t = useT();
  return (
    <motion.ul {...reveal} id="chapters" aria-label={t("Chapters")} className="flex w-full flex-wrap max-md:flex-col">
      {chapters.map((c) => (
        <li key={c.label} className="w-1/5 max-md:w-full">
          <a href="#" className={`tile flex h-[398px] items-end p-10 max-md:h-24 max-md:flex-row max-md:items-center max-md:justify-between max-md:px-6 max-md:py-0 ${c.bg}`}>
            <span className="tile-wipe" />
            <Mark className="tile-mark max-md:hidden" strokeWidth={1.5} />
            <span className="relative flex-1 text-[26px] font-medium leading-[1.4] text-foreground max-md:text-[22px]">{t(c.label)}</span>
            <ArrowRight className="hidden max-md:block" size={28} strokeWidth={2} />
          </a>
        </li>
      ))}
    </motion.ul>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="bg-foreground text-white">
      <motion.div {...reveal} className="mx-auto flex w-full max-w-[1200px] px-6 pt-[110px] pb-[82px] lg:px-0 max-md:flex-col max-md:pt-16 max-md:pb-12">
        <div className="w-1/2 max-md:w-full">
          <div className="flex items-center gap-[70px] max-md:flex-col max-md:items-start max-md:gap-8">
            <div className="flex items-center">
              <Mark className="size-[60px] shrink-0" strokeWidth={2} />
              <span className="ml-4 inline-block w-[90px] text-[16px] font-medium leading-[1.3]">{t("an initiative led by")}</span>
            </div>
            <div className="flex items-center gap-4">
              <svg className="size-14 shrink-0" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="28" cy="28" r="26" /><circle cx="28" cy="28" r="17" /><circle cx="28" cy="28" r="8" /></svg>
              <span className="flex flex-col"><span className="text-[16px] font-bold uppercase tracking-[1px]">Acre Lab</span><span className="text-[13px] font-normal">{t("Better food on campus")}</span></span>
            </div>
          </div>
          <div className="grid grid-cols-[1fr_1fr] gap-8 max-md:grid-cols-1">
            <div>
              <h2 className="mt-[110px] max-w-[360px] text-[26px] font-medium leading-[1.4] max-md:mt-12">{t("Get the latest updates about the guide")}</h2>
              <a href="#" className="wedge mt-9 inline-flex h-[57px] items-center gap-5 bg-amber px-[34px] text-[16px] font-medium text-foreground">
                <span>{t("Subscribe to updates")}</span><ArrowRight size={26} strokeWidth={1.75} />
              </a>
            </div>
            <div>
              <h2 className="mt-[110px] text-[26px] font-medium leading-[1.4] max-md:mt-10">{t("Contacts")}</h2>
              <div className="mt-16 flex items-center max-md:mt-6 max-md:flex-col max-md:items-start">
                <a href="#" className="block text-[13px] underline underline-offset-4">hello@cookforward.example</a>
                <span className="ml-16 inline-flex gap-10 max-md:ml-0 max-md:mt-6">
                  <a href="#" aria-label="Facebook"><Facebook size={22} /></a>
                  <a href="#" aria-label="LinkedIn"><Linkedin size={22} /></a>
                </span>
              </div>
            </div>
          </div>
          <span className="mt-12 block text-[13px] tracking-[0.16px] text-muted max-md:mt-10">© 2026 – Cook Forward</span>
        </div>
        <div className="w-1/2 pl-[100px] max-md:mt-16 max-md:w-full max-md:pl-0">
          <p className="display max-w-[320px] text-[52px] font-medium leading-[1.25] text-white max-md:text-[36px]">{t("Download the guide")}</p>
          <div className="mt-[70px] flex items-center gap-6 max-md:mt-10 max-md:flex-col max-md:items-start">
            <a href="#" className="relative flex size-[143px] shrink-0 items-center justify-center rounded-full bg-yellow text-foreground" aria-label={t("Download the guide")}>
              <Ring id="ring-footer" className="spin absolute inset-0" />
              <Download size={36} strokeWidth={2} />
            </a>
            <span className="flex flex-col gap-1">
              <a href="#" className="block text-[13px] underline underline-offset-4">{t("Prefer a printed copy?")}</a>
              <a href="#" className="block text-[13px] underline underline-offset-4">{t("Email us!")}</a>
            </span>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}

// ---------- Pointer parallax ----------
function useParallax() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const shapes = Array.from(document.querySelectorAll<HTMLElement>(".shape")).map((el) => ({
      el, f: Number(el.dataset.factor), rot: Number(el.dataset.rot), base: Number(el.dataset.base) || 0, max: Number(el.dataset.max) || 12, x: 0, y: 0, r: 0,
    }));
    let px = window.innerWidth / 2, py = window.innerHeight / 2, raf = 0;
    const onMove = (e: PointerEvent) => { px = e.clientX; py = e.clientY; };
    const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));
    const tick = () => {
      const cx = window.innerWidth / 2, cy = window.innerHeight / 2, rr = (px - cx) / cx;
      for (const s of shapes) {
        s.x += (clamp((px - cx) * s.f, s.max) - s.x) * 0.1;
        s.y += (clamp((py - cy) * s.f, s.max) - s.y) * 0.1;
        s.r += (rr * s.rot - s.r) * 0.1;
        s.el.style.translate = `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`;
        s.el.style.rotate = `${(s.base + s.r).toFixed(2)}deg`;
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);
}

function Page() {
  useParallax();
  return (
    <main className="relative min-h-screen bg-background font-sans text-foreground">
      <Header />
      <Hero />
      <Statement />
      <Stat />
      <Mission />
      <HowTo />
      <Chapters />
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
