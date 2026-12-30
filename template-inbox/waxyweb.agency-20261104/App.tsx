/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&family=Instrument+Serif&family=Noto+Sans+SC:wght@400;500;700&family=Noto+Serif+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ink: #000000;
  --color-panel: #ffffff;
  --color-chip: #f0f0f0;
  --color-sun: #fff570;
  --color-sky: #a3daf5;
  --color-ocean: #0088cc;
  --color-bubble: #ffade4;
  --color-leaf: #25a750;
  --color-clay: #ab6349;
  --color-peach: #ffa970;
  --color-mint: #b4e4db;
  --color-ember: #e95935;
  --color-berry: #d747a7;
}
html { background: #000; color: #000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
body { font-family: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif; }
.font-serif-d { font-family: "Instrument Serif", "Noto Serif SC", serif; font-weight: 400; }
.panel { background: #fff; border-radius: 32px; overflow: hidden; }
.review-strip { scrollbar-width: thin; scrollbar-color: #000 transparent; }
.toast { opacity: 0; transform: translate(-50%, 8px); transition: opacity .2s, transform .2s; pointer-events: none; }
.toast.show { opacity: 1; transform: translate(-50%, 0); }
.lang-btn[aria-pressed="true"] { background: #000; color: #fff; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .wordmark { letter-spacing: -.07em !important; }
html[lang="zh-CN"] .hero-title, html[lang="zh-CN"] .cta-title { line-height: 1.3; }
html[lang="zh-CN"] .word-gap { margin: 0; }
@media (min-width: 1024px) { html[lang="zh-CN"] .hero-title { font-size: 96px; } }
@keyframes slide { from { transform: translateX(0); } to { transform: translateX(-100%); } }
.marquee { animation: slide var(--dur) linear infinite; }
.marquee-rev { animation-direction: reverse; }
@keyframes floating { 0%, 100% { transform: translate(-50%, 0) rotate(-3deg); } 50% { transform: translate(-50%, -14px) rotate(2deg); } }
.float-badge { animation: floating 5s ease-in-out infinite; }
.scallop { isolation: isolate; --r: 22px; }
.scallop::before { content: ""; position: absolute; inset: 0; z-index: -1; padding: var(--r); background: var(--c);
  -webkit-mask: linear-gradient(#000 0 0) content-box, radial-gradient(circle closest-side, #000 97%, #0000) 0 0 / calc(2 * var(--r)) calc(2 * var(--r)) round;
          mask: linear-gradient(#000 0 0) content-box, radial-gradient(circle closest-side, #000 97%, #0000) 0 0 / calc(2 * var(--r)) calc(2 * var(--r)) round; }
@media (prefers-reduced-motion: reduce) { .marquee, .float-badge { animation: none !important; } * { transition: none !important; } }
*/

import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Lenis from "lenis";
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";

// ---------- language ----------
const ZH: Record<string, string> = {
  "Bloomtack — Bright Web & Brand Studio": "Bloomtack —— 明亮系网站与品牌工作室",
  "Bloomtack home": "Bloomtack 首页",
  "Language": "语言",
  "Menu": "菜单",
  "Book a call": "预约通话",
  "Work": "作品",
  "Services": "服务",
  "Reviews": "评价",
  "Clients": "客户",
  "Contact": "联系",
  "View case study": "查看案例",
  "Say hi": "打个招呼",
  "Sharp design, smart strategy and work that actually ships. At Bloomtack we turn rough sketches into sites people remember. Let's make something bright together.": "设计够锋利，策略够聪明，做出来的东西真能上线。在 Bloomtack，我们把潦草的草图变成让人记得住的网站。一起做点亮眼的东西吧。",
  "Sites": "网站",
  "so bright, your rivals will need": "亮到让对手都得",
  "shades.": "戴墨镜。",
  "At Bloomtack, ideas get louder with every sketch, every late-night coffee and a little help from our studio dog. We're designers and builders who sweat the details, shipping bold work with care and craft, one pixel at a time.": "在 Bloomtack，每一张草图、每一杯深夜咖啡，再加上工作室狗狗的一点帮忙，都让想法变得更响亮。我们是抠细节的设计师和开发者，用心打磨每一件大胆的作品，一个像素一个像素地来。",
  "Since": "始于",
  "Still sketching": "还在画草图",
  "What We Make": "我们做什么",
  "Web Design": "网站设计",
  "Branding": "品牌形象",
  "Low-Code": "低代码搭建",
  "Development": "前端开发",
  "Websites that look sharp, load fast and turn visitors into regulars.": "好看、加载快、能把访客变成常客的网站。",
  "Logos, colours and a voice that make your brand easy to spot.": "Logo、配色和说话的语气，让人一眼认出你的品牌。",
  "Fast custom builds on Webflow and Framer, no heavy code needed.": "用 Webflow 和 Framer 快速定制搭建，不用写一堆代码。",
  "Responsive front-end code, tested and built to grow with you.": "响应式前端代码，测试到位，跟着你的业务一起成长。",
  "Client work stays private until you say it can go public.": "客户的作品，没有你点头，我们不会公开。",
  "Kind Words": "客户怎么说",
  "“From kickoff to launch the team was quick, honest and sharp. The new site beat every target we set.”": "“从启动到上线，团队反应快、说话实在、做事利落。新网站超额完成了我们定的每个目标。”",
  "“Their design looks great and it works hard too. Sign-ups doubled in the first month.”": "“设计好看，也真能干活。上线第一个月注册量就翻了一倍。”",
  "“They got our brand faster than we did. Every screen feels like us, only louder.”": "“他们比我们自己更快读懂了我们的品牌。每个页面都像我们，只是更响亮。”",
  "“Clear process, zero drama and a launch that landed on time. We are already planning round two.”": "“流程清楚，没有折腾，准时上线。我们已经在筹备第二期了。”",
  "“Bold ideas, tidy files and fast replies. Working with them felt like adding a team.”": "“想法大胆，文件整齐，回复飞快。跟他们合作就像多了一个团队。”",
  "Founder": "创始人",
  "CEO": "首席执行官",
  "Product Lead": "产品负责人",
  "COO": "首席运营官",
  "Marketing Lead": "市场负责人",
  "Let's": "一起",
  "make your": "做出你的",
  "mark.": "代表作。",
  "Catch the eye. Grow the business. Bloomtack makes it happen.": "抓住眼球，做大生意。Bloomtack 帮你做到。",
  "Quick Links": "快速链接",
  "Home": "首页",
  "Studio": "工作室",
  "Capabilities Deck": "能力介绍",
  "Careers": "加入我们",
  "Privacy Policy": "隐私政策",
  "Terms of Use": "使用条款",
  "Email": "邮箱",
  "Phone": "电话",
  "Copied to clipboard": "已复制到剪贴板",
  "© 2026 Bloomtack Studio. All rights reserved.": "© 2026 Bloomtack 工作室，保留所有权利。"
};

type Lang = "en" | "zh";
type T = (s: string) => string;
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

// ---------- data ----------
const PIC = (id: number, w: number, h: number) => `https://picsum.photos/id/${id}/${w}/${h}`;
const HERO_COLORS = ["#ab6349", "#ffa970", "#0088cc", "#ffade4", "#25a750", "#fff570", "#a3daf5"];
const WORK_COLORS = ["#0088cc", "#ffade4", "#25a750", "#fff570", "#ab6349", "#ffa970", "#a3daf5"];
const LAPTOPS = [
  ["#fdf6e3", "#1a1a1a", "#e95935"],
  ["#e8f3ff", "#0b2540", "#0088cc"],
  ["#1d1d1d", "#f5f5f5", "#fff570"],
  ["#ffeef8", "#3a1030", "#d747a7"],
  ["#eafbf1", "#0f3d22", "#25a750"],
  ["#fff4e8", "#3d1f0f", "#ffa970"],
  ["#eef8fd", "#0d2a3a", "#a3daf5"],
];
const LAPTOP_SVG = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 190'><rect x='40' y='6' width='220' height='142' rx='10' fill='#111'/><rect x='48' y='14' width='204' height='126' rx='3' fill='{s}'/><rect x='58' y='24' width='40' height='6' rx='3' fill='{ink}'/><rect x='200' y='24' width='42' height='6' rx='3' fill='{ink}' opacity='.45'/><rect x='58' y='44' width='110' height='14' rx='3' fill='{ink}'/><rect x='58' y='64' width='80' height='14' rx='3' fill='{ink}'/><rect x='58' y='88' width='60' height='9' rx='4.5' fill='{acc}'/><circle cx='212' cy='86' r='30' fill='{acc}'/><rect x='58' y='108' width='184' height='22' rx='4' fill='{ink}' opacity='.12'/><path d='M14 150H286L272 172Q270 176 262 176H38Q30 176 28 172Z' fill='#1b1b1b'/><rect x='14' y='147' width='272' height='7' rx='3.5' fill='#2c2c2c'/><rect x='126' y='150' width='48' height='4' rx='2' fill='#0b0b0b'/></svg>`;
const laptopSrc = (i: number) => {
  const [s, ink, acc] = LAPTOPS[i % 7];
  return "data:image/svg+xml," + encodeURIComponent(LAPTOP_SVG.replaceAll("{s}", s).replaceAll("{ink}", ink).replaceAll("{acc}", acc));
};
const ILLUSTRATION = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 640' fill='none' stroke='#000' stroke-width='9' stroke-linecap='round' stroke-linejoin='round'><path d='M190 640C200 540 250 470 330 440C380 425 440 420 500 430C560 445 600 500 600 560V640Z' fill='#000'/><path d='M330 445C280 420 230 360 200 300L150 320C175 400 230 480 300 520Z' fill='#000'/><path d='M150 322C128 300 112 262 116 236C118 222 132 220 140 232L150 252L142 196C140 182 156 176 162 190L176 240L174 180C174 166 192 164 194 180L198 238L206 192C208 178 226 180 224 196L218 262C226 248 242 248 240 266C236 292 222 312 200 302' fill='#fff'/><path d='M410 300L404 432M466 300L470 428' /><path d='M430 110C496 104 530 150 528 220C526 286 488 326 440 326C392 326 360 284 362 218C364 156 384 114 430 110Z' fill='#fff'/><path d='M372 160C380 104 430 78 486 92C522 102 538 130 534 158C480 140 420 142 372 160Z' fill='#fff'/><path d='M380 150C340 140 300 140 286 150C300 166 340 168 384 162' fill='#fff'/><path d='M526 214C546 206 560 222 552 240C546 252 534 256 524 252' fill='#fff'/><path d='M418 214V222M470 210V218M410 196C416 190 426 190 430 194M462 192C468 186 478 186 482 192' /><path d='M444 222C440 244 436 256 448 258' /><path d='M424 280C440 292 462 292 478 278' /><path d='M420 520C440 500 476 500 492 512V600C476 614 438 614 420 600Z' fill='#fff'/><path d='M492 530C518 528 522 574 492 580' /><path d='M446 486C436 470 458 460 448 444M470 486C460 470 482 460 472 444' stroke-width='6'/><path d='M500 600C530 590 560 560 580 540' stroke='#fff' stroke-width='6'/></svg>`;

const CLIENTS: [string, string][] = [
  ["Tidewell", "#fff570"], ["Northbeam", "#0088cc"], ["Copperleaf", "#ffade4"], ["Plumline", "#a3daf5"],
  ["Ostara Labs", "#ffa970"], ["Fennick", "#b4e4db"], ["Quill & Co", "#ab6349"], ["Marrowby", "#25a750"],
  ["Lumen Dock", "#fff570"], ["Bramblecart", "#0088cc"], ["Seastack", "#ffade4"], ["Ninefold", "#a3daf5"],
  ["Pebblework", "#ffa970"], ["Kitebird", "#b4e4db"], ["Hollin", "#ab6349"],
];
const PHOTOS = [
  { id: 1, shape: "note" },
  { id: 4, shape: "tri" },
  { id: 129, shape: "note" },
];
const SERVICES = [
  { name: "Web Design", color: "#ffade4", desc: "Websites that look sharp, load fast and turn visitors into regulars." },
  { name: "Branding", color: "#ab6349", desc: "Logos, colours and a voice that make your brand easy to spot." },
  { name: "Low-Code", color: "#fff570", desc: "Fast custom builds on Webflow and Framer, no heavy code needed." },
  { name: "Development", color: "#e95935", desc: "Responsive front-end code, tested and built to grow with you." },
];
const REVIEWS = [
  { quote: "From kickoff to launch the team was quick, honest and sharp. The new site beat every target we set.", name: "Maya Hollis", role: "Founder", avatar: 64, color: "#fff570", mobile: "rotate-[-6deg]", desktop: "lg:left-[72px] lg:top-[80px] lg:-rotate-12" },
  { quote: "Their design looks great and it works hard too. Sign-ups doubled in the first month.", name: "Jonas Reyes", role: "CEO", avatar: 1005, color: "#ab6349", mobile: "rotate-[5deg]", desktop: "lg:left-[612px] lg:top-[80px]" },
  { quote: "They got our brand faster than we did. Every screen feels like us, only louder.", name: "Priya Anand", role: "Product Lead", avatar: 996, color: "#ffade4", mobile: "rotate-[-4deg]", desktop: "lg:left-[1122px] lg:top-[80px] lg:-rotate-12" },
  { quote: "Clear process, zero drama and a launch that landed on time. We are already planning round two.", name: "Leo Martens", role: "COO", avatar: 1027, color: "#25a750", mobile: "rotate-[6deg]", desktop: "lg:left-[1592px] lg:top-[120px] lg:rotate-[8deg]" },
  { quote: "Bold ideas, tidy files and fast replies. Working with them felt like adding a team.", name: "Ines Calder", role: "Marketing Lead", avatar: 64, color: "#a3daf5", mobile: "rotate-[-5deg]", desktop: "lg:left-[2102px] lg:top-[80px] lg:-rotate-6" },
];
const SOCIALS: [string, string][] = [["X", "#ab6349"], ["Dribbble", "#0088cc"], ["Pinterest", "#ffade4"], ["Instagram", "#fff570"], ["LinkedIn", "#a3daf5"], ["Behance", "#25a750"]];
const SITE_LINKS: [string, string][] = [["Work", "#work"], ["Services", "#services"], ["Reviews", "#reviews"], ["Clients", "#clients"], ["Contact", "#contact"]];
const QUICK_LINKS: [string, string][] = [["Home", "#top"], ["Work", "#work"], ["Reviews", "#reviews"], ["Services", "#services"], ["Clients", "#clients"]];

const STAR_POINTS = Array.from({ length: 48 }, (_, i) => {
  const a = (Math.PI * i) / 24 - Math.PI / 2;
  const r = i % 2 === 0 ? 50 : 44;
  return `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

// ---------- shared pieces ----------
function Bloom({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <circle cx="32" cy="15" r="14" fill="#d747a7" />
      <circle cx="49" cy="32" r="14" fill="#d747a7" />
      <circle cx="32" cy="49" r="14" fill="#d747a7" />
      <circle cx="15" cy="32" r="14" fill="#d747a7" />
      <circle cx="32" cy="32" r="9" fill="#fff570" />
    </svg>
  );
}

function Zigzag() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full">
      <polygon fill="#25a750" points={STAR_POINTS} />
    </svg>
  );
}

function BookCall({ className = "" }: { className?: string }) {
  const t = useT();
  return (
    <div className={`flex items-center ${className}`}>
      <a href="#contact" className="flex h-[52px] items-center rounded-[200px] border-2 border-black px-4 text-[24px] font-medium tracking-[-0.04em] transition-colors duration-200 hover:bg-[#0088cc]">{t("Book a call")}</a>
      <a href="#contact" aria-label={t("Book a call")} className="flex size-[52px] items-center justify-center rounded-full border-2 border-black transition-colors duration-200 hover:bg-[#0088cc]">
        <ArrowUpRight size={22} strokeWidth={2.5} />
      </a>
    </div>
  );
}

function Marquee({ children, dur, reverse = false, className = "" }: { children: ReactNode; dur: string; reverse?: boolean; className?: string }) {
  const cls = reverse ? "marquee marquee-rev flex shrink-0" : "marquee flex shrink-0";
  return (
    <div className={`flex w-max ${className}`} style={{ "--dur": dur } as CSSProperties}>
      <div className={cls}>{children}</div>
      <div className={cls} aria-hidden="true">{children}</div>
    </div>
  );
}

function WorkCards({ colors, offset }: { colors: string[]; offset: number }) {
  const t = useT();
  return (
    <>
      {Array.from({ length: 21 }, (_, i) => (
        <div key={i} className="group relative flex h-[250px] w-[330px] shrink-0 items-center justify-center rounded-[32px] lg:h-[360px] lg:w-[481px] lg:rounded-[40px]" style={{ background: colors[i % 7] }}>
          <img src={laptopSrc(i + offset)} alt="" className="w-[110px] lg:w-[150px]" />
          <a href="#work" className="absolute bottom-6 left-1/2 flex h-[57px] -translate-x-1/2 items-center rounded-[200px] border-2 border-black px-4 text-[24px] font-medium tracking-[-0.04em] opacity-0 transition duration-200 group-hover:opacity-100 hover:bg-[#0088cc]">{t("View case study")}</a>
        </div>
      ))}
    </>
  );
}

const label = "text-[24px] font-medium tracking-[-0.04em] lg:text-[48px] lg:leading-[48px]";

// ---------- sections ----------
function Header() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-[72px] items-center justify-between rounded-b-[32px] bg-white px-4 lg:h-20">
      <a href="#top" aria-label={t("Bloomtack home")} className="flex items-center gap-1.5">
        <Bloom className="h-8 w-8 lg:h-9 lg:w-9" />
        <span className="wordmark text-[min(26px,calc(16.6vw-40px))] font-black uppercase leading-none tracking-[-0.06em] lg:text-[32px]">Bloomtack</span>
      </a>
      <div className="relative lg:absolute lg:left-1/2 lg:top-4 lg:-translate-x-1/2">
        <button type="button" aria-expanded={open} aria-controls="siteLinks" onClick={() => setOpen((o) => !o)} className="flex size-12 items-center justify-center gap-3 rounded-[200px] bg-[#f0f0f0] text-[24px] font-medium tracking-[-0.04em] lg:h-12 lg:w-auto lg:px-4">
          <span className="sr-only lg:not-sr-only">{t("Menu")}</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 9h16" /><path d="M4 15h16" /></svg>
        </button>
      </div>
      <div className="flex items-center gap-3">
        <div role="group" aria-label={t("Language")} className="flex items-center gap-1 rounded-[200px] bg-[#f0f0f0] p-1">
          <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")} className="lang-btn h-10 whitespace-nowrap rounded-[200px] bg-white px-2 text-[16px] font-medium lg:px-3">EN</button>
          <button type="button" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className="lang-btn h-10 whitespace-nowrap rounded-[200px] bg-white px-2 text-[16px] font-medium lg:px-3">中文</button>
        </div>
        <BookCall className="hidden lg:flex" />
      </div>
      {open && (
        <nav id="siteLinks" className="absolute left-1/2 top-[84px] w-[calc(100vw-32px)] -translate-x-1/2 rounded-[32px] bg-white p-8 lg:top-[88px] lg:w-[480px]">
          <ul className="flex flex-col gap-2 text-[48px] font-medium leading-none tracking-[-0.05em]">
            {SITE_LINKS.map(([name, href]) => (
              <li key={href}><a href={href} onClick={() => setOpen(false)} className="text-black/[.48] transition-colors hover:text-black">{t(name)}</a></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  const t = useT();
  return (
    <section className="hero-section panel relative lg:min-h-[900px]">
      <div className="pt-4 lg:pt-8">
        <Marquee dur="70s"><WorkCards colors={HERO_COLORS} offset={0} /></Marquee>
      </div>
      <div className="float-badge pointer-events-none absolute left-1/2 top-[300px] z-10 hidden items-center lg:top-[118px] lg:flex">
        <a href="#contact" className="pointer-events-auto flex h-16 items-center rounded-[200px] bg-black px-6 text-[24px] font-medium tracking-[-0.04em] text-white lg:h-24 lg:px-8 lg:text-[48px]">{t("Say hi")}</a>
        <span className="relative -ml-2 block size-16 lg:size-24">
          <Zigzag />
          <img src={PIC(64, 200, 200)} alt="" className="absolute inset-[12%] size-[76%] rounded-full object-cover" />
        </span>
      </div>
      <div className="px-4 pb-4 lg:px-8 lg:pb-8">
        <p className="ml-[28%] mt-6 text-[14px] font-medium leading-[1.1] tracking-[-0.02em] text-black/[.64] lg:ml-[calc(50%-16px)] lg:mt-8 lg:w-[min(640px,50%)] lg:text-[24px] lg:leading-[24px]">
          {t("Sharp design, smart strategy and work that actually ships. At Bloomtack we turn rough sketches into sites people remember. Let's make something bright together.")}
        </p>
        <div className="mt-8 flex justify-center lg:hidden">
          <a href="#contact" className="flex h-16 items-center rounded-[200px] bg-black px-7 text-[24px] font-medium tracking-[-0.04em] text-white">{t("Say hi")}</a>
        </div>
        <h1 className="hero-title mt-10 text-[64px] font-normal leading-[0.84] tracking-[-0.06em] lg:mt-[136px] lg:text-[120px] lg:leading-[96px]">
          <span className="font-serif-d tracking-[-0.03em]">{t("Sites")}</span>
          <span className="word-gap mx-[0.22em] font-medium">{t("so bright, your rivals will need")}</span>
          <span className="font-serif-d tracking-[-0.03em]">{t("shades.")}</span>
        </h1>
      </div>
    </section>
  );
}

function Clients() {
  const t = useT();
  return (
    <section id="clients" className="client-section panel relative h-[344px] pt-4 lg:h-[432px] lg:pt-8">
      <p className={`px-4 lg:px-8 ${label}`}>{t("Clients")}</p>
      <div className="mt-[150px] lg:mt-[192px]">
        <Marquee dur="40s">
          {CLIENTS.map(([name, color]) => (
            <p key={name} className="flex h-[110px] shrink-0 items-center rounded-[200px] px-10 text-[32px] font-medium leading-[0.8] tracking-[-0.04em] lg:h-40 lg:px-16 lg:text-[48px]" style={{ background: color }}>{name}</p>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function Story() {
  const t = useT();
  return (
    <section className="story-section panel relative">
      <div className="flex gap-6 px-4 pb-16 pt-4 lg:h-[496px] lg:justify-between lg:px-8 lg:pb-0 lg:pt-8">
        <span className="text-[24px] font-medium italic tracking-[-0.04em] lg:text-[48px] lg:leading-[48px]">///</span>
        <div className="lg:w-[672px]">
          <p className="text-[26px] font-medium leading-[1.12] tracking-[-0.04em] text-black/[.64] lg:text-[48px] lg:leading-[48px]">
            {t("At Bloomtack, ideas get louder with every sketch, every late-night coffee and a little help from our studio dog. We're designers and builders who sweat the details, shipping bold work with care and craft, one pixel at a time.")}
          </p>
          <BookCall className="mt-6" />
        </div>
      </div>
      <div className="relative mx-auto my-6 flex h-[150px] w-[340px] items-center justify-center lg:my-0 lg:mb-[60px] lg:mt-[60px] lg:h-[260px] lg:w-[640px]">
        <svg viewBox="0 0 640 260" className="absolute inset-0 size-full" fill="none" stroke="#000" strokeWidth="1.6" aria-hidden="true">
          <ellipse cx="320" cy="128" rx="300" ry="112" />
          <ellipse cx="322" cy="122" rx="292" ry="100" transform="rotate(-2 322 122)" />
          <path d="M70 70l-26-18M96 52l-14-22M560 70l26-18M544 52l14-22M70 196l-26 16M570 196l26 16" />
          <path id="ovalArc" d="M150 214 Q320 268 490 214" stroke="none" />
          <text fontFamily="Inter, Noto Sans SC, sans-serif" fontSize="18" fontWeight="500" fill="#000" stroke="none" textAnchor="middle">
            <textPath href="#ovalArc" startOffset="50%">{t("Still sketching")}</textPath>
          </text>
        </svg>
        <p className="relative text-[56px] leading-none lg:text-[120px]">
          <span className="font-serif-d tracking-[-0.03em]">{t("Since")}</span> <span className="font-bold tracking-[-0.06em]">2019</span>
        </p>
      </div>
      <div className="pb-8">
        <Marquee dur="20s">
          {PHOTOS.map((p) => (
            <div key={p.id} className="relative size-[300px] shrink-0 lg:size-[555px]">
              <img src={PIC(p.id, 1110, 1110)} alt="" className="size-full rounded-full object-cover" />
              {p.shape === "note" ? (
                <span className="absolute bottom-[18%] left-[-4%] h-[80px] w-[110px] -rotate-12 lg:h-[110px] lg:w-[150px]" style={{ background: "#fff570" }} />
              ) : (
                <span className="absolute bottom-[20%] right-[2%] h-[90px] w-[80px] lg:h-[124px] lg:w-[110px]" style={{ background: "#ffade4", clipPath: "polygon(0 0,100% 50%,0 100%)" }} />
              )}
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function Services() {
  const t = useT();
  return (
    <section id="services" className="services-section panel relative pb-4 pt-4 lg:h-[848px] lg:pb-8 lg:pt-8">
      <p className={`mb-16 px-4 lg:mb-[192px] lg:px-8 ${label}`}>{t("What We Make")}</p>
      {SERVICES.map((s) => (
        <div key={s.name} className="group flex flex-col lg:flex-row lg:items-center">
          <div className="w-[85%] rounded-r-[48px] p-4 lg:w-[534px] lg:rounded-r-[72px] lg:p-8" style={{ background: s.color }}>
            <h2 className="text-[48px] font-medium leading-[0.92] tracking-[-0.05em] lg:text-[80px] lg:leading-[80px]">{t(s.name)}</h2>
          </div>
          <span className="hidden size-36 items-center justify-center rounded-full opacity-0 -translate-x-8 transition duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100 lg:flex" style={{ background: s.color }}>
            <ArrowUpRight size={56} strokeWidth={2.5} />
          </span>
          <p className="px-4 pb-16 pt-6 text-[16px] font-medium leading-[1.2] tracking-[-0.02em] text-black/[.64] lg:hidden">{t(s.desc)}</p>
        </div>
      ))}
    </section>
  );
}

function Work() {
  const t = useT();
  return (
    <section id="work" className="work-section panel relative pb-4 pt-4 lg:h-[632px] lg:pb-8 lg:pt-8">
      <div className="flex flex-col gap-2 px-4 lg:flex-row lg:px-8">
        <p className={`lg:w-1/2 ${label}`}>{t("Work")}</p>
        <p className="text-[14px] font-medium leading-[1.1] tracking-[-0.02em] text-black/[.64] lg:w-1/2 lg:text-[24px] lg:leading-[24px]">{t("Client work stays private until you say it can go public.")}</p>
      </div>
      <div className="relative mt-[160px] lg:mt-[192px]">
        <Marquee dur="70s" reverse><WorkCards colors={WORK_COLORS} offset={3} /></Marquee>
      </div>
    </section>
  );
}

function Reviews() {
  const t = useT();
  return (
    <section id="reviews" className="reviews-section panel relative pb-12 pt-4 lg:pb-0 lg:pt-8">
      <p className={`px-4 lg:px-8 ${label}`}>{t("Kind Words")}</p>
      <div role="region" aria-label={t("Kind Words")} tabIndex={0} className="review-strip relative mt-[120px] lg:mt-[132px] lg:overflow-x-auto lg:overflow-y-hidden">
        <div className="lg:relative lg:h-[648px] lg:w-[2642px]">
        {REVIEWS.map((r, i) => (
          <figure key={r.name} className={`scallop relative mx-auto flex h-[400px] w-[340px] flex-col p-8 pb-12 ${i ? "-mt-6" : ""} ${r.mobile} lg:absolute lg:mx-0 lg:mt-0 lg:h-[480px] lg:w-[480px] lg:pb-8 ${r.desktop}`} style={{ "--c": r.color } as CSSProperties}>
            <blockquote className="text-[18px] font-medium leading-[1.1] tracking-[-0.02em] lg:text-[24px] lg:leading-[24px]">{t(`“${r.quote}”`)}</blockquote>
            <img src={PIC(r.avatar, 200, 200)} alt="" className="mx-auto mt-10 size-[72px] rounded-full object-cover lg:mt-16 lg:size-[88px]" />
            <figcaption className="mt-auto">
              <h3 className="text-[24px] font-medium leading-none tracking-[-0.04em] lg:text-[32px]">{r.name}</h3>
              <span className="mt-2 block text-[16px] font-medium">{t(r.role)}</span>
            </figcaption>
          </figure>
        ))}
        </div>
      </div>
    </section>
  );
}

function Cta() {
  const t = useT();
  return (
    <section className="cta-section panel relative">
      <div className="flex w-full flex-col items-center gap-4 p-4 lg:flex-row lg:justify-between lg:gap-0 lg:p-8">
        <div className="relative size-[340px] shrink-0 lg:size-[288px]">
          <Zigzag />
          <div className="absolute inset-[12%] flex items-center justify-center rounded-full bg-[#a3daf5]"><ArrowDownRight size={120} strokeWidth={2.5} color="#000" /></div>
        </div>
        <div className="flex min-h-[340px] w-full flex-col items-center justify-center rounded-[100px] bg-[#ffa970] px-6 py-7 text-center lg:min-h-[418px] lg:w-[800px] lg:py-8 lg:rounded-[400px]">
          <p role="heading" aria-level={2} className="cta-title text-[56px] font-medium leading-[0.84] tracking-[-0.05em] lg:text-[80px] lg:leading-[64px]">
            <span className="font-serif-d tracking-[-0.02em]">{t("Let's")}</span><br /><span>{t("make your")}</span><br /><span>{t("mark.")}</span>
          </p>
          <p className="mt-8 w-[260px] text-[14px] font-medium leading-[1.05] tracking-[-0.04em] text-black/[.64] lg:mt-10 lg:w-[340px] lg:text-[16px] lg:leading-[16px]">{t("Catch the eye. Grow the business. Bloomtack makes it happen.")}</p>
          <BookCall className="mt-6 lg:mt-8" />
        </div>
        <div className="relative size-[340px] shrink-0 lg:size-[288px]">
          <Zigzag />
          <div className="absolute inset-[12%] overflow-hidden rounded-full bg-[#a3daf5]"><img src={PIC(1027, 600, 600)} alt="" className="size-full object-cover" /></div>
        </div>
      </div>
    </section>
  );
}

function LinksContact() {
  const t = useT();
  const [toast, setToast] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const copy = (text: string) => {
    try { void navigator.clipboard?.writeText(text); } catch { /* clipboard unavailable */ }
    setToast(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(false), 1600);
  };
  const list = "mt-4 flex flex-col text-[24px] font-medium leading-[1.17] tracking-[-0.04em] lg:mt-8 lg:text-[48px] lg:leading-[56px]";
  const link = "text-black/[.48] transition-colors duration-200 hover:text-black";
  const big = "text-[64px] font-medium leading-none tracking-[-0.06em] lg:text-[120px] lg:leading-[120px]";
  const copyBtn = "mt-3 flex items-center gap-4 text-left text-[24px] font-medium tracking-[-0.04em] lg:mt-4 lg:text-[48px] lg:leading-[48px]";
  return (
    <section id="contact" className="links-section panel relative">
      <div className="grid gap-10 px-4 pt-4 lg:h-[360px] lg:grid-cols-2 lg:gap-0 lg:px-8 lg:pt-8">
        <div>
          <p className={label}>{t("Quick Links")}</p>
          <ul className={list}>
            {QUICK_LINKS.map(([name, href]) => <li key={name}><a href={href} className={link}>{t(name)}</a></li>)}
          </ul>
        </div>
        <div>
          <p className={label}>{t("Studio")}</p>
          <ul className={list}>
            <li>
              <a href="#" className={`inline-flex items-center gap-3 ${link}`}>
                <span>{t("Capabilities Deck")}</span>
                <span className="flex size-8 items-center justify-center rounded-lg bg-[#d747a7] text-[#fff570] lg:size-11 lg:rounded-xl"><ArrowDown size={20} strokeWidth={2.5} /></span>
              </a>
            </li>
            {["Careers", "Privacy Policy", "Terms of Use"].map((name) => <li key={name}><a href="#" className={link}>{t(name)}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="mt-16 hidden lg:mt-[160px] lg:block">
        <Marquee dur="40s">
          {SOCIALS.map(([name, color]) => (
            <a key={name} href="#" className="flex size-[464px] shrink-0 items-center justify-center rounded-full text-[48px] font-medium tracking-[-0.04em]" style={{ background: color }}>{name}</a>
          ))}
        </Marquee>
      </div>
      <div className="mt-16 grid grid-cols-2 px-4 md:grid-cols-3 lg:hidden">
        {SOCIALS.map(([name, color]) => (
          <a key={name} href="#" className="flex aspect-square items-center justify-center rounded-full text-[24px] font-medium tracking-[-0.04em]" style={{ background: color }}>{name}</a>
        ))}
      </div>
      <div className="relative flex flex-col px-4 pt-16 lg:h-[645px] lg:px-8 lg:pt-[161px]">
        <h2 className={big}>{t("Email")}</h2>
        <button type="button" onClick={() => copy("hello@bloomtack.example")} className={copyBtn}><ArrowRight size={40} /><span>hello@bloomtack.example</span></button>
        <h2 className={`mt-10 lg:mt-[80px] ${big}`}>{t("Phone")}</h2>
        <button type="button" onClick={() => copy("+1 (415) 555-0142")} className={copyBtn}><ArrowRight size={40} /><span>+1 (415) 555-0142</span></button>
        <img src={"data:image/svg+xml," + encodeURIComponent(ILLUSTRATION)} alt="" className="mx-auto mt-10 w-full max-w-[600px] lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:w-[min(600px,calc(100vw-680px))]" />
        <p role="status" className={`toast fixed bottom-6 left-1/2 z-50 rounded-xl bg-white px-4 py-2 text-[14px] font-medium shadow-[0_4px_15px_rgba(0,0,0,0.64)] ${toast ? "show" : ""}`}>{t("Copied to clipboard")}</p>
      </div>
    </section>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="flex flex-col gap-[3px]">
      <div className="panel flex h-[64px] items-center overflow-hidden lg:h-[88px]">
        <Marquee dur="30s" className="text-[18px] font-medium tracking-[-0.05em] lg:text-[24px]">
          {[0, 1, 2, 3].map((k) => (
            <span key={k} className="flex shrink-0 items-center gap-10 pr-10">
              <span>{t("© 2026 Bloomtack Studio. All rights reserved.")}</span>
              <Bloom className="size-7" />
            </span>
          ))}
        </Marquee>
      </div>
      <div className="panel flex items-center gap-4 px-4 py-6 lg:h-[269px] lg:gap-8 lg:px-8 lg:py-8">
        <Bloom className="h-[64px] w-[64px] shrink-0 lg:h-[200px] lg:w-[200px]" />
        <span aria-label="Bloomtack" className="wordmark text-[10.5vw] font-black uppercase leading-[0.8] tracking-[-0.07em] lg:text-[min(12.6vw,calc((100vw-296px)/6))]">Bloomtack</span>
      </div>
    </footer>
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
    document.title = lang === "zh" ? ZH["Bloomtack — Bright Web & Brand Studio"] : "Bloomtack — Bright Web & Brand Studio";
  }, [lang]);
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2 });
    let id = 0;
    const raf = (time: number) => { lenis.raf(time); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="bg-black text-black">
        <Header />
        <main id="top" className="flex flex-col gap-[3px] pt-[74px] lg:pt-[82px]">
          <Hero />
          <Clients />
          <Story />
          <Services />
          <Work />
          <Reviews />
          <Cta />
          <LinksContact />
          <Footer />
        </main>
      </div>
    </LangContext.Provider>
  );
}
