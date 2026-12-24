/* index.css
@import url("https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,900&family=DM+Sans:wght@400&family=JetBrains+Mono:wght@400&family=Noto+Sans+SC:wght@400&display=swap");

@import "tailwindcss";
@theme inline {
  --font-sans: "DM Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-display: "Archivo", "Noto Sans SC", sans-serif;
  --color-background: #19181a;
  --color-foreground: #f5f4f0;
  --color-accent: #f0e226;
  --color-ink: #000000;
  --color-lines: #272727;
}
html, body { overflow-x: clip; }
html { background: #19181a; color: #f5f4f0; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
.grain-bg { position: fixed; inset: 0; pointer-events: none; opacity: 0.1; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 2.4 -1.25'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
.grain-speck { position: relative; isolation: isolate; }
.grain-speck::after { content: ""; position: absolute; inset: 0; pointer-events: none; mix-blend-mode: multiply; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.15' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -7 3.55'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
.grain-speck::after { opacity: 0.6; }
.wordmark-box { width: 100%; overflow: hidden; line-height: 0; }
.wordmark { display: inline-block; font-family: var(--font-display); font-weight: 900; font-variation-settings: "wdth" 125; font-stretch: 125%; font-size: calc((100vw - 38.4px) * 0.122); line-height: 0.78; color: #f0e226; background-color: #f0e226; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.3' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -10 3.6'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; white-space: nowrap; transform-origin: 0 50%; letter-spacing: -0.01em; }
@keyframes spin-left { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
.spin-left { animation: spin-left 8s linear infinite; }
.meter-bar { background: #f0e226; transition: opacity 80ms linear; }
@media (prefers-reduced-motion: reduce) { .spin-left { animation: none; } .meter-bar { transition: none; } }
*/
import { createContext, useContext, useEffect, useRef, useState } from "react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Language": "语言",
  "Montreal": "蒙特利尔",
  "Berlin": "柏林",
  "Seoul": "首尔",
  "Lisbon": "里斯本",
  "Studio": "工作室",
  "Credits": "作品",
  "Crew": "团队",
  "Methods": "方法",
  "Booking": "预约",
  "FAQ": "问答",
  "Menu": "菜单",
  "Close": "关闭",
  "Sonic identity, tuned true.": "把品牌的声音，调到最准。"
};

const CITIES = ["Montreal", "Berlin", "Seoul", "Lisbon"];
const LINKS = [
  { label: "Studio", href: "#studio" },
  { label: "Credits", href: "#credits" },
  { label: "Crew", href: "#crew" },
  { label: "Methods", href: "#methods" },
  { label: "Booking", href: "#booking" },
  { label: "FAQ", href: "#faq" },
];
const START_LEVELS = [0, 1, 6, 8, 8, 8, 6, 1];
const PILL =
  "inline-flex h-8 items-center rounded-[100vh] bg-accent px-[13px] font-mono text-[12.5px] uppercase leading-[16.25px] text-ink transition-colors duration-200 hover:bg-lines hover:text-accent";

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const base = "h-6 min-w-9 rounded-[100vh] border border-accent px-2 font-mono text-[12.5px] leading-none transition-colors duration-200";
  return (
    <div data-s2t-ignore role="group" aria-label={t("Language")} className="absolute right-[19.2px] top-[calc(19.2px+9.5vw+36px)] z-20 flex gap-1">
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`${base} ${lang === l ? "bg-accent text-ink" : "text-accent hover:bg-accent hover:text-ink"}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function Wordmark() {
  const boxRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const fit = () => {
      const box = boxRef.current, word = wordRef.current;
      if (!box || !word) return;
      word.style.transform = "none";
      word.style.transform = `scaleX(${box.clientWidth / word.offsetWidth})`;
    };
    fit();
    window.addEventListener("resize", fit);
    document.fonts?.ready.then(fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return (
    <div ref={boxRef} className="wordmark-box" role="img" aria-label="Midrange">
      <span ref={wordRef} className="wordmark">MIDRANGE</span>
    </div>
  );
}

function Logo() {
  return (
    <svg className="spin-left size-12 shrink-0 text-accent md:size-[66px]" viewBox="0 0 66 66" aria-hidden="true">
      <g fill="currentColor">
        <rect x="25" y="1" width="16" height="64" rx="3" />
        <rect x="25" y="1" width="16" height="64" rx="3" transform="rotate(60 33 33)" />
        <rect x="25" y="1" width="16" height="64" rx="3" transform="rotate(120 33 33)" />
        <circle cx="33" cy="33" r="19" />
      </g>
      <circle cx="33" cy="33" r="4.5" fill="#19181a" />
    </svg>
  );
}

function Pills({ t }: { t: T }) {
  return (
    <>
      {LINKS.map((l) => (
        <a key={l.href} href={l.href} className={PILL}>
          {t(l.label)}
        </a>
      ))}
    </>
  );
}

function Meter({ levels }: { levels: number[] }) {
  return (
    <div aria-hidden="true" className="ml-auto grid w-[72%] grid-cols-6 gap-x-[7px] md:w-full md:grid-cols-8 md:gap-x-[22px]">
      {levels.map((level, i) => (
        <div key={i} className={`flex flex-col-reverse gap-[3px] md:gap-[0.764vw]${i === 0 || i === 7 ? " max-md:hidden" : ""}`}>
          {Array.from({ length: 8 }, (_, r) => (
            <div key={r} className="meter-bar grain-speck h-[6px] md:h-[1.806vw]" style={{ opacity: r < level ? 1 : 0 }} />
          ))}
        </div>
      ))}
    </div>
  );
}

function Hero({ levels, menuOpen, setMenuOpen }: { levels: number[]; menuOpen: boolean; setMenuOpen: (v: boolean) => void }) {
  const t = useT();
  return (
    <section className="relative z-10 flex min-h-screen flex-col justify-between p-[19.2px]">
      <LanguageSwitch />
      <div>
        <Wordmark />
        <div className="mt-2 flex justify-between font-mono text-[12.5px] uppercase leading-[16.25px] text-foreground">
          {CITIES.map((c) => (
            <span key={c}>{t(c)}</span>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start justify-between gap-8 md:items-center md:justify-start">
          <Logo />
          <div className="hidden w-[236px] flex-wrap gap-2 md:flex">
            <Pills t={t} />
          </div>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="hero-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="h-[45px] rounded-[100vh] bg-accent px-[19px] font-mono text-[12.5px] uppercase text-ink transition-colors duration-200 hover:bg-lines hover:text-accent md:hidden"
          >
            {menuOpen ? t("Close") : t("Menu")}
          </button>
        </div>
        {menuOpen && (
          <div id="hero-menu" className="flex flex-wrap gap-2 md:hidden">
            <Pills t={t} />
          </div>
        )}
        <h1 className="text-[46.8px] leading-[0.95] font-normal text-foreground md:text-right md:text-[4.2vw] md:leading-[1.2]">
          {t("Sonic identity, tuned true.")}
        </h1>
      </div>
      <Meter levels={levels} />
    </section>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [levels, setLevels] = useState<number[]>(START_LEVELS);

  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    window.dispatchEvent(new Event("resize"));
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tick = 0;
    const id = window.setInterval(() => {
      tick++;
      setLevels(
        START_LEVELS.map((_, i) =>
          Math.max(0, Math.min(8, Math.round(4.5 + 3.5 * Math.sin(tick * 0.42 - i * 0.75) + 1.5 * Math.sin(tick * 0.17 + i * 1.3)))),
        ),
      );
    }, 160);
    return () => window.clearInterval(id);
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="relative min-h-screen bg-background text-foreground font-sans">
        <div data-s2t-ignore aria-hidden="true" className="grain-bg" />
        <Hero levels={levels} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      </main>
    </LangContext.Provider>
  );
}
