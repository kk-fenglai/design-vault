/* index.css
@import url("https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400&family=Inter:wght@400;500&family=Jacquarda+Bastarda+9&family=Work+Sans:wght@500&family=Noto+Sans+SC:wght@400;500&family=ZCOOL+QingKe+HuangYou&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-pixel: "Jacquarda Bastarda 9", "ZCOOL QingKe HuangYou", serif;
  --font-grotesk: "Work Sans", "Noto Sans SC", sans-serif;
  --color-cream: #f6f1eb;
  --color-blue: #0443b5;
  --color-ink: #000000;
  --color-sun: #fbb833;
  --color-ruby: #bd0000;
  --color-leaf: #13a37f;
  --color-stone: #e6e2dc;
}
html, body { overflow-x: clip; }
html { background: #f6f1eb; color: #000; -webkit-font-smoothing: antialiased; }
body { background: #f6f1eb; }
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .font-pixel { font-family: "ZCOOL QingKe HuangYou", serif; line-height: 1.3; }
html[lang="zh-CN"] .zh-tight { line-height: 1.3; }

.glyph svg { display: block; width: 100%; height: auto; shape-rendering: crispEdges; }
.stage-b, .stage-c { transform: translate3d(0, 100%, 0); visibility: hidden; will-change: transform; }
.stage-c .kern { transform: translateX(var(--kx, 60%)); transition: transform .9s cubic-bezier(.2,.8,.2,1); }
.stage-c.on .kern { --kx: 0%; }
.stage-b .spark-box { transform: scale(.92); opacity: 0; transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .5s ease-out; }
.stage-b.on .spark-box { transform: none; opacity: 1; }
@media (min-width: 768px) { .hero-box { bottom: calc((100vw - 148px) / 7 + 69px); } .hero-labels { bottom: calc((100vw - 148px) / 7 + 35px); } }
.dot-grid { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Crect x='11' y='11' width='2' height='2' fill='%23000' fill-opacity='.12'/%3E%3C/svg%3E"); }
@layer components {
.pill { position: absolute; display: flex; align-items: center; justify-content: center; height: 176px; border-radius: 88px; padding: 0 64px; font-family: "Inter", "Noto Sans SC", sans-serif; font-weight: 500; font-size: 72px; letter-spacing: -2.2px; white-space: nowrap; rotate: var(--r); animation: pill-drop 1.1s cubic-bezier(.3,1.4,.5,1) both, pill-bob 6s ease-in-out 1.2s infinite alternate; }
@media (max-width: 1279px) { .pill { height: 13.75vw; border-radius: 6.875vw; padding: 0 5vw; font-size: 5.625vw; letter-spacing: -.03em; } }
}
@keyframes pill-drop { from { opacity: 0; translate: 0 -420px; rotate: calc(var(--r) - 25deg); } to { opacity: 1; translate: 0 0; rotate: var(--r); } }
@keyframes pill-bob { from { transform: translateY(0); } to { transform: translateY(-14px); } }
.twinkle { animation: twinkle 2.4s steps(3, end) infinite alternate; }
@keyframes twinkle { from { opacity: 1; } to { opacity: .35; } }
.marquee { animation: marquee 30s linear infinite; }
.marquee.rev { animation-direction: reverse; }
@keyframes marquee { to { transform: translateX(-50%); } }
.tab-notch { clip-path: polygon(0 0, 78% 0, 100% 14%, 100% 100%, 6% 100%, 6% 52%, 0 52%); }
.corner-cut { clip-path: polygon(0 0, 100% 0, 100% 100%); }
.statement-top { clip-path: polygon(0 0, 70% 0, 100% 22%, 100% 100%, 0 100%); }
.wedge-left { clip-path: polygon(0 0, 100% 0, 100% 100%); }
.footer-wedge { clip-path: polygon(0 0, 100% 0, 100% 100%); }
.footer-panel { clip-path: polygon(0 18%, 100% 0, 100% 100%, 0 100%); }
.cursor { position: fixed; left: 0; top: 0; width: 16px; height: 16px; margin: -8px 0 0 -8px; background: #f6f1eb; mix-blend-mode: difference; pointer-events: none; z-index: 60; opacity: 0; }
@media (pointer: coarse) { .cursor { display: none; } }
.menu-panel { animation: menu-in .35s cubic-bezier(.2,.8,.2,1) both; }
@keyframes menu-in { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0 0 0 0); } }
.lang-btn[aria-pressed="true"] { background: #0443b5; color: #f6f1eb; }
.reveal-word { transition: opacity .25s linear; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
*/
import { createContext, useContext, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion } from "motion/react";
import { AppWindow, ArrowUpRight, Hourglass, PenTool, Tag } from "lucide-react";
import Lenis from "lenis";

/* ---------------- language ---------------- */
type Lang = "en" | "zh";
type T = (s: string) => string;
const ZH: Record<string, string> = {
  "Popkern — Brand & Web Studio": "Popkern —— 品牌与网站工作室",
  "Menu": "菜单",
  "Close": "关闭",
  "Home": "首页",
  "Studio": "工作室",
  "Work": "作品",
  "Pricing": "价格",
  "Shop": "商店",
  "Careers": "招聘",
  "Contact": "联系",
  "Get Popkern": "来点 Popkern",
  "Make Noise": "大声一点",
  "Sharper": "更锋利",
  "Be Seen": "被看见",
  "Go Brighter": "再亮一点",
  "Loud & Clear": "响亮清晰",
  "Independent brand & web studio": "独立品牌与网站工作室",
  "Kestrelmouth, Northland": "北境 · 凯斯特茅斯",
  "Port Orla": "奥拉港",
  "Booking spring 2027": "2027 春季档期开放",
  "Pop — the spark": "Pop —— 火花",
  "We begin with the feeling your brand has to spark: Trust. Want. Hurry. Belief.": "我们先想清楚品牌要点燃哪种情绪：信任、渴望、紧迫、相信。",
  "Kern — the system": "Kern —— 系统",
  "Type. Grids. Rules.": "字体、网格、规则。",
  "The framework sturdy enough to carry loud ideas.": "一套撑得起大胆想法的骨架。",
  "You bring the spark. We give it a shape, a sound and a stage nobody can scroll past.": "你带来火花，我们给它形状、声音，和一个让人停下滑动的舞台。",
  "About": "关于",
  "Popkern is a seven-person studio with a soft spot for loud work, building identities and websites for teams that punch above their size. We think every business deserves to be taken seriously, so from the first sketch to launch day we sweat each pixel until your brand looks ready for the bigger stage.": "Popkern 是一家七人工作室，偏爱响亮的作品，专为以小博大的团队做品牌识别和网站。我们相信每一门生意都值得被认真对待，所以从第一张草图到上线那天，我们把每个像素都磨到位，让你的品牌随时可以登上更大的舞台。",
  "Services 01": "服务 01",
  "Your always-on shopfront": "全天候营业的门面",
  "Website": "网站",
  "No-code sites built to grow with your business, giving you a fast, flexible home online without the engineering overhead.": "用无代码搭建、能跟着业务一起长大的网站：上线快、改起来灵活，不用背工程包袱。",
  "Services": "服务内容",
  "Design & build on a no-code stack": "无代码设计与开发",
  "Timeline": "周期",
  "4 – 7 week turnaround": "4–7 周交付",
  "From 3.6K": "3.6K 起",
  "See pricing": "查看价格",
  "Services 02": "服务 02",
  "Your visual voice": "你的视觉嗓音",
  "Branding": "品牌",
  "A first impression that matches the quality of what you sell and the size of what you are aiming for.": "让第一印象配得上你的产品品质，也配得上你想抵达的地方。",
  "Brand Strategy": "品牌策略",
  "Visual Identity": "视觉识别",
  "Naming": "命名",
  "Positioning": "定位",
  "Copywriting": "文案",
  "Art Direction": "艺术指导",
  "5 week turnaround": "5 周交付",
  "From 2.4K": "2.4K 起",
  "Recent": "近期",
  "(honestly)": "（说真的）",
  "Website design — Branding — Print": "网站设计 — 品牌 — 印刷",
  "Website design — Art direction": "网站设计 — 艺术指导",
  "Brand identity": "品牌识别",
  "In progress": "进行中",
  "Browse every project": "浏览全部项目",
  "Look like the leader": "看起来就像领跑者",
  "Considered design that makes a ten-person team read like an established name.": "用心的设计，让十人小团队看起来像一家老牌公司。",
  "Stories with a spine": "有骨架的故事",
  "Every business has a story worth hearing. We dig it out, sharpen it and shape it into words and visuals that make people lean in, remember you and come back for more.": "每门生意都有值得一听的故事。我们把它挖出来、磨锋利，变成让人凑近细看、记得住你、还会再回来的文字与画面。",
  "Prices on the label": "价格写在明处",
  "No guesswork and no surprise invoices. Our packages come with fixed prices tailored to the scope you need, so you always know what you are paying for before we start.": "不用猜，也没有意外账单。每个套餐都按你需要的范围定好固定价格，开工之前你就清楚钱花在哪里。",
  "Built to convert": "为转化而生",
  "Clients see an average 3.8× lift in enquiries within their first quarter. Win more work with design tuned to turn visits into conversations and sales.": "客户上线后的第一个季度，咨询量平均提升 3.8 倍。经过调校的设计把访问变成对话和成交，帮你拿下更多生意。",
  "Say hello": "打个招呼",
  "Design by Popkern": "Popkern 设计",
  "Socials": "社交",
  "Email": "邮箱",
  "© 2026 Popkern Studio": "© 2026 Popkern 工作室 版权所有",
  "Language": "语言",
  "Orchard Lane project": "Orchard Lane 项目",
  "Tidewell project": "Tidewell 项目",
  "Saltbox Hotel project": "Saltbox Hotel 项目",
  "Northfield Cycle Co. project": "Northfield Cycle Co. 项目",
  "Footer": "页脚",
};
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

/* ---------------- shared data ---------------- */
const GLYPHS: Record<string, string[]> = {
  P: ["#####", "##.##", "#####", "##...", "##..."],
  O: ["#####", "#####", "##o##", "#####", "#####"],
  K: ["##.##", "####.", "###..", "####.", "##.##"],
  E: ["#####", "##...", "####.", "##...", "#####"],
  R: ["#####", "##.##", "####.", "##.##", "##.##"],
  N: ["##..#", "###.#", "#####", "##.##", "##..#"],
};
const CYCLE = ["text-blue", "text-sun", "text-ruby"];
const ALL24 = Array.from({ length: 24 }, (_, i) => i);
const STAIR = [ALL24, [0, 1, 3, 4, 5, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 19, 20, 22, 23], [5, 9, 10, 12, 13, 19]];
const STAIR_UP = [[3, 19], [0, 1, 4, 5, 8, 9, 10, 11, 13, 14, 15, 17, 18, 19, 23], [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 21, 22, 23]];
const STAIR_FOOT = [ALL24, [0, 3, 5, 9, 11, 13, 15, 18, 20, 23, 2, 21], [9, 10, 12, 13, 19]];
const BARS: [number, number, number, number][] = [[0, 7, 58, 1], [7, 6, 28, 0], [13, 8, 66, 1], [21, 6, 38, 0], [27, 7, 52, 1], [34, 6, 30, 0], [40, 8, 47, 1], [48, 6, 26, 0], [54, 7, 40, 1], [61, 6, 56, 0], [67, 8, 34, 1], [75, 6, 50, 0], [81, 7, 64, 1], [88, 6, 27, 0], [94, 6, 55, 1]];
const PILLS = [
  { text: "Get Popkern", cls: "bg-sun text-ink", r: -12, left: 5, top: 4, d: [0.1, 1.3] },
  { text: "Make Noise", cls: "bg-[#f19be8] text-ink", r: 7, left: 34, top: 28, d: [0.25, 1.5] },
  { text: "Sharper", cls: "bg-[#ff6a3d] text-ink", r: -6, left: 10, top: 47, d: [0.4, 1.7] },
  { text: "Be Seen", cls: "bg-[#b8dcd9] text-ink", r: 10, left: 67, top: 59, d: [0.55, 1.9] },
  { text: "Go Brighter", cls: "border-[3px] border-cream bg-ink text-cream", r: 16, left: 58, top: 8, d: [0.7, 2.1] },
  { text: "Loud & Clear", cls: "bg-blue text-cream", r: 3, left: 30, top: 73, d: [0.85, 2.3] },
];
const ICONS: Record<string, string[]> = {
  arrow: ["...#....", "...##...", "#######.", "########", "#######.", "...##...", "...#....", "........"],
  spark: ["...##...", "...##...", "..####..", "########", "########", "..####..", "...##...", "...##..."],
  tag: ["#####...", "##.###..", "#######.", "########", ".#######", "..######", "...####.", "....##.."],
  bolt: ["....###.", "...###..", "..###...", ".#######", "#######.", "...###..", "..###...", ".###...."],
};
const STRIPS = [
  { panel: "bg-sun text-ink", fill: "#000000", band: "#000000", sticky: "sticky top-0", icon: "arrow", rows: [[0, 1, 2, 3, 4, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29], [3, 4, 11, 12, 15, 16, 19, 20, 21, 24, 25], [4, 12]], title: "Look like the leader", body: "Considered design that makes a ten-person team read like an established name." },
  { panel: "bg-ink text-cream", fill: "#f6f1eb", band: "#f6f1eb", sticky: "sticky top-[40px] max-md:top-[24px]", icon: "spark", rows: [[0, 1, 2, 3, 6, 7, 10, 11, 12, 13, 14, 15, 20, 21, 22, 26, 27, 28, 29], [2, 3, 6, 14, 15, 21, 27]], title: "Stories with a spine", body: "Every business has a story worth hearing. We dig it out, sharpen it and shape it into words and visuals that make people lean in, remember you and come back for more." },
  { panel: "bg-ruby text-cream", fill: "#f6f1eb", band: "#f6f1eb", sticky: "sticky top-[80px] max-md:top-[48px]", icon: "tag", rows: [[1, 2, 3, 4, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 22, 23, 26, 27, 28], [0, 1, 4, 9, 10, 13, 16, 23, 27]], title: "Prices on the label", body: "No guesswork and no surprise invoices. Our packages come with fixed prices tailored to the scope you need, so you always know what you are paying for before we start." },
  { panel: "bg-blue text-cream", fill: "#f6f1eb", band: "#f6f1eb", sticky: "relative", icon: "bolt", rows: [[0, 1, 2, 3, 4, 5, 8, 9, 10, 13, 14, 15, 16, 17, 19, 20, 21, 24, 25, 26], [0, 4, 5, 10, 14, 17, 19, 20, 24, 29], [20]], title: "Built to convert", body: "Clients see an average 3.8× lift in enquiries within their first quarter. Win more work with design tuned to turn visits into conversations and sales." },
];
const WORKS = [
  { img: "https://picsum.photos/id/134/1600/1300", alt: "Orchard Lane project", label: "Website design — Branding — Print", title: "Orchard Lane" },
  { img: "https://picsum.photos/id/164/1600/1300", alt: "Tidewell project", label: "Website design — Art direction", title: "Tidewell" },
  { img: "https://picsum.photos/id/240/1600/1300", alt: "Saltbox Hotel project", label: "Brand identity", title: "Saltbox Hotel" },
  { img: "https://picsum.photos/id/221/1600/1300", alt: "Northfield Cycle Co. project", label: "In progress", title: "Northfield Cycle Co." },
];
const MENU = [
  { label: "Home", href: "#intro", cls: "bg-blue text-cream" },
  { label: "Studio", href: "#statement", cls: "text-blue" },
  { label: "Work", href: "#work", cls: "text-blue" },
  { label: "Pricing", href: "#pricing", cls: "text-blue" },
  { label: "Shop", href: "#services", cls: "text-blue" },
  { label: "Careers", href: "#services", cls: "text-blue" },
  { label: "Contact", href: "#contact", cls: "col-span-2 text-blue" },
];
const CLOSING = { en: ["Ready", "to", "make", "something", "loud?"], zh: ["准备好", "做点", "响亮的", "东西", "了吗？"] };

const LABEL = "font-mono text-[14px] uppercase leading-[18.2px] tracking-[-0.28px]";
const BODY = "text-[24px] font-medium leading-[31.2px] tracking-[-0.24px]";
const LEAD = "text-[32px] font-medium leading-[38.4px] tracking-[-0.64px]";
const BIG = "text-[100px] font-medium leading-[100px] tracking-[-3px] max-md:text-[38px] max-md:leading-[38px] max-md:tracking-[-1.14px]";
const PIXEL = "font-pixel text-[240px] font-normal leading-[192px] tracking-[-12px] max-xl:text-[min(240px,20.8vw)] max-xl:leading-[0.8] max-xl:tracking-[-0.05em] max-md:text-[min(84px,calc(36.7vw-59px))] max-md:leading-none max-md:tracking-[-0.0714em]";

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/* ---------------- small building blocks ---------------- */
function Glyph({ ch, className = "" }: { ch: string; className?: string }) {
  return (
    <div className={`glyph flex-1 ${className}`}>
      <svg viewBox="0 0 5 5" fill="currentColor" aria-hidden>
        {GLYPHS[ch].flatMap((row, y) =>
          row.split("").map((c, x) =>
            c === "." ? null : (
              <g key={`${x}-${y}`}>
                <rect x={x} y={y} width="1.02" height="1.02" />
                {c === "o" && <circle cx={x + 0.5} cy={y + 0.5} r="0.55" style={{ fill: "var(--hole, #f6f1eb)" }} />}
              </g>
            ),
          ),
        )}
      </svg>
    </div>
  );
}

function Sq({ style, className }: { style: CSSProperties; className?: string }) {
  return <span aria-hidden className={className} style={{ position: "absolute", display: "block", ...style }} />;
}

function Stair({ rows, className }: { rows: number[][]; className: string }) {
  return (
    <div className={className}>
      {rows.flatMap((cols, r) =>
        cols.map((c) => (
          <Sq key={`${r}-${c}`} style={{ left: `${(c * 100) / 24}%`, top: `${(r * 100) / 3}%`, width: `${100 / 24 + 0.05}%`, height: `${100 / 3 + 0.2}%`, background: "#f6f1eb" }} />
        )),
      )}
    </div>
  );
}

function pixelIcon(rows: string[], fill: string) {
  let s = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8' shape-rendering='crispEdges' fill='${fill}'>`;
  rows.forEach((row, y) => row.split("").forEach((ch, x) => { if (ch === "#") s += `<rect x='${x}' y='${y}' width='1' height='1'/>`; }));
  return "data:image/svg+xml," + encodeURIComponent(s + "</svg>");
}

/* ---------------- fixed controls + menu ---------------- */
function Corner({ open, setOpen }: { open: boolean; setOpen: (o: boolean) => void }) {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  return (
    <div className="fixed right-4 top-4 z-50 flex items-start gap-2">
      <div role="group" aria-label={t("Language")} className="flex border border-blue bg-cream font-mono text-[12px] uppercase text-blue">
        <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className="lang-btn h-8 px-2">EN</button>
        <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className="lang-btn h-8 px-2">中文</button>
      </div>
      <button type="button" aria-expanded={open} aria-controls="menuPanel" onClick={() => setOpen(!open)} className="tab-notch flex h-10 w-20 items-end justify-end bg-blue px-2 pb-1.5 font-mono text-[14px] uppercase text-cream">
        {open ? t("Close") : t("Menu")}
      </button>
    </div>
  );
}

function MenuPanel({ close }: { close: () => void }) {
  const t = useT();
  return (
    <nav id="menuPanel" className="menu-panel fixed inset-0 z-40 grid grid-cols-2 bg-cream pt-16 lg:grid-cols-4">
      {MENU.map((m) => (
        <a key={m.label} href={m.href} onClick={close} className={`flex items-center justify-center border border-blue/40 text-[56px] font-medium leading-[61.6px] tracking-[-1.12px] max-md:text-[32px] ${m.cls}`}>
          <h3>{t(m.label)}</h3>
        </a>
      ))}
    </nav>
  );
}

/* ---------------- scene 0 · intro ---------------- */
function Intro({ stage, tick }: { stage: "a" | "b" | "c"; tick: number }) {
  const t = useT();
  const twinkles = useMemo(() => {
    const r = seeded(11);
    return Array.from({ length: 46 }, () => {
      const x = Math.floor(r() * 24), y = Math.floor(r() * 15), o = +(0.18 + r() * 0.7).toFixed(2), d = +(r() * 2).toFixed(2);
      return { x, y, o, d };
    });
  }, []);
  return (
    <section id="intro" data-track0 className="relative h-[2610px] max-md:h-[2200px]">
      <div className="sticky top-0 h-screen overflow-hidden bg-cream">
        {/* stage A */}
        <div className={`stage stage-a absolute inset-0 ${stage === "a" ? "on" : ""}`}>
          <div className="dot-grid hero-box absolute left-[14px] right-[14px] top-[14px] overflow-hidden bg-stone max-md:bottom-[150px]">
            {BARS.map((b, i) => (
              <Sq key={i} style={{ left: `${b[0]}%`, width: `${b[1]}%`, bottom: 0, height: `${b[2]}%`, background: b[3] ? "#13a37f" : "#000000", clipPath: `polygon(0 ${i % 2 ? 0 : 18}%, 100% ${i % 2 ? 18 : 0}%, 100% 100%, 0 100%)` }} />
            ))}
            {PILLS.map((p) => (
              <span key={p.text} className={`pill max-md:hidden ${p.cls}`} style={{ ["--r" as string]: `${p.r}deg`, left: `${p.left}%`, top: `${p.top}%`, animationDelay: `${p.d[0]}s, ${p.d[1]}s` } as CSSProperties}>
                {t(p.text)}
              </span>
            ))}
            <span data-px className="absolute left-[30%] top-[30%] block h-[37px] w-[37px] bg-cream" />
            <span data-px className="absolute left-[82%] top-[44%] block h-[37px] w-[37px] bg-blue" />
            <div className="corner-cut absolute right-0 top-0 h-[112px] w-[170px] bg-cream max-md:h-[56px] max-md:w-[84px]" />
          </div>
          <div className={`hero-labels absolute left-[14px] right-[14px] flex justify-between text-blue max-md:bottom-[66px] max-md:flex-wrap max-md:gap-x-4 max-md:text-[11px] ${LABEL}`}>
            <p>{t("Independent brand & web studio")}</p>
            <p>{t("Kestrelmouth, Northland")}</p>
            <p className="max-md:hidden">{t("Port Orla")}</p>
            <p>{t("Booking spring 2027")}</p>
          </div>
          <div role="img" aria-label="Popkern" className="absolute bottom-[17px] left-[14px] right-[14px] flex gap-[20px] text-blue max-md:gap-[6px]">
            {"POPKERN".split("").map((c, i) => <Glyph key={i} ch={c} />)}
          </div>
        </div>

        {/* stage B */}
        <div className={`stage stage-b absolute inset-0 bg-cream ${stage !== "a" ? "on" : ""}`}>
          <div className="absolute inset-0">
            {twinkles.map((s, i) => (
              <Sq key={i} className="twinkle" style={{ left: `${(s.x * 100) / 24}%`, top: s.y * 60, width: "4.17vw", height: "4.17vw", maxWidth: 60, maxHeight: 60, background: `rgba(251,184,51,${s.o})`, animationDelay: `${s.d}s` } as CSSProperties} />
            ))}
          </div>
          <div role="img" aria-label="Pop" className="absolute left-[14px] top-[14px] flex w-[593px] gap-[20px] max-lg:top-[64px] max-md:w-[220px] max-md:gap-[6px]">
            {"POP".split("").map((c, i) => <Glyph key={i} ch={c} className={CYCLE[(i + tick) % 3]} />)}
          </div>
          <div className="spark-box absolute left-1/2 top-1/2 -ml-[366px] -mt-[170px] flex h-[340px] w-[732px] flex-col items-center justify-center gap-4 bg-sun px-12 text-center max-md:-ml-[calc(50vw-16px)] max-md:h-auto max-md:w-[calc(100vw-32px)] max-md:px-5 max-md:py-10">
            <p className="bg-ink px-1.5 font-mono text-[20px] uppercase leading-[26px] tracking-[-0.4px] text-sun max-md:text-[14px]">{t("Pop — the spark")}</p>
            <p className="zh-tight max-w-[520px] text-[24px] font-medium leading-[31.2px] tracking-[-0.24px] text-ink max-md:text-[18px] max-md:leading-[23.4px]">{t("We begin with the feeling your brand has to spark: Trust. Want. Hurry. Belief.")}</p>
          </div>
        </div>

        {/* stage C */}
        <div className={`stage stage-c absolute inset-0 bg-blue ${stage === "c" ? "on" : ""}`}>
          <div className="absolute left-1/2 top-[290px] flex w-[680px] -translate-x-1/2 flex-col items-center gap-4 text-center max-md:top-[160px] max-md:w-[calc(100vw-32px)]">
            <p className="bg-cream px-1.5 font-mono text-[20px] uppercase leading-[26px] tracking-[-0.4px] text-blue max-md:text-[14px]">{t("Kern — the system")}</p>
            <p className="zh-tight text-[24px] font-medium leading-[31.2px] tracking-[-0.24px] text-cream max-md:text-[18px]">
              {t("Type. Grids. Rules.")}
              <br />
              {t("The framework sturdy enough to carry loud ideas.")}
            </p>
          </div>
          <div role="img" aria-label="Kern" className="kern absolute bottom-[130px] right-[14px] flex w-[min(798px,calc(100vw-28px))] gap-[20px] text-cream max-md:bottom-[100px] max-md:w-[260px] max-md:gap-[6px]" style={{ ["--hole" as string]: "#0443b5" } as CSSProperties}>
            {"KERN".split("").map((c, i) => <Glyph key={i} ch={c} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- statement ---------------- */
function Statement() {
  const t = useT();
  return (
    <section id="statement" className="relative bg-blue pt-[200px] max-md:pt-[96px]">
      <div className="statement-top mx-2 bg-cream px-6 pb-[56px] pt-[150px] max-md:px-4 max-md:pb-8 max-md:pt-20">
        <h2 className={`zh-tight text-blue ${BIG}`}>{t("You bring the spark. We give it a shape, a sound and a stage nobody can scroll past.")}</h2>
      </div>
      <div className="relative ml-[148px] mr-2 bg-cream pb-[190px] pl-[290px] pr-6 pt-[130px] max-md:ml-2 max-md:pb-20 max-md:pl-4 max-md:pr-4 max-md:pt-12">
        <div className="wedge-left absolute -left-[140px] top-0 h-[60px] w-[140px] bg-cream max-md:hidden" />
        <p className={`mb-3 flex items-center gap-2 text-blue ${LABEL}`}>
          <span className="block h-1.5 w-1.5 bg-blue" />
          {t("About")}
        </p>
        <h4 className="zh-tight max-w-[970px] text-[32px] font-medium leading-[38.4px] tracking-[-0.64px] text-blue max-md:text-[20px] max-md:leading-[24px]">
          {t("Popkern is a seven-person studio with a soft spot for loud work, building identities and websites for teams that punch above their size. We think every business deserves to be taken seriously, so from the first sketch to launch day we sweat each pixel until your brand looks ready for the bigger stage.")}
        </h4>
      </div>
      <Stair rows={STAIR} className="relative h-[12.5vw]" />
    </section>
  );
}

/* ---------------- services ---------------- */
type Cell = { icon: ReactNode; num: string; word: string; lead?: string; marquee?: string[][]; link?: boolean; id?: string; narrow?: boolean };
function ServiceCard({ dark, label, kicker, name, body, cells }: { dark: boolean; label: string; kicker: string; name: string; body: string; cells: Cell[] }) {
  const t = useT();
  const line = dark ? "bg-cream/60" : "bg-blue/70";
  const border = dark ? "border-cream/60" : "border-blue/70";
  return (
    <article className={`relative mx-4 h-[868px] max-xl:h-auto ${dark ? "text-cream" : "text-blue"}`}>
      <span className={`absolute left-[80px] right-0 top-0 h-px ${line}`} />
      <span className={`absolute bottom-0 left-0 top-[80px] w-px ${line}`} />
      <span className={`absolute bottom-0 right-0 top-0 w-px ${line}`} />
      <span className={`absolute bottom-0 left-0 right-0 h-px ${line}`} />
      <svg className="absolute left-0 top-0 h-[80px] w-[80px]" viewBox="0 0 80 80" fill="none" aria-hidden>
        <path d="M0 80 80 0" stroke={dark ? "#f6f1eb" : "#0443b5"} strokeOpacity={dark ? 0.6 : 0.7} />
      </svg>
      <div className="flex h-[568px] max-xl:h-auto max-xl:flex-col">
        <div className={`w-[469px] border-r px-4 pt-6 max-xl:w-auto max-xl:border-r-0 max-xl:pl-[88px] ${border}`}>
          <p className={LABEL}>{t(label)}</p>
        </div>
        <div className="flex-1 px-[14px] pt-6 max-xl:px-4 max-xl:pb-8">
          <p className={LABEL}>{t(kicker)}</p>
          <h1 className={`mt-[72px] max-md:mt-8 ${PIXEL}`}>{t(name)}</h1>
          <p className={`zh-tight mt-4 max-w-[680px] max-md:text-[16px] max-md:leading-[20.8px] ${BODY}`}>{t(body)}</p>
        </div>
      </div>
      <div className={`grid h-[300px] grid-cols-3 border-t max-md:h-auto max-md:grid-cols-1 ${border}`}>
        {cells.map((c, i) => {
          const sides = i < 2 ? `border-r max-md:border-b max-md:border-r-0 ${border}` : "";
          const inner = (
            <>
              <span className="absolute right-4 top-4">{c.icon}</span>
              <p className={`mt-[81px] flex gap-10 max-md:mt-[60px] ${c.marquee ? "px-4" : ""} ${LABEL}`}>
                <span>{c.num}</span>
                <span>{t(c.word)}</span>
              </p>
              {c.marquee ? (
                <div className={`mt-auto space-y-1 ${BODY}`}>
                  {c.marquee.map((row, k) => (
                    <div key={k} className={`flex w-max marquee ${k ? "rev" : ""}`}>
                      {[0, 1].map((copy) => (
                        <span key={copy} className="flex shrink-0 gap-3 pr-3" aria-hidden={copy === 1 || undefined}>
                          {row.flatMap((item) => [<span key={item}>{t(item)}</span>, <span key={item + "-dot"}>▪</span>])}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              ) : c.link ? (
                <span className="mt-auto flex items-end justify-between">
                  <span className={`${LEAD} max-md:text-[24px]`}>{t("See pricing")}</span>
                  <ArrowUpRight size={24} strokeWidth={1.5} />
                </span>
              ) : (
                <h4 className={`zh-tight mt-auto ${c.narrow ? "max-w-[360px]" : ""} ${LEAD} max-md:text-[24px] max-md:leading-[28.8px]`}>{t(c.lead ?? "")}</h4>
              )}
            </>
          );
          return c.link ? (
            <a key={i} id={c.id} href="#contact" className="relative flex flex-col p-4 max-md:h-[200px]">{inner}</a>
          ) : (
            <div key={i} className={`relative flex flex-col max-md:h-[200px] ${c.marquee ? "overflow-hidden py-4" : "p-4"} ${sides}`}>{inner}</div>
          );
        })}
      </div>
    </article>
  );
}

function Services() {
  const mosaic = useMemo(() => {
    const r = seeded(7);
    const out: { r: number; c: number; o: number; tw: boolean }[] = [];
    for (let row = 0; row < 6; row++)
      for (let c = 0; c < 12; c++) {
        const tv = r(), p = (row + 0.5) / 6;
        if (!(tv < p * 1.15 - 0.1)) continue;
        const o = tv < p * 0.7 ? 1 : +(0.35 + r() * 0.6).toFixed(2);
        const tw = row < 4 && r() < 0.3;
        out.push({ r: row, c, o, tw });
      }
    return out;
  }, []);
  const icon = (I: typeof Tag) => <I size={56} strokeWidth={1} />;
  return (
    <section id="services" className="bg-blue pt-[76px]">
      <ServiceCard
        dark
        label="Services 01"
        kicker="Your always-on shopfront"
        name="Website"
        body="No-code sites built to grow with your business, giving you a fast, flexible home online without the engineering overhead."
        cells={[
          { icon: icon(AppWindow), num: "01", word: "Services", lead: "Design & build on a no-code stack", narrow: true },
          { icon: icon(Hourglass), num: "02", word: "Timeline", lead: "4 – 7 week turnaround" },
          { icon: icon(Tag), num: "03", word: "From 3.6K", link: true, id: "pricing" },
        ]}
      />
      <Stair rows={STAIR_UP} className="relative mt-[76px] h-[12.5vw]" />
      <div className="bg-cream pt-[76px]">
        <ServiceCard
          dark={false}
          label="Services 02"
          kicker="Your visual voice"
          name="Branding"
          body="A first impression that matches the quality of what you sell and the size of what you are aiming for."
          cells={[
            { icon: icon(PenTool), num: "01", word: "Services", marquee: [["Brand Strategy", "Visual Identity", "Naming"], ["Positioning", "Copywriting", "Art Direction"]] },
            { icon: icon(Hourglass), num: "02", word: "Timeline", lead: "5 week turnaround" },
            { icon: icon(Tag), num: "03", word: "From 2.4K", link: true },
          ]}
        />
        <div className="relative mt-[76px] h-[50vw]">
          {mosaic.map((m, i) => (
            <Sq key={i} className={m.tw ? "twinkle" : undefined} style={{ left: `${(m.c * 100) / 12}%`, top: `${(m.r * 100) / 6}%`, width: `${100 / 12 + 0.05}%`, height: `${100 / 6 + 0.1}%`, ...(m.tw ? { background: `rgba(4,67,181,${m.o})` } : { background: "#0443b5", opacity: m.o }) } as CSSProperties} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- scene 1 + 2 · work and strips ---------------- */
function Work() {
  const t = useT();
  return (
    <section id="work" className="relative">
      <div data-works className="sticky top-[calc(100vh-5236px)] h-[5236px] overflow-hidden bg-ink max-md:top-[calc(100vh-2648px)] max-md:h-[2648px]">
        <div className="relative h-[398px] px-4 pt-[150px] text-cream max-md:h-[220px] max-md:pt-[90px]">
          <h2 className="font-pixel flex items-start justify-between text-[min(240px,calc(18.3vw-33px))] font-normal leading-[0.8] tracking-[-0.05em] max-md:text-[min(13vw,calc(18.3vw-21px))] max-md:leading-none">
            <span data-slide="-1" className="mr-[0.05em] block">{t("Recent")}</span>
            <span className="mt-4 font-sans text-[24px] font-medium leading-[31.2px] tracking-[-0.24px] max-md:mt-1 max-md:text-[14px] max-md:leading-[18px]">{t("(honestly)")}</span>
            <span data-slide="1" className="mr-[0.05em] block">{t("Work")}</span>
          </h2>
        </div>
        {WORKS.map((w) => (
          <article key={w.title} className="relative mx-4 mb-4 h-[1035px] overflow-hidden max-md:mb-3 max-md:h-[520px]">
            <img data-par src={w.img} alt={t(w.alt)} className="absolute inset-x-0 top-[-12%] h-[124%] w-full object-cover" />
            <div className="absolute bottom-6 left-6 flex flex-col items-start gap-1 max-md:bottom-4 max-md:left-4">
              <p className={`bg-cream px-1.5 text-blue max-md:text-[11px] ${LABEL}`}>{t(w.label)}</p>
              <h3 className="bg-cream px-2 text-[56px] font-medium leading-[61.6px] tracking-[-1.12px] text-blue max-md:text-[32px] max-md:leading-[38.4px]">{w.title}</h3>
            </div>
          </article>
        ))}
        <div className="relative h-[618px] max-md:h-[288px]">
          <a href="#work" className="absolute right-[128px] top-[150px] flex h-[106px] w-[300px] items-end justify-between border border-cream/70 px-4 pb-3 text-cream max-md:right-4 max-md:top-[80px] max-md:w-[240px]">
            <svg className="absolute -left-px -top-px h-[30px] w-[30px]" viewBox="0 0 30 30" aria-hidden>
              <path d="M0 0h30L0 30z" fill="#000" />
              <path d="M0 30 30 0" stroke="#f6f1eb" strokeOpacity=".7" />
            </svg>
            <span className={`${LEAD} max-md:text-[22px]`}>{t("Browse every project")}</span>
            <ArrowUpRight size={24} strokeWidth={1.5} />
          </a>
        </div>
      </div>

      <div className="relative h-[3240px] max-md:h-[2560px]">
        <div className="sticky top-0 h-[3240px] bg-cream max-md:h-[2560px]">
          {STRIPS.map((s) => (
            <article key={s.title} className={`${s.sticky} h-[810px] bg-cream p-2 max-md:h-[640px]`}>
              <div className={`relative h-full overflow-hidden [container-type:inline-size] ${s.panel}`}>
                {s.rows.flatMap((cols, r) =>
                  cols.map((c) => (
                    <Sq key={`${r}-${c}`} style={{ left: `${(c * 100) / 30}%`, top: `calc(100cqw / 30 * ${r})`, width: "calc(100cqw / 30 + 0.5px)", height: "calc(100cqw / 30 + 0.5px)", background: s.band }} />
                  )),
                )}
                <img src={pixelIcon(ICONS[s.icon], s.fill)} alt="" className="absolute right-[200px] top-[140px] h-24 w-24 max-md:right-4 max-md:top-[30%] max-md:h-14 max-md:w-14" />
                <h2 className="font-grotesk zh-tight absolute left-6 top-[265px] text-[130px] font-medium leading-[143px] tracking-[-3.9px] max-md:left-4 max-md:top-[42%] max-md:text-[56px] max-md:leading-[61.6px] max-md:tracking-[-1.68px]">{t(s.title)}</h2>
                <p className={`zh-tight absolute left-[750px] top-[480px] max-w-[640px] max-lg:bottom-6 max-lg:left-6 max-lg:right-6 max-lg:top-auto max-md:left-4 max-md:right-4 max-md:text-[16px] max-md:leading-[20.8px] ${BODY}`}>{t(s.body)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- scene 3 · contact ---------------- */
function Contact() {
  const t = useT();
  const { lang } = useContext(LangContext);
  const frames = [[92, 74, 0.16], [78, 60, 0.28], [64, 46, 0.42], [50, 32, 0.6], [38, 20, 0.85]];
  const steps = [[76, 0], [80, 0], [84, 0], [88, 0], [80, 6.7], [84, 6.7], [88, 6.7], [92, 6.7], [88, 13.3], [92, 13.3], [96, 13.3], [92, 20], [96, 20], [96, 26.7]];
  return (
    <section id="contact" data-track3 className="relative h-[1800px] max-md:h-[200vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center bg-cream px-4">
        <h2 className={`zh-tight max-w-[1000px] text-center text-blue ${BIG}`}>
          {CLOSING[lang].map((w, i) => (
            <span key={i}>
              <span className="reveal-word">{w}</span>{i < 4 && lang === "en" ? " " : ""}
            </span>
          ))}
        </h2>
      </div>
      <div className="relative h-screen overflow-hidden bg-blue">
        {frames.map(([w, h, a], i) => (
          <Sq key={i} style={{ left: `${50 - w / 2}%`, top: `${50 - h / 2}%`, width: `${w}%`, height: `${h}%`, background: `rgba(246,241,235,${a})` }} />
        ))}
        {steps.map(([l, tp], k) => (
          <Sq key={`s${k}`} style={{ left: `${l}%`, top: `${tp}%`, width: "4.17%", height: "6.67%", background: `rgba(246,241,235,${(0.2 + (k % 4) * 0.15).toFixed(2)})` }} />
        ))}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-cream px-3">
          <h2 className={`whitespace-nowrap text-blue ${BIG}`}>{t("Say hello")}</h2>
        </div>
      </div>
    </section>
  );
}

/* ---------------- footer ---------------- */
function Footer({ tick }: { tick: number }) {
  const t = useT();
  const links = [
    { label: "Home", href: "#intro", cls: "" },
    { label: "Studio", href: "#statement", cls: "bg-blue text-cream" },
    { label: "Work", href: "#work", cls: "" },
    { label: "Pricing", href: "#pricing", cls: "" },
    { label: "Shop", href: "#services", cls: "" },
    { label: "Careers", href: "#services", cls: "" },
    { label: "Contact", href: "#contact", cls: "col-span-2" },
  ];
  return (
    <footer className="relative bg-cream">
      <div className="relative h-[260px] bg-blue max-md:h-[120px]">
        <Stair rows={STAIR_FOOT} className="absolute inset-x-0 bottom-0 h-[12.5vw]" />
      </div>
      <div className="relative h-[348px] max-md:h-[120px]">
        <div className="footer-wedge absolute right-0 top-0 h-[118px] w-[31%] bg-blue max-md:h-[48px]" />
      </div>
      <div role="img" aria-label="Popkern" className="flex gap-[20px] px-[14px] max-md:gap-[6px]">
        {"POPKERN".split("").map((c, i) => {
          const idx = (((i - 3 + tick) % 9) + 9) % 9;
          return <Glyph key={i} ch={c} className={idx < 3 ? CYCLE[idx] : "text-blue"} />;
        })}
      </div>
      <div className="mt-[17px] flex h-[450px] max-lg:h-auto max-lg:flex-col">
        <div className="flex w-[432px] max-lg:w-auto">
          <div className="relative w-[100px] bg-blue max-md:w-[40px]">
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap font-mono text-[12px] uppercase tracking-[-0.24px] text-cream [writing-mode:vertical-rl]">{t("Design by Popkern")}</p>
          </div>
          <div className="relative flex flex-1 flex-col justify-end bg-blue">
            <div className="footer-panel absolute inset-0 bg-cream" />
            <div className="relative px-4 pb-4 pt-24">
              <p className={`text-[#757575] ${LABEL}`}>{t("Socials")}</p>
              <ul className="mt-1 text-[24px] font-medium leading-[31.2px] tracking-[-0.24px] text-blue">
                {["X", "Behance", "Instagram"].map((s) => (
                  <li key={s}><a href="#contact">{s}</a></li>
                ))}
              </ul>
              <div className="my-4 h-px bg-blue/20" />
              <p className={`text-[#757575] ${LABEL}`}>{t("Email")}</p>
              <a href="mailto:hello@popkern.example" className={`text-blue ${BODY}`}>hello@popkern.example</a>
              <p className="mt-3 font-mono text-[12px] uppercase tracking-[-0.24px] text-[#757575]">{t("© 2026 Popkern Studio")}</p>
            </div>
          </div>
        </div>
        <nav aria-label={t("Footer")} className="grid flex-1 grid-cols-4 border-l border-t border-blue text-[24px] font-medium leading-[31.2px] tracking-[-0.24px] text-blue max-md:grid-cols-2">
          {links.map((l) => (
            <a key={l.label} href={l.href} className={`flex items-center justify-center border-b border-r border-blue max-lg:h-[96px] ${l.cls}`}>{t(l.label)}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

/* ---------------- app ---------------- */
export default function App() {
  const [lang, setLangState] = useState<Lang>("en");
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<"a" | "b" | "c">("a");
  const [tick, setTick] = useState(0);
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try { if (localStorage.getItem("lang") === "zh") setLangState("zh"); } catch { /* storage blocked */ }
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* storage blocked */ }
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Popkern — Brand & Web Studio"] : "Popkern — Brand & Web Studio";
  }, [lang]);

  // colour cycle
  useEffect(() => {
    const id = setInterval(() => setTick((v) => v + 1), 700);
    return () => clearInterval(id);
  }, []);

  // escape closes the menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const button = document.querySelector<HTMLButtonElement>('[aria-controls="menuPanel"][aria-expanded="true"]');
      if (e.key !== "Escape" || !button) return;
      setOpen(false);
      button.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  // Lenis smooth scroll + in-page anchors
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1, lerp: 0.1, smoothWheel: true });
    let raf = 0;
    const loop = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]');
      const target = a && document.querySelector(a.getAttribute("href") as string);
      if (target) { e.preventDefault(); lenis.scrollTo(target as HTMLElement); }
    };
    document.addEventListener("click", onClick);
    return () => { cancelAnimationFrame(raf); document.removeEventListener("click", onClick); lenis.destroy(); };
  }, []);

  // shared scroll handler: intro stages, work slide + parallax, closing reveal
  useEffect(() => {
    const onScroll = () => {
      const vh = innerHeight, y = scrollY;
      const track0 = document.querySelector<HTMLElement>("[data-track0]");
      if (track0) {
        const f = (y - track0.offsetTop) / (track0.offsetHeight - vh);
        // B slides in over 35–60 % of the pinned track, C over 68–93 %; positions are written straight to the DOM so React only re-renders when a stage flips
        const pb = clamp((f - 0.35) / 0.25, 0, 1), pc = clamp((f - 0.68) / 0.25, 0, 1);
        const [a, b, c] = ["a", "b", "c"].map((k) => track0.querySelector<HTMLElement>(`.stage-${k}`));
        ([[b, pb], [c, pc]] as const).forEach(([el, p]) => { if (el) { el.style.transform = `translate3d(0,${((1 - p) * 100).toFixed(2)}%,0)`; el.style.visibility = p > 0 ? "visible" : "hidden"; } });
        if (a) a.style.visibility = pb < 1 ? "visible" : "hidden";
        setStage(pc > 0.6 ? "c" : pb > 0.6 ? "b" : "a");
      }
      const works = document.querySelector<HTMLElement>("[data-works]");
      if (works) {
        const wp = clamp((vh - works.getBoundingClientRect().top) / (vh * 0.6), 0, 1);
        works.querySelectorAll<HTMLElement>("[data-slide]").forEach((el) => { el.style.transform = `translateX(${(Number(el.dataset.slide) * 214 * (1 - wp)).toFixed(1)}px)`; });
        works.querySelectorAll<HTMLElement>("[data-par]").forEach((img) => {
          const r = (img.parentElement as HTMLElement).getBoundingClientRect();
          if (r.bottom > -200 && r.top < vh + 200) img.style.transform = `translateY(${((r.top + r.height / 2 - vh / 2) * -0.12).toFixed(1)}px)`;
        });
      }
      const track3 = document.querySelector<HTMLElement>("[data-track3]");
      if (track3) {
        const p3 = (y - (track3.offsetTop - vh * 0.8)) / (vh * 0.8);
        const words = track3.querySelectorAll<HTMLElement>(".reveal-word");
        words.forEach((w, i) => { w.style.opacity = clamp(p3 * words.length - i + 0.4, 0.12, 1).toFixed(2); });
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    onScroll();
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, [lang]);

  // pointer: square cursor + hero squares parallax (factor 0.04, lerp 0.1)
  useEffect(() => {
    let mx = innerWidth / 2, my = innerHeight / 2, lx = 0, ly = 0, raf = 0;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
      if (cursor.current) { cursor.current.style.opacity = "1"; cursor.current.style.transform = `translate(${mx}px, ${my}px)`; }
    };
    const loop = () => {
      lx += ((mx - innerWidth / 2) * 0.04 - lx) * 0.1;
      ly += ((my - innerHeight / 2) * 0.04 - ly) * 0.1;
      document.querySelectorAll<HTMLElement>("[data-px]").forEach((el) => { el.style.translate = `${lx.toFixed(2)}px ${ly.toFixed(2)}px`; });
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => { removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div ref={cursor} className="cursor" aria-hidden />
      <Corner open={open} setOpen={setOpen} />
      {open && <MenuPanel close={() => setOpen(false)} />}
      <motion.main initial={false}>
        <Intro stage={stage} tick={tick} />
        <Statement />
        <Services />
        <Work />
        <Contact />
      </motion.main>
      <Footer tick={tick} />
    </LangContext.Provider>
  );
}
