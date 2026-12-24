/* index.css
@import url("https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@500&family=Noto+Sans+SC:wght@400;500;600&display=swap");

@import "tailwindcss";
@theme inline {
  --font-sans: "Geist", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-night: #0e0e0c;
  --color-canvas: #f8f7f3;
  --color-ink: #121212;
  --color-ink2: #1b1700;
  --color-muted: #5a5a58;
  --color-magenta: #ff48a4;
  --color-lavender: #ccd7ff;
  --color-lilac: #f0daff;
  --color-orange: #ff5a25;
  --color-olive: #9e8a0f;
  --color-lime: #cdff4e;
  --color-yellow: #dccb30;
  --color-peach: #e8d4c4;
  --color-stone: #efede6;
  --color-chip: rgba(17, 17, 17, 0.05);
  --color-line: rgba(18, 18, 18, 0.12);
}
:root { --margin: clamp(20px, 4vw, 56px); --gutter: clamp(16px, 1.4vw, 24px); --section-y: clamp(85px, 10.85vw, 180px); }
html { background: #0e0e0c; color: #121212; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; font-family: var(--font-sans); }
.display { font-size: clamp(48px, 7.5vw, 112px); font-weight: 500; line-height: 0.95; letter-spacing: -0.035em; max-width: 6.73em; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .display { line-height: 1.3; letter-spacing: 0; }

@keyframes mark-in { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
.mark-in { animation: mark-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) both; }
.mark-in-2 { animation-delay: 0.12s; }
@keyframes caret { 50% { opacity: 0; } }
.caret { display: inline-block; width: 0.06em; height: 0.85em; margin-left: 0.06em; vertical-align: -0.06em; background: currentColor; animation: caret 1s steps(1) infinite; }
.hero-photo { flex: 1 1 0%; min-height: 0; margin: clamp(16px, 2.2vw, 32px) 10px 10px; overflow: hidden; border-radius: 20px; background: #1b1700; }
.hero-photo img { width: 100%; height: 100%; object-fit: cover; animation: mark-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.24s both; }
.work-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
.group:hover .work-photo { transform: scale(1.04); }
.work-tint { position: absolute; inset: 0; mix-blend-mode: multiply; opacity: 0; transition: opacity 0.3s ease; }
.group:hover .work-tint { opacity: 0.55; }
.member-photo { position: absolute; inset: 0; width: 100%; height: 100%; border-radius: 9999px; object-fit: cover; }
.member-photo.duo { filter: grayscale(1) contrast(1.08); mix-blend-mode: multiply; }
.member-photo.full { opacity: 0; transition: opacity 0.3s ease; }
.group:hover .member-photo.full { opacity: 1; }
.card-cta { opacity: 0; transform: translateY(72px); transition: transform 0.46s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.26s cubic-bezier(0.22, 1, 0.36, 1); }
.group:hover .card-cta { opacity: 1; transform: none; }
.pop { opacity: 0; transform: translateY(12px) scale(0.92); transition: opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1), transform 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
.pop.in { opacity: 1; transform: none; }
@keyframes menu-in { from { transform: translateY(-100%); } to { transform: none; } }
.menu-in { animation: menu-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
.skip { position: absolute; left: 16px; top: -100px; z-index: 1000; transition: top 0.2s cubic-bezier(0.22, 1, 0.36, 1); }
.skip:focus { top: 16px; }
.lang-btn { border-radius: 9999px; padding: 6px 10px; font-size: 13px; font-weight: 500; line-height: 1; color: #1b1700; transition: background-color 0.22s ease, color 0.22s ease; }
.lang-btn[aria-pressed="true"] { background: #1b1700; color: #ffffff; }
.no-bar { scrollbar-width: none; }
.no-bar::-webkit-scrollbar { display: none; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } .pop { opacity: 1; transform: none; } }
*/
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode, type Ref } from "react";
import { motion } from "motion/react";
import { ArrowUp, ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";

/* ---------- language ---------- */
type Lang = "en" | "zh";
type T = (s: string) => string;
const ZH: Record<string, string> = {
  "Tondo — Studio + Fieldwork": "Tondo——工作室 + 田野创作",
  "Skip to content": "跳到正文",
  "Tondo — independent brand, type and motion studio": "Tondo——独立品牌、字体与动态设计工作室",
  "Studio + Fieldwork": "工作室 + 田野创作",
  "A stubborn": "一种固执的",
  "Practice.": "做法。",
  "Tondo is a studio and a shared workbench. We help cultural brands find a shape of their own, using the same sketch-first methods our members trust every day.": "Tondo 是一间工作室，也是一张共用的工作台。我们帮文化品牌找到属于自己的形状，用的就是成员们每天都在用的「先画草图」的方法。",
  "Read our working notes": "读读我们的工作笔记",
  "Portrait of Margit Olander": "Margit Olander 的肖像",
  "A designer pinning sketches to a studio wall": "设计师在工作室墙上钉草图",
  "Gallery wall of framed black-and-white photographs": "挂满黑白照片的画廊墙",
  "Ferry crossing a grey bay": "驶过灰色海湾的渡轮",
  "Studio microphone in a radio booth": "电台录音间里的话筒",
  "Stack of hardback books": "一摞精装书",
  "Adults painting together at a workshop table": "围坐在工作台边画画的成年人",
  "Our founder": "创始人",
  "A Budapest-born art director, type designer and teacher who uses drawing, systems thinking and twenty years of print work to help teams see their brand plainly and make bolder calls.": "出生于布达佩斯的艺术总监、字体设计师和老师。她用手绘、系统思维和二十年的印刷经验，帮团队把自己的品牌看清楚，再做更大胆的决定。",
  "Read her story": "读她的故事",
  "Made by": "成就它的，",
  "the truly": "是一群真正",
  "Curious.": "好奇的人。",
  "Meet the members": "认识成员",
  "Brand Strategy": "品牌策略",
  "Motion Design": "动态设计",
  "Type & Lettering": "字体与手写字",
  "Creative Code": "创意编程",
  "Illustration": "插画",
  "3D & Spatial": "三维与空间",
  "Photography": "摄影",
  "Product Design": "产品设计",
  "Sound Design": "声音设计",
  "Editorial Design": "编辑设计",
  "Research & Naming": "研究与命名",
  "Art Direction": "艺术指导",
  "Packaging": "包装设计",
  "Engineering": "工程开发",
  "Studio Operations": "工作室运营",
  "Where we": "我们把时间",
  "spend our hours.": "花在这里。",
  "Identity": "识别",
  "Identity & Type Lab": "识别与字体实验室",
  "Brand systems · Custom lettering · Naming workshops · Guidelines": "品牌系统 · 定制字体 · 命名工作坊 · 品牌规范",
  "Motion": "动态",
  "Motion & Screen Lab": "动态与屏幕实验室",
  "Title sequences · Product films · Interface motion · Sound logos · Editing": "片头字幕 · 产品短片 · 界面动效 · 声音标识 · 剪辑",
  "Recent": "近期",
  "Work.": "作品。",
  "Full archive": "全部作品",
  "Culture": "文化",
  "Transport": "交通",
  "Audio": "音频",
  "Publishing": "出版",
  "Education": "教育",
  "What": "客户",
  "clients say.": "怎么说。",
  "Previous quote": "上一条",
  "Next quote": "下一条",
  "Working with Margit and the members changed how our whole team talks about the gallery. They found a mark that feels like the building and the sea at once.": "和 Margit 及成员们合作之后，我们整个团队谈论美术馆的方式都变了。他们找到的标志，既像这栋建筑，也像门外的海。",
  "Director, Saltmarsh Gallery": "Saltmarsh Gallery 馆长",
  "Tondo took a timetable-heavy brand and gave it a pulse. Every screen, ticket and hull livery now speaks with one calm, confident voice.": "Tondo 把一个满是时刻表的品牌做出了心跳。现在每块屏幕、每张船票、每艘船的涂装，都用同一种沉稳而自信的语气说话。",
  "Head of Brand, Northbound Ferries": "Northbound Ferries 品牌负责人",
  "They listened to hours of our shows before drawing a single line. The identity sounds like us, which is a strange thing to say about a logo.": "他们先听了好几个小时我们的节目，才落下第一笔。这套识别「听起来」就像我们——拿这个词形容标志有点怪，但事实如此。",
  "Founder, Lowtide FM": "Lowtide FM 创始人",
  "Patient, sharp and genuinely funny to work with. Our new covers sold out the first print run in nine days.": "耐心、敏锐，合作起来还真的很有趣。换上新封面后，第一版印量九天就卖完了。",
  "Publisher, Paperweight Press": "Paperweight Press 出版人",
  "The motion lab built us a title system our tutors actually enjoy using. Enrolment films finally look like the school feels.": "动态实验室给我们做了一套片头系统，老师们是真心喜欢用。招生短片终于和学校给人的感觉一致了。",
  "Dean, Atlas Night School": "Atlas Night School 院长",
  "Let's make the bolder version.": "一起做更大胆的那一版。",
  "Let's draw your next shape.": "一起画出你的下一个形状。",
  "Let's name the next big thing.": "一起给下一件大事起名。",
  "Let's move people, literally.": "一起让画面真的动起来。",
  "Let's start with a sketch.": "从一张草图开始吧。",
  "Let's build something brave.": "一起做点勇敢的事。",
  "Start a project": "开始合作",
  "An independent brand, type and motion studio for teams ready to make the less timid version of the work. Run calmly, by senior makers.": "一间独立的品牌、字体与动态设计工作室，服务那些愿意把作品做得不那么保守的团队。由资深创作者从容运营。",
  "Studio": "工作室",
  "Social": "社交",
  "Legal": "法务",
  "Work": "作品",
  "Approach": "方法",
  "Members": "成员",
  "Privacy policy": "隐私政策",
  "Accessibility": "无障碍",
  "© 2026 Tondo Studio. An independent collective of designers, animators and writers.": "© 2026 Tondo Studio。一个由设计师、动画师和写作者组成的独立集体。",
  "Home": "首页",
  "Menu": "菜单",
  "Close menu": "关闭菜单",
  "Language": "语言",
  "Back to top": "回到顶部"
};
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

/* ---------- data ---------- */
const NAV = ["Home", "Work", "Approach", "Members", "Start a project"];
const MEMBERS = [
  { name: "Maren", role: "Brand Strategy", bg: "#f0daff", photo: "https://images.unsplash.com/photo-1711574786585-18d57330f110?w=240&h=240&fit=crop&crop=faces&q=80&auto=format" },
  { name: "Idris", role: "Motion Design", bg: "#ff48a4", photo: "https://images.unsplash.com/photo-1758523671918-cfe797ba54cb?w=240&h=240&fit=crop&crop=faces&q=80&auto=format" },
  { name: "Oona", role: "Type & Lettering", bg: "#9e8a0f", photo: "https://images.unsplash.com/photo-1595085610978-b5e35eb24dcf?w=240&h=240&fit=crop&crop=faces&q=80&auto=format" },
  { name: "Teo", role: "Creative Code", bg: "#ccd7ff", photo: "https://images.unsplash.com/photo-1674851993962-5ea73166e6dd?w=240&h=240&fit=crop&crop=faces&q=80&auto=format" },
  { name: "Saskia", role: "Illustration", bg: "#cdff4e", photo: "https://images.unsplash.com/photo-1757348665310-0b68ed0ebc30?w=240&h=240&fit=crop&crop=faces&q=80&auto=format" },
  { name: "Ravi", role: "3D & Spatial", bg: "#ff5a25", photo: "https://images.unsplash.com/photo-1649433658557-54cf58577c68?w=240&h=240&fit=crop&crop=faces&q=80&auto=format" },
  { name: "Lumi", role: "Photography", bg: "#ff48a4", photo: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=240&h=240&fit=crop&crop=faces&q=80&auto=format" },
  { name: "Benedikt", role: "Product Design", bg: "#ff5a25", photo: "https://images.unsplash.com/photo-1758598497192-15ffa411c3de?w=240&h=240&fit=crop&crop=faces&q=80&auto=format" },
  { name: "Kaia", role: "Sound Design", bg: "#ccd7ff", photo: "https://images.unsplash.com/photo-1779406338046-53c3e1061dda?w=240&h=240&fit=crop&crop=faces&q=80&auto=format" },
  { name: "Nils", role: "Editorial Design", bg: "#9e8a0f", photo: "https://images.unsplash.com/photo-1651684215020-f7a5b6610f23?w=240&h=240&fit=crop&crop=faces&q=80&auto=format" },
  { name: "Priya", role: "Research & Naming", bg: "#cdff4e", photo: "https://images.unsplash.com/photo-1768221677463-191fc4e15690?w=240&h=240&fit=crop&crop=faces&q=80&auto=format" },
  { name: "Joaquin", role: "Art Direction", bg: "#f0daff", photo: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=240&h=240&fit=crop&crop=faces&q=80&auto=format" },
  { name: "Hedda", role: "Packaging", bg: "#f0daff", photo: "https://images.unsplash.com/photo-1652394871044-dec10bff6158?w=240&h=240&fit=crop&crop=faces&q=80&auto=format" },
  { name: "Femi", role: "Engineering", bg: "#cdff4e", photo: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=240&h=240&fit=crop&crop=faces&q=80&auto=format" },
  { name: "Wren", role: "Studio Operations", bg: "#ff48a4", photo: "https://images.unsplash.com/photo-1694299352873-0c29d862e87a?w=240&h=240&fit=crop&crop=faces&q=80&auto=format" },
];
const WORK = [
  { label: "Culture", title: "Saltmarsh Gallery", bg: "#ff5a25", fg: "#ccd7ff", aspect: "aspect-[1.79/1]", place: "md:col-span-2 md:w-[68.15%]", img: "https://images.unsplash.com/photo-1782879306468-8f41f4675205?w=1600&h=894&q=80&auto=format&fit=crop", pos: "center", alt: "Gallery wall of framed black-and-white photographs" },
  { label: "Transport", title: "Northbound Ferries", bg: "#cdff4e", fg: "#ff5a25", aspect: "aspect-[0.8/1]", place: "md:row-span-2", img: "https://images.unsplash.com/photo-1750882901109-98d2db0404f6?w=900&h=1125&q=80&auto=format&fit=crop", pos: "65% center", alt: "Ferry crossing a grey bay" },
  { label: "Audio", title: "Lowtide FM", bg: "#ff48a4", fg: "#cdff4e", aspect: "aspect-[1.2/1]", place: "", img: "https://images.unsplash.com/photo-1627667050025-be23c83837e9?w=1100&h=917&q=80&auto=format&fit=crop", pos: "center", alt: "Studio microphone in a radio booth" },
  { label: "Publishing", title: "Paperweight Press", bg: "#ccd7ff", fg: "#333333", aspect: "aspect-[1.2/1]", place: "", img: "https://images.unsplash.com/photo-1670836037273-1da88ca47acd?w=1100&h=917&q=80&auto=format&fit=crop", pos: "center", alt: "Stack of hardback books" },
  { label: "Education", title: "Atlas Night School", bg: "#9e8a0f", fg: "#f0daff", aspect: "aspect-[1.79/1]", place: "md:col-span-2 md:ml-[20.7%] md:w-[68.15%]", img: "https://images.unsplash.com/photo-1757085242652-f8cd4d3de889?w=1600&h=894&q=80&auto=format&fit=crop", pos: "center", alt: "Adults painting together at a workshop table" },
];
const QUOTES = [
  { text: "Working with Margit and the members changed how our whole team talks about the gallery. They found a mark that feels like the building and the sea at once.", name: "Ottilie Brandt", role: "Director, Saltmarsh Gallery" },
  { text: "Tondo took a timetable-heavy brand and gave it a pulse. Every screen, ticket and hull livery now speaks with one calm, confident voice.", name: "Kwame Asante", role: "Head of Brand, Northbound Ferries" },
  { text: "They listened to hours of our shows before drawing a single line. The identity sounds like us, which is a strange thing to say about a logo.", name: "Mira Okafor", role: "Founder, Lowtide FM" },
  { text: "Patient, sharp and genuinely funny to work with. Our new covers sold out the first print run in nine days.", name: "Jonas Halvorsen", role: "Publisher, Paperweight Press" },
  { text: "The motion lab built us a title system our tutors actually enjoy using. Enrolment films finally look like the school feels.", name: "Celia Moreau", role: "Dean, Atlas Night School" },
];
const PHRASES = [
  { en: "Let's make the bolder version.", zh: "一起做更大胆的那一版。", bg: "#e8d4c4" },
  { en: "Let's draw your next shape.", zh: "一起画出你的下一个形状。", bg: "#dccb30" },
  { en: "Let's name the next big thing.", zh: "一起给下一件大事起名。", bg: "#f0daff" },
  { en: "Let's move people, literally.", zh: "一起让画面真的动起来。", bg: "#ff5a25" },
  { en: "Let's start with a sketch.", zh: "从一张草图开始吧。", bg: "#cdff4e" },
  { en: "Let's build something brave.", zh: "一起做点勇敢的事。", bg: "#ff48a4" },
];
const FOOTER_COLS = [
  { title: "Studio", links: ["Work", "Approach", "Members", "Start a project"] },
  { title: "Social", links: ["Instagram", "Are.na"] },
  { title: "Legal", links: ["Privacy policy", "Accessibility"] },
];

/* ---------- shared pieces ---------- */
function Wordmark() {
  return (
    <svg viewBox="0 0 1420 250" fill="currentColor" role="img" aria-label="Tondo" className="block h-auto w-full">
      <path d="M0 0h250v80H165v170H85V80H0z" />
      <path d="M0 80h85a85 85 0 0 1-85 85z" />
      <path fillRule="evenodd" d="M405 0a125 125 0 1 1 0 250a125 125 0 1 1 0-250zM370 90v70h70V90z" />
      <path d="M560 0h80v250h-80zM730 0h80v250h-80zM640 0l90 170v80L640 80z" />
      <path fillRule="evenodd" d="M840 0h125a125 125 0 0 1 0 250H840zM920 70v110h35a55 55 0 0 0 0-110z" />
      <path fillRule="evenodd" d="M1120 0h190v30h30v30h30v190h-250zM1245 65a60 60 0 1 1 0 120a60 60 0 1 1 0-120z" />
      <path fillRule="evenodd" d="M1398 4a18 18 0 1 1 0 36a18 18 0 1 1 0-36zM1398 10a12 12 0 1 0 0 24a12 12 0 1 0 0-24z" />
      <path d="M1394 18h8v8h-8z" />
    </svg>
  );
}
const TAGLINE = "mt-[0.18em] text-[clamp(20px,4.3vw,62px)] font-semibold uppercase leading-none tracking-[-0.02em]";

function TextLink({ label, className = "" }: { label: string; className?: string }) {
  const t = useT();
  return (
    <a href="#" className={`group inline-flex items-center gap-3 border-b-2 border-ink pb-1.5 pt-0.5 text-[clamp(20px,1.8vw,25.92px)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink ${className}`}>
      {t(label)}
      <ArrowUpRight size={20} strokeWidth={2.25} className="text-magenta transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}
function Chip({ label }: { label: string }) {
  const t = useT();
  return (
    <span className="inline-flex items-center gap-2 rounded-[100px] bg-chip px-3 py-[9px] font-mono text-xs font-medium uppercase tracking-[0.1em] text-ink">
      <span className="size-1.5 rounded-full bg-magenta" />
      {t(label)}
    </span>
  );
}
const WRAP = "mx-auto max-w-[1440px] px-[var(--margin)]";

/* ---------- sections ---------- */
function Hero() {
  const t = useT();
  /* the visually hidden h1 lives at the top of <main> (see App) */
  return (
    <section className="sticky top-0 z-0 h-[calc(min(100vw-50px,100vh)+24px)] bg-magenta text-black">
      <div className="flex h-full flex-col">
        <div className="px-[10px] pt-[10px]">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            <Wordmark />
          </motion.div>
          <motion.p className={TAGLINE} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}>
            {t("Studio + Fieldwork")}
          </motion.p>
        </div>
        <div className="hero-photo">
          <img src="https://images.unsplash.com/photo-1753164597532-43e1e15950bb?w=2000&h=1100&q=80&auto=format&fit=crop" alt={t("A designer pinning sketches to a studio wall")} />
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  const t = useT();
  return (
    <section className="py-[var(--section-y)]">
      <div className={`${WRAP} grid grid-cols-12 gap-x-[var(--gutter)] gap-y-10`}>
        <h2 className="display col-span-12 md:col-span-6">
          <span className="block">{t("A stubborn")}</span>
          <span className="block text-muted">{t("Practice.")}</span>
        </h2>
        <div className="col-span-12 md:col-start-8 md:col-span-5">
          <p className="text-[17px] leading-[1.5] tracking-[-0.005em] md:text-lg">
            {t("Tondo is a studio and a shared workbench. We help cultural brands find a shape of their own, using the same sketch-first methods our members trust every day.")}
          </p>
          <TextLink label="Read our working notes" className="mt-8 md:mt-[34px]" />
        </div>
      </div>
    </section>
  );
}

function Founder() {
  const t = useT();
  return (
    <section className="pb-[var(--section-y)]">
      <div className={`${WRAP} grid grid-cols-12 items-center gap-x-[var(--gutter)] gap-y-10`}>
        <div className="col-span-12 aspect-[0.8/1] overflow-hidden rounded-[24px] bg-stone md:col-span-5">
          <img src="https://images.unsplash.com/photo-1748015879337-ef95556c3749?w=1100&h=1375&q=80&auto=format&fit=crop" alt={t("Portrait of Margit Olander")} className="size-full object-cover" />
        </div>
        <div className="col-span-12 md:col-start-7 md:col-span-5">
          <Chip label="Our founder" />
          <h2 className="display mt-6 md:mt-8">
            <span className="block">Margit</span>
            <span className="block">Olander.</span>
          </h2>
          <p className="mt-6 max-w-[552px] text-[17px] leading-[1.5] tracking-[-0.005em] md:mt-8 md:text-lg">
            {t("A Budapest-born art director, type designer and teacher who uses drawing, systems thinking and twenty years of print work to help teams see their brand plainly and make bolder calls.")}
          </p>
          <TextLink label="Read her story" className="mt-8" />
        </div>
      </div>
    </section>
  );
}

function MemberCard({ m }: { m: (typeof MEMBERS)[number] }) {
  const t = useT();
  return (
    <a
      href="#"
      style={{ "--card": m.bg } as CSSProperties}
      className="group relative flex h-[171px] w-[calc(50%-6px)] flex-col justify-between overflow-hidden rounded-[20px] bg-canvas p-5 transition-[background] duration-300 hover:bg-[var(--card)] md:h-[274px] md:w-[calc((100%-48px)/4)] md:p-7"
    >
      <span className="relative size-14 overflow-hidden rounded-[100px] md:size-[100px]" style={{ backgroundColor: m.bg }}>
        <img loading="lazy" decoding="async" alt={m.name} src={m.photo} className="member-photo duo" />
        <img loading="lazy" decoding="async" alt="" src={m.photo} className="member-photo full" />
      </span>
      <span>
        <span className="block text-[clamp(18px,1.6vw,23.04px)] font-medium leading-[1.15] tracking-[-0.02em]">{m.name}</span>
        <span className="mt-1.5 block font-mono text-xs font-medium uppercase tracking-[0.1em] text-[rgba(27,23,0,0.55)]">{t(m.role)}</span>
      </span>
      <span className="card-cta absolute bottom-5 right-5 grid size-[45px] place-items-center rounded-[100px] bg-canvas text-magenta md:bottom-7 md:right-7">
        <ArrowUpRight size={20} strokeWidth={2.25} />
      </span>
    </a>
  );
}

function Collective() {
  const t = useT();
  const rows = [MEMBERS.slice(0, 4), MEMBERS.slice(4, 8), MEMBERS.slice(8, 12), MEMBERS.slice(12)];
  return (
    <section className="bg-lavender py-[var(--section-y)] text-ink2">
      <div className={`${WRAP} flex flex-col gap-3 md:gap-4`}>
        <div className="mb-11 flex flex-wrap items-end justify-between gap-6 md:mb-[85px]">
          <h2 className="display">
            <span className="block">{t("Made by")}</span>
            <span className="block">{t("the truly")}</span>
            <span className="block text-magenta">{t("Curious.")}</span>
          </h2>
          <TextLink label="Meet the members" />
        </div>
        {rows.map((row, i) => (
          <div key={i} className="flex flex-wrap gap-3 md:flex-nowrap md:gap-4">
            {row.map((m) => <MemberCard key={m.name} m={m} />)}
            {row.length === 3 && <span aria-hidden="true" className="hidden md:block md:w-[calc((100%-48px)/4)]" />}
          </div>
        ))}
      </div>
    </section>
  );
}

function Labs() {
  const t = useT();
  const labs = [
    { chip: "Identity", title: "Identity & Type Lab", text: "Brand systems · Custom lettering · Naming workshops · Guidelines" },
    { chip: "Motion", title: "Motion & Screen Lab", text: "Title sequences · Product films · Interface motion · Sound logos · Editing" },
  ];
  return (
    <section className="pb-[clamp(24px,6.5vw,110px)] pt-[var(--section-y)]">
      <div className={`${WRAP} flex flex-col`}>
        <h2 className="display">
          <span className="block">{t("Where we")}</span>
          <span className="block text-muted">{t("spend our hours.")}</span>
        </h2>
        <div className="mt-14 grid grid-cols-1 gap-6 md:mt-[86px] md:grid-cols-2">
          {labs.map((l) => (
            <article key={l.title} className="rounded-[24px] border border-line bg-white p-7 md:p-[43.2px]">
              <Chip label={l.chip} />
              <h3 className="mt-6 text-[clamp(24px,2.4vw,34.56px)] font-medium leading-[1.1] tracking-[-0.025em] md:mt-8">{t(l.title)}</h3>
              <p className="mt-5 max-w-[467px] text-base leading-[1.55] text-muted">{t(l.text)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  const t = useT();
  return (
    <section className="pb-[var(--section-y)] pt-[clamp(24px,6.9vw,115px)]">
      <div className={`${WRAP} flex flex-col`}>
        <header className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="display">
            <span className="block">{t("Recent")}</span>
            <span className="block text-muted">{t("Work.")}</span>
          </h2>
          <TextLink label="Full archive" />
        </header>
        <div className="mt-12 grid grid-cols-1 gap-y-14 md:mt-[72px] md:grid-cols-2 md:gap-x-[11.9%] md:gap-y-24">
          {WORK.map((w) => (
            <a key={w.title} href="#" className={`group block ${w.place}`}>
              <div className={`relative overflow-hidden rounded-[20px] ${w.aspect}`} style={{ backgroundColor: w.bg }}>
                <img loading="lazy" decoding="async" alt={t(w.alt)} src={w.img} className="work-photo" style={{ objectPosition: w.pos }} />
                <span className="work-tint" style={{ backgroundColor: w.bg }} />
                <span className="card-cta absolute bottom-6 right-6 grid size-14 place-items-center rounded-[100px] bg-canvas text-magenta">
                  <ArrowUpRight size={24} strokeWidth={2.25} />
                </span>
              </div>
              <span className="mt-[22px] block font-mono text-xs font-medium uppercase tracking-[0.1em] text-muted">{t(w.label)}</span>
              <h3 className="mt-1.5 text-[clamp(28px,3.333vw,48px)] font-medium leading-[1.05] tracking-[-0.02em]">{w.title}</h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Quotes() {
  const t = useT();
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  };
  useEffect(update, []);
  const go = (dir: number) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 30), behavior: "smooth" });
  };
  const btn = (on: boolean) => `grid size-12 place-items-center rounded-full transition-[background,color] duration-300 ${on ? "bg-canvas text-ink" : "bg-white/10 text-white/30"}`;
  return (
    <section className="overflow-hidden bg-night py-[var(--section-y)] text-white">
      <div className="mx-auto flex max-w-[1440px] items-end justify-between gap-6 px-[var(--margin)]">
        <h2 className="display">
          <span className="block">{t("What")}</span>
          <span className="block text-white/45">{t("clients say.")}</span>
        </h2>
        <div className="flex shrink-0 gap-3">
          <button aria-label={t("Previous quote")} className={btn(!edge.start)} disabled={edge.start} onClick={() => go(-1)}><ChevronLeft size={20} /></button>
          <button aria-label={t("Next quote")} className={btn(!edge.end)} disabled={edge.end} onClick={() => go(1)}><ChevronRight size={20} /></button>
        </div>
      </div>
      <div ref={track} onScroll={update} className="no-bar mt-14 flex snap-x gap-[30px] overflow-x-auto px-[var(--margin)] md:mt-[86px]">
        {QUOTES.map((q) => (
          <figure key={q.name} className="relative flex h-[380px] w-[min(730px,calc(100vw-40px))] shrink-0 snap-start flex-col justify-between rounded-[24px] bg-canvas p-8 text-ink md:p-12">
            <svg viewBox="0 0 50 36" fill="currentColor" className="absolute right-8 top-8 h-9 w-[50px] text-magenta md:right-10 md:top-10">
              <path d="M0 36V18C0 7 6 1 18 0v8c-6 1-9 5-9 10h9v18zM28 36V18C28 7 34 1 46 0v8c-6 1-9 5-9 10h9v18z" />
            </svg>
            <blockquote className="pr-[72px] text-[clamp(20px,1.9vw,27.36px)] font-medium leading-[1.22] tracking-[-0.015em]">{t(q.text)}</blockquote>
            <figcaption className="pt-8">
              <span className="block text-base font-medium">{q.name}</span>
              <span className="block text-sm text-muted">{t(q.role)}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Cta() {
  const t = useT();
  const { lang } = useContext(LangContext);
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let idx = 0, n = 0, del = false, timer = 0;
    const phrase = () => (lang === "zh" ? PHRASES[idx].zh : PHRASES[idx].en);
    if (reduce) { setI(0); setText(phrase()); return; }
    setI(0); setText("");
    const tick = () => {
      const p = Array.from(phrase());
      if (!del) {
        n++;
        setText(p.slice(0, n).join(""));
        if (n >= p.length) { del = true; timer = window.setTimeout(tick, 1600); return; }
        timer = window.setTimeout(tick, 70);
      } else {
        n--;
        setText(p.slice(0, n).join(""));
        if (n <= 0) { del = false; idx = (idx + 1) % PHRASES.length; setI(idx); }
        timer = window.setTimeout(tick, n <= 0 ? 300 : 35);
      }
    };
    timer = window.setTimeout(tick, 400);
    return () => window.clearTimeout(timer);
  }, [lang]);
  return (
    <section className="py-[var(--section-y)] text-ink2" style={{ backgroundColor: PHRASES[i].bg, transition: "background-color 1.2s ease" }}>
      <div className={WRAP}>
        <h2 className="display min-h-[3.15em] !max-w-none !leading-[1.05]">
          {text}
          <span className="caret" />
        </h2>
        <motion.div
          className="mt-10 inline-block"
          initial={{ opacity: 0, y: 12, scale: 0.92 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <a href="#" className="inline-flex h-[49px] items-center rounded-full bg-ink2 px-[22px] text-sm font-medium text-canvas transition-[background,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-ink">
            {t("Start a project")}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function Footer({ footerRef }: { footerRef: Ref<HTMLDivElement> }) {
  const t = useT();
  return (
    <div ref={footerRef} className="fixed inset-x-0 bottom-0 z-[5]">
      <footer className="bg-night text-white">
        <div className="mx-auto flex max-w-[1440px] flex-col px-[var(--margin)] pb-10 pt-20 md:pt-28">
          <Wordmark />
          <p className={TAGLINE}>{t("Studio + Fieldwork")}</p>
          <div className="mt-14 grid grid-cols-12 gap-x-[var(--gutter)] gap-y-8 md:mt-[100px]">
            <p className="col-span-12 max-w-[403px] text-base leading-[1.55] text-white/55 md:col-span-5">
              {t("An independent brand, type and motion studio for teams ready to make the less timid version of the work. Run calmly, by senior makers.")}
            </p>
            {FOOTER_COLS.map((c, i) => (
              <div key={c.title} className={`col-span-6 md:col-span-2 ${i === 0 ? "md:col-start-7" : ""}`}>
                <span className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-white/45">{t(c.title)}</span>
                <ul className="mt-4 flex flex-col gap-[5px]">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-[13px] font-medium uppercase tracking-[0.04em] text-white transition-colors duration-150 hover:text-white/55">{t(l)}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-14 font-mono text-xs font-medium uppercase tracking-[0.1em] text-white/45 md:mt-[100px]">
            {t("© 2026 Tondo Studio. An independent collective of designers, animators and writers.")}
          </p>
        </div>
      </footer>
    </div>
  );
}

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="flex items-center">
      <button data-lang="en" className="lang-btn" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      <button data-lang="zh" className="lang-btn" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

function PillNav({ onMenu, open }: { onMenu: () => void; open: boolean }) {
  const t = useT();
  const [active, setActive] = useState(0);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const [ind, setInd] = useState({ x: 0, w: 0 });
  useEffect(() => {
    const place = () => {
      const a = links.current[active];
      if (a) setInd({ x: a.offsetLeft, w: a.offsetWidth });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active, t]);
  return (
    <header className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2">
      <div className="flex items-center gap-1 rounded-full bg-white py-1.5 pl-2 pr-1.5 shadow-[0_2px_8px_rgba(0,0,0,0.10),0_8px_40px_rgba(0,0,0,0.26)]">
        <nav className="relative hidden md:flex">
          <span
            className="absolute inset-y-0 left-0 rounded-full bg-ink2"
            style={{ width: ind.w, transform: `translateX(${ind.x}px)`, transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1), width 0.4s cubic-bezier(0.22,1,0.36,1)" }}
          />
          {NAV.map((l, i) => (
            <a
              key={l}
              href="#"
              ref={(el) => { links.current[i] = el; }}
              onClick={(e) => { e.preventDefault(); setActive(i); }}
              className={`relative z-10 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-[220ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${i === active ? "text-white" : "text-ink2 hover:text-muted"}`}
            >
              {t(l)}
            </a>
          ))}
        </nav>
        <button className="px-4 py-2 text-sm font-medium text-ink2 md:hidden" aria-expanded={open} onClick={onMenu}>{t("Menu")}</button>
        <span className="mx-1 h-5 w-px bg-line" />
        <LangSwitch />
      </div>
    </header>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const t = useT();
  return (
    <div className="menu-in fixed inset-0 z-[110] flex flex-col bg-night p-[var(--margin)] text-white md:hidden">
      <div className="flex justify-end">
        <button aria-label={t("Close menu")} onClick={onClose}><X size={28} /></button>
      </div>
      <nav className="mt-10 flex flex-col gap-2">
        {NAV.map((l) => (
          <a key={l} href="#" onClick={onClose} className="text-[44px] font-medium leading-[1.1] tracking-[-0.035em]">{t(l)}</a>
        ))}
      </nav>
    </div>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>(() => {
    try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; }
  });
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* ignore */ }
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Tondo — Studio + Fieldwork"] : "Tondo — Studio + Fieldwork";
  }, [lang]);

  const footerRef = useRef<HTMLDivElement>(null);
  const [footerH, setFooterH] = useState(0);
  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setFooterH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > document.documentElement.scrollHeight - window.innerHeight - footerH);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [footerH]);

  const [open, setOpen] = useState(false);
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <SkipLink />
      <main id="top" className="relative z-10" style={{ marginBottom: footerH }}>
        <HiddenTitle />
        <div className="relative z-10">
          <Hero />
          <div id="content" className="relative z-10 -mt-6 rounded-t-[24px] bg-canvas shadow-[0_-40px_80px_-30px_rgba(0,0,0,0.18)]">
            <Philosophy />
            <Founder />
            <Collective />
            <Labs />
            <Work />
            <Quotes />
            <Cta />
          </div>
        </div>
      </main>
      <Footer footerRef={footerRef} />
      <PillNav open={open} onMenu={() => setOpen(true)} />
      <button
        aria-label={lang === "zh" ? ZH["Back to top"] : "Back to top"}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-[14px] right-[26px] z-[90] hidden size-[45px] place-items-center rounded-full bg-white text-ink2 shadow-[0_8px_32px_rgba(0,0,0,0.18)] transition-[opacity,transform] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:grid ${showTop ? "" : "pointer-events-none translate-y-4 opacity-0"}`}
      >
        <ArrowUp size={18} />
      </button>
      {open && <MobileMenu onClose={() => setOpen(false)} />}
    </LangContext.Provider>
  );
}

function HiddenTitle() {
  const t = useT();
  return <h1 className="sr-only">{t("Tondo — independent brand, type and motion studio")}</h1>;
}

function SkipLink(): ReactNode {
  const t = useT();
  return (
    <a href="#content" className="skip inline-flex h-[45px] items-center rounded-full bg-ink px-[18px] text-sm font-medium text-canvas">
      {t("Skip to content")}
    </a>
  );
}
