/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;600&display=swap");
@import url("https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;600&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-background: #ffffff;
  --color-ink: #000000;
  --color-muted: #bebebe;
  --color-mist: #ececec;
  --color-sage: #77ad85;
  --color-forest: #2c5e2e;
  --color-lagoon: #00abbe;
  --color-blush: #d47182;
  --color-signal: #e9242a;
  --color-oxblood: #652d30;
  --color-rust: #d36d27;
  --color-ember: #ec7d2e;
  --color-sun: #fcd12e;
  --color-cobalt: #0067a0;
  --color-plum: #7a5fa0;
}
html { background: #ffffff; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; font-family: var(--font-sans); }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .display { line-height: 1.3 !important; }
html[lang="zh-CN"] h2 { word-break: keep-all; }

.bar { grid-column: var(--mc, var(--c)); grid-row: var(--mr, var(--r)); }
@media (min-width: 768px) { .bar { grid-column: var(--c); grid-row: var(--r); } }
@keyframes bar-grow { from { transform: scaleY(0); } to { transform: scaleY(1); } }
.grow { transform-origin: top; animation: bar-grow 1s cubic-bezier(0.215, 0.61, 0.355, 1) both; }
.rise { transform-origin: top; transform: scaleY(0); transition: transform 1s cubic-bezier(0.215, 0.61, 0.355, 1); }
.rise.in { transform: scaleY(1); }
.fade { opacity: 0; transition: opacity 1s ease; }
.fade.in { opacity: 1; }
.slider-track { transition: transform 0.9s cubic-bezier(0.215, 0.61, 0.355, 1); }
.lang-btn { padding: 2px 6px; border-radius: 2px; font-size: 12px; line-height: 16px; color: #bebebe; transition: color 0.3s ease; }
.lang-btn[aria-pressed="true"] { color: #000000; }
.lang-btn:hover { color: #000000; }
@media (prefers-reduced-motion: reduce) {
  .grow { animation: none; }
  .rise, .rise.in { transform: none; transition: none; }
  .fade { opacity: 1; transition: none; }
  .slider-track { transition: none; }
}
*/

import { createContext, useContext, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { AlignJustify, ArrowLeft, ArrowRight, Search, X } from "lucide-react";

// ---------- language ----------
type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Helm North — Architects": "Helm North — 建筑事务所",
  "Helm North home": "Helm North 首页",
  "Language": "语言",
  "Search": "搜索",
  "Studio index": "工作室目录",
  "Close index": "关闭目录",
  "Work": "作品",
  "Practice": "实践",
  "People": "团队",
  "News": "新闻",
  "Careers": "招聘",
  "Contact": "联系",
  "Ground for what comes next": "为下一步留出地方",
  "built on": "建立在",
  "Shared": "共同的",
  "Ground": "地基上",
  "Sixty years of practice have taught us that nothing worth building is built alone. Design is a conversation, not a handoff, and the best rooms come from many voices. Together, we make room.": "六十年的实践让我们明白：值得建造的东西，从来不是一个人完成的。设计是一场对话，而不是一次交接；好的空间来自许多人的声音。我们一起，把地方留出来。",
  "Tidewater Library": "潮汐图书馆",
  "Meridian Exchange Tower": "子午交易大厦",
  "Copperline Offices": "铜线办公楼",
  "Stepwell Gallery": "阶井美术馆",
  "Lantern Hall Chapel": "灯笼厅礼拜堂",
  "Fjord Cycle Bridge": "峡湾自行车桥",
  "Southgate Interchange": "南门交通枢纽",
  "Seabright Residences": "海亮住宅",
  "Parkside Housing Block": "公园边住宅楼",
  "Weave Pavilion": "编织展亭",
  "Sail Hall": "风帆礼堂",
  "Grid House Tower": "方格塔楼",
  "Rotunda Museum": "圆厅博物馆",
  "Courtyard Apartments": "天井公寓",
  "Old Granary Refit": "老粮仓改造",
  "Blackline Towers": "黑线双塔",
  "Fogbank Plaza": "雾岸广场",
  "Previous project": "上一个项目",
  "Next project": "下一个项目",
  "Buildings are the frame.": "建筑只是画框，",
  "People are the picture.": "人才是画面。",
  "See all projects": "查看全部项目",
  "02 — Practice": "02 — 实践",
  "No room is drawn alone": "好空间，从不独自画成",
  "Design isn't a solo act. We sit with the people who will use a place long before we draw a single line.": "设计不是独角戏。在落下第一笔之前，我们先和将来使用这个地方的人坐在一起。",
  "Meet the studio": "认识工作室",
  "Where craft meets climate": "手艺与气候，在此交汇",
  "We work where culture, low-carbon construction and new tools overlap. Weaving them together, each project gives something back to the street, the city and the people around it.": "我们在文化、低碳建造与新工具的交叠处工作。把它们编织在一起，每个项目都能回馈街道、城市和身边的人。",
  "How we work": "我们的方法",
  "03 — Projects": "03 — 项目",
  "Striped red and yellow facade": "红黄条纹立面",
  "Saltmarsh Commons is named Public Building of the Year at the Coastal Design Awards": "盐沼公共中心获海岸设计奖「年度公共建筑」",
  "Read more": "阅读更多",
  "Dining room with timber table": "摆着木桌的餐厅",
  "Rooted in place — the Kauri Lane co-op sets a new standard for shared courtyards, timber and quiet streets.": "扎根于场地——考里巷合作住宅，为共享庭院、木结构和安静的街道立下新标准。",
  "View project": "查看项目",
  "Whitewashed house above the sea": "海边山坡上的白色房屋",
  "It had to belong to the hill — in conversation with Mara Ellis and Theo Brandt": "它必须属于这座山丘——对话 Mara Ellis 与 Theo Brandt",
  "Stair seen through a slot window": "从窄窗望见的楼梯",
  "Our ‘Light Touch’ handbook lays out a practical path to lower-carbon buildings, one decision at a time.": "我们的《轻触》手册，给出一条通往低碳建筑的务实路径：一次只做一个决定。",
  "Good news, once a month": "好消息，每月一封",
  "Subscribe": "订阅",
  "Your email": "你的邮箱",
  "Send": "发送",
  "Thanks — see you next month.": "谢谢，下个月见。",
  "Named one of the ten most inventive studios in the region by Studio Quarterly.": "被《工作室季刊》评为本地区最具创造力的十家事务所之一。",
  "Weathered concrete facade with windows": "布满窗洞的旧混凝土立面",
  "Harbour Pavilion takes gold at the Timber Design Awards": "海港展亭获木构设计奖金奖",
  "The pavilion was recognised for its glulam canopy and its open edge to the waterfront promenade, a first for the district.": "评委肯定了展亭的胶合木顶棚，以及向滨水步道完全敞开的边界，这在该区尚属首次。",
  "Follow": "关注",
  "Subscribe for updates": "订阅动态",
  "Privacy Statement": "隐私声明",
  "Studio Policies": "工作室政策",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

// ---------- shared ----------
const C = "mx-auto w-full max-w-[1370px] px-4 md:w-[calc(100%-70px)] md:px-0 min-[1536px]:max-w-[calc(100%-70px)]";
const LINK = "text-muted hover:text-ink transition-colors duration-300";
const TITLE = "display relative mt-6 text-[24px] leading-[28px] md:text-[55px] md:leading-[60px]";
const MORE = "mt-2 block text-[18px] leading-6 md:text-[20px] md:leading-[30px] text-muted group-hover:text-ink transition-colors duration-300";

// full class names so Tailwind can see them
const BG: Record<string, string> = {
  mist: "bg-mist",
  sage: "bg-sage",
  forest: "bg-forest",
  lagoon: "bg-lagoon",
  blush: "bg-blush",
  signal: "bg-signal",
  oxblood: "bg-oxblood",
  rust: "bg-rust",
  ember: "bg-ember",
  sun: "bg-sun",
  cobalt: "bg-cobalt",
  plum: "bg-plum",
};

// [token, c, r, mc?, mr?]
type BarDef = [string, string, string, string?, string?];

function Bar({ def, className = "", delay }: { def: BarDef; className?: string; delay?: { kind: "animation" | "transition"; s: number } }) {
  const [tok, c, r, mc, mr] = def;
  const style: Record<string, string> = { "--c": c, "--r": r };
  if (mc && mr) {
    style["--mc"] = mc;
    style["--mr"] = mr;
  }
  if (delay) style[delay.kind === "animation" ? "animationDelay" : "transitionDelay"] = `${delay.s}s`;
  return <div className={`bar ${BG[tok]} ${className}`} style={style as CSSProperties} />;
}

const HERO_BARS: BarDef[] = [
  ["sage", "1 / span 3", "1 / span 5"],
  ["forest", "1 / span 3", "6 / span 2"],
  ["lagoon", "4 / span 2", "3 / span 2"],
  ["blush", "6 / span 3", "1 / span 2"],
  ["signal", "6 / span 3", "3 / span 5"],
  ["oxblood", "11 / span 3", "1 / span 7"],
  ["rust", "14 / span 1", "2 / span 3"],
  ["rust", "15 / span 1", "4 / span 3"],
  ["sun", "16 / span 3", "1 / span 4"],
  ["ember", "16 / span 3", "5 / span 3"],
  ["blush", "21 / span 3", "1 / span 2"],
  ["cobalt", "21 / span 3", "3 / span 5"],
  ["lagoon", "26 / span 5", "1 / span 2"],
  ["oxblood", "26 / span 5", "3 / span 5"],
];

const GREY_BARS: BarDef[] = [
  ["mist", "1 / span 3", "1 / span 7"],
  ["mist", "4 / span 2", "3 / span 2"],
  ["mist", "6 / span 3", "1 / span 7"],
  ["mist", "11 / span 3", "1 / span 7"],
  ["mist", "14 / span 1", "2 / span 3"],
  ["mist", "15 / span 1", "4 / span 3"],
  ["mist", "16 / span 3", "1 / span 7"],
  ["mist", "21 / span 3", "1 / span 7"],
  ["mist", "26 / span 5", "1 / span 7"],
];

const SLIDES: [number, string][] = [
  [1031, "Tidewater Library"],
  [1048, "Meridian Exchange Tower"],
  [1076, "Copperline Offices"],
  [1081, "Stepwell Gallery"],
  [508, "Lantern Hall Chapel"],
  [620, "Fjord Cycle Bridge"],
  [621, "Southgate Interchange"],
  [622, "Seabright Residences"],
  [887, "Parkside Housing Block"],
  [893, "Weave Pavilion"],
  [942, "Sail Hall"],
  [948, "Grid House Tower"],
  [949, "Rotunda Museum"],
  [953, "Courtyard Apartments"],
  [546, "Old Granary Refit"],
  [983, "Blackline Towers"],
  [972, "Fogbank Plaza"],
];

const PRACTICE_BARS: BarDef[] = [
  ["rust", "1 / span 2", "1 / span 9", "1 / span 2", "1 / span 5"],
  ["lagoon", "4 / span 3", "1 / span 2", "4 / span 3", "1 / span 1"],
  ["sage", "4 / span 2", "3 / span 7", "4 / span 2", "2 / span 4"],
  ["sun", "1 / span 6", "10 / span 2", "1 / span 6", "6 / span 1"],
];

const FEATURE_BARS: BarDef[] = [
  ["signal", "3 / span 2", "1 / span 1", "1 / span 3", "1 / span 2"],
  ["rust", "8 / span 5", "1 / span 1", "6 / span 6", "1 / span 1"],
  ["lagoon", "16 / span 2", "1 / span 6", "12 / span 3", "1 / span 6"],
  ["cobalt", "8 / span 2", "10 / span 2", "6 / span 3", "5 / span 4"],
  ["sun", "1 / span 2", "10 / span 3", "1 / span 3", "4 / span 5"],
];

const AWARD_BARS: BarDef[] = [
  ["blush", "1 / span 5", "1 / span 1", "1 / span 6", "1 / span 1"],
  ["oxblood", "1 / span 2", "2 / span 5", "1 / span 2", "2 / span 5"],
  ["lagoon", "4 / span 2", "2 / span 4", "5 / span 2", "2 / span 4"],
  ["sun", "4 / span 3", "6 / span 1", "5 / span 4", "6 / span 1"],
];

const FOOTER_SLABS: BarDef[] = [
  ["mist", "1 / span 13", "1 / span 1"],
  ["mist", "1 / span 3", "4 / span 2"],
  ["mist", "6 / span 8", "4 / span 2"],
  ["mist", "16 / span 3", "4 / span 2"],
  ["mist", "21 / span 3", "4 / span 2"],
];

const INDEX_LINKS = ["Work", "Practice", "People", "News", "Careers", "Contact"];

const LOGO = (
  <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true">
    <rect x="0" y="0" width="3" height="16" fill="#000" />
    <rect x="3" y="6" width="3" height="4" fill="#000" />
    <rect x="6" y="0" width="3" height="16" fill="#000" />
    <rect x="11" y="0" width="3" height="16" fill="#000" />
    <rect x="14" y="2" width="1" height="7" fill="#000" />
    <rect x="15" y="7" width="1" height="7" fill="#000" />
    <rect x="16" y="0" width="3" height="16" fill="#000" />
  </svg>
);

// ---------- header ----------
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
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-16 bg-background">
        <div className={`${C} flex h-16 items-center justify-between`}>
          <a href="#top" aria-label={t("Helm North home")} className="flex items-center gap-2">
            {LOGO}
            <span className="text-[13px] font-semibold uppercase leading-none tracking-[0.04em]">HELM NORTH</span>
          </a>
          <div className="flex items-center gap-5">
            <div role="group" aria-label={t("Language")} className="flex items-center">
              <button type="button" className="lang-btn" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
                EN
              </button>
              <button type="button" className="lang-btn" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>
                中文
              </button>
            </div>
            <a href="#search" aria-label={t("Search")}>
              <Search size={18} strokeWidth={1.75} />
            </a>
            <button type="button" aria-label={t("Studio index")} onClick={() => setOpen(true)}>
              <AlignJustify size={20} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-[60] bg-background">
          <div className={`${C} relative pt-24`}>
            <button type="button" aria-label={t("Close index")} onClick={() => setOpen(false)} className="absolute right-4 top-5 md:right-[35px]">
              <X size={22} />
            </button>
            <nav className="flex flex-col gap-2">
              {INDEX_LINKS.map((w) => (
                <a
                  key={w}
                  href={`#${w.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="text-[40px] leading-[48px] md:text-[80px] md:leading-[80px] text-ink hover:text-muted transition-colors duration-300"
                >
                  {t(w)}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}

// ---------- sections ----------
function HeroMark() {
  return (
    <section id="top" className="pt-4 pb-16">
      <div className={`${C} grid grid-cols-[repeat(30,minmax(0,1fr))] grid-rows-[repeat(7,40px)] md:grid-rows-[repeat(7,70px)]`}>
        {HERO_BARS.map((b, i) => (
          <Bar key={i} def={b} className="grow" delay={{ kind: "animation", s: +(i * 0.06).toFixed(2) }} />
        ))}
      </div>
    </section>
  );
}

function Hero() {
  const t = useT();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (v) => v * -0.12);
  return (
    <section className="pt-[18px] pb-[70px]">
      <div className={C}>
        <h1 className="display text-[30px] leading-[30px] md:text-[92px] md:leading-[92px] font-normal">{t("Ground for what comes next")}</h1>
        <motion.div
          style={{ y, transition: "transform 1.4s cubic-bezier(0.215, 0.61, 0.355, 1)" }}
          className="mt-5 grid grid-cols-[repeat(30,minmax(0,1fr))] grid-rows-[repeat(7,56px)] md:grid-rows-[repeat(7,100px)]"
        >
          {GREY_BARS.map((b, i) => (
            <Bar key={i} def={b} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Statement() {
  const t = useT();
  return (
    <section className="pt-12 pb-16 md:pt-20 md:pb-[116px]">
      <div className={C}>
        <div className="display text-[32px] leading-[36px] md:text-[55px] md:leading-[60px]">
          <div>{t("built on")}</div>
          <div>
            <span>{t("Shared")}</span>
            <span className="ml-[18vw] md:ml-[300px]">{t("Ground")}</span>
          </div>
        </div>
        <p className="mt-16 md:mt-20 max-w-[1290px] text-[24px] leading-[30px] md:text-[55px] md:leading-[66px]">
          {t(
            "Sixty years of practice have taught us that nothing worth building is built alone. Design is a conversation, not a handoff, and the best rooms come from many voices. Together, we make room.",
          )}
        </p>
      </div>
    </section>
  );
}

function ProjectSlider() {
  const t = useT();
  const [idx, setIdx] = useState(0);
  const n = SLIDES.length;
  const go = (i: number) => setIdx((i + n) % n);
  const ticks = [
    "left-0 w-[35.9%] bg-lagoon",
    "left-[35.9%] w-[10.5%] bg-oxblood",
    "left-[53.6%] w-[10.5%] bg-blush",
    "left-[64.1%] w-[17.9%] bg-forest",
  ];
  return (
    <section id="work" className="pt-8 md:pt-[60px]">
      <div className={`${C} relative`}>
        {ticks.map((k) => (
          <div key={k} className={`absolute top-[-32px] h-8 md:top-[-60px] md:h-[60px] ${k}`} />
        ))}
        <div className="overflow-hidden">
          <div className="slider-track flex" style={{ transform: `translateX(${-idx * 100}%)` }} onClick={() => go(idx + 1)}>
            {SLIDES.map(([id, name], i) => (
              <div key={id} className="w-full shrink-0">
                <img
                  className="fade block h-[240px] w-full object-cover md:h-[700px] cursor-pointer"
                  src={`https://picsum.photos/id/${id}/1600/820`}
                  alt={t(name)}
                  loading={i === 0 ? undefined : "lazy"}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="relative mt-3 h-7 text-[12px] leading-7">
          {SLIDES.map(([id, name], i) => (
            <span key={id} className={i === idx ? "" : "hidden"}>
              {t(name)}
            </span>
          ))}
          <div className="absolute right-[72px] top-0 flex gap-1">
            <button type="button" aria-label={t("Previous project")} onClick={() => go(idx - 1)} className="rounded-[2px] p-1 text-ink hover:text-muted transition-colors">
              <ArrowLeft size={14} />
            </button>
            <button type="button" aria-label={t("Next project")} onClick={() => go(idx + 1)} className="rounded-[2px] p-1 text-ink hover:text-muted transition-colors">
              <ArrowRight size={14} />
            </button>
          </div>
          <small className="absolute right-0 top-0 text-[12px]">
            {String(idx + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </small>
        </div>
      </div>
    </section>
  );
}

function Tagline() {
  const t = useT();
  return (
    <section className="pt-10 pb-6">
      <div className={C}>
        <p className="display text-[28px] leading-[32px] md:text-[55px] md:leading-[66px]">
          {t("Buildings are the frame.")}
          <br />
          {t("People are the picture.")}
        </p>
        <a href="#work" className={`mt-2 inline-block text-[20px] leading-[30px] ${LINK}`}>
          {t("See all projects")}
        </a>
      </div>
    </section>
  );
}

function Label({ text, className }: { text: string; className: string }) {
  const t = useT();
  return (
    <section className={`hidden md:block ${className}`}>
      <div className={`${C} text-[18px] leading-6 text-muted`}>{t(text)}</div>
    </section>
  );
}

function Strip({ height, bars }: { height: string; bars: string[] }) {
  return (
    <section className="hidden md:block">
      <div className={`${C} relative ${height}`}>
        {bars.map((b) => (
          <div key={b} className={`absolute ${b}`} />
        ))}
      </div>
    </section>
  );
}

function Practice() {
  const t = useT();
  const H2 = "display text-[40px] leading-[40px] md:text-[80px] md:leading-[80px] font-normal";
  const P = "mt-4 text-[18px] leading-[24px] md:mt-6 md:text-[30px] md:leading-[39px]";
  const A = `mt-1 inline-block text-[18px] leading-[24px] md:text-[30px] md:leading-[39px] ${LINK}`;
  return (
    <section id="practice" className="relative md:grid">
      <div className="md:self-start md:[grid-area:1/1]">
        <div className={`${C} grid h-[420px] grid-cols-8 grid-rows-6 md:h-[821px] md:grid-cols-[repeat(17,minmax(0,1fr))] md:grid-rows-[repeat(11,minmax(0,1fr))]`}>
          {PRACTICE_BARS.map((b, i) => (
            <Bar key={i} def={b} className="rise" delay={{ kind: "transition", s: i * 0.1 }} />
          ))}
        </div>
      </div>
      <div className="relative mt-12 md:mt-[108px] md:[grid-area:1/1]">
        <div className={C}>
          <div className="md:ml-[57.5%] md:max-w-[580px] pb-10">
            <h2 className={H2}>{t("No room is drawn alone")}</h2>
            <p className={P}>{t("Design isn't a solo act. We sit with the people who will use a place long before we draw a single line.")}</p>
            <a href="#studio" className={A}>
              {t("Meet the studio")}
            </a>
            <div className="mt-20 md:mt-[150px]">
              <h2 className={H2}>{t("Where craft meets climate")}</h2>
              <p className={P}>
                {t(
                  "We work where culture, low-carbon construction and new tools overlap. Weaving them together, each project gives something back to the street, the city and the people around it.",
                )}
              </p>
              <a href="#approach" className={A}>
                {t("How we work")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureOne() {
  const t = useT();
  return (
    <section className="relative md:grid">
      <div className="md:self-start md:[grid-area:1/1]">
        <div className={`${C} grid h-[520px] grid-cols-[repeat(14,minmax(0,1fr))] grid-rows-8 md:h-[906px] md:grid-cols-[repeat(17,minmax(0,1fr))] md:grid-rows-[repeat(12,minmax(0,1fr))]`}>
          {FEATURE_BARS.map((b, i) => (
            <Bar key={i} def={b} className="rise" delay={{ kind: "transition", s: i * 0.1 }} />
          ))}
        </div>
      </div>
      <a href="#saltmarsh" className="group relative block pt-6 pb-10 md:pt-[46px] md:pb-[90px] md:[grid-area:1/1]">
        <div className={C}>
          <div className="overflow-hidden md:w-[92.7%] aspect-[4/3] md:aspect-[1270/714] bg-mist">
            <img className="fade h-full w-full object-cover" src="https://picsum.photos/id/951/1600/900" alt={t("Striped red and yellow facade")} loading="lazy" />
          </div>
          <div className={`${TITLE} max-w-[1270px]`}>{t("Saltmarsh Commons is named Public Building of the Year at the Coastal Design Awards")}</div>
          <span className={MORE}>{t("Read more")}</span>
        </div>
      </a>
    </section>
  );
}

function Feature({
  pad,
  deco,
  href,
  linkClass,
  aspect,
  img,
  alt,
  title,
  more,
}: {
  pad: string;
  deco: string[];
  href: string;
  linkClass: string;
  aspect: string;
  img: string;
  alt: string;
  title: string;
  more: string;
}) {
  const t = useT();
  return (
    <section>
      <div className={`${C} relative ${pad}`}>
        {deco.map((d) => (
          <div key={d} className={`absolute ${d}`} />
        ))}
        <a href={href} className={`group relative block ${linkClass}`}>
          <div className={`overflow-hidden ${aspect} bg-mist`}>
            <img className="fade h-full w-full object-cover" src={img} alt={t(alt)} loading="lazy" />
          </div>
          <div className={TITLE}>{t(title)}</div>
          <span className={MORE}>{t(more)}</span>
        </a>
      </div>
    </section>
  );
}

function Newsletter() {
  const t = useT();
  const [step, setStep] = useState<"idle" | "form" | "done">("idle");
  const big = "display text-[32px] leading-[36px] md:text-[55px] md:leading-[60px]";
  return (
    <section id="subscribe">
      <div className={`${C} pt-6 pb-24 md:pb-[200px]`}>
        <p className={big}>{t("Good news, once a month")}</p>
        {step === "idle" && (
          <button type="button" onClick={() => setStep("form")} className={`display text-left text-[32px] leading-[36px] md:text-[55px] md:leading-[60px] ${LINK}`}>
            {t("Subscribe")}
          </button>
        )}
        {step === "form" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep("done");
            }}
            className="mt-4 flex max-w-[520px] items-end gap-4 border-b border-ink pb-2"
          >
            <input type="email" required autoFocus placeholder={t("Your email")} className="flex-1 bg-transparent text-[20px] leading-[30px] outline-none rounded-[2px]" />
            <button type="submit" className="text-[20px] leading-[30px] hover:text-muted transition-colors">
              {t("Send")}
            </button>
          </form>
        )}
        {step === "done" && <p className="mt-4 text-[20px] leading-[30px] text-muted">{t("Thanks — see you next month.")}</p>}
      </div>
    </section>
  );
}

function Award() {
  const t = useT();
  return (
    <section className="relative">
      <div className={`${C} relative pb-24 md:min-h-[900px] md:pb-[160px]`}>
        <div className="grid h-[300px] grid-cols-8 grid-rows-6 md:mt-[260px] md:h-[432px] md:w-[34.4%] md:grid-cols-[repeat(6,minmax(0,1fr))]">
          {AWARD_BARS.map((b, i) => (
            <Bar key={i} def={b} className="rise" delay={{ kind: "transition", s: i * 0.1 }} />
          ))}
        </div>
        <p className="display relative mt-6 text-[28px] leading-[32px] md:absolute md:left-[5%] md:top-[630px] md:mt-0 md:max-w-[1100px] md:text-[55px] md:leading-[60px]">
          {t("Named one of the ten most inventive studios in the region by Studio Quarterly.")}
        </p>
        <a href="#harbour-pavilion" className="group mt-10 block md:absolute md:right-0 md:top-0 md:mt-0 md:w-[min(480px,65.6%_-_12px)]">
          <div className="overflow-hidden aspect-[16/9] md:aspect-[480/360] bg-mist">
            <img className="fade h-full w-full object-cover" src="https://picsum.photos/id/1054/960/720" alt={t("Weathered concrete facade with windows")} loading="lazy" />
          </div>
          <h3 className="mt-4 text-[22px] leading-[28px] md:text-[30px] md:leading-[33px] font-normal group-hover:text-muted transition-colors duration-300">
            {t("Harbour Pavilion takes gold at the Timber Design Awards")}
          </h3>
          <p className="mt-3 text-[14px] leading-[18px] md:text-[18px] md:leading-[22px]">
            {t("The pavilion was recognised for its glulam canopy and its open edge to the waterfront promenade, a first for the district.")}
          </p>
        </a>
      </div>
    </section>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer>
      <div className={`${C} relative pt-16 pb-6 md:pt-[120px] md:grid md:grid-cols-[repeat(30,minmax(0,1fr))] md:grid-rows-[72px_72px_120px_72px_72px]`}>
        {FOOTER_SLABS.map((b, i) => (
          <Bar key={i} def={b} className="hidden md:block" />
        ))}
        <div className="md:col-[21/span_10] md:row-[1/span_3] text-[24px] leading-[30px] md:text-[30px] md:leading-[39px]">
          <div className="text-muted">{t("Follow")}</div>
          <a href="#instagram" className="block hover:text-muted transition-colors duration-300">
            Instagram
          </a>
          <a href="#linkedin" className="block hover:text-muted transition-colors duration-300">
            LinkedIn
          </a>
          <a href="#subscribe" className="mt-6 block hover:text-muted transition-colors duration-300">
            {t("Subscribe for updates")}
          </a>
        </div>
        <div className="mt-12 md:mt-0 md:col-[21/span_10] md:row-[5] md:self-end flex flex-wrap gap-x-5 gap-y-1 text-[12px] leading-[26px]">
          <a href="#privacy" className="hover:text-muted transition-colors">
            {t("Privacy Statement")}
          </a>
          <a href="#policies" className="hover:text-muted transition-colors">
            {t("Studio Policies")}
          </a>
          <span>© 2026 Helm North</span>
        </div>
      </div>
    </footer>
  );
}

// ---------- app ----------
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
    document.title = lang === "zh" ? ZH["Helm North — Architects"] : "Helm North — Architects";
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

function Page() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -80px 0px" },
    );
    document.querySelectorAll(".rise, .fade").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main className="relative bg-background pt-16 text-ink font-sans">
        <HeroMark />
        <Hero />
        <Statement />
        <ProjectSlider />
        <Tagline />
        <Label text="02 — Practice" className="py-[60px]" />
        <Strip
          height="h-[432px]"
          bars={[
            "h-[72px] bg-rust left-0 top-0 w-[10.5%]",
            "h-[72px] bg-lagoon left-[17.9%] top-[90px] w-[22.4%]",
            "h-[72px] bg-sun left-[46.4%] top-[180px] w-[10.5%]",
            "h-[72px] bg-blush left-[64.1%] top-[270px] w-[10.5%]",
            "h-[72px] bg-forest left-[82%] top-[360px] w-[18%]",
          ]}
        />
        <Practice />
        <Label text="03 — Projects" className="pt-[96px] pb-[96px]" />
        <Strip
          height="h-[360px]"
          bars={["bottom-0 h-[72px] bg-cobalt left-[35.9%] w-[5.8%]", "bottom-0 h-[72px] bg-forest left-[41.7%] w-[39.7%]", "bottom-0 bg-blush left-0 w-[10.5%] h-[144px]"]}
        />
        <FeatureOne />
        <Strip height="h-[144px]" bars={["top-0 h-9 bg-signal left-[17.9%] w-[5.8%]", "top-0 h-9 bg-sun left-[46.4%] w-[5.8%]", "top-0 h-9 bg-oxblood left-[70.8%] w-[5.8%]"]} />
        <Feature
          pad="pt-10 pb-24 md:pt-[72px] md:pb-[220px]"
          deco={[
            "bg-blush left-0 top-0 h-8 w-[30%] md:h-[72px] md:w-[17.9%]",
            "bg-signal left-[30%] top-0 h-3 w-[10%] md:left-[17.9%] md:h-[26px] md:w-[5.8%]",
            "bg-rust left-[55%] top-0 h-3 w-[30%] md:left-[46.4%] md:h-[26px] md:w-[32.6%]",
            "bg-sun hidden md:block md:left-[17.9%] md:w-[5.8%] md:h-[120px] md:top-[calc(72px+633px+20px)]",
            "bg-blush hidden md:block md:left-[29%] md:w-[10.5%] md:h-[120px] md:top-[calc(72px+633px+20px)]",
          ]}
          href="#kauri-lane"
          linkClass="md:ml-[17.9%]"
          aspect="aspect-[4/3] md:aspect-[1125/633]"
          img="https://picsum.photos/id/625/1600/900"
          alt="Dining room with timber table"
          title="Rooted in place — the Kauri Lane co-op sets a new standard for shared courtyards, timber and quiet streets."
          more="View project"
        />
        <Feature
          pad="pt-10 pb-24 md:pt-[46px] md:pb-[220px]"
          deco={["bg-blush left-[35.9%] top-0 h-3 w-[10%] md:h-[46px] md:w-[5.8%]"]}
          href="#hill-house"
          linkClass="md:w-[92.7%]"
          aspect="aspect-[4/3] md:aspect-[1270/714]"
          img="https://picsum.photos/id/947/1600/900"
          alt="Whitewashed house above the sea"
          title="It had to belong to the hill — in conversation with Mara Ellis and Theo Brandt"
          more="Read more"
        />
        <Feature
          pad="pt-10 pb-24 md:pt-[72px] md:pb-[200px]"
          deco={[
            "bg-plum left-0 top-0 h-8 w-[30%] md:h-[72px] md:w-[17.9%]",
            "bg-rust left-0 top-8 bottom-24 w-[12%] md:top-[72px] md:bottom-[260px] md:w-[10.5%]",
            "top-0 h-3 md:h-[26px] bg-sun left-[30%] w-[10%] md:left-[17.9%] md:w-[10.5%]",
            "top-0 h-3 md:h-[26px] bg-lagoon left-[46%] w-[10%] md:left-[35.9%] md:w-[10.5%]",
            "top-0 h-3 md:h-[26px] bg-ember left-[62%] w-[38%] md:left-[46.4%] md:w-[53.6%]",
          ]}
          href="#light-touch"
          linkClass="ml-[16%] md:ml-[17.9%]"
          aspect="aspect-[4/3] md:aspect-[1125/633]"
          img="https://picsum.photos/id/954/1600/900"
          alt="Stair seen through a slot window"
          title="Our ‘Light Touch’ handbook lays out a practical path to lower-carbon buildings, one decision at a time."
          more="Read more"
        />
        <Newsletter />
        <Award />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}
