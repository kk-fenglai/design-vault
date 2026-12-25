/* index.css
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap");
@import url("https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;600&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Poppins", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-background: #e7e7e4;
  --color-ink: #000000;
  --color-muted: #8b8b89;
  --color-silver: #b9b9b7;
  --color-blue: #424b9b;
  --color-blue-soft: #6f75b2;
}
html { background: #e7e7e4; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; font-family: var(--font-sans); }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .cta-title { line-height: 1.4; }

.duo { position: relative; overflow: hidden; isolation: isolate; background: #424b9b; clip-path: inset(0 0 0 0); transition: clip-path 0.6s cubic-bezier(0.5, 0.5, 0, 1); }
.duo img { display: block; width: 100%; height: 100%; object-fit: cover; filter: grayscale(1) contrast(1.08); transition: filter 0.6s cubic-bezier(0.5, 0.5, 0, 1); }
.duo::after { content: ""; position: absolute; inset: 0; background: #424b9b; mix-blend-mode: lighten; pointer-events: none; transition: opacity 0.6s cubic-bezier(0.5, 0.5, 0, 1); }
.cap { transition: transform 0.6s cubic-bezier(0.5, 0.5, 0, 1); }
.cap > * { transition: color 0.6s cubic-bezier(0.5, 0.5, 0, 1); }
@media (hover: hover) {
  .card:hover .duo { clip-path: inset(0 0 16px 0); }
  .card:hover .duo img { filter: none; }
  .card:hover .duo::after { opacity: 0; }
  .card:hover .cap { transform: translateY(-16px); }
  .card:hover .cap > * { color: #000000; }
}
.reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
.reveal.in { opacity: 1; transform: none; }
.reveal-h { transition-delay: 0.1s; }
.line { transform: scaleX(0); transition: transform 2.6s cubic-bezier(0.455, 0.03, 0.515, 0.955) 0.6s; }
.line.in { transform: scaleX(1); }
.slide { opacity: 0; transition: opacity 1s ease; }
.slide.on { opacity: 1; }
.menu { transform: translateY(-100%); visibility: hidden; transition: transform 0.6s cubic-bezier(0.5, 0.5, 0, 1), visibility 0s linear 0.6s; }
.menu.open { transform: none; visibility: visible; transition: transform 0.6s cubic-bezier(0.5, 0.5, 0, 1), visibility 0s; }
.float-logo { transform: translateY(-100%); opacity: 0; pointer-events: none; transition: transform 0.6s cubic-bezier(0.5, 0.5, 0, 1), opacity 0.6s cubic-bezier(0.5, 0.5, 0, 1); }
.float-logo.show { transform: none; opacity: 1; pointer-events: auto; }
.lang-btn { padding: 0 8px; font-size: 14px; line-height: 28px; color: #8b8b89; transition: color 0.3s cubic-bezier(0.5, 0.5, 0, 1); }
.lang-btn[aria-pressed="true"] { color: #000000; }
.lang-btn:hover { color: #000000; }
@media (prefers-reduced-motion: reduce) {
  .reveal, .line { opacity: 1; transform: none; transition: none; }
  .slide, .menu, .float-logo, .duo, .duo img, .duo::after, .cap, .cap > * { transition: none; }
}
*/

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";

// ---------- language ----------
type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Orsa — Interior & Architecture Studio": "Orsa — 室内与建筑设计工作室",
  "Orsa home": "Orsa 首页",
  "Language": "语言",
  "SPATIAL": "空间",
  "DESIGN": "设计",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Home": "首页",
  "Projects": "项目",
  "Studio": "工作室",
  "Contact": "联系",
  "Keep scrolling": "继续向下",
  "Interior Design": "室内设计",
  "Previous project": "上一个项目",
  "Next project": "下一个项目",
  "Show project 1": "显示第 1 个项目",
  "Show project 2": "显示第 2 个项目",
  "Show project 3": "显示第 3 个项目",
  "Show project 4": "显示第 4 个项目",
  "Project categories": "项目分类",
  "Interiors": "室内",
  "Architecture": "建筑",
  "Design": "设计",
  "Clear filter": "清除筛选",
  "Alder Street Flat": "桤木街公寓",
  "Brickwork Loft": "红砖阁楼",
  "Birch Balcony Flat": "白桦阳台公寓",
  "Spiral Gallery": "螺旋画廊",
  "Oak Window House": "橡木窗住宅",
  "Tern Desk Studio": "燕鸥书桌工作室",
  "Cloister Wine Bar": "回廊酒吧",
  "Stairwell Clinic": "楼梯井诊所",
  "Greenhouse Office": "温室办公室",
  "Long Bench Hall": "长椅大厅",
  "Linen Bedroom Flat": "亚麻卧室公寓",
  "Clay Kitchen House": "陶土厨房住宅",
  "Pine Ridge Cabins": "松岭小屋",
  "Gable Field House": "山墙田野住宅",
  "Cobalt Café Corner": "钴蓝咖啡角",
  "Nave Concert Hall": "中殿音乐厅",
  "Balcony Block": "阳台公寓楼",
  "Whitewash Villa": "白墙别墅",
  "Lakeside Twin Houses": "湖畔双子屋",
  "Pour-Over Coffee Bar": "手冲咖啡吧",
  "Iron Market Hall": "铁顶市场大厅",
  "Skyline Lounge": "天际休息厅",
  "Terrace Museum": "阶梯博物馆",
  "Tower Grid Offices": "网格塔办公楼",
  "Fin Chapel": "鳍形礼拜堂",
  "Tether Pendant": "系绳吊灯",
  "Back to categories": "回到分类",
  "The studio": "工作室",
  "We are Orsa, a small interior and architecture practice working since 2012. We plan rooms around daylight, honest materials and the way people really live, so every home, office and café we hand over feels calm, personal and made to last.": "我们是 Orsa，一家自 2012 年起执业的小型室内与建筑设计工作室。我们围绕日光、真实的材料和人们真正的生活方式来规划房间，让交付的每一个住宅、办公室和咖啡馆都安静、贴身、经久耐用。",
  "Meet the team": "认识团队",
  "Looking up between two glass towers": "从两座玻璃大楼之间仰望",
  "Glass teapot on a kitchen counter": "厨房台面上的玻璃茶壶",
  "Curved concrete roof edge": "弧形的混凝土屋檐",
  "Glass tower seen from below": "仰望玻璃塔楼",
  "Canal houses in the sun": "阳光下的运河房屋",
  "Wedge-shaped corner building": "楔形转角建筑",
  "Planning a new home, office or café? Tell us about the space and we will sketch the first ideas with you.": "正在筹划新家、办公室或咖啡馆？跟我们聊聊这个空间，第一版构想我们陪你一起画。",
  "Send us your brief": "发来你的需求",
  "House line drawing": "房屋线稿",
  "Fennel Court 14/3": "芬内尔庭院 14/3 号",
  "00-412 Westbrook": "00-412 韦斯特布鲁克",
  "Privacy policy": "隐私政策",
  "Terms of use": "使用条款",
  "type —": "字体 —",
  "photos —": "照片 —",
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
    document.title = lang === "zh" ? "Orsa — 室内与建筑设计工作室" : "Orsa — Interior & Architecture Studio";
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

// ---------- data ----------
type Category = "Interiors" | "Architecture" | "Design";
type Project = { name: string; cat: Category; media: string };

const PROJECTS: Project[] = [
  { name: "Alder Street Flat", cat: "Interiors", media: "625" },
  { name: "Brickwork Loft", cat: "Interiors", media: "1008" },
  { name: "Birch Balcony Flat", cat: "Interiors", media: "305" },
  { name: "Spiral Gallery", cat: "Interiors", media: "949" },
  { name: "Oak Window House", cat: "Interiors", media: "311" },
  { name: "Tern Desk Studio", cat: "Interiors", media: "201" },
  { name: "Cloister Wine Bar", cat: "Interiors", media: "546" },
  { name: "Stairwell Clinic", cat: "Interiors", media: "954" },
  { name: "Greenhouse Office", cat: "Interiors", media: "208" },
  { name: "Long Bench Hall", cat: "Interiors", media: "153" },
  { name: "Linen Bedroom Flat", cat: "Interiors", media: "691" },
  { name: "Clay Kitchen House", cat: "Interiors", media: "635" },
  { name: "Pine Ridge Cabins", cat: "Architecture", media: "houseA" },
  { name: "Gable Field House", cat: "Architecture", media: "houseB" },
  { name: "Cobalt Café Corner", cat: "Design", media: "1068" },
  { name: "Nave Concert Hall", cat: "Interiors", media: "508" },
  { name: "Balcony Block", cat: "Architecture", media: "887" },
  { name: "Whitewash Villa", cat: "Architecture", media: "947" },
  { name: "Lakeside Twin Houses", cat: "Architecture", media: "houseC" },
  { name: "Pour-Over Coffee Bar", cat: "Interiors", media: "1060" },
  { name: "Iron Market Hall", cat: "Interiors", media: "616" },
  { name: "Skyline Lounge", cat: "Interiors", media: "378" },
  { name: "Terrace Museum", cat: "Architecture", media: "1081" },
  { name: "Tower Grid Offices", cat: "Architecture", media: "948" },
  { name: "Fin Chapel", cat: "Architecture", media: "942" },
  { name: "Tether Pendant", cat: "Design", media: "lamp" },
];

const SLIDES = PROJECTS.slice(0, 4);

const INSTAGRAM = [
  { id: "225", alt: "Glass teapot on a kitchen counter" },
  { id: "936", alt: "Curved concrete roof edge" },
  { id: "1031", alt: "Glass tower seen from below" },
  { id: "164", alt: "Canal houses in the sun" },
  { id: "939", alt: "Wedge-shaped corner building" },
];

// line drawings used instead of photos (static, trusted markup)
const DRAWINGS: Record<string, string> = {
  houseA: "<svg viewBox=\"0 0 648 488\" width=\"100%\" height=\"100%\" fill=\"none\" aria-hidden=\"true\"><polygon points=\"470,340 620,368 480,438 330,410\" fill=\"#424b9b\" fill-opacity=\"0.32\"/><polygon points=\"170,330 330,410 370,422 210,342\" fill=\"#424b9b\" fill-opacity=\"0.12\"/><polygon points=\"400,195 470,250 310,170 240,115\" fill=\"#e7e7e4\" stroke=\"#424b9b\" stroke-width=\"1.2\"/><polygon points=\"170,330 330,410 330,320 170,240\" fill=\"#e7e7e4\" stroke=\"#424b9b\" stroke-width=\"1.2\"/><polygon points=\"330,410 470,340 470,250 400,195 330,320\" fill=\"#424b9b\" fill-opacity=\"0.18\" stroke=\"#424b9b\" stroke-width=\"1.2\"/><polygon points=\"170,240 330,320 400,195 240,115\" fill=\"#e7e7e4\" stroke=\"#424b9b\" stroke-width=\"1.4\"/><path d=\"M177 244L247 119M185 247L255 122M192 251L262 126M199 255L269 130M206 258L276 133M214 262L284 137M221 265L291 140M228 269L298 144M235 273L305 148M243 276L313 151M250 280L320 155M257 284L327 159M265 287L335 162M272 291L342 166M279 295L349 170M286 298L356 173M294 302L364 177M301 305L371 180M308 309L378 184M315 313L385 188M323 316L393 191\" stroke=\"#424b9b\" stroke-width=\"0.8\"/><polygon points=\"192,310 218,322 218,286 192,274\" fill=\"#424b9b\" fill-opacity=\"0.55\" stroke=\"#424b9b\" stroke-width=\"1\"/><polygon points=\"263,376 298,394 298,324 263,306\" fill=\"#424b9b\" fill-opacity=\"0.55\" stroke=\"#424b9b\" stroke-width=\"1\"/><polygon points=\"383,298 417,281 417,236 383,253\" fill=\"#e7e7e4\" stroke=\"#424b9b\" stroke-width=\"1\"/></svg>",
  houseB: "<svg viewBox=\"0 0 648 488\" width=\"100%\" height=\"100%\" fill=\"none\" aria-hidden=\"true\"><polygon points=\"490,390 640,418 490,493 340,465\" fill=\"#424b9b\" fill-opacity=\"0.32\"/><polygon points=\"230,410 340,465 380,477 270,422\" fill=\"#424b9b\" fill-opacity=\"0.12\"/><polygon points=\"415,138 490,250 380,195 305,82\" fill=\"#e7e7e4\" stroke=\"#424b9b\" stroke-width=\"1.2\"/><polygon points=\"230,410 340,465 340,325 230,270\" fill=\"#e7e7e4\" stroke=\"#424b9b\" stroke-width=\"1.2\"/><polygon points=\"340,465 490,390 490,250 415,138 340,325\" fill=\"#424b9b\" fill-opacity=\"0.18\" stroke=\"#424b9b\" stroke-width=\"1.2\"/><polygon points=\"230,270 340,325 415,138 305,82\" fill=\"#e7e7e4\" stroke=\"#424b9b\" stroke-width=\"1.4\"/><path d=\"M235 272L310 85M240 275L315 88M245 278L320 90M250 280L325 92M255 282L330 95M260 285L335 98M265 288L340 100M270 290L345 102M275 292L350 105M280 295L355 108M285 298L360 110M290 300L365 112M295 302L370 115M300 305L375 118M305 308L380 120M310 310L385 122M315 312L390 125M320 315L395 128M325 318L400 130M330 320L405 132M335 322L410 135\" stroke=\"#424b9b\" stroke-width=\"0.8\"/><polygon points=\"245,369 263,378 263,322 245,313\" fill=\"#424b9b\" fill-opacity=\"0.55\" stroke=\"#424b9b\" stroke-width=\"1\"/><polygon points=\"294,442 318,454 318,345 294,333\" fill=\"#424b9b\" fill-opacity=\"0.55\" stroke=\"#424b9b\" stroke-width=\"1\"/><polygon points=\"397,304 433,286 433,216 397,234\" fill=\"#e7e7e4\" stroke=\"#424b9b\" stroke-width=\"1\"/></svg>",
  houseC: "<svg viewBox=\"0 0 648 488\" width=\"100%\" height=\"100%\" fill=\"none\" aria-hidden=\"true\"><polygon points=\"300,305 450,333 350,383 200,355\" fill=\"#424b9b\" fill-opacity=\"0.32\"/><polygon points=\"90,300 200,355 240,367 130,312\" fill=\"#424b9b\" fill-opacity=\"0.12\"/><polygon points=\"250,190 300,235 190,180 140,135\" fill=\"#e7e7e4\" stroke=\"#424b9b\" stroke-width=\"1.2\"/><polygon points=\"90,300 200,355 200,285 90,230\" fill=\"#e7e7e4\" stroke=\"#424b9b\" stroke-width=\"1.2\"/><polygon points=\"200,355 300,305 300,235 250,190 200,285\" fill=\"#424b9b\" fill-opacity=\"0.18\" stroke=\"#424b9b\" stroke-width=\"1.2\"/><polygon points=\"90,230 200,285 250,190 140,135\" fill=\"#e7e7e4\" stroke=\"#424b9b\" stroke-width=\"1.4\"/><path d=\"M95 232L145 138M100 235L150 140M105 238L155 142M110 240L160 145M115 242L165 148M120 245L170 150M125 248L175 152M130 250L180 155M135 252L185 158M140 255L190 160M145 258L195 162M150 260L200 165M155 262L205 168M160 265L210 170M165 268L215 172M170 270L220 175M175 272L225 178M180 275L230 180M185 278L235 182M190 280L240 185M195 282L245 188\" stroke=\"#424b9b\" stroke-width=\"0.8\"/><polygon points=\"105,283 123,292 123,264 105,255\" fill=\"#424b9b\" fill-opacity=\"0.55\" stroke=\"#424b9b\" stroke-width=\"1\"/><polygon points=\"154,332 178,344 178,289 154,277\" fill=\"#424b9b\" fill-opacity=\"0.55\" stroke=\"#424b9b\" stroke-width=\"1\"/><polygon points=\"238,270 262,258 262,222 238,234\" fill=\"#e7e7e4\" stroke=\"#424b9b\" stroke-width=\"1\"/><polygon points=\"530,370 680,398 570,453 420,425\" fill=\"#424b9b\" fill-opacity=\"0.32\"/><polygon points=\"300,365 420,425 460,437 340,377\" fill=\"#424b9b\" fill-opacity=\"0.12\"/><polygon points=\"475,238 530,290 410,230 355,178\" fill=\"#e7e7e4\" stroke=\"#424b9b\" stroke-width=\"1.2\"/><polygon points=\"300,365 420,425 420,345 300,285\" fill=\"#e7e7e4\" stroke=\"#424b9b\" stroke-width=\"1.2\"/><polygon points=\"420,425 530,370 530,290 475,238 420,345\" fill=\"#424b9b\" fill-opacity=\"0.18\" stroke=\"#424b9b\" stroke-width=\"1.2\"/><polygon points=\"300,285 420,345 475,238 355,178\" fill=\"#e7e7e4\" stroke=\"#424b9b\" stroke-width=\"1.4\"/><path d=\"M305 288L360 180M311 290L366 183M316 293L371 186M322 296L377 188M327 299L382 191M333 301L388 194M338 304L393 197M344 307L399 199M349 310L404 202M355 312L410 205M360 315L415 208M365 318L420 210M371 320L426 213M376 323L431 216M382 326L437 218M387 329L442 221M393 331L448 224M398 334L453 227M404 337L459 229M409 340L464 232M415 342L470 235\" stroke=\"#424b9b\" stroke-width=\"0.8\"/><polygon points=\"317,345 336,355 336,323 317,313\" fill=\"#424b9b\" fill-opacity=\"0.55\" stroke=\"#424b9b\" stroke-width=\"1\"/><polygon points=\"370,400 396,413 396,351 370,337\" fill=\"#424b9b\" fill-opacity=\"0.55\" stroke=\"#424b9b\" stroke-width=\"1\"/><polygon points=\"462,328 488,315 488,275 462,288\" fill=\"#e7e7e4\" stroke=\"#424b9b\" stroke-width=\"1\"/></svg>",
  lamp: "<svg viewBox=\"0 0 648 488\" width=\"100%\" height=\"100%\" fill=\"none\" aria-hidden=\"true\"><line x1=\"146\" y1=\"110\" x2=\"502\" y2=\"110\" stroke=\"#424b9b\" stroke-width=\"3\"/><rect x=\"178\" y=\"110\" width=\"14\" height=\"6\" stroke=\"#424b9b\" stroke-width=\"1\"/><rect x=\"316\" y=\"110\" width=\"8\" height=\"5\" stroke=\"#424b9b\" stroke-width=\"1\"/><rect x=\"456\" y=\"110\" width=\"8\" height=\"5\" stroke=\"#424b9b\" stroke-width=\"1\"/><g stroke=\"#424b9b\" stroke-width=\"1\"><line x1=\"185\" y1=\"116\" x2=\"246\" y2=\"330\"/><line x1=\"185\" y1=\"116\" x2=\"318\" y2=\"296\"/><line x1=\"320\" y1=\"115\" x2=\"246\" y2=\"330\"/><line x1=\"320\" y1=\"115\" x2=\"390\" y2=\"342\"/><line x1=\"460\" y1=\"115\" x2=\"318\" y2=\"296\"/><line x1=\"460\" y1=\"115\" x2=\"390\" y2=\"342\"/><line x1=\"226\" y1=\"336\" x2=\"266\" y2=\"336\"/><rect x=\"240\" y=\"330\" width=\"12\" height=\"60\"/><rect x=\"306\" y=\"296\" width=\"24\" height=\"10\"/><circle cx=\"318\" cy=\"340\" r=\"34\"/><line x1=\"296\" y1=\"306\" x2=\"340\" y2=\"306\"/><rect x=\"366\" y=\"342\" width=\"48\" height=\"8\"/><path d=\"M378 350a12 12 0 0 0 24 0\"/></g></svg>",
};

const CATEGORIES: Category[] = ["Interiors", "Architecture", "Design"];
const CONTAINER = "mx-auto w-[calc(100%-40px)] max-w-[1856px] md:w-[calc(100%-80px)]"; // label rows, Instagram, footer row
const NARROW = "mx-auto w-[calc(100%-40px)] max-w-[1536px] md:w-[calc(100%-80px)]"; // tabs, grid, studio
const WORDMARK_WRAP = "mx-5 md:mx-10"; // no max width: the wordmark always spans the page
const EASE = "ease-[cubic-bezier(0.5,0.5,0,1)]";
const FOOTER_LINK = `transition-[color,opacity,transform] duration-[600ms] ${EASE} hover:text-white`;

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -5% 0px" },
  transition: { duration: 0.5, ease: "easeOut" as const },
};
const revealHeading = {
  ...reveal,
  viewport: { once: true, margin: "0px 0px -20% 0px" },
  transition: { duration: 0.5, ease: "easeOut" as const, delay: 0.1 },
};

// ---------- shared pieces ----------
function Wordmark() {
  return (
    <svg viewBox="0 0 1360 370" className="block h-auto w-full" aria-hidden="true">
      <text x="-19.5" y="360.5" fill="currentColor" fontFamily="Poppins, sans-serif" fontWeight="600" fontSize="623.6">
        orsa
      </text>
    </svg>
  );
}

// divider that draws out from its centre the first time it is 5% inside the viewport
function Line({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -5% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`line ${inView ? "in" : ""} h-px bg-muted ${className}`} />;
}

function LineCells({ border }: { border: string }) {
  return (
    <div className="absolute inset-y-0 right-0 flex w-2/3">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className={`flex-1 border-l ${border}`} />
      ))}
    </div>
  );
}

// ---------- 5. fixed controls ----------
function FixedControls() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const slider = document.getElementById("slider");
      setShowLogo(!!slider && window.scrollY >= slider.offsetTop);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => setOpen(false);
  const navLink = "block border-b border-blue-soft pl-2.5 text-[36px] font-semibold leading-[60px] md:text-[56px] md:leading-[80px]";

  return (
    <>
      <button
        type="button"
        aria-label={t("Open menu")}
        onClick={() => setOpen(true)}
        className="fixed right-5 top-[35px] z-50 grid size-12 text-[14px] place-items-center rounded-full bg-blue md:right-10 md:size-20"
      >
        <svg viewBox="0 0 46 12" className="w-7 md:w-[46px]" fill="none" stroke="#e7e7e4" strokeWidth="2">
          <line x1="0" y1="1" x2="46" y2="1" />
          <line x1="0" y1="11" x2="46" y2="11" />
        </svg>
      </button>

      <a
        href="#top"
        aria-label={t("Orsa home")}
        className={`float-logo ${showLogo ? "show" : ""} fixed left-5 top-[35px] z-40 block w-[120px] text-blue md:left-10 md:w-[300px]`}
      >
        <Wordmark />
      </a>

      <div id="menu" className={`menu ${open ? "open" : ""} fixed inset-x-0 top-0 z-[60] h-screen bg-blue text-background md:h-[720px]`}>
        <a href="#top" aria-label={t("Orsa home")} onClick={close} className="absolute left-5 top-[35px] w-[120px] text-background md:left-10 md:top-10 md:w-[300px]">
          <Wordmark />
        </a>
        <div className="absolute right-[88px] top-[52px] hidden gap-8 sm:flex md:right-[184px] md:top-[72px]">
          <a href="#pinterest" className="text-[12px] uppercase leading-[18px] tracking-[1.6px]">Pinterest</a>
          <a href="#instagram" className="text-[12px] uppercase leading-[18px] tracking-[1.6px]">Instagram</a>
        </div>
        <button
          type="button"
          aria-label={t("Close menu")}
          onClick={close}
          className="absolute right-5 top-[35px] grid size-12 place-items-center rounded-full bg-ink text-background md:right-10 md:top-10 md:size-20"
        >
          <X size={32} strokeWidth={1.25} />
        </button>
        <nav className="absolute inset-x-5 bottom-10 md:inset-x-10">
          <a href="#top" onClick={close} className={`${navLink} border-t`}>{t("Home")}</a>
          <a href="#projects" onClick={close} className={navLink}>{t("Projects")}</a>
          <a href="#studio" onClick={close} className={navLink}>{t("Studio")}</a>
          <a href="#contact" onClick={close} className={navLink}>{t("Contact")}</a>
        </nav>
      </div>
    </>
  );
}

// ---------- 6. top bar ----------
function TopBar() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  return (
    <div id="top" className="relative h-[208px] border-b border-silver">
      <LineCells border="border-silver" />
      <div className="absolute left-5 top-10 text-[16px] leading-[15px] tracking-[0.06em] md:left-10 md:top-8">
        <span className="block">{t("SPATIAL")}</span>
        <span className="block">{t("DESIGN")}</span>
      </div>
      <div className="absolute bottom-6 left-5 md:bottom-8 md:left-10">
        <div role="group" aria-label={t("Language")} className="inline-flex h-[30px] items-center rounded-[32px] border border-silver px-1">
          {(["en", "zh"] as const).map((l) => (
            <button key={l} type="button" className="lang-btn" data-lang={l} aria-pressed={lang === l} onClick={() => setLang(l)}>
              {l === "en" ? "EN" : "中文"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------- 7. wordmark ----------
function WordmarkSection() {
  const t = useT();
  return (
    <section className="py-8 md:py-16">
      <div className={WORDMARK_WRAP}>
        <h1 className="m-0 text-ink">
          <a href="#top" aria-label={t("Orsa home")} className="block">
            <Wordmark />
          </a>
        </h1>
      </div>
    </section>
  );
}

// ---------- 8. project slider ----------
function Slider() {
  const t = useT();
  const [cur, setCur] = useState(0);
  const go = (i: number) => setCur((i + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setCur((c) => (c + 1) % SLIDES.length), 5000);
    return () => window.clearInterval(id); // restarts the 5 s timer after every change
  }, [cur]);

  return (
    <section id="slider" className="relative">
      <div className="relative h-[480px] overflow-hidden md:h-[calc(100vh-88px)]">
        {SLIDES.map((p, i) => (
          <div key={p.name} className={`slide absolute inset-0 ${i === cur ? "on" : "pointer-events-none"}`}>
            <div className="duo h-full w-full">
              <img src={`https://picsum.photos/id/${p.media}/1920/1080`} alt={t(p.name)} />
            </div>
            <div className="absolute inset-x-0 bottom-10 z-20 flex flex-col items-center gap-3 md:bottom-[52px]">
              <a
                href="#projects"
                className={`inline-flex h-[49px] items-center rounded-[32px] bg-white px-6 text-[18px] leading-[27px] text-ink transition-[color,background-color,transform] duration-[600ms] ${EASE} hover:bg-transparent hover:text-white`}
              >
                {t(p.name)}
              </a>
              <div className="text-[18px] leading-[27px] text-white">{t("Interior Design")}</div>
            </div>
          </div>
        ))}
        <div className="absolute inset-0 z-10 flex">
          <button type="button" className="h-full w-1/2" aria-label={t("Previous project")} onClick={() => go(cur - 1)} />
          <button type="button" className="h-full w-1/2" aria-label={t("Next project")} onClick={() => go(cur + 1)} />
        </div>
        <a
          href="#projects"
          className={`absolute left-1/2 top-8 z-20 inline-flex h-[39px] -translate-x-1/2 items-center rounded-[32px] border border-white px-4 text-[14px] leading-[21px] text-white transition-[color,background-color,transform] duration-[600ms] ${EASE} hover:bg-white hover:text-ink`}
        >
          {t("Keep scrolling")}
        </a>
      </div>
      <div className="flex h-[72px] items-center pl-[25%] md:h-[88px] md:pl-[33.333%]">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={t(`Show project ${i + 1}`)}
            onClick={() => go(i)}
            className={`w-[52px] text-left text-[14px] leading-[21px] md:w-[160px] ${i === cur ? "text-ink" : "text-muted"}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </section>
  );
}

// ---------- 9 + 10. category tabs and project grid ----------
function Projects() {
  const t = useT();
  const [filter, setFilter] = useState<Category | null>(null);
  const shown = filter ? PROJECTS.filter((p) => p.cat === filter) : PROJECTS;

  return (
    <>
      <div id="projects" className={`${NARROW} relative mb-16 mt-20`}>
        <div role="group" aria-label={t("Project categories")} className="flex justify-center gap-6 pb-[17px] md:gap-[200px]">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(filter === c ? null : c)}
              className={`inline-flex items-center gap-4 text-[16px] leading-[27px] transition-colors duration-[600ms] md:text-[18px] ${
                filter === c ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {filter === c && <span className="size-[18px] rounded-full bg-ink" />}
              {t(c)}
            </button>
          ))}
        </div>
        {filter && (
          <button type="button" aria-label={t("Clear filter")} onClick={() => setFilter(null)} className="absolute right-0 top-1">
            <X size={18} />
          </button>
        )}
        <Line className="absolute inset-x-0 bottom-0" />
      </div>

      <section>
        <div className={NARROW}>
          <div className="flex flex-wrap gap-x-16 gap-y-12 md:gap-y-[72px]">
            {shown.map((p) => (
              <motion.article key={p.name} {...reveal} className="card w-full md:w-[calc(50%-32px)]">
                <a href="#projects" className="block">
                  {DRAWINGS[p.media] ? (
                    <div className="aspect-[648/488] md:aspect-auto md:h-[488px]" role="img" aria-label={t(p.name)} dangerouslySetInnerHTML={{ __html: DRAWINGS[p.media] }} />
                  ) : (
                    <div className="duo aspect-[648/488] md:aspect-auto md:h-[488px]">
                      <img loading="lazy" src={`https://picsum.photos/id/${p.media}/1296/976`} alt={t(p.name)} />
                    </div>
                  )}
                  <div className="cap text-center">
                    <h2 className="mt-8 text-[18px] font-normal leading-[27px] text-muted">{t(p.name)}</h2>
                    <p className="mt-4 text-[14px] leading-[21px] text-muted">{t(p.cat)}</p>
                  </div>
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ---------- 11. back to categories ----------
function BackToCategories() {
  const t = useT();
  return (
    <div className="flex justify-center pb-24 pt-12">
      <a
        href="#projects"
        className={`inline-flex h-[39px] items-center rounded-[32px] border border-muted px-4 text-[14px] leading-[21px] text-muted transition-[color,border-color,transform] duration-[600ms] ${EASE} hover:border-ink hover:text-ink`}
      >
        {t("Back to categories")}
      </a>
    </div>
  );
}

// ---------- 12. studio ----------
function Studio() {
  const t = useT();
  return (
    <>
      <div className={CONTAINER}>
        <Line />
        <motion.h2 {...revealHeading} className="mt-8 text-[18px] font-normal leading-8">
          {t("The studio")}
        </motion.h2>
      </div>
      <section id="studio" className="py-16 md:py-32">
        <div className={NARROW}>
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between md:gap-0">
            <div className="md:w-[40.2%]">
              <div className="grid aspect-square place-items-center bg-blue">
                <img
                  loading="lazy"
                  className="aspect-square w-[90%] rounded-full object-cover"
                  src="https://picsum.photos/id/1048/900/900"
                  alt={t("Looking up between two glass towers")}
                />
              </div>
            </div>
            <div className="md:w-[49.2%]">
              <p className="text-[24px] leading-[1.6] md:text-[36px] md:leading-[57.6px]">
                {t("We are Orsa, a small interior and architecture practice working since 2012. We plan rooms around daylight, honest materials and the way people really live, so every home, office and café we hand over feels calm, personal and made to last.")}
              </p>
              <a href="#contact" className="mt-[52px] inline-block text-[18px] leading-[27px] underline underline-offset-4">
                {t("Meet the team")}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ---------- 13. instagram ----------
function Instagram() {
  const t = useT();
  return (
    <>
      <div className={CONTAINER}>
        <Line />
        <div className="mt-8 flex items-baseline gap-2">
          <motion.h2 {...revealHeading} className="text-[18px] font-normal leading-8">
            Instagram
          </motion.h2>
          <a href="#instagram" className="text-[18px] leading-[27px] underline underline-offset-4">@orsa.studio</a>
        </div>
      </div>
      <section className="py-8 md:py-16">
        <div className={CONTAINER}>
          <div className="flex gap-2 md:gap-16">
            {INSTAGRAM.map((p) => (
              <a key={p.id} href="#instagram" className={`block flex-1 transition-opacity duration-300 ${EASE} hover:opacity-80`}>
                <img loading="lazy" className="aspect-square w-full object-cover" src={`https://picsum.photos/id/${p.id}/440/440`} alt={t(p.alt)} />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ---------- 14. brief ----------
function Brief() {
  const t = useT();
  return (
    <section id="contact" className="relative overflow-hidden border-b border-blue-soft bg-blue px-5 pb-24 pt-24 text-background md:px-10 md:pb-[120px] md:pt-40">
      <LineCells border="border-blue-soft" />
      <div className="relative mx-auto max-w-[920px] text-center">
        <motion.h2 {...revealHeading} className="cta-title text-[28px] font-normal leading-[36px] md:text-[48px] md:leading-[57.6px]">
          {t("Planning a new home, office or café? Tell us about the space and we will sketch the first ideas with you.")}
        </motion.h2>
        <a href="#contact" className="mt-12 inline-block text-[18px] leading-[27px] underline underline-offset-4 md:mt-[72px]">
          {t("Send us your brief")}
        </a>
      </div>
    </section>
  );
}

// ---------- 15. footer ----------
function Footer() {
  const t = useT();
  return (
    <footer className="bg-blue pb-8 pt-8 text-background">
      <div className={`${WORDMARK_WRAP} text-background`}>
        <Wordmark />
      </div>
      <div className={CONTAINER}>
        <div className="relative mt-12 grid grid-cols-1 gap-6 md:mt-[86px] md:grid-cols-2 md:gap-0">
          <div className="flex items-start gap-4">
            <svg viewBox="0 0 44 40" className="h-10 w-11 shrink-0" fill="none" stroke="#e7e7e4" strokeWidth="1.5" role="img" aria-label={t("House line drawing")}>
              <path d="M3 19 22 4l19 15" />
              <path d="M8 15v22h28V15" />
              <path d="M18 37V26h8v11" />
              <path d="M29 9V4h4v8" />
            </svg>
            <p className="text-[18px] leading-[27px]">
              <span className="block">{t("Fennel Court 14/3")}</span>
              <span className="block">{t("00-412 Westbrook")}</span>
            </p>
          </div>
          <div className="md:order-last md:col-span-2 md:mt-10 lg:absolute lg:left-1/2 lg:top-0 lg:mt-0 lg:-translate-x-1/2">
            <div className="flex justify-start gap-12 md:justify-center">
              <a href="#pinterest" className={`text-[12px] uppercase leading-[18px] tracking-[1.6px] ${FOOTER_LINK}`}>Pinterest</a>
              <a href="#instagram" className={`text-[12px] uppercase leading-[18px] tracking-[1.6px] ${FOOTER_LINK}`}>Instagram</a>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-10 gap-y-2 text-[12px] leading-[18px] text-blue-soft md:flex-nowrap md:justify-center">
              <a href="#privacy" className={`underline ${FOOTER_LINK}`}>{t("Privacy policy")}</a>
              <a href="#terms" className={`underline ${FOOTER_LINK}`}>{t("Terms of use")}</a>
              <span className="whitespace-nowrap">
                <span>{t("type —")}</span>{" "}
                <a href="https://fonts.google.com/specimen/Poppins" className={`underline ${FOOTER_LINK}`}>Poppins</a>
              </span>
              <span className="whitespace-nowrap">
                <span>{t("photos —")}</span>{" "}
                <a href="https://unsplash.com" className={`underline ${FOOTER_LINK}`}>Unsplash</a>
              </span>
            </div>
          </div>
          <div className="md:text-right">
            <a href="mailto:hello@orsa.example" className={`block text-[18px] leading-[27px] ${FOOTER_LINK}`}>hello@orsa.example</a>
            <a href="tel:+00123456789" className={`block text-[18px] leading-[27px] ${FOOTER_LINK}`}>+00 123 456 789</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ---------- page ----------
export default function App() {
  return (
    <LangProvider>
      <div className="min-h-screen bg-background font-sans text-ink">
        <FixedControls />
        <main>
          <TopBar />
          <WordmarkSection />
          <Slider />
          <Projects />
          <BackToCategories />
          <Studio />
          <Instagram />
          <Brief />
        </main>
        <Footer />
      </div>
    </LangProvider>
  );
}
