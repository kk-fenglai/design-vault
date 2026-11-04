/* index.css
@import url("https://fonts.googleapis.com/css2?family=Barlow:wght@400;700;900&family=Spectral:ital,wght@0,200;1,200&family=Noto+Sans+SC:wght@400;700;900&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Barlow", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Spectral", "Noto Sans SC", ui-serif, Georgia, serif;
  --color-page: #180b51;
  --color-ink: #0f0e0d;
  --color-night: #08031f;
  --color-bar: #100f14;
  --color-signal: #ef2521;
  --color-coral: #f2545b;
  --color-cream: #fef6df;
}
html, body { overflow-x: clip; }
html { background: #180b51; color: #ffffff; -webkit-font-smoothing: antialiased; }
body { background: #180b51; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .display { line-height: 1.3; }
.vertical { writing-mode: vertical-rl; }

.grain { position: relative; isolation: isolate; }
.grain::after { content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none; opacity: .5; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 2.2 -0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }

.glow { position: absolute; pointer-events: none; filter: blur(40px); }
.glow-red { background: radial-gradient(closest-side, #ff0a0a 0%, rgba(228, 9, 7, .75) 45%, rgba(228, 9, 7, 0) 100%); }
.glow-coral { background: radial-gradient(closest-side, #ff8a93 0%, #f2545b 40%, rgba(242, 84, 91, 0) 100%); }
.glow-violet { background: radial-gradient(closest-side, #5b1fd1 0%, rgba(58, 0, 144, .8) 50%, rgba(58, 0, 144, 0) 100%); }
.drift { animation: drift 18s ease-in-out infinite alternate; }
@keyframes drift { from { transform: translate(0, 0) scale(1); } to { transform: translate(40px, -30px) scale(1.12); } }

.btn-sweep { position: relative; isolation: isolate; overflow: hidden; }
.btn-sweep::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #ffffff; transform: scaleX(0); transform-origin: left center; transition: transform .5s cubic-bezier(0.19, 1, 0.22, 1); }
.btn-sweep:hover::before, .btn-sweep:focus-visible::before { transform: scaleX(1); }

.float-a { animation: float-a 7s ease-in-out infinite alternate; }
.float-b { animation: float-b 9s ease-in-out infinite alternate; }
.float-c { animation: float-c 11s ease-in-out infinite alternate; }
@keyframes float-a { to { transform: translate(6px, -10px); } }
@keyframes float-b { to { transform: translate(-8px, 6px); } }
@keyframes float-c { to { transform: translate(5px, 8px); } }
.spin-120 { animation: spin 120s linear infinite; }
.spin-90 { animation: spin 90s linear infinite; }
.spin-24 { animation: spin 24s linear infinite; transform-origin: 100px 100px; }
@keyframes spin { to { transform: rotate(360deg); } }
.wink { animation: wink 4s ease-in-out infinite; }
@keyframes wink { 0%, 45% { opacity: 1; } 55%, 90% { opacity: .2; } 100% { opacity: 1; } }
.blob-morph { background: radial-gradient(60% 60% at 50% 45%, #3a0090 0%, #3a0090 55%, rgba(58, 0, 144, 0) 100%); border-radius: 46% 54% 52% 48% / 55% 45% 55% 45%; animation: morph 14s ease-in-out infinite alternate; }
@keyframes morph { to { border-radius: 58% 42% 44% 56% / 46% 58% 42% 54%; transform: translate(20px, 14px); } }
.lang-btn[aria-pressed="true"] { background: #ffffff; color: #08031f; }
@media (prefers-reduced-motion: reduce) {
  .drift, .float-a, .float-b, .float-c, .spin-120, .spin-90, .spin-24, .wink, .blob-morph { animation: none !important; }
}
*/

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";
import { Menu, Play, Plus, RefreshCw, Smartphone, Ticket, X } from "lucide-react";

/* ---------------- dot fields ---------------- */

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
type Dot = { x: number; y: number; r: number; g: number };
const GLYPHS: Record<string, string[]> = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  W: ["10001", "10001", "10101", "10101", "10101", "10101", "01010"],
  ".": ["00", "00", "00", "00", "00", "11", "11"],
};
// Wordmark: 1240×800 box, cell 24px, origin (236, 208); "AFTER" at col 0 row 0, ".NOW" at col 12 row 9.
function wordmarkDots() {
  const r = rng(20261104), cell = 24, ox = 236, oy = 208;
  const letters: Dot[] = [];
  for (const line of [{ text: "AFTER", col: 0, row: 0 }, { text: ".NOW", col: 12, row: 9 }]) {
    let col = line.col;
    for (const ch of line.text) {
      const g = GLYPHS[ch];
      g.forEach((bits, gy) =>
        [...bits].forEach((b, gx) => {
          if (b !== "1") return;
          letters.push({
            x: ox + (col + gx + 0.5) * cell + (r() - 0.5) * cell * 0.3,
            y: oy + (line.row + gy + 0.5) * cell + (r() - 0.5) * cell * 0.3,
            r: cell * (0.34 + r() * 0.2),
            g: 0,
          });
        }),
      );
      col += g[0].length + 1;
    }
  }
  const halo: Dot[] = [];
  for (let i = 0; i < 140; i++) {
    const a = r() * Math.PI * 2, k = 1 + r() * 0.3;
    halo.push({ x: 620 + Math.cos(a) * 440 * k, y: 400 + Math.sin(a) * 300 * k, r: 6 + r() * 9, g: i % 3 });
  }
  return { letters, halo };
}
function sphereDots() {
  const r = rng(7), out: Dot[] = [];
  for (let i = 0; i < 170; i++) {
    const a = r() * Math.PI * 2, d = 290 * Math.sqrt(r());
    out.push({ x: 500 + Math.cos(a) * d, y: 393 + Math.sin(a) * d * 0.95, r: 8 + r() * 9, g: i % 3 });
  }
  return out;
}
function ringDots() {
  const r = rng(11), out: Dot[] = [];
  for (let i = 0; i < 70; i++) {
    const a = (i / 70) * Math.PI * 2 + (r() - 0.5) * 0.15, rr = 140 + (r() - 0.5) * 40;
    out.push({ x: 315 + Math.cos(a) * rr, y: 187 + Math.sin(a) * rr * 0.9, r: 9 + r() * 8, g: i % 3 });
  }
  return out;
}
const WORDMARK = wordmarkDots();
const SPHERE = sphereDots();
const RING = ringDots();
const r1 = (n: number) => Math.round(n * 10) / 10;

function Circles({ dots }: { dots: Dot[] }) {
  return (
    <>
      {dots.map((d, i) => (
        <circle key={i} cx={r1(d.x)} cy={r1(d.y)} r={r1(d.r)} fill="#ffffff" />
      ))}
    </>
  );
}
function FloatGroups({ dots }: { dots: Dot[] }) {
  return (
    <>
      {["float-a", "float-b", "float-c"].map((cls, g) => (
        <g key={cls} className={cls}>
          <Circles dots={dots.filter((d) => d.g === g)} />
        </g>
      ))}
    </>
  );
}

/* ---------------- language ---------------- */

const ZH: Record<string, string> = {
  "Afternow — festival of digital and sustainable innovation": "Afternow：数字与可持续创新节",
  "My agenda": "我的日程",
  "10 years!": "十周年！",
  "Afternow On Tour": "Afternow 巡回站",
  "Afternow Fringe": "Afternow 外围场",
  "Journal": "日志",
  "Contact": "联系我们",
  "Programme": "节目单",
  "Getting here": "交通指南",
  "About": "关于我们",
  "Menu": "菜单",
  "Close menu": "关闭菜单",
  "Tickets": "门票",
  "Language": "语言",
  "Festival links": "节展链接",
  "Main navigation": "主导航",
  "Primary": "主导航",
  "Mobile navigation": "移动端导航",
  "Afternow home": "Afternow 首页",
  "18 — 19 Sept 2027 · The Foundry Hall · Calder Bay": "2027 年 9 月 18—19 日 · 铸造厅 · Calder Bay",
  "10 YEARS · 10 YEARS · 10 YEARS ·": "十周年 · 十周年 · 十周年 · 十周年 ·",
  "The festival of digital and sustainable innovation": "数字与可持续创新的年度节展",
  "Thank you all!": "谢谢每一位！",
  "A full house for Afternow 2026!": "Afternow 2026 场场爆满！",
  "A huge thank-you to every visitor, exhibitor and partner who made this tenth edition a success. See you very soon to keep exploring the future of digital and sustainable innovation, here and on tour!":
    "感谢每一位观众、参展方和合作伙伴，让第十届圆满落幕。我们很快再见，继续一起探索数字与可持续创新的未来——在这里，也在巡回路上！",
  "All our news": "全部动态",
  "Festival crowd under white stage lights": "白色舞台灯光下的节展人群",
  "Watch the 2026 recap": "观看 2026 回顾片",
  "See you at Afternow On Tour 2027.": "2027 年，巡回站见。",
  "Free and open to all, Afternow is the festival of digital and sustainable innovation. Convinced that the ecological transition is the next horizon for technology, Afternow gives a voice to every innovator working for the common good.":
    "Afternow 免费向所有人开放，是一场关于数字与可持续创新的节展。我们相信生态转型是技术的下一个地平线，因此把舞台交给每一位为公共利益而创新的人。",
  "Since 2019, Afternow has travelled to meet the cities that innovate with Afternow On Tour.": "自 2019 年起，Afternow 通过巡回站走进那些正在创新的城市。",
  "Next stop: Port Ellery!": "下一站：Port Ellery！",
  "Join the third Afternow On Tour in Port Ellery on 9 & 10 October 2027. Meet the founders and makers rethinking their cities, and imagine with them the future of inclusive, sustainable neighbourhoods.":
    "2027 年 10 月 9—10 日，第三届 Afternow 巡回站落地 Port Ellery。来见见那些重新思考城市的创业者与创作者，和他们一起想象包容、可持续的街区未来。",
  "Discover Afternow On Tour": "了解 Afternow 巡回站",
  "Themes": "主题",
  "Sustainable cities": "可持续城市",
  "Open cultures": "开放文化",
  "Tech care": "科技关怀",
  "Learning societies": "学习型社会",
  "Full programme": "完整节目单",
  "Shuffle the programme": "换一批节目",
  "Close-up of a woven wool blanket in pink and teal": "粉色与青色羊毛织毯的特写",
  "Woven Signals": "织物信号",
  "Please touch! Woven Signals explores new ways of telling stories through contemporary textile. Discover Threads 2026, a series of relics found during a…":
    "请上手触摸！「织物信号」探索用当代织物讲故事的新方式。来看看《丝线 2026》——一组在一次……中发现的遗物",
  "> Find out more": "> 了解更多",
  "Portrait of a woman with curly hair": "卷发女性的肖像",
  "Researcher, architect and delegate to the regional council for education, she founded the Open Ground Award in 2014, which each year rewards five…":
    "研究者、建筑师、地区教育委员会代表。她在 2014 年创立了「开放地面奖」，每年表彰五个……",
  "> See her talk": "> 观看她的演讲",
  "The Idea Crossroads": "创意十字路口",
  "Afternow gives you the floor — take it! This year Afternow puts civic action at the heart of its programme. Find The Idea Crossroads in the demo gallery, to…":
    "Afternow 把话筒交给你，请接住！今年我们把公民行动放在节目的核心。在演示长廊找到「创意十字路口」，一起……",
  "News": "动态",
  "All news": "全部新闻",
  "Office tower windows lit at night": "夜里亮着灯的办公楼窗户",
  "Afternow: the 2026 impact report in one page": "Afternow：一页看懂 2026 影响力报告",
  "> Read": "> 阅读",
  "Rail yard at sunset": "日落时分的铁路编组站",
  "The regional rail network goes zero-waste": "地区铁路网迈向零废弃",
  "Live from the festival": "节展现场直击",
  "The latest": "最新",
  "Afternow news": "Afternow 资讯",
  "Sign up to the Afternow newsletter so you don't miss a thing about the 2027 edition.": "订阅 Afternow 通讯，2027 届的消息一条不落。",
  "Email address": "邮箱地址",
  "My email address…": "我的邮箱地址……",
  "Sign me up": "订阅",
  "Afternow is organised by Northwind Lab with the essential support of the Calder Bay Region, the City of Calder Bay and the National Design Trust":
    "Afternow 由 Northwind Lab 主办，Calder Bay 大区、Calder Bay 市政府与国家设计信托基金会鼎力支持",
  "All our partners": "全部合作伙伴",
  "Get the app": "下载 App",
  "Android app": "安卓 App",
  "iOS app": "iOS App",
  "Footer": "页脚",
  "Press": "媒体中心",
  "Archives": "往届回顾",
  "Newsletter": "订阅通讯",
  "Our partners": "合作伙伴",
  "Privacy policy": "隐私政策",
  "Legal notice": "法律声明",
};

type Lang = "en" | "zh";
type T = (s: string) => string;
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}
function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
    } catch {}
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? "Afternow：数字与可持续创新节" : "Afternow — Digital & Sustainable Innovation Festival";
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}
function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className={`flex border-2 border-white ${className}`}>
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className="lang-btn h-[24px] px-[7px] text-[13px] font-bold uppercase leading-none"
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

/* ---------------- data ---------------- */

const FESTIVAL_LINKS = ["10 years!", "Afternow On Tour", "Afternow Fringe", "Journal", "Contact"];
const MAIN_LINKS = ["Programme", "Getting here", "About"];
const THEMES = ["Sustainable cities", "Open cultures", "Tech care", "Learning societies"];
type Card = { id: string; img?: string; alt?: string; title: string; text: string; link: string };
const CARDS: Card[] = [
  {
    id: "prog-1",
    img: "https://picsum.photos/id/758/630/374",
    alt: "Close-up of a woven wool blanket in pink and teal",
    title: "Woven Signals",
    text: "Please touch! Woven Signals explores new ways of telling stories through contemporary textile. Discover Threads 2026, a series of relics found during a…",
    link: "> Find out more",
  },
  {
    id: "prog-2",
    img: "https://picsum.photos/id/1027/630/374",
    alt: "Portrait of a woman with curly hair",
    title: "Mara Lindqvist",
    text: "Researcher, architect and delegate to the regional council for education, she founded the Open Ground Award in 2014, which each year rewards five…",
    link: "> See her talk",
  },
  {
    id: "prog-3",
    title: "The Idea Crossroads",
    text: "Afternow gives you the floor — take it! This year Afternow puts civic action at the heart of its programme. Find The Idea Crossroads in the demo gallery, to…",
    link: "> Find out more",
  },
];
const NEWS = [
  { img: "https://picsum.photos/id/1078/620/368", alt: "Office tower windows lit at night", date: "25.07.2026", title: "Afternow: the 2026 impact report in one page" },
  { img: "https://picsum.photos/id/1026/620/368", alt: "Rail yard at sunset", date: "04.07.2026", title: "The regional rail network goes zero-waste" },
];
// Brand icons drawn inline (current lucide-react no longer ships them).
const SOCIALS = [
  {
    label: "YouTube",
    icon: (
      <>
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </>
    ),
  },
  { label: "Twitter", icon: <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /> },
  { label: "Facebook", icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /> },
  {
    label: "Instagram",
    icon: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </>
    ),
  },
];
const FOOTER_LINKS = ["Press", "Archives", "Newsletter", "Our partners", "Privacy policy", "Legal notice"];
const LINES = [
  "M210 0 C 260 80, 300 140, 340 200",
  "M0 140 C 60 150, 90 190, 100 200",
  "M650 860 C 700 1150, 640 1400, 720 1650",
  "M930 860 C 920 1100, 960 1350, 1000 1650",
  "M1250 860 C 1270 1050, 1350 1200, 1440 1280",
  "M380 1350 C 430 1450, 460 1520, 480 1600",
  "M1340 2120 L 1440 2060",
  "M1340 2200 L 1440 2150",
  "M0 5880 C 120 5860, 200 5900, 280 5960",
  "M0 6010 C 180 5980, 260 6080, 330 6360",
  "M710 6380 C 690 6560, 760 6700, 900 6720 C 1100 6740, 1300 6680, 1410 6570",
  "M970 6380 C 960 6560, 1000 6650, 1060 6670 C 1200 6680, 1330 6630, 1420 6530",
  "M0 6460 C 120 6560, 300 6700, 500 6820",
];

const BTN =
  "btn-sweep inline-flex h-12 items-center border-2 border-white px-[36px] text-[12px] font-bold uppercase transition-colors duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] hover:text-night lg:text-[14px]";
const fadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.3, ease: "linear" as const },
};
const cardReveal = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-80px" },
  transition: { opacity: { duration: 0.2, ease: "linear" as const }, default: { duration: 1.6, ease: "easeInOut" as const } },
};

function PlusCircle() {
  return (
    <span className="flex size-[21px] items-center justify-center rounded-full bg-white text-signal">
      <Plus size={13} strokeWidth={3} />
    </span>
  );
}

/* ---------------- header / nav ---------------- */

function Header({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  const t = useT();
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-14 bg-page lg:absolute lg:z-[5] lg:h-[428px] lg:bg-transparent">
      <h1 className="sr-only">{t("Afternow — festival of digital and sustainable innovation")}</h1>
      <div className="relative flex h-14 items-center justify-between lg:hidden">
        <button type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={onOpen} className="ml-[20px] flex size-11 items-center justify-center text-white">
          <span className="sr-only">{t("Menu")}</span>
          <Menu size={30} strokeWidth={1.5} />
        </button>
        <div className="grain relative flex h-14 w-[58%] items-center justify-end gap-[12px] overflow-hidden bg-ink pr-[12px]">
          <div className="glow glow-coral -left-[40px] -top-[60px] h-[160px] w-[200px]" />
          <div className="glow glow-violet left-[90px] top-[10px] h-[120px] w-[160px]" />
          <div className="relative z-[2] flex items-center gap-[12px]">
            <a href="#agenda" aria-label={t("My agenda")}>
              <PlusCircle />
            </a>
            <a href="#tickets" className="flex items-center gap-[6px] text-[12px] font-black uppercase">
              <Ticket size={16} />
              {t("Tickets")}
            </a>
            <LangSwitch />
          </div>
        </div>
      </div>
      <div className="grain pointer-events-none absolute inset-y-0 left-[calc(50%+112px)] right-0 hidden overflow-hidden bg-ink lg:block">
        <div className="glow glow-coral drift -left-[80px] -top-[140px] h-[360px] w-[520px]" />
        <div className="glow glow-red drift left-[180px] top-[140px] h-[340px] w-[460px]" />
        <div className="glow glow-violet left-[60px] top-[260px] h-[260px] w-[360px]" />
      </div>
      <div className="relative z-[2] hidden h-[60px] items-center justify-end lg:flex lg:px-[max(30px,calc(50%-620px))]">
        <a href="#agenda" className="mr-[35px] flex items-center gap-[5px] text-[12px] font-black uppercase">
          <PlusCircle />
          {t("My agenda")}
        </a>
        <nav aria-label={t("Festival links")} className="flex items-center gap-x-[14px]">
          {FESTIVAL_LINKS.map((l) => (
            <a key={l} href="#" className="text-[12px] font-black uppercase">
              {t(l)}
            </a>
          ))}
        </nav>
        <LangSwitch className="ml-[24px]" />
      </div>
      <div className="vertical absolute right-[max(30px,calc(50%-670px))] top-[279px] z-[2] hidden whitespace-nowrap text-[16px] font-black uppercase leading-none lg:block">
        {t("18 — 19 Sept 2027 · The Foundry Hall · Calder Bay")}
      </div>
    </header>
  );
}

function ScrollNav() {
  const t = useT();
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav
      aria-label={t("Main navigation")}
      className={`fixed inset-x-0 top-0 z-40 hidden h-20 bg-bar transition-transform duration-500 ease-[cubic-bezier(0.755,0.05,0.855,0.06)] lg:block ${shown ? "translate-y-0" : "-translate-y-full"}`}
    >
      <div className="grain pointer-events-none absolute inset-y-0 left-0 w-[calc(50%-120px)] overflow-hidden">
        <div className="glow glow-coral left-[40%] -top-[60px] h-[200px] w-[340px]" />
        <div className="glow glow-violet left-[10%] top-[20px] h-[140px] w-[300px]" />
      </div>
      <div className="relative z-[2] flex h-20 items-center lg:px-[max(30px,calc(50%-620px))]">
        <a href="#top" aria-label={t("Afternow home")} className="mr-[60px] block text-[22px] font-black uppercase leading-[0.95]">
          <span className="block">After</span>
          <span className="block pl-[46px]">.now</span>
        </a>
        <div className="flex gap-x-[29px] text-[12px] font-black uppercase">
          {MAIN_LINKS.map((l) => (
            <a key={l} href="#programme">
              {t(l)}
            </a>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-[24px]">
          <a href="#agenda" className="flex items-center gap-[5px] text-[12px] font-black uppercase">
            <PlusCircle />
            {t("My agenda")}
          </a>
          <LangSwitch />
        </div>
      </div>
    </nav>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const t = useT();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <motion.div
      id="mobile-menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: "linear" }}
      className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-night px-[25px] pb-[40px] pt-[6px] lg:hidden"
    >
      <button type="button" onClick={onClose} className="flex size-11 items-center justify-start">
        <span className="sr-only">{t("Close menu")}</span>
        <X size={30} strokeWidth={1.5} />
      </button>
      <nav aria-label={t("Mobile navigation")} className="mt-[32px] flex flex-col gap-[18px] text-[24px] font-black uppercase leading-[1.05]">
        {[...MAIN_LINKS, ...FESTIVAL_LINKS].map((l) => (
          <a key={l} href="#programme" onClick={onClose}>
            {t(l)}
          </a>
        ))}
      </nav>
      <a href="#agenda" onClick={onClose} className="mt-[40px] flex items-center gap-[8px] text-[12px] font-black uppercase">
        <PlusCircle />
        {t("My agenda")}
      </a>
    </motion.div>
  );
}

/* ---------------- sections ---------------- */

function Hero() {
  const t = useT();
  return (
    <div className="relative z-10 mx-[25px] mt-[53px] h-[440px] lg:mx-auto lg:mt-[60px] lg:h-[800px] lg:max-w-[1240px]">
      <div className="grain absolute inset-0 overflow-hidden bg-black">
        <div className="glow glow-red drift left-[-12%] top-[40%] h-[75%] w-[50%]" />
        <div className="glow glow-red left-[30%] top-[-15%] h-[70%] w-[50%]" />
        <div className="glow glow-violet drift left-[60%] top-[25%] h-[80%] w-[45%]" />
        <div className="glow glow-coral left-[84%] top-[15%] h-[55%] w-[28%]" />
        <div className="glow glow-violet left-[38%] top-[78%] h-[40%] w-[30%]" />
      </div>
      <nav aria-label={t("Primary")} className="absolute left-[20px] top-[20px] z-20 hidden gap-x-[14px] lg:flex">
        {MAIN_LINKS.map((l) => (
          <a key={l} href="#programme" className="px-[10px] py-[3px] text-[16px] font-black uppercase">
            {t(l)}
          </a>
        ))}
      </nav>
      <svg viewBox="0 0 1240 800" className="absolute inset-0 z-10 h-full w-full" role="img" aria-label="Afternow">
        <g className="spin-120" style={{ transformOrigin: "620px 400px" }}>
          <FloatGroups dots={WORDMARK.halo} />
        </g>
        <g>
          <Circles dots={WORDMARK.letters} />
        </g>
      </svg>
      <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute -bottom-[50px] -right-[6px] z-20 size-[110px] lg:-bottom-[110px] lg:right-[75px] lg:size-[200px]">
        <defs>
          <path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <g className="spin-24">
          <text fill="#ffffff" fontSize="25" fontWeight="900" fontFamily="Barlow, 'Noto Sans SC', sans-serif">
            <textPath href="#ring" textLength="470" lengthAdjust="spacing">
              {t("10 YEARS · 10 YEARS · 10 YEARS ·")}
            </textPath>
          </text>
        </g>
        <text x="100" y="128" textAnchor="middle" fill="#fef6df" fontSize="84" fontWeight="900" fontStyle="italic" fontFamily="Barlow, sans-serif">
          10
        </text>
      </svg>
    </div>
  );
}

function Intro() {
  const t = useT();

  return (
    <div className="relative lg:h-[688px]">
      <div className="grain absolute left-0 top-[-660px] hidden h-[1148px] w-[calc(50%-240px)] overflow-hidden bg-ink lg:block">
        <div className="glow glow-red -left-[120px] top-[60px] h-[520px] w-[300px]" />
        <div className="glow glow-violet -left-[40px] top-[700px] h-[380px] w-[380px]" />
        <div className="glow glow-coral -left-[160px] top-[600px] h-[420px] w-[420px]" />
      </div>
      <div className="relative mx-auto flex max-w-[1240px] flex-col px-[30px] pb-[60px] pt-[80px] lg:flex-row lg:px-0 lg:pb-0 lg:pt-[65px]">
        <div className="relative lg:w-[470px] lg:shrink-0">
          <div className="grain absolute -left-[30px] -right-[30px] -top-[100px] bottom-[-30px] overflow-hidden bg-ink lg:hidden">
            <div className="glow glow-coral -left-[60px] top-[40px] h-[220px] w-[260px]" />
            <div className="glow glow-violet left-[120px] top-[120px] h-[200px] w-[260px]" />
          </div>
          <h2 className="display relative z-[2] text-[16px] font-black uppercase leading-[1.172] lg:w-[280px] lg:text-[36px]">
            {t("The festival of digital and sustainable innovation")}
          </h2>
          <div className="relative z-[2] mt-[28px] flex w-fit gap-[16px] lg:mt-[195px]">
            {SOCIALS.map(({ label, icon }) => (
              <a key={label} href="#" aria-label={label}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {icon}
                </svg>
              </a>
            ))}
          </div>
        </div>
        <div className="relative mt-[60px] lg:mt-0 lg:w-[620px]">
          <h3 className="text-[16px] font-black uppercase leading-[1.055] lg:text-[24px]">{t("Thank you all!")}</h3>
          <p className="mt-[10px] font-serif text-[18px] font-extralight leading-[1] lg:text-[26px] lg:leading-[0.8]">{t("A full house for Afternow 2026!")}</p>
          <p className="mt-[30px] text-[14px] leading-[1.523] lg:mt-[49px] lg:text-[16px]">
            {t(
              "A huge thank-you to every visitor, exhibitor and partner who made this tenth edition a success. See you very soon to keep exploring the future of digital and sustainable innovation, here and on tour!",
            )}
          </p>
          <a href="#news" className={`${BTN} mt-[30px] lg:mt-[49px]`}>
            {t("All our news")}
          </a>
        </div>
      </div>
    </div>
  );
}

function Recap() {
  const t = useT();
  return (
    <div className="relative mx-[25px] h-[219px] bg-black lg:mx-auto lg:h-[698px] lg:max-w-[1240px]">
      <motion.img {...fadeIn} src="https://picsum.photos/id/158/1240/698" alt={t("Festival crowd under white stage lights")} className="absolute inset-0 h-full w-full object-cover" />
      <motion.a
        {...fadeIn}
        href="#recap"
        className="absolute left-1/2 top-1/2 flex size-[64px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white lg:size-[134px]"
      >
        <span className="sr-only">{t("Watch the 2026 recap")}</span>
        <Play strokeWidth={1.25} className="ml-[5px] size-6 lg:size-11" />
      </motion.a>
    </div>
  );
}

function OnTour() {
  const t = useT();
  return (
    <div className="relative bg-night lg:h-[843px]">
      <div className="absolute left-0 top-0 hidden h-[751px] w-[calc(50%-249px)] bg-page lg:block" />
      <div className="grain absolute inset-y-0 left-[calc(50%-249px)] right-0 hidden overflow-hidden bg-ink lg:block">
        <div className="glow glow-red -left-[60px] -top-[120px] h-[520px] w-[640px]" />
        <div className="glow glow-red left-[120px] top-[200px] h-[300px] w-[360px]" />
        <div className="glow glow-violet left-[520px] top-[520px] h-[420px] w-[520px]" />
        <div className="glow glow-coral left-[640px] top-[640px] h-[300px] w-[360px]" />
        <div className="glow glow-violet -left-[80px] top-[640px] h-[260px] w-[420px]" />
      </div>
      <div className="grain absolute inset-0 overflow-hidden bg-ink lg:hidden">
        <div className="glow glow-red -left-[80px] top-[40px] h-[320px] w-[360px]" />
        <div className="glow glow-violet left-[160px] top-[520px] h-[320px] w-[320px]" />
      </div>
      <div className="relative z-[2] mx-auto flex max-w-[1110px] flex-col gap-[30px] px-[30px] py-[60px] lg:h-full lg:flex-row lg:gap-[75px] lg:py-0 lg:pt-[170px]">
        <h2 className="display text-[24px] font-black uppercase leading-none lg:w-[450px] lg:shrink-0 lg:text-[67px]">{t("See you at Afternow On Tour 2027.")}</h2>
        <div className="text-[14px] leading-[1.523] lg:w-[350px] lg:text-[16px]">
          <p>
            {t(
              "Free and open to all, Afternow is the festival of digital and sustainable innovation. Convinced that the ecological transition is the next horizon for technology, Afternow gives a voice to every innovator working for the common good.",
            )}
          </p>
          <p className="mt-[25px]">{t("Since 2019, Afternow has travelled to meet the cities that innovate with Afternow On Tour.")}</p>
          <p className="mt-[25px] font-bold">{t("Next stop: Port Ellery!")}</p>
          <p className="mt-[25px]">
            {t(
              "Join the third Afternow On Tour in Port Ellery on 9 & 10 October 2027. Meet the founders and makers rethinking their cities, and imagine with them the future of inclusive, sustainable neighbourhoods.",
            )}
          </p>
          <a href="#tour" className={`${BTN} mt-[40px] lg:mt-[60px]`}>
            {t("Discover Afternow On Tour")}
          </a>
        </div>
      </div>
    </div>
  );
}

function CardMedia({ card, t }: { card: Card; t: T }) {
  if (card.img) return <img src={card.img} alt={t(card.alt ?? "")} className="h-full w-full object-cover" loading="lazy" />;
  return (
    <>
      <div className="glow glow-red -inset-[10%]" />
      <svg viewBox="0 0 630 374" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <FloatGroups dots={RING} />
      </svg>
    </>
  );
}

function ThemesProgramme() {
  const t = useT();
  const [cards, setCards] = useState(CARDS);
  const shuffle = () => setCards((c) => [c[c.length - 1], ...c.slice(0, -1)]);
  return (
    <div className="relative bg-night lg:-mt-[22px]">
      <div className="pointer-events-none absolute left-[calc(50%-444px)] top-0 hidden h-[787px] w-[999px] lg:block">
        <svg viewBox="0 0 999 787" className="h-full w-full" aria-hidden="true">
          <g className="spin-90" style={{ transformOrigin: "500px 393px" }}>
            <FloatGroups dots={SPHERE} />
          </g>
        </svg>
      </div>
      <div className="absolute right-0 top-0 hidden h-[787px] w-[calc(50%-620px)] bg-page lg:block" />
      <div className="grain pointer-events-none absolute bottom-0 left-[calc(50%-249px)] right-0 hidden h-[1422px] overflow-hidden bg-ink lg:block">
        <div className="glow glow-red left-[240px] top-[120px] h-[760px] w-[700px]" />
        <div className="glow glow-red left-[420px] top-[360px] h-[360px] w-[380px]" />
        <div className="glow glow-coral left-[560px] top-[880px] h-[420px] w-[520px]" />
        <div className="glow glow-violet left-[300px] top-[940px] h-[380px] w-[480px]" />
        <div className="glow glow-coral -left-[60px] top-[1220px] h-[260px] w-[420px]" />
      </div>
      <div className="absolute bottom-0 left-0 hidden h-[500px] w-[calc(50%-249px)] bg-white lg:block" />

      <div className="relative px-[30px] pb-[40px] pt-[60px] lg:ml-[max(30px,calc(50%-525px))] lg:h-[787px] lg:w-[420px] lg:px-0 lg:pb-0 lg:pt-0">
        <h2 className="text-[16px] font-black uppercase leading-[1.055] lg:text-[24px]">{t("Themes")}</h2>
        <ul className="mt-[30px] flex flex-col gap-[20px] lg:mt-[164px] lg:gap-[27px]">
          {THEMES.map((th) => (
            <li key={th}>
              <a href="#programme" className="block text-[24px] font-black uppercase leading-[1.15] lg:w-[260px] lg:text-[36px]">
                {t(th)}
              </a>
            </li>
          ))}
        </ul>
        <svg viewBox="0 0 999 787" className="mt-[30px] h-[250px] w-full lg:hidden" aria-hidden="true">
          <FloatGroups dots={SPHERE} />
        </svg>
      </div>

      <div id="programme" className="relative px-[30px] pt-[40px] lg:ml-[max(30px,calc(50%-525px))] lg:flex lg:h-[160px] lg:w-[630px] lg:items-start lg:px-0 lg:pt-[70px]">
        <div className="grain absolute left-[276px] top-0 hidden h-[160px] w-[354px] overflow-hidden bg-coral lg:block">
          <div className="glow glow-violet left-[160px] -top-[40px] h-[240px] w-[300px]" />
          <div className="glow glow-coral -left-[40px] top-[60px] h-[160px] w-[200px]" />
        </div>
        <h2 className="relative z-[2] text-[16px] font-black uppercase leading-[1.055] lg:w-[276px] lg:shrink-0 lg:text-[24px]">{t("Programme")}</h2>
        <a href="#programme" className="relative z-[2] mt-[14px] inline-block text-[12px] font-black uppercase underline underline-offset-2 lg:ml-[104px] lg:mt-[5px]">
          {t("Full programme")}
        </a>
        <button
          type="button"
          aria-label={t("Shuffle the programme")}
          onClick={shuffle}
          className="relative z-[2] ml-auto hidden size-[36px] items-center justify-center border-2 border-white lg:-mt-[6px] lg:flex"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      <div className="relative flex flex-col gap-[10px] px-[30px] pb-[60px] pt-[30px] lg:mx-auto lg:max-w-[1110px] lg:pb-[120px] lg:pt-0">
        {cards.map((card) => (
          <motion.a key={card.id} {...cardReveal} href={`#${card.id}`} className="relative block lg:flex lg:h-[374px] lg:items-start">
            <div className="relative h-[200px] w-full overflow-hidden bg-night lg:h-[374px] lg:w-[630px] lg:shrink-0">
              <CardMedia card={card} t={t} />
            </div>
            <div className="relative bg-ink px-[25px] pb-[30px] pt-[25px] lg:ml-[100px] lg:w-[320px] lg:bg-transparent lg:px-0 lg:pb-0 lg:pt-[35px]">
              <h3 className="text-[16px] font-black uppercase leading-[1.15] lg:text-[36px]">{t(card.title)}</h3>
              <p className="mt-[16px] text-[14px] leading-[1.523] lg:mt-[25px] lg:text-[16px]">{t(card.text)}</p>
              <span className="mt-[24px] inline-block text-[12px] font-black uppercase lg:mt-[42px]">{t(card.link)}</span>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );
}

function News() {
  const t = useT();
  return (
    <div id="news" className="relative z-[1] lg:h-[877px]">
      <div className="absolute inset-x-0 top-0 h-[90px] bg-white lg:h-[292px]" />
      <div className="grain absolute inset-y-0 left-[calc(50%-234px)] right-0 hidden overflow-hidden bg-ink lg:block">
        <div className="glow glow-violet left-[160px] -top-[60px] h-[240px] w-[640px]" />
        <div className="glow glow-coral left-[300px] -top-[80px] h-[260px] w-[420px]" />
        <div className="glow glow-red left-[40px] top-[520px] h-[420px] w-[620px]" />
        <div className="glow glow-violet -left-[60px] top-[760px] h-[220px] w-[380px]" />
        <div className="glow glow-coral -left-[20px] top-[800px] h-[160px] w-[240px]" />
      </div>
      <div className="grain absolute inset-x-0 bottom-0 top-[90px] overflow-hidden bg-ink lg:hidden">
        <div className="glow glow-red -left-[60px] top-[300px] h-[360px] w-[360px]" />
      </div>
      <div className="relative mx-auto block max-w-[1240px] px-[30px] pt-[30px] lg:flex lg:h-[160px] lg:items-baseline lg:px-[100px] lg:pt-[70px]">
        <h2 className="text-[16px] font-black uppercase leading-[1.055] text-night lg:w-[380px] lg:text-[24px]">{t("News")}</h2>
        <a href="#journal" className="mt-[6px] inline-block text-[12px] font-black uppercase text-night underline underline-offset-2 lg:mt-0 lg:text-white">
          {t("All news")}
        </a>
      </div>
      <div className="relative mt-[50px] flow-root lg:mt-0 lg:pl-[max(0px,calc(50%-520px))]">
        {NEWS.map((n) => (
          <article key={n.date} className="relative lg:float-left lg:w-[min(620px,50%)]">
            <motion.div {...cardReveal} className="relative h-[220px] overflow-hidden bg-night lg:h-[368px]">
              <img src={n.img} alt={t(n.alt)} className="h-full w-full object-cover" loading="lazy" />
            </motion.div>
            <motion.div {...fadeIn} className="relative px-[30px] pb-[50px] pt-[30px] lg:h-[349px] lg:px-[90px] lg:pb-0 lg:pt-[42px]">
              <span className="font-serif text-[16px] font-extralight italic leading-[1.5]">{n.date}</span>
              <h3 className="mt-[9px] text-[16px] font-black uppercase leading-[1.25] lg:h-[120px] lg:text-[24px]">{t(n.title)}</h3>
              <a href="#journal" className="mt-[17px] inline-block text-[12px] font-black uppercase underline underline-offset-2">
                {t("> Read")}
              </a>
            </motion.div>
          </article>
        ))}
      </div>
    </div>
  );
}

function NewsletterLabel() {
  const t = useT();
  return (
    <div className="relative z-10 h-[90px] lg:-mb-[100px] lg:h-[131px]">
      <div className="mx-auto h-full max-w-[1110px] px-[30px]">
        <h2 className="wink pt-[50px] text-[16px] font-black uppercase leading-[1.06] lg:w-[220px] lg:pt-[80px] lg:text-[24px]">{t("Live from the festival")}</h2>
      </div>
    </div>
  );
}

function Newsletter() {
  const t = useT();
  const [email, setEmail] = useState("");
  return (
    <div id="newsletter" className="relative pb-[60px] lg:h-[457px] lg:pb-0">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3, ease: "linear" }}
        className="blob-morph grain pointer-events-none absolute left-[calc(50%-675px)] top-[-192px] hidden h-[659px] w-[578px] overflow-hidden lg:block"
      >
        <div className="glow glow-violet left-[170px] top-[150px] h-[280px] w-[285px]" />
      </motion.div>
      <div className="relative z-[2] mx-auto max-w-[1110px] px-[30px]">
        <h3 className="display text-[24px] font-black uppercase leading-[1.17] lg:w-[300px] lg:text-[36px]">
          <span className="block">{t("The latest")}</span>
          <span className="block lg:mt-[58px]">{t("Afternow news")}</span>
        </h3>
        <p className="mt-[20px] text-[14px] leading-[1.523] lg:w-[300px] lg:text-[16px]">
          {t("Sign up to the Afternow newsletter so you don't miss a thing about the 2027 edition.")}
        </p>
        <form
          className="mt-[30px] flex max-w-[500px] lg:mt-[50px]"
          onSubmit={(e) => {
            e.preventDefault();
            setEmail("");
          }}
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label={t("Email address")}
            placeholder={t("My email address…")}
            className="h-14 min-w-0 flex-1 border-2 border-white bg-transparent px-[26px] text-[14px] font-bold text-white placeholder:text-white/70 focus:outline-none lg:w-[350px] lg:flex-none"
          />
          <button
            type="submit"
            className="btn-sweep h-14 w-[100px] shrink-0 border-2 border-l-0 border-white text-[12px] font-bold uppercase transition-colors duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] hover:text-night lg:w-[150px] lg:text-[14px]"
          >
            {t("Sign me up")}
          </button>
        </form>
      </div>
    </div>
  );
}

function Partners() {
  const t = useT();
  return (
    <div className="relative bg-night px-[30px] py-[60px] lg:h-[637px] lg:px-0 lg:py-0">
      <div className="mx-auto max-w-[1110px] lg:px-[30px] lg:pt-[70px]">
        <div className="flex flex-col gap-[24px] border-b border-white pb-[30px] lg:flex-row lg:items-center lg:gap-0 lg:pb-0">
          <div className="lg:w-[286px] lg:shrink-0 lg:border-r lg:border-white lg:py-[25px]">
            <div className="flex h-[72px] w-[205px] items-center justify-center bg-signal text-[26px] font-black lowercase tracking-[-0.02em] lg:ml-[20px]">Northwind Lab</div>
          </div>
          <p className="text-[16px] font-black uppercase leading-[1.04] lg:ml-[72px] lg:w-[680px] lg:text-[24px]">
            {t("Afternow is organised by Northwind Lab with the essential support of the Calder Bay Region, the City of Calder Bay and the National Design Trust")}
          </p>
        </div>
        <div className="mt-[50px] flex flex-col items-start gap-[18px] lg:mt-[70px] lg:flex-row lg:items-center lg:justify-between lg:px-[20px]">
          <span className="text-[26px] font-black text-signal">✶ Calder Region</span>
          <span className="text-[26px] font-bold uppercase tracking-[0.04em]">City of Calder</span>
          <span className="text-[22px] font-black uppercase leading-[0.9]">
            Smart
            <br />
            Weeks
          </span>
          <span className="text-[22px] font-normal uppercase tracking-[0.06em]">National Design Trust</span>
        </div>
        <div className="mt-[30px] flex flex-col items-start gap-[18px] lg:mt-[50px] lg:flex-row lg:items-center lg:justify-center lg:gap-[40px]">
          <span className="text-[20px] font-black">Globex</span>
          <span className="text-[20px] font-bold uppercase tracking-[0.2em] text-coral">Lumen</span>
          <span className="bg-[#ff7900] px-[8px] py-[4px] text-[20px] font-bold text-white">Orbitel</span>
          <span className="text-[20px] font-bold">Wave.tv</span>
          <span className="text-[20px] font-black uppercase">24 Hours</span>
          <span className="border-2 border-white px-[8px] py-[2px] text-[20px] font-bold">Radio Field</span>
        </div>
        <a href="#partners" className="mt-[50px] inline-block text-[12px] font-black uppercase underline underline-offset-2">
          {t("All our partners")}
        </a>
      </div>
    </div>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="bg-signal px-[30px] py-[40px] lg:h-[181px] lg:px-0 lg:py-0">
      <div className="mx-auto flex max-w-[1110px] flex-col gap-[24px] lg:flex-row lg:items-start lg:px-[30px] lg:pt-[45px]">
        <div className="lg:w-[298px] lg:shrink-0">
          <a href="#top" className="block text-[26px] font-black uppercase leading-none">
            Afternow
          </a>
          <div className="mt-[12px] flex items-center gap-[5px]">
            <span className="mr-[4px] text-[12px] font-black uppercase">{t("Get the app")}</span>
            <a href="#" aria-label={t("Android app")} className="flex size-[35px] items-center justify-center border-2 border-white">
              <Play size={14} />
            </a>
            <a href="#" aria-label={t("iOS app")} className="flex size-[35px] items-center justify-center border-2 border-white">
              <Smartphone size={14} />
            </a>
          </div>
        </div>
        <nav aria-label={t("Footer")} className="flex flex-wrap gap-x-[19px] gap-y-[10px] text-[12px] font-black uppercase lg:mt-[24px]">
          {FOOTER_LINKS.map((l) => (
            <a key={l} href="#">
              {t(l)}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

function Page() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Header open={open} onOpen={() => setOpen(true)} />
      <ScrollNav />
      {open && <MobileMenu onClose={() => setOpen(false)} />}
      <main id="top" className="relative">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          viewBox="0 0 1440 7700"
          preserveAspectRatio="none"
          fill="none"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1"
        >
          {LINES.map((d) => (
            <path key={d} d={d} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <Hero />
        <Intro />
        <Recap />
        <OnTour />
        <ThemesProgramme />
        <div aria-hidden="true" className="h-[140px] bg-white lg:h-[210px]" />
        <News />
        <NewsletterLabel />
        <Newsletter />
        <Partners />
        <Footer />
      </main>
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <Page />
      </LangProvider>
    </MotionConfig>
  );
}
