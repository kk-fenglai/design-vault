/* index.css
@import url("https://fonts.googleapis.com/css2?family=Courier+Prime:ital,wght@0,400;0,700;1,400&family=Outfit:wght@400;500;600&family=Noto+Sans+SC:wght@400;500&display=swap");
@import url("https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css");
@import "tailwindcss";
@theme inline {
  --font-sans: "Outfit", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-typewriter: "Courier Prime", "LXGW WenKai", ui-monospace, monospace;
  --color-background: #f9f5f1;
  --color-surface: #fffef9;
  --color-ink: #222222;
  --color-olive: #bfb33b;
  --color-teal: #025050;
  --color-cream: #f9f5f1;
  --color-leaf: #8a9a3c;
  --color-moss: #5f7a2e;
  --color-fern: #a9bf4f;
  --color-lilac: #e8d1eb;
  --color-blush: #f3c9b6;
  --color-petal: #f3e3dc;
  --color-coral: #f2826b;
  --color-sun: #f2b632;
  --color-sky: #3d6be0;
  --color-sage: #a9c2ad;
  --color-lime: #a3b72a;
}
html, body { overflow-x: clip; }
html { background: #f9f5f1; color: #222222; -webkit-font-smoothing: antialiased; }
.lang-switch { display: inline-flex; border: 2px solid #222222; }
.lang-switch button { height: 26px; padding: 0 8px; font-family: "Courier Prime", "LXGW WenKai", monospace; font-size: 13px; line-height: 22px; color: #222222; background: transparent; cursor: pointer; }
.lang-switch button[aria-pressed="true"] { background: #222222; color: #f9f5f1; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .italic { font-style: normal; }
html[lang="zh-CN"] .zh-tight { line-height: 1.3; }
@media (prefers-reduced-motion: reduce) { .sway { transform: none !important; } }
*/
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowRight, Search, Sprout } from "lucide-react";

/* ---------- language ---------- */
type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Sill & Sprout · Houseplant care guides": "Sill & Sprout · 室内植物养护指南",
  "Love your leafy roommates? Sill & Sprout is starting a": "爱和绿植做室友？Sill & Sprout 要开一家",
  "Seed Club": "种子俱乐部",
  "!": "啦！",
  "is sprouting!": "要发芽啦！",
  "Main": "主导航",
  "Library": "植物图鉴",
  "Tending": "养护",
  "Story": "关于",
  "Search": "搜索",
  "Open menu": "打开菜单",
  "Language": "语言",
  "Sill & Sprout — a friendly field guide to houseplants": "Sill & Sprout——亲切好懂的室内植物指南",
  "Watering 101": "浇水入门",
  "Light & Soil": "光照与土壤",
  "Repotting": "换盆",
  "Pest Fixes": "病虫害",
  "Leaf Notes": "叶片笔记",
  "Cuttings Club": "扦插小组",
  "Meet the plants on your sill": "认识窗台上的每一株",
  "Friendly profiles for every houseplant you own — how much light it wants, when to water, how to take cuttings, and what those yellow leaves are trying to tell you.": "给你家每一株绿植写的小档案：要多少光、什么时候浇水、怎么剪枝扦插，还有发黄的叶子到底想告诉你什么。",
  "Plant Profiles": "植物档案",
  "I like to climb if you let me.": "给我根杆子，我就往上爬。",
  "Bright but indirect light, thanks.": "要亮，但别直晒哦。",
  "New leaves split when I'm happy": "高兴时新叶会裂开",
  "...and well lit.": "……光线也要够。",
  "Wipe my leaves so I can drink in light.": "帮我擦擦叶子，好多晒点光。",
  "No soggy roots, please!": "根别泡水，拜托！",
  "Everything about tending": "养护的一切",
  "A growing library that takes the fear out of houseplant care for first-timers and longtime growers. Calm, clear guides from Care Basics to Going Further and Fixing Problems.": "一座不断长大的养护图书馆，新手和老手都能放心翻。从「基础养护」到「进阶照料」再到「问题排查」，每篇都讲得清楚、不吓人。",
  "Tending Notes": "养护笔记",
  "More from the greenhouse": "温室里的更多故事",
  "Visit the best plant shops and plant people, browse our pot picks, styling ideas, and more.": "逛逛最好的植物小店，认识爱植物的人，再看看我们挑的花盆和摆放灵感。",
  "The Potting Bench": "盆栽工作台",
  "Arrange your own jungle": "布置你的小丛林",
  "Build an illustrated plant collection and maybe find your next real-life roommate with a playful mix-and-match tool. Try sizes, textures and colours in cozy pretend rooms.": "用好玩的拼搭工具攒一套插画植物收藏，说不定还能找到下一位真实的绿色室友。在温馨的假想房间里，试试不同的大小、质感和颜色。",
  "Arriving Soon!": "即将上线！",
  "Stay in Touch": "保持联系",
  "One slow, seasonal letter a month — about as often as you should check your soil.": "每月一封慢悠悠的季节来信，频率和你该摸摸土的次数差不多。",
  "Email address": "邮箱地址",
  "Subscribe": "订阅",
  "Browse": "逛逛",
  "About": "关于我们",
  "Follow": "关注",
  "Write to Us": "写信给我们",
  "© 2026 Sill & Sprout. Grown slowly, with care.": "© 2026 Sill & Sprout。慢慢长，用心养。",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="lang-switch">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

/* ---------- shared class strings ---------- */
const WRAP = "mx-auto w-full max-w-[1376px] px-4 md:px-8";
const BTN =
  "inline-flex h-10 items-center whitespace-nowrap border-2 border-ink bg-surface px-6 font-typewriter text-[16px] italic text-ink shadow-[4px_4px_0_0_#bfb33b] md:h-[60px] md:px-12 md:text-[24px] md:shadow-[6px_6px_0_0_#bfb33b]";
const CARD_H2 = "font-typewriter text-[22px] font-medium leading-[36px] text-ink md:text-[36px] md:leading-[48px]";
const CARD_P = "mt-6 text-[16px] leading-[24px] text-ink md:mt-10 md:text-[20px] md:leading-[32px]";

/* ---------- hero objects (flat olive silhouettes + small colourful plants) ---------- */
const OLIVE = "#bfb33b";
const SURFACE = "#fffef9";
type ObjProps = { x: number; w: number; b: number; z?: string; className?: string };

function Place({ x, w, b, z = "z-30", className = "", viewBox, children }: ObjProps & { viewBox: string; children: ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox={viewBox} className={`absolute h-auto ${z} ${className}`} style={{ left: `${x}%`, width: `${w}%`, bottom: `${b}%` }}>
      {children}
    </svg>
  );
}

const Books = (p: ObjProps) => (
  <Place {...p} viewBox="0 0 60 110">
    <rect x="4" y="12" width="16" height="96" fill={SURFACE} stroke={OLIVE} strokeWidth="4" />
    <rect x="22" y="4" width="16" height="104" fill={SURFACE} stroke={OLIVE} strokeWidth="4" />
    <rect x="40" y="18" width="16" height="90" fill={SURFACE} stroke={OLIVE} strokeWidth="4" />
  </Place>
);
const Vase = (p: ObjProps) => (
  <Place {...p} viewBox="0 0 60 100">
    <path d="M22 4h16v14c0 6 14 12 14 34 0 26-12 44-22 44S8 78 8 52c0-22 14-28 14-34z" fill={OLIVE} />
  </Place>
);
const FruitBowl = (p: ObjProps) => (
  <Place {...p} viewBox="0 0 120 92">
    <circle cx="34" cy="26" r="14" fill={SURFACE} stroke={OLIVE} strokeWidth="4" />
    <circle cx="60" cy="20" r="16" fill={SURFACE} stroke={OLIVE} strokeWidth="4" />
    <circle cx="86" cy="26" r="12" fill={SURFACE} stroke={OLIVE} strokeWidth="4" />
    <path d="M4 34h112c0 24-24 38-56 38S4 58 4 34z" fill={OLIVE} />
    <rect x="52" y="70" width="16" height="14" fill={OLIVE} />
    <rect x="34" y="84" width="52" height="8" fill={OLIVE} />
  </Place>
);
const Frame = ({ bg, art, ...p }: ObjProps & { bg: string; art: string }) => (
  <Place {...p} viewBox="0 0 100 110">
    <rect x="3" y="3" width="94" height="104" fill={SURFACE} stroke={OLIVE} strokeWidth="6" />
    <rect x="14" y="14" width="72" height="82" fill={bg} />
    <ellipse cx="38" cy="44" rx="16" ry="10" transform="rotate(-30 38 44)" fill={art} />
    <ellipse cx="62" cy="66" rx="16" ry="10" transform="rotate(25 62 66)" fill={art} />
    <path d="M30 84 L70 30" stroke={art} strokeWidth="3" />
  </Place>
);
const Steps = (p: ObjProps) => (
  <Place {...p} viewBox="0 0 120 100">
    <path d="M0 100V20h30v20h30v20h30v20h30v20z" fill={OLIVE} />
  </Place>
);
const Arch = (p: ObjProps) => (
  <Place {...p} viewBox="0 0 120 64">
    <path d="M8 64a52 52 0 0 1 104 0M24 64a36 36 0 0 1 72 0M40 64a20 20 0 0 1 40 0" fill="none" stroke={OLIVE} strokeWidth="6" />
  </Place>
);
const Lamp = (p: ObjProps) => (
  <Place {...p} viewBox="0 0 70 120">
    <path d="M10 42h50L48 6H22z" fill={OLIVE} />
    <rect x="33" y="42" width="4" height="64" fill={OLIVE} />
    <ellipse cx="35" cy="110" rx="20" ry="7" fill={OLIVE} />
  </Place>
);
const Sprig = (p: ObjProps) => (
  <Place {...p} viewBox="0 0 80 150">
    <path d="M40 112C38 80 44 50 40 10" fill="none" stroke={OLIVE} strokeWidth="3" />
    <ellipse cx="28" cy="40" rx="12" ry="6" transform="rotate(-35 28 40)" fill="none" stroke={OLIVE} strokeWidth="3" />
    <ellipse cx="54" cy="58" rx="12" ry="6" transform="rotate(35 54 58)" fill="none" stroke={OLIVE} strokeWidth="3" />
    <ellipse cx="28" cy="80" rx="12" ry="6" transform="rotate(-35 28 80)" fill="none" stroke={OLIVE} strokeWidth="3" />
    <ellipse cx="50" cy="20" rx="10" ry="5" transform="rotate(40 50 20)" fill="none" stroke={OLIVE} strokeWidth="3" />
    <path d="M28 110h24l6 38H22z" fill={OLIVE} />
  </Place>
);
const RoundPlant = ({ pot, ...p }: ObjProps & { pot: string }) => (
  <Place {...p} viewBox="0 0 160 220">
    <path d="M80 146L80 40M80 146L44 70M80 146L116 66M80 146L60 110M80 146L104 108" stroke="#5f7a2e" strokeWidth="3" />
    <circle cx="80" cy="40" r="26" fill="#8a9a3c" />
    <circle cx="44" cy="70" r="24" fill="#a9bf4f" />
    <circle cx="116" cy="66" r="24" fill="#5f7a2e" />
    <circle cx="60" cy="110" r="22" fill="#5f7a2e" />
    <circle cx="104" cy="108" r="22" fill="#a9bf4f" />
    <circle cx="80" cy="84" r="20" fill="#8a9a3c" />
    <path d="M70 32l20 16M36 62l16 16M108 58l16 16" stroke="#fffef9" strokeWidth="2" />
    <rect x="38" y="142" width="84" height="12" fill={pot} />
    <path d="M44 154h72l-10 62H54z" fill={pot} />
  </Place>
);
const SwordPlant = ({ pot, flowers = false, ...p }: ObjProps & { pot: string; flowers?: boolean }) => (
  <Place {...p} viewBox="0 0 140 220">
    {[-48, -24, 0, 22, 46].map((r, i) => (
      <path key={r} d="M70 160C60 112 58 62 70 10C82 62 80 112 70 160z" transform={`rotate(${r} 70 160)`} fill={i % 2 ? "#8a9a3c" : "#5f7a2e"} stroke="#f2b632" strokeWidth="2" />
    ))}
    {flowers && (
      <g fill="#f2826b">
        <circle cx="26" cy="64" r="10" />
        <circle cx="116" cy="60" r="10" />
        <circle cx="70" cy="18" r="9" />
      </g>
    )}
    <path d="M36 156h68l-8 60H44z" fill={pot} />
  </Place>
);
const TrailPlant = ({ pot, ...p }: ObjProps & { pot: string }) => (
  <Place {...p} viewBox="0 0 160 260">
    <path d="M60 60C40 110 50 180 30 250M80 66C86 120 76 180 84 240M104 62C120 110 128 160 132 220" fill="none" stroke="#5f7a2e" strokeWidth="3" />
    <g fill="#8a9a3c">
      <ellipse cx="50" cy="96" rx="10" ry="6" /><ellipse cx="44" cy="150" rx="10" ry="6" /><ellipse cx="38" cy="206" rx="10" ry="6" />
      <ellipse cx="84" cy="110" rx="10" ry="6" /><ellipse cx="78" cy="170" rx="10" ry="6" /><ellipse cx="86" cy="230" rx="10" ry="6" />
      <ellipse cx="116" cy="100" rx="10" ry="6" /><ellipse cx="126" cy="160" rx="10" ry="6" /><ellipse cx="132" cy="212" rx="10" ry="6" />
    </g>
    <g fill="#a9bf4f">
      <ellipse cx="62" cy="122" rx="9" ry="5" /><ellipse cx="54" cy="180" rx="9" ry="5" /><ellipse cx="30" cy="240" rx="9" ry="5" />
      <ellipse cx="94" cy="140" rx="9" ry="5" /><ellipse cx="90" cy="200" rx="9" ry="5" /><ellipse cx="110" cy="130" rx="9" ry="5" />
    </g>
    <path d="M46 16h68l-8 52H54z" fill={pot} />
    <rect x="42" y="10" width="76" height="10" fill={pot} />
  </Place>
);

/* Hanging plant that sways with the pointer: rotate = (pointerX / innerWidth − 0.5) × 8deg */
function SwayPlant(p: ObjProps & { pot: string }) {
  const raw = useMotionValue(0);
  const rotate = useSpring(raw, { stiffness: 120, damping: 20 });
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => raw.set((e.clientX / window.innerWidth - 0.5) * 8);
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [raw]);
  return (
    <motion.div className="sway absolute z-30" style={{ left: `${p.x}%`, width: `${p.w}%`, bottom: `${p.b}%`, rotate, transformOrigin: "50% 6%" }}>
      <TrailPlant {...p} x={0} w={100} b={0} className="relative" />
    </motion.div>
  );
}

function Labels({ x, b, items }: { x: number; b: number; items: string[] }) {
  const t = useT();
  return (
    <div aria-hidden="true" className="absolute z-30 hidden flex-col md:flex" style={{ left: `${x}%`, bottom: `${b}%` }}>
      {items.map((s) => (
        <span key={s} className="-mt-[2px] border-2 border-olive bg-surface px-3 text-center text-[11px] font-semibold uppercase leading-[20px] tracking-[0.08em] text-ink">
          {t(s)}
        </span>
      ))}
    </div>
  );
}

/* ---------- one shelf row ---------- */
function Shelf({ letters, at, children }: { letters: string; at: number; children: ReactNode }) {
  return (
    <div className="relative h-[88px] border-[3px] border-olive bg-surface md:h-[168px] md:border-4">
      {/* bookend block */}
      <div aria-hidden="true" className="absolute inset-y-0 left-0 z-20 w-[6%] bg-olive" />
      {/* giant letters */}
      <span aria-hidden="true" className="absolute bottom-0 z-10 font-sans text-[68px] font-medium leading-[0.72] text-ink md:text-[172px]" style={{ left: `${at}%` }}>
        {letters}
      </span>
      {/* shelf line drawn over the letters */}
      <div aria-hidden="true" className="absolute inset-x-0 top-[62%] z-20 h-[3px] bg-olive md:h-1" />
      {children}
    </div>
  );
}

/* ---------- sections ---------- */
function Promo() {
  const t = useT();
  return (
    <div className="flex h-10 items-center justify-center gap-2 border-b border-ink bg-background px-4 font-typewriter text-[15px] italic text-ink md:h-[58px] md:gap-3 md:text-[20px]">
      <Sprout size={20} className="text-leaf" aria-hidden="true" />
      <span>
        <span className="hidden md:inline">{t("Love your leafy roommates? Sill & Sprout is starting a")} </span>
        <a href="#club" className="font-bold underline underline-offset-4">{t("Seed Club")}</a>
        <span className="hidden md:inline">{t("!")}</span>
        <span className="md:hidden"> {t("is sprouting!")}</span>
      </span>
      <Sprout size={20} className="text-leaf" aria-hidden="true" />
    </div>
  );
}

const NAV = [
  { label: "Library", mark: "squiggle" },
  { label: "Tending", mark: "bar" },
  { label: "Story", mark: "highlight" },
] as const;

function NavMark({ mark }: { mark: (typeof NAV)[number]["mark"] }) {
  if (mark === "squiggle")
    return (
      <svg aria-hidden="true" viewBox="0 0 60 8" className="absolute -bottom-[8px] left-0 w-full" preserveAspectRatio="none">
        <path d="M0 4q5-4 10 0t10 0 10 0 10 0 10 0 10 0" fill="none" stroke="#3d6be0" strokeWidth="2" />
      </svg>
    );
  if (mark === "bar") return <span aria-hidden="true" className="absolute -bottom-[7px] left-0 h-[6px] w-full bg-olive" />;
  return <span aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[11px] bg-lilac" />;
}

function TopBar() {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-ink bg-background">
      <div className={`${WRAP} grid h-14 grid-cols-[auto_1fr_auto] items-center gap-3 md:h-[96px] md:grid-cols-3 md:gap-4`}>
        <div className="flex items-center">
          <button type="button" aria-label={t("Open menu")} aria-expanded={open} onClick={() => setOpen(!open)} className="flex size-10 flex-col justify-center gap-[5px] md:hidden">
            <svg aria-hidden="true" viewBox="0 0 24 4" className="w-6"><path d="M0 2q3-2 6 0t6 0 6 0 6 0" fill="none" stroke="#3d6be0" strokeWidth="2" /></svg>
            <svg aria-hidden="true" viewBox="0 0 24 4" className="w-6"><path d="M0 2q3-2 6 0t6 0 6 0 6 0" fill="none" stroke="#bfb33b" strokeWidth="2" /></svg>
            <svg aria-hidden="true" viewBox="0 0 24 4" className="w-6"><path d="M0 2q3-2 6 0t6 0 6 0 6 0" fill="none" stroke="#e8a5d8" strokeWidth="2" /></svg>
          </button>
          <ul aria-label={t("Main")} className="hidden items-center gap-11 pl-9 md:flex">
            {NAV.map((n) => (
              <li key={n.label}>
                <a href={`#${n.label.toLowerCase()}`} className="relative isolate text-[16px] uppercase leading-[20px] text-ink transition-opacity duration-200 hover:opacity-70">
                  {t(n.label)}
                  <NavMark mark={n.mark} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <a href="#top" className="justify-self-center">
          <h2 className="whitespace-nowrap font-typewriter text-[22px] font-medium uppercase leading-[36px] tracking-[0.02em] text-ink md:text-[36px] md:leading-[48px]">Sill &amp; Sprout</h2>
        </a>
        <div className="flex items-center justify-end gap-2 md:gap-7 md:pr-4">
          <a href="#club" className="relative hidden h-[60px] w-[124px] items-center justify-center text-[16px] uppercase text-ink transition-opacity duration-200 hover:opacity-70 md:flex">
            <svg aria-hidden="true" viewBox="0 0 124 60" className="absolute inset-0 size-full">
              <path d="M14 18C30 2 70 8 92 6s30 10 28 26-14 24-40 22-50 6-64-6S0 30 14 18z" fill="none" stroke="#f2826b" strokeWidth="3" />
            </svg>
            <span className="relative">{t("Seed Club")}</span>
          </a>
          <a href="#search" aria-label={t("Search")} className="flex items-center gap-2 text-[16px] uppercase text-ink transition-opacity duration-200 hover:opacity-70">
            <Search size={22} strokeWidth={3} className="text-teal" aria-hidden="true" />
            <span className="hidden md:inline">{t("Search")}</span>
          </a>
          <LangSwitch />
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-ink px-4 md:hidden"
          >
            {[...NAV.map((n) => n.label), "Seed Club"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase().replace(" ", "-")}`} className="block py-3 text-[16px] uppercase text-ink">{t(l)}</a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

function Hero() {
  const t = useT();
  return (
    <section id="top" className="pb-20 pt-[6px] md:pb-[129px] md:pt-[60px]">
      <h1 className="sr-only font-typewriter text-[18px] font-medium leading-[24px] md:text-[28px] md:leading-[32px]">{t("Sill & Sprout — a friendly field guide to houseplants")}</h1>
      <div className={`${WRAP} space-y-4 md:space-y-12`}>
        <Shelf letters="SI" at={21}>
          <Books x={7} w={3.6} b={0} />
          <Vase x={11.5} w={4.4} b={0} />
          <FruitBowl x={11} w={6.5} b={38} />
          <RoundPlant x={46} w={11} b={0} pot="#f3c9b6" />
          <RoundPlant x={55.5} w={8.5} b={0} pot="#a9c2ad" />
          <Frame x={63} w={5.6} b={12} bg="#f2b632" art="#f2826b" />
          <Frame x={70} w={6.6} b={8} bg="#f2826b" art="#fffef9" />
          <FruitBowl x={79} w={8.6} b={0} />
          <Arch x={89} w={8.4} b={0} />
        </Shelf>
        <Shelf letters="LL" at={36}>
          <Vase x={7} w={4.2} b={0} />
          <Frame x={11.5} w={9} b={6} bg="#f3c9b6" art="#5f7a2e" />
          <SwayPlant x={24} w={9.5} b={8} pot="#f2826b" />
          <SwordPlant x={55} w={9.5} b={0} pot="#f3c9b6" className="hidden md:block" />
          <Books x={66} w={5.6} b={0} />
          <Steps x={72} w={9} b={0} />
          <Sprig x={83} w={4.4} b={0} />
          <Vase x={88} w={5.4} b={0} />
        </Shelf>
        <Shelf letters="&" at={55}>
          <Books x={7} w={4.4} b={0} />
          <Lamp x={13} w={4.2} b={38} />
          <FruitBowl x={18} w={7} b={0} />
          <RoundPlant x={30} w={10} b={0} pot="#e8d1eb" />
          <Frame x={40} w={8.4} b={0} bg="#e8d1eb" art="#3d6be0" />
          <Books x={66} w={4.6} b={0} className="hidden md:block" />
          <Sprig x={71} w={4.6} b={0} />
          <Labels x={76.5} b={3} items={["Watering 101", "Light & Soil", "Repotting", "Pest Fixes"]} />
          <SwordPlant x={89} w={8.4} b={0} pot="#e8d1eb" flowers />
        </Shelf>
        <Shelf letters="SPR" at={17}>
          <Arch x={6.5} w={7.6} b={0} />
          <SwordPlant x={9} w={7} b={38} pot="#bfb33b" />
          <Vase x={47} w={4.6} b={0} className="hidden md:block" />
          <Frame x={52} w={6} b={10} bg="#f2826b" art="#5f7a2e" className="hidden md:block" />
          <RoundPlant x={60} w={8.2} b={0} pot="#f3c9b6" />
          <FruitBowl x={70} w={7.4} b={38} />
          <Steps x={79} w={8} b={0} />
          <Lamp x={90} w={4.6} b={0} />
        </Shelf>
        <Shelf letters="OU" at={49}>
          <Books x={7} w={4} b={0} />
          <TrailPlant x={11.5} w={7.6} b={0} pot="#f2826b" />
          <Arch x={20} w={8} b={38} />
          <Sprig x={29} w={4.6} b={0} />
          <RoundPlant x={34} w={10.4} b={0} pot="#f3c9b6" />
          <Lamp x={70} w={4.6} b={38} className="hidden md:block" />
          <Arch x={76} w={8} b={0} className="hidden md:block" />
          <Frame x={85} w={6.4} b={8} bg="#f2b632" art="#5f7a2e" />
          <SwordPlant x={92} w={6} b={0} pot="#bfb33b" />
        </Shelf>
        <Shelf letters="T" at={72}>
          <Books x={7} w={4.4} b={0} />
          <Labels x={12} b={3} items={["Leaf Notes", "Cuttings Club"]} />
          <Vase x={26} w={4.2} b={0} />
          <Sprig x={31} w={4.6} b={0} />
          <FruitBowl x={37} w={7} b={38} />
          <TrailPlant x={45} w={8.4} b={-58} pot="#e8d1eb" />
          <Books x={83} w={4.6} b={0} />
          <Frame x={89} w={6.4} b={10} bg="#e8d1eb" art="#f2826b" />
        </Shelf>
      </div>
    </section>
  );
}

/* ---------- content illustrations ---------- */
function IllProfile() {
  const t = useT();
  const notes: [string, string][] = [
    ["I like to climb if you let me.", "left-[70%] top-[8%]"],
    ["Bright but indirect light, thanks.", "left-[1%] top-[24%]"],
    ["New leaves split when I'm happy", "left-[78%] top-[34%]"],
    ["...and well lit.", "left-[78%] top-[50%]"],
    ["Wipe my leaves so I can drink in light.", "left-[1%] top-[62%]"],
    ["No soggy roots, please!", "left-[70%] top-[80%]"],
  ];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[600px]">
      <svg aria-hidden="true" viewBox="0 0 600 600" className="absolute inset-0 size-full">
        <ellipse cx="300" cy="290" rx="170" ry="280" fill="#f3e3dc" />
        <g transform="translate(300 470) scale(0.84) translate(-300 -470)">
        <g stroke="#5f7a2e" strokeWidth="5" fill="none">
          <path d="M300 470L300 90M300 470L210 150M300 470L390 140M300 470L190 270M300 470L410 260M300 470L240 360M300 470L360 350M300 470L300 230" />
        </g>
        {[
          [300, 90, -10, "#8a9a3c"], [210, 150, -30, "#5f7a2e"], [390, 140, 30, "#a9bf4f"], [250, 200, -15, "#a9bf4f"],
          [350, 200, 20, "#8a9a3c"], [190, 270, -40, "#8a9a3c"], [410, 260, 40, "#5f7a2e"], [300, 230, 0, "#5f7a2e"],
          [240, 360, -25, "#a9bf4f"], [360, 350, 25, "#8a9a3c"], [300, 320, 5, "#a9bf4f"], [160, 200, -50, "#a9bf4f"], [440, 190, 50, "#8a9a3c"],
        ].map(([cx, cy, r, f]) => (
          <g key={`${cx}-${cy}`} transform={`rotate(${r} ${cx} ${cy})`}>
            <ellipse cx={cx as number} cy={cy as number} rx="46" ry="32" fill={f as string} />
            <path d={`M${(cx as number) - 40} ${cy} H${(cx as number) + 40}`} stroke="#fffef9" strokeWidth="2" />
          </g>
        ))}
        </g>
        <path d="M220 490c-44 0-44 52 0 52M380 490c44 0 44 52 0 52" fill="none" stroke="#a9c2ad" strokeWidth="14" />
        <path d="M216 466h168l-22 116H238z" fill="#a9c2ad" />
        <path d="M240 500q30 20 60 0t60 0" fill="none" stroke="#5f7a2e" strokeWidth="4" />
        <g fill="none" stroke="#222222" strokeWidth="2">
          <path d="M414 66q-24-14-44 6m0 0 2-11m-2 11 11-2" />
          <path d="M60 196q14-30 66-14m0 0-9-7m9 7-10 3" />
          <path d="M462 222q-20-20-56-4m0 0 10 0m-10 0 5 9" />
          <path d="M70 360q40 14 70-24m0 0-10 3m10-3-1 10" />
          <path d="M440 488q-6 34-48 50m0 0 9-1m-9 1 5-8" />
        </g>
      </svg>
      {notes.map(([s, pos]) => (
        <p key={s} className={`absolute w-[21%] font-typewriter text-[10px] leading-[14px] text-ink md:text-[14px] md:leading-[19px] ${pos}`}>{t(s)}</p>
      ))}
    </div>
  );
}

const IllTending = () => (
  <svg aria-hidden="true" viewBox="0 0 600 640" className="mx-auto h-auto w-full max-w-[600px]">
    <path d="M120 140C200 40 420 60 500 150s40 300-40 380-300 80-360-20S40 240 120 140z" fill="#e8d1eb" />
    <g transform="rotate(-18 230 210)">
      <rect x="120" y="160" width="190" height="120" fill="#f2826b" />
      <path d="M310 190l120-50v22l-120 58z" fill="#f2826b" />
      <path d="M150 160c0-60 130-60 130 0" fill="none" stroke="#f2826b" strokeWidth="14" />
      <rect x="430" y="132" width="22" height="34" fill="#f2826b" />
    </g>
    <g fill="#3d6be0">
      <circle cx="452" cy="238" r="6" /><circle cx="440" cy="270" r="5" /><circle cx="462" cy="292" r="6" /><circle cx="446" cy="322" r="5" />
      <circle cx="470" cy="340" r="4" /><circle cx="430" cy="350" r="6" />
    </g>
    {[-44, -22, 0, 20, 42].map((r, i) => (
      <path key={r} d="M380 560C362 480 360 410 380 330C400 410 398 480 380 560z" transform={`rotate(${r} 380 560)`} fill={i % 2 ? "#8a9a3c" : "#5f7a2e"} stroke="#f2b632" strokeWidth="3" />
    ))}
    <path d="M320 540h120l-14 80h-92z" fill="#f2826b" />
    <rect x="312" y="530" width="136" height="16" fill="#222222" />
  </svg>
);

const IllBench = () => (
  <svg aria-hidden="true" viewBox="0 0 600 560" className="mx-auto h-auto w-full max-w-[600px]">
    <rect x="70" y="60" width="460" height="440" fill="#f3c9b6" />
    <path d="M40 40l14 34 34 14-34 14-14 34-14-34-34-14 34-14z" fill="#f2b632" />
    <rect x="70" y="210" width="460" height="6" fill="#bfb33b" />
    <rect x="70" y="370" width="460" height="6" fill="#bfb33b" />
    <path d="M100 500a70 70 0 0 1 140 0M124 500a46 46 0 0 1 92 0" fill="none" stroke="#f2826b" strokeWidth="12" />
    <path d="M430 420l40 40M470 420l-40 40M450 470l30 30M480 470l-30 30" stroke="#f2826b" strokeWidth="8" />
    {[
      [120, 210, "#f2826b"], [230, 210, "#fffef9"], [350, 210, "#025050"], [460, 210, "#f2b632"],
      [150, 370, "#e8d1eb"], [290, 370, "#fffef9"], [420, 370, "#8a9a3c"],
    ].map(([x, y, c], i) => (
      <g key={`${x}-${y}`}>
        {i % 2 ? (
          <g fill="#5f7a2e" stroke="#f2b632" strokeWidth="2">
            <path d={`M${x} ${(y as number) - 40}c-10-30-6-60 0-80 6 20 10 50 0 80z`} />
            <path d={`M${x} ${(y as number) - 40}c-30-20-36-46-30-62 14 10 28 34 30 62z`} />
            <path d={`M${x} ${(y as number) - 40}c30-20 36-46 30-62-14 10-28 34-30 62z`} />
          </g>
        ) : (
          <g fill="#8a9a3c">
            <circle cx={(x as number) - 16} cy={(y as number) - 70} r="16" />
            <circle cx={(x as number) + 16} cy={(y as number) - 76} r="18" fill="#a9bf4f" />
            <circle cx={x as number} cy={(y as number) - 96} r="14" fill="#5f7a2e" />
          </g>
        )}
        <path d={`M${(x as number) - 30} ${(y as number) - 44}h60l-8 44h-44z`} fill={c as string} stroke="#222222" strokeWidth="2" />
      </g>
    ))}
  </svg>
);

const IllPlay = () => (
  <svg aria-hidden="true" viewBox="0 0 600 640" className="mx-auto h-auto w-full max-w-[600px]">
    <defs>
      <clipPath id="room">
        <path d="M150 120c90-60 260-40 320 30s50 250 0 330-210 120-290 60S20 330 60 230s0-50 90-110z" />
      </clipPath>
    </defs>
    <path d="M90 80c40 0 70 30 60 60M480 520c40 10 60 40 40 70" fill="none" stroke="#f3c9b6" strokeWidth="18" strokeLinecap="round" />
    <path d="M150 120c90-60 260-40 320 30s50 250 0 330-210 120-290 60S20 330 60 230s0-50 90-110z" fill="#bfb33b" />
    <g clipPath="url(#room)" transform="translate(300 340) scale(0.84) translate(-300 -340)">
      <rect x="0" y="0" width="600" height="440" fill="#fffef9" />
      <rect x="250" y="120" width="160" height="150" fill="#e8d1eb" stroke="#025050" strokeWidth="8" />
      <path d="M330 120v150M250 195h160" stroke="#025050" strokeWidth="6" />
      <rect x="0" y="430" width="600" height="220" fill="#f9f5f1" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={140 + i * 50} y="470" width="24" height="120" fill="#222222" transform="skewX(-20)" />
      ))}
      <rect x="150" y="360" width="90" height="16" fill="#5f7a2e" />
      <rect x="162" y="376" width="10" height="70" fill="#5f7a2e" />
      <rect x="218" y="376" width="10" height="70" fill="#5f7a2e" />
      <path d="M170 300h50l-6 60h-38z" fill="#f2826b" />
      <path d="M180 310c-20 40-10 90-30 130M196 312c6 50-4 90 4 130M210 308c20 40 24 80 30 120" fill="none" stroke="#5f7a2e" strokeWidth="4" />
      <g fill="#8a9a3c">
        <ellipse cx="166" cy="350" rx="10" ry="6" /><ellipse cx="158" cy="400" rx="10" ry="6" /><ellipse cx="200" cy="370" rx="10" ry="6" />
        <ellipse cx="202" cy="420" rx="10" ry="6" /><ellipse cx="226" cy="352" rx="10" ry="6" /><ellipse cx="236" cy="400" rx="10" ry="6" />
      </g>
      <circle cx="420" cy="360" r="40" fill="#f2b632" />
      <rect x="414" y="400" width="12" height="50" fill="#f2b632" />
    </g>
    <path d="M170 100c90-60 270-30 330 40s40 260-10 340-220 120-300 60" fill="none" stroke="#bfb33b" strokeWidth="6" transform="translate(16 -10)" />
  </svg>
);

/* ---------- content rows ---------- */
type Row = { id: string; title: string; body: string; cta: string; href?: string; flip: boolean; ill: ReactNode; minH: string };
const ROWS: Row[] = [
  {
    id: "library",
    title: "Meet the plants on your sill",
    body: "Friendly profiles for every houseplant you own — how much light it wants, when to water, how to take cuttings, and what those yellow leaves are trying to tell you.",
    cta: "Plant Profiles",
    href: "#profiles",
    flip: false,
    ill: <IllProfile />,
    minH: "md:min-h-[632px]",
  },
  {
    id: "tending",
    title: "Everything about tending",
    body: "A growing library that takes the fear out of houseplant care for first-timers and longtime growers. Calm, clear guides from Care Basics to Going Further and Fixing Problems.",
    cta: "Tending Notes",
    href: "#tending-notes",
    flip: true,
    ill: <IllTending />,
    minH: "md:min-h-[693px]",
  },
  {
    id: "story",
    title: "More from the greenhouse",
    body: "Visit the best plant shops and plant people, browse our pot picks, styling ideas, and more.",
    cta: "The Potting Bench",
    href: "#bench",
    flip: false,
    ill: <IllBench />,
    minH: "md:min-h-[536px]",
  },
  {
    id: "play",
    title: "Arrange your own jungle",
    body: "Build an illustrated plant collection and maybe find your next real-life roommate with a playful mix-and-match tool. Try sizes, textures and colours in cozy pretend rooms.",
    cta: "Arriving Soon!",
    flip: true,
    ill: <IllPlay />,
    minH: "md:min-h-[693px]",
  },
];

function ContentRow({ row }: { row: Row }) {
  const t = useT();
  return (
    <section id={row.id} className={`${WRAP} grid grid-cols-1 gap-x-8 pb-16 md:grid-cols-2 md:pb-0 ${row.minH}`}>
      <div className={`flex items-start justify-center ${row.flip ? "md:order-2" : ""}`}>{row.ill}</div>
      <div className={`relative mt-6 bg-surface px-8 pb-20 pt-10 md:mt-[30px] md:w-[510px] md:self-start md:px-16 md:pb-[96px] md:pt-16 ${row.flip ? "md:order-1 md:ml-8" : "md:ml-auto md:mr-8"}`}>
        <h2 className={`${CARD_H2} zh-tight`}>{t(row.title)}</h2>
        <p className={CARD_P}>{t(row.body)}</p>
        {row.href ? (
          <a href={row.href} className={`${BTN} absolute -bottom-5 right-6 md:-bottom-[30px] md:right-9`}>{t(row.cta)}</a>
        ) : (
          <span className={`${BTN} absolute -bottom-5 right-6 md:-bottom-[30px] md:right-9`}>{t(row.cta)}</span>
        )}
      </div>
    </section>
  );
}

const FOOT_LINKS: [string, string[]][] = [
  ["Browse", ["About", "Plant Profiles", "Tending Notes", "The Potting Bench"]],
  ["Follow", ["Instagram", "Pinterest", "YouTube"]],
  ["Write to Us", ["hello@sillandsprout.example", "press@sillandsprout.example"]],
];

function Footer() {
  const t = useT();
  return (
    <footer className="relative mt-24 overflow-hidden bg-teal text-cream md:mt-[60px]">
      <div className={`${WRAP} relative grid grid-cols-2 gap-x-6 gap-y-4 pb-24 pt-12 md:grid-cols-[400px_1fr] md:gap-x-20 md:pb-40 md:pt-24`}>
        <div className="col-span-2 md:col-span-1 md:pl-8">
          <h3 className="text-[24px] font-medium leading-[32px] md:text-[36px] md:leading-[40px]">{t("Stay in Touch")}</h3>
          <p className="mt-4 hidden font-typewriter text-[18px] leading-[32px] md:mt-8 md:block">{t("One slow, seasonal letter a month — about as often as you should check your soil.")}</p>
          <form className="mt-4 flex items-center border-b border-cream md:mt-10" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder={t("Email address")} aria-label={t("Email address")} className="h-11 w-full bg-transparent font-typewriter text-[18px] text-cream placeholder:text-cream/50 focus:outline-none" />
            <button type="submit" aria-label={t("Subscribe")} className="text-cream transition-opacity duration-200 hover:opacity-70">
              <ArrowRight size={28} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </form>
        </div>
        <div className="col-span-2 grid grid-cols-2 gap-x-6 gap-y-8 md:col-span-1 md:grid-cols-[auto_auto_auto] md:justify-between md:pr-8">
          {FOOT_LINKS.map(([head, items]) => (
            <div key={head} className={head === "Write to Us" ? "col-span-2 md:col-span-1" : ""}>
              <h3 className="text-[20px] font-medium leading-[28px] md:text-[24px] md:leading-[32px]">{t(head)}</h3>
              <ul className="mt-3 space-y-0 md:mt-6">
                {items.map((s) => (
                  <li key={s}>
                    <a href="#footer" className="font-typewriter text-[16px] leading-[28px] transition-opacity duration-200 hover:opacity-70 md:text-[18px] md:leading-[32px]">{t(s)}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="col-span-2 mt-10 pr-24 md:pr-0 font-typewriter text-[13px] leading-[20px] md:absolute md:bottom-[72px] md:right-[300px] md:mt-0 md:text-[15px]">{t("© 2026 Sill & Sprout. Grown slowly, with care.")}</p>
      </div>
      <svg aria-hidden="true" viewBox="0 0 300 260" className="pointer-events-none absolute -bottom-6 -right-8 w-[110px] md:-bottom-4 md:-right-10 md:w-[280px]">
        <path d="M20 20c60-10 150-20 200 10s50 90 10 130-110 80-160 40S0 70 20 20z" fill="#a3b72a" />
        <path d="M40 30c60 40 120 90 260 140" fill="none" stroke="#5f7a2e" strokeWidth="8" />
        <path d="M110 70l-30 50M160 100l-20 70M210 120l10-70M90 60l30-40" fill="none" stroke="#5f7a2e" strokeWidth="4" />
      </svg>
    </footer>
  );
}

export { ZH };

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const title = "Sill & Sprout · Houseplant care guides";
    document.title = lang === "zh" ? ZH[title] : title;
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="min-h-screen bg-background font-sans text-ink">
        <Promo />
        <TopBar />
        <main>
          <Hero />
          {ROWS.map((r) => (
            <ContentRow key={r.id} row={r} />
          ))}
        </main>
        <Footer />
      </div>
    </LangContext.Provider>
  );
}
