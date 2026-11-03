/* index.css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-script: "Instrument Serif", "Noto Sans SC", serif;
  --font-display: "Anton", "Noto Sans SC", sans-serif;
  --color-forest: #00220b;
  --color-red: #ff0000;
  --color-powder: #afcdda;
  --color-lilac: #d2bad8;
  --color-peach: #ffbb90;
  --color-orange: #ff5500;
}
Fonts (add to index.html):
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Instrument+Serif:ital@1&family=Anton&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;600;700&display=swap" rel="stylesheet">

html { background: #00220b; color: #00220b; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
:root { --row-fs: 10vh; --row-h: 96px; }
@media (min-width: 1024px) { :root { --row-fs: min(9.375vw, 178px); --row-h: calc(var(--row-fs) + 15px); } }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .zh-heavy { font-weight: 700; }
html[lang="zh-CN"] .marquee-track > * { font-size: calc(var(--row-fs) * 0.77); line-height: 1; }
@media (prefers-reduced-motion: reduce) { .marquee-track { animation-play-state: paused; } }

@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-100%); } }
.marquee-track { animation: marquee var(--marquee-dur, 14s) linear infinite; will-change: transform; }
.marquee-row:hover .marquee-track { animation-play-state: paused; }

.checker { background: repeating-conic-gradient(#00220b 0 25%, #afcdda 0 50%) 0 0 / 12px 12px; }

.opart { position: relative; isolation: isolate; overflow: hidden; background: #00220b; }
.opart::before, .opart::after { content: ""; position: absolute; inset: -20%; background: repeating-linear-gradient(180deg, #efc9e3 0 6px, transparent 6px 12px); }
.opart::before { -webkit-mask: radial-gradient(circle at 50% 50%, transparent 0 31%, #000 31.4%); mask: radial-gradient(circle at 50% 50%, transparent 0 31%, #000 31.4%); }
.opart::after { background: repeating-linear-gradient(180deg, #efc9e3 0 5px, transparent 5px 10px); background-position: 0 5px; -webkit-mask: radial-gradient(circle at 50% 50%, #000 0 31%, transparent 31.4%); mask: radial-gradient(circle at 50% 50%, #000 0 31%, transparent 31.4%); }

.object-panel { background: linear-gradient(180deg, #ffffff 0%, #000000 100%); display: flex; justify-content: center; padding-top: 24px; }
.capsule { width: 26px; height: 330px; border-radius: 13px; border: 1px solid #00220b; background: linear-gradient(180deg, #ffffff 0 68%, #ff5500 68% 100%); }
@media (max-width: 1023px) { .object-panel { padding-top: 12px; } .capsule { width: 14px; height: 140px; border-radius: 7px; } }

.badge-link { font-family: var(--font-script); font-style: italic; letter-spacing: -0.04em; }
.badge-release { font-family: var(--font-display); margin: 0 0.32em; transform: scaleX(1.2); }
html[lang="zh-CN"] .badge-link, html[lang="zh-CN"] .badge-release { font-family: "Noto Sans SC", sans-serif; font-weight: 700; font-style: normal; transform: none; margin: 0; letter-spacing: 0; }

.lang-group { display: inline-flex; height: 32px; padding: 2px; border-radius: 9999px; border: 1px solid #00220b; background: #afcdda; }
.lang-group button { height: 26px; padding: 0 12px; border-radius: 9999px; font: 600 11.6px/1 "Inter", "Noto Sans SC", sans-serif; color: #00220b; text-transform: uppercase; }
.lang-group button[aria-pressed="true"] { background: #00220b; color: #afcdda; }
*/

import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type Ref } from "react";
import { useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";

// ---------- language ----------
type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "small loud record label": "小而响亮的唱片厂牌",
  Menu: "菜单",
  LINK: "链接",
  RELEASE: "发行",
  "Mara Veil — Night Kiosk Residency": "Mara Veil — 夜间报亭驻场",
  "Mara Veil — Radio Hour — Sundown Festival": "Mara Veil — 电台时段 — 落日音乐节",
  "Lowtide — Tangle": "Lowtide — 缠结",
  "Lowtide — Harbour Press Review": "Lowtide — 《港报》乐评",
  "Lowtide — Static Garden Premiere": "Lowtide — Static Garden 首播",
  "Premiere: Lowtide's Hush": "首播：Lowtide 的《噤声》",
  "Perrin Oak — Paper Bridge": "Perrin Oak — 纸桥",
  "Soft Machinist — You Could": "Soft Machinist — 你可以",
  "Dreamline — Open Signal": "Dreamline — 开放信号",
  "Blanca Starr — Keep Her Lease Her": "Blanca Starr — 留她租她",
  "Soft Machinist — Technomance": "Soft Machinist — 电子浪漫",
  "2026 Sotto Records. Design and development by Studio Pale.": "2026 Sotto Records。设计与开发：Studio Pale。",
  "Wordmark set in Instrument Serif, published by Indian Type Foundry.": "字标使用 Instrument Serif 排版，由 Indian Type Foundry 发行。",
  Language: "语言",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

function readLang(): Lang {
  try {
    return localStorage.getItem("lang") === "zh" ? "zh" : "en";
  } catch {
    return "en";
  }
}

// ---------- data ----------
const NAV_LINKS = ["Sotto Records", "Bandcamp", "YouTube", "Instagram", "Facebook", "Twitter", "Vimeo"];

type Kind = "LINK" | "RELEASE";
const ROWS: { kind: Kind; title: string }[] = [
  { kind: "LINK", title: "Mara Veil — Night Kiosk Residency" },
  { kind: "LINK", title: "Mara Veil — Radio Hour — Sundown Festival" },
  { kind: "RELEASE", title: "Lowtide — Tangle" },
  { kind: "LINK", title: "Lowtide — Harbour Press Review" },
  { kind: "LINK", title: "Lowtide — Static Garden Premiere" },
  { kind: "LINK", title: "Premiere: Lowtide's Hush" },
  { kind: "RELEASE", title: "Perrin Oak — Paper Bridge" },
  { kind: "RELEASE", title: "Soft Machinist — You Could" },
  { kind: "RELEASE", title: "Dreamline — Open Signal" },
  { kind: "RELEASE", title: "Blanca Starr — Keep Her Lease Her" },
  { kind: "RELEASE", title: "Soft Machinist — Technomance" },
];

// ---------- header ----------
function Header() {
  const t = useT();
  return (
    <header className="flex h-[174px] w-full border-b border-forest lg:h-[36.67vw]">
      <div className="flex w-1/2 flex-col border-r border-forest">
        <div className="flex-1 bg-red p-2 lg:p-4">
          <svg viewBox="0 0 700 420" preserveAspectRatio="xMidYMid meet" className="h-full w-full" role="img" aria-label="Sotto">
              <text
                x="350"
                y="300"
                textAnchor="middle"
                textLength="600"
                lengthAdjust="spacingAndGlyphs"
                fontFamily="Instrument Serif, serif"
                fontStyle="italic"
                fontSize="330"
                fill="#00220b"
              >
                Sotto
              </text>
          </svg>
        </div>
        <div className="flex h-11 items-center justify-center border-t border-forest p-2 text-[13px] font-semibold uppercase leading-none tracking-[-0.03em] text-lilac lg:h-20 lg:p-4 lg:text-[46.7px] lg:normal-case">
          {t("small loud record label")}
        </div>
      </div>
      <div className="opart flex-1" aria-hidden="true" />
      <div className="object-panel w-[60px] lg:w-[120px]" aria-hidden="true">
        <div className="capsule" />
      </div>
    </header>
  );
}

// ---------- nav strip ----------
function LogoMark({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 100 46" fill="none" stroke="#00220b" strokeWidth="1.5" className={className} aria-hidden="true">
      <line x1="0" y1="14" x2="60" y2="14" />
      <line x1="0" y1="32" x2="60" y2="32" />
      <line x1="14" y1="0" x2="14" y2="46" />
      <g fill="#00220b" stroke="none">
        <circle cx="40" cy="6" r="2" />
        <circle cx="60" cy="6" r="2" />
        <circle cx="80" cy="6" r="2" />
        <circle cx="40" cy="40" r="2" />
        <circle cx="60" cy="40" r="2" />
        <circle cx="80" cy="40" r="2" />
        <circle cx="90" cy="23" r="2" />
      </g>
    </svg>
  );
}

function NavStrip() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const [open, setOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-20 flex h-[78px] w-full border-b border-forest bg-lilac">
      <div className="flex w-auto flex-1 shrink-0 items-center gap-4 border-r border-forest px-4 lg:w-[390px] lg:flex-none">
        <LogoMark className="h-[46px] w-[56px] shrink-0 lg:w-[100px]" />
        <div className="hidden grid-cols-2 gap-x-6 gap-y-[2px] text-[11.6px] font-semibold leading-[1.1] text-forest lg:grid">
          {NAV_LINKS.map((l) => (
            <a key={l} href="#">
              {t(l)}
            </a>
          ))}
        </div>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex h-[51px] flex-1 items-center justify-center gap-2 rounded-full border border-forest bg-powder text-base font-semibold uppercase text-forest lg:hidden"
        >
          {t("Menu")}
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>
      <div className="checker hidden flex-1 lg:block" aria-hidden="true" />
      <div className="flex items-center border-l border-forest px-3">
        <div role="group" aria-label={t("Language")} className="lang-group">
          <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
            EN
          </button>
          <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>
            中文
          </button>
        </div>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full border-b border-forest bg-lilac p-4 lg:hidden">
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[11.6px] font-semibold uppercase text-forest">
            {NAV_LINKS.map((l) => (
              <a key={l} href="#">
                {t(l)}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

// ---------- release rows ----------
function MarqueeCopy({ kind, title, trackRef }: { kind: Kind; title: string; trackRef?: Ref<HTMLDivElement> }) {
  const t = useT();
  return (
    <div ref={trackRef} className="marquee-track flex shrink-0 items-baseline gap-10 pr-10 whitespace-nowrap">
      <span className={`${kind === "LINK" ? "badge-link" : "badge-release"} inline-block rounded-t-xl border border-black bg-peach px-6 text-[length:var(--row-fs)] leading-none text-black lg:rounded-t-[2rem] lg:px-10`}>
        {t(kind)}
      </span>
      <a href="#" className="mx-6 px-6 text-[length:var(--row-fs)] font-normal uppercase leading-[0.9] tracking-[-0.05em] lg:mx-10 lg:px-10">
        {t(title)}
      </a>
    </div>
  );
}

function ReleaseRow({ kind, title, index }: { kind: Kind; title: string; index: number }) {
  const t = useT();
  const { lang } = useContext(LangContext);
  const rowRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // constant speed: duration = track width / 190 px per second
  useEffect(() => {
    const row = rowRef.current;
    const track = trackRef.current;
    if (!row || !track) return;
    const w = track.getBoundingClientRect().width;
    row.style.setProperty("--marquee-dur", `${w > 0 ? w / 190 : 14}s`);
  }, [lang]);

  const green = index % 2 === 0;
  return (
    <section
      ref={rowRef}
      className={
        green
          ? "marquee-row relative h-[var(--row-h)] w-full cursor-pointer select-none overflow-hidden border-b border-powder bg-forest text-powder transition-colors duration-200 hover:border-forest"
          : "marquee-row relative h-[var(--row-h)] w-full cursor-pointer select-none overflow-hidden border-b border-forest bg-red text-forest transition-colors duration-200"
      }
      style={reduced ? ({ "--marquee-dur": "0s" } as CSSProperties) : undefined}
    >
      <div className="absolute inset-x-0 top-0 z-10 flex h-4 items-center text-[11.6px] font-semibold uppercase leading-none">
        <span className="w-[126px] shrink-0 pl-2">{t(kind)}</span>
        <span className="truncate border-l border-current pl-2">{t(title)}</span>
      </div>
      <div className="flex h-full w-full items-center pt-4">
        <MarqueeCopy kind={kind} title={title} trackRef={trackRef} />
        <MarqueeCopy kind={kind} title={title} />
      </div>
    </section>
  );
}

function Rows() {
  return (
    <div className="w-full">
      {ROWS.map((r, i) => (
        <ReleaseRow key={r.title} kind={r.kind} title={r.title} index={i} />
      ))}
    </div>
  );
}

// ---------- footer ----------
function Footer() {
  const t = useT();
  return (
    <footer className="w-full bg-powder text-forest">
      <div className="checker h-5 w-full" aria-hidden="true" />
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 border-t border-forest">
        <a href="mailto:hello@sotto.rec" className="flex pl-2 text-[24px] uppercase leading-none tracking-[-0.05em] md:text-[66px]">
          hello@sotto.rec
        </a>
        <div className="flex items-baseline gap-1 border-l border-forest px-4 py-4 text-[8px] font-semibold uppercase leading-[1.1] md:text-[11.6px]">
          <span>©</span>
          <div>
            <span className="block">{t("2026 Sotto Records. Design and development by Studio Pale.")}</span>
            <span className="block">{t("Wordmark set in Instrument Serif, published by Indian Type Foundry.")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ---------- app ----------
export default function App() {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    setLangState(readLang());
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang: setLangState }}>
      <main className="relative min-h-screen bg-forest text-forest font-sans">
        <Header />
        <NavStrip />
        <Rows />
        <Footer />
      </main>
    </LangContext.Provider>
  );
}
