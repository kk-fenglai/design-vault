/* index.css
@import url("https://fonts.googleapis.com/css2?family=Koulen&family=Inter:wght@600;800&family=Noto+Sans+SC:wght@500;700&family=ZCOOL+QingKe+HuangYou&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ink: #010101;
  --color-mist: #dbdcd7;
  --color-paper: #ece7e0;
}
html, body { overflow-x: clip; }
html { background: #010101; color: #ffffff; -webkit-font-smoothing: antialiased; }
body { margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }

.hero-sky {
  position: absolute; inset: 0; pointer-events: none;
  background-color: #010101;
  background-image: linear-gradient(180deg,
    #000000 0%, #05060a 8.3%, #141925 14.3%, #333a54 20.2%, #5b5c7a 26.2%, #797189 32.1%,
    #978596 38.1%, #b397a3 44%, #c4a5ad 50%, #c8a7ae 55.9%, #cc9aa3 61.9%, #d1818e 67.9%,
    #d4677a 73.8%, #d78591 79.8%, #d7b3b5 85.7%, #dad7d2 91.7%, #dbdcd7 100%);
  background-size: 100% 112%;
  background-position: 0% 0%;
  animation: sky-drift 18s ease-in-out infinite alternate;
}
@keyframes sky-drift { to { background-position: 0% 100%; } }
.hero-grain {
  position: absolute; inset: 0; pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='g' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E");
  background-size: 220px 220px;
  mix-blend-mode: overlay;
  opacity: 0.5;
}

.wordmark { --wm: min(26.46vw, 42.3vh, 530px); padding-top: calc(var(--wm) * 0.063); }
.wm-line { font-family: "Koulen", "ZCOOL QingKe HuangYou", sans-serif; font-size: var(--wm); line-height: 0.8; white-space: nowrap; }
html[lang="zh-CN"] .wm-line { font-family: "ZCOOL QingKe HuangYou", "Koulen", sans-serif; font-size: calc(var(--wm) * 0.58); line-height: 1.1; }
html[lang="zh-CN"] .sound-note { width: 5.2em; }
.year-badge { position: relative; z-index: 1; display: block; width: calc(var(--wm) * 0.984); height: auto; margin: calc(var(--wm) * 0.011) 0; overflow: visible; }
.year-badge text { font-family: "Inter", sans-serif; font-weight: 600; font-size: 60px; letter-spacing: -2.4px; }
@media (max-width: 639px) {
  .wordmark { --wm: min(45.4vw, 21vh); padding-top: 0; }
  .year-badge { margin: calc(var(--wm) * 0.034) 0; }
  html[lang="zh-CN"] .wm-line { font-size: calc(var(--wm) * 0.75); }
}
.lang-btn { color: #dbdcd7; }
.lang-btn:hover { background: rgba(255, 255, 255, 0.12); }
.lang-btn[aria-pressed="true"] { background: #dbdcd7; color: #010101; }

@media (prefers-reduced-motion: reduce) { .hero-sky { animation: none; background-position: 0% 50%; } }
*/
import { createContext, useContext, useEffect, useState } from "react";
import { AlignRight, Volume2, VolumeX } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Solvane · Annual Review Hero": "Solvane · 年度回顾首屏",
  "Annual Review 2026": "2026 年度回顾",
  ANNUAL: "年度",
  REVIEW: "回顾",
  ANN: "年",
  UAL: "度",
  REV: "回",
  IEW: "顾",
  "Open menu": "打开菜单",
  "Toggle sound": "开关声音",
  "Turn sound on for the full story": "打开声音，听完整故事",
  "Chapter progress": "章节进度",
  Prologue: "序章",
  Language: "语言",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

const PILL =
  "grid h-11 w-[92px] place-items-center rounded-[50%] border-2 border-white text-[16px] font-semibold text-white transition-colors duration-150 hover:bg-white hover:text-ink max-md:h-9 max-md:w-16";
const LANG_BTN =
  "lang-btn h-6 rounded-full px-2.5 text-[11px] font-semibold leading-none tracking-[0.06em] transition-colors duration-200";
const DOTS = [0, 1, 2, 3, 4];

function YearBadge() {
  return (
    <svg aria-hidden="true" className="year-badge" viewBox="0 0 375 100" fill="none" stroke="currentColor" strokeWidth={3}>
      <ellipse cx="105" cy="50" rx="103.5" ry="48.5" />
      <ellipse cx="270" cy="50" rx="103.5" ry="48.5" />
      <text x="105" y="52" fill="currentColor" stroke="none" textAnchor="middle" dominantBaseline="central">
        20
      </text>
      <text x="270" y="52" fill="currentColor" stroke="none" textAnchor="middle" dominantBaseline="central">
        26
      </text>
    </svg>
  );
}

function Wordmark() {
  const t = useT();
  return (
    <h1
      aria-label={t("Annual Review 2026")}
      className="wordmark absolute inset-0 flex flex-col items-center justify-center text-[24px] font-normal text-mist sm:text-[36px]"
    >
      <span aria-hidden="true" className="wm-line max-sm:hidden">{t("ANNUAL")}</span>
      <span aria-hidden="true" className="wm-line sm:hidden">{t("ANN")}</span>
      <span aria-hidden="true" className="wm-line sm:hidden">{t("UAL")}</span>
      <YearBadge />
      <span aria-hidden="true" className="wm-line max-sm:hidden">{t("REVIEW")}</span>
      <span aria-hidden="true" className="wm-line sm:hidden">{t("REV")}</span>
      <span aria-hidden="true" className="wm-line sm:hidden">{t("IEW")}</span>
    </h1>
  );
}

function Controls() {
  const t = useT();
  const [on, setOn] = useState(false);
  const Icon = on ? Volume2 : VolumeX;
  return (
    <div className="absolute left-8 top-8 z-20 flex items-center max-md:left-6 max-md:top-[26px]">
      <button type="button" aria-label={t("Open menu")} className={PILL}>
        <AlignRight className="size-6 max-md:size-5" strokeWidth={2} aria-hidden="true" />
      </button>
      <button type="button" aria-label={t("Toggle sound")} aria-pressed={on} onClick={() => setOn(!on)} className={PILL}>
        <Icon className="size-6 max-md:size-5" strokeWidth={2} aria-hidden="true" />
      </button>
      <span className="sound-note ml-4 block w-28 text-[14px] font-semibold leading-tight tracking-[-0.025em] max-md:hidden">
        {t("Turn sound on for the full story")}
      </span>
    </div>
  );
}

function LanguageSwitch() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  return (
    <div data-s2t-ignore role="group" aria-label={t("Language")} className="flex rounded-full border-[1.5px] border-mist p-[2px]">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className={LANG_BTN}>
        EN
      </button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className={LANG_BTN}>
        中文
      </button>
    </div>
  );
}

function Chapter() {
  const t = useT();
  return (
    <div className="absolute right-8 top-[42px] z-20 flex flex-col items-end gap-3 max-md:right-6 max-md:top-8">
      <div className="flex items-center" role="img" aria-label={t("Chapter progress")}>
        <span className="block whitespace-nowrap px-1 text-[16px] font-semibold tracking-[-0.025em]">{t("Prologue")}</span>
        {DOTS.map((i) => (
          <span key={i} className="mx-1 block size-1.5 rounded-full bg-white" />
        ))}
      </div>
      <LanguageSwitch />
    </div>
  );
}

function BrandMark() {
  return (
    <div className="absolute inset-x-0 bottom-8 z-20 flex justify-center">
      <span className="text-[27px] font-extrabold uppercase leading-none tracking-[-0.06em] text-black">
        Solvane<sup className="ml-0.5 align-top text-[9px] tracking-normal">®</sup>
      </span>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate h-svh min-h-[560px] overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="hero-sky" />
      <div aria-hidden="true" className="hero-grain" />
      <div className="relative z-10 mx-auto h-full max-w-[1440px]">
        <Wordmark />
        <Controls />
        <Chapter />
        <BrandMark />
      </div>
    </section>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "en" || saved === "zh") setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Solvane · Annual Review Hero"] : "Solvane · Annual Review Hero";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="relative min-h-svh font-sans">
        <div data-s2t-ignore aria-hidden="true" className="fixed inset-0 -z-10 bg-paper" />
        <Hero />
      </main>
    </LangContext.Provider>
  );
}
