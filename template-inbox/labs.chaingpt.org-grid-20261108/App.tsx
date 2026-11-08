/* index.css
@import url("https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@500&family=Roboto+Mono:wght@400;600&family=ZCOOL+QingKe+HuangYou&family=Noto+Sans+SC:wght@400;600&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Roboto Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-display: "Pixelify Sans", "ZCOOL QingKe HuangYou", sans-serif;
  --color-paper: #e4e4e4;
  --color-surface: #f6f6f6;
  --color-line: #9e9e9e;
  --color-rule: #bebebe;
  --color-ink: #0e0e0e;
  --color-coal: #1b1b1b;
  --color-muted: #636363;
  --color-signal: #ff7120;
}
html { background: #e4e4e4; color: #0e0e0e; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-display { line-height: 1.3; letter-spacing: 0; }
@media (min-width: 768px) { html[lang="zh-CN"] .bench-title { font-size: 96px; line-height: 1.15; } }

.slide-arrow { position: relative; width: 21px; height: 21px; overflow: hidden; }
.slide-arrow svg { position: absolute; inset: 0; transition: transform 0.3s ease; }
.slide-arrow svg + svg { transform: translateX(-120%); }
.group:hover .slide-arrow svg:first-child { transform: translateX(120%); }
.group:hover .slide-arrow svg + svg { transform: translateX(0); }

@media (min-width: 768px) { .track-clip { margin-right: min(-60px, calc((1320px - 100vw) / 2)); } }
.reveal { opacity: 0; transition: opacity 0.6s ease; }
.reveal.in { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .reveal { opacity: 1; transition: none; } .slide-arrow svg { transition: none; } }
*/

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useInView } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Language": "语言",
  "Our Hardware Bets": "我们押注的硬件",
  "Work": "孵化",
  "Bench": "名录",
  "All Ventures": "全部项目",
  "All ventures": "全部项目",
  "Previous": "上一个",
  "Next": "下一个",
  "Incubated": "孵化",
  "Backed": "投资",
  "Capital Raised": "融资额",
  "Units Shipped": "出货量",
  "Pilot Sites": "试点场地",
  "Field Uptime": "现场在线率",
  "Soon": "待公布",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
    } catch {
      /* storage unavailable */
    }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* storage unavailable */
    }
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const LABELS = ["Capital Raised", "Units Shipped", "Pilot Sites", "Field Uptime"];

const VENTURES: { name: string; tag: string; values: string[] }[] = [
  { name: "Servora", tag: "Incubated", values: ["$4.1M", "12,400", "38", "99.2%"] },
  { name: "Gripwell", tag: "Backed", values: ["Soon", "Soon", "Soon", "Soon"] },
  { name: "Torsio", tag: "Incubated", values: ["$2.6M", "3,100", "22", "98.7%"] },
  { name: "Palletpilot", tag: "Incubated", values: ["$6.8M", "41,000", "64", "99.6%"] },
  { name: "Lumarm", tag: "Backed", values: ["$1.9M", "860", "9", "97.4%"] },
  { name: "Rovenna", tag: "Incubated", values: ["$3.3M", "5,250", "17", "98.9%"] },
  { name: "Hexaply", tag: "Incubated", values: ["$5.2M", "18,900", "45", "99.1%"] },
  { name: "Axlebird", tag: "Backed", values: ["$0.9M", "Soon", "6", "Soon"] },
  { name: "Motrine", tag: "Incubated", values: ["$7.4M", "27,300", "81", "99.4%"] },
  { name: "Weldwise", tag: "Incubated", values: ["$2.2M", "2,480", "14", "98.1%"] },
  { name: "Sprocka", tag: "Backed", values: ["Soon", "640", "4", "96.8%"] },
  { name: "Pivotra", tag: "Incubated", values: ["$4.7M", "9,900", "31", "99.0%"] },
  { name: "Gantrybee", tag: "Incubated", values: ["$3.9M", "7,150", "26", "98.5%"] },
  { name: "Ohmstead", tag: "Backed", values: ["$1.4M", "1,320", "11", "97.9%"] },
];

const MARKS: ReactNode[] = [
  <>
    <path fillRule="evenodd" d="M2 2h24v24H2zM7 7v14h14V7z" />
    <rect x="11" y="11" width="6" height="6" />
  </>,
  <path d="M14 2 27 26H1z" />,
  <>
    <rect x="2" y="3" width="24" height="5" />
    <rect x="2" y="11.5" width="17" height="5" />
    <rect x="2" y="20" width="24" height="5" />
  </>,
  <path fillRule="evenodd" d="M14 1l12 7v12l-12 7-12-7V8zM14 8l-6 3.5v5L14 20l6-3.5v-5z" />,
];

function PixelArrow({ className = "size-[21px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 21 21" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M0 9h15v3H0zM9 3h3v3H9zM12 6h3v3h-3zM15 9h3v3h-3zM12 12h3v3h-3zM9 15h3v3H9z" />
    </svg>
  );
}

const PIPES = "M190 0V600M190 150H700M420 40V420M190 420H600V628M40 300H190M600 260H740";

function PipeDrawing() {
  return (
    <svg viewBox="0 0 740 628" fill="none" preserveAspectRatio="xMidYMid meet" className="h-full w-full">
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d={PIPES} stroke="#bebebe" strokeWidth="26" />
        <path d={PIPES} stroke="#f6f6f6" strokeWidth="22" />
        <path d={PIPES} stroke="#e4e4e4" strokeWidth="6" />
      </g>
      <g fill="#f6f6f6" stroke="#bebebe" strokeWidth="2">
        <circle cx="190" cy="150" r="30" />
        <circle cx="420" cy="150" r="30" />
        <circle cx="190" cy="420" r="30" />
        <circle cx="420" cy="420" r="30" />
        <circle cx="600" cy="420" r="30" />
        <circle cx="700" cy="150" r="30" />
        <circle cx="40" cy="300" r="30" />
        <circle cx="600" cy="260" r="30" />
        <rect x="282" y="127" width="46" height="46" rx="8" />
        <rect x="167" y="262" width="46" height="46" rx="8" />
        <rect x="482" y="397" width="46" height="46" rx="8" />
        <rect x="577" y="520" width="46" height="46" rx="8" />
      </g>
      <g fill="#ff7120">
        <circle cx="40" cy="300" r="9" />
        <circle cx="700" cy="150" r="9" />
        <circle cx="600" cy="420" r="9" />
      </g>
      <rect x="245" y="215" width="130" height="130" rx="26" fill="#ff7120" />
      <rect x="267" y="237" width="86" height="86" rx="14" fill="#1b1b1b" />
      <path d="M288.5 237V323M310 237V323M331.5 237V323M267 258.5H353M267 280H353M267 301.5H353" stroke="#636363" strokeWidth="1" />
      <rect x="545" y="300" width="110" height="110" rx="22" fill="#ff7120" />
      <rect x="563" y="318" width="74" height="74" rx="12" fill="#1b1b1b" />
      <path d="M581.5 318V392M600 318V392M618.5 318V392M563 336.5H637M563 355H637M563 373.5H637" stroke="#636363" strokeWidth="1" />
    </svg>
  );
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const btn = (l: Lang, text: string) => (
    <button
      type="button"
      data-lang={l}
      aria-pressed={lang === l}
      onClick={() => setLang(l)}
      className={`-ml-px h-[30px] border border-line px-[10px] text-[12px] leading-none transition-colors duration-300 ${
        lang === l ? "bg-coal text-surface" : "bg-surface text-ink hover:bg-paper"
      }`}
    >
      {text}
    </button>
  );
  return (
    <div role="group" aria-label={t("Language")} className="absolute right-0 top-4 z-30 flex">
      {btn("en", "EN")}
      {btn("zh", "中文")}
    </div>
  );
}

function useCardWidth() {
  const [w, setW] = useState(383);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setW(mq.matches ? 383 : 235);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return w;
}

function PortfolioGrid() {
  const t = useT();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "0px 0px -8% 0px" });
  const [index, setIndex] = useState(0);
  const cardWidth = useCardWidth();
  let order = 0;
  const reveal = () => {
    const i = order++;
    return { className: `reveal${inView ? " in" : ""}`, style: { transitionDelay: `${i * 0.08}s` } };
  };
  const r0 = reveal();
  const r1 = reveal();
  const r2 = reveal();
  const r3 = reveal();
  const cardReveals = [reveal(), reveal(), reveal()];

  return (
    <section ref={sectionRef} className="relative overflow-hidden px-[15px] md:px-[60px]">
      <div className="relative mx-auto max-w-[1320px]">
        <LanguageSwitch />

        {/* Head area */}
        <div className="relative z-10 border-t border-line pt-[64px] md:h-[472px] md:pt-[120px]">
          <div
            style={r0.style}
            className={`${r0.className} relative w-full border border-line bg-surface px-[20px] py-[28px] md:w-[528px] md:pb-[38px] md:pl-[42px] md:pr-[72px] md:pt-[38px]`}
          >
            <div className="flex items-center gap-2">
              <span className="size-2 bg-black" />
              <h3 className="text-[14px] leading-[1.4] md:text-[22px]">{t("Our Hardware Bets")}</h3>
            </div>
            <h2 className="bench-title t-display mt-[6px] font-display text-[40px] uppercase leading-[0.91] tracking-[-0.06em] md:text-[120px]">
              <span className="inline md:block">{t("Work")}</span> <span className="inline md:block">{t("Bench")}</span>
            </h2>
          </div>

          <div className="mt-[24px] flex items-start justify-end md:absolute md:right-0 md:top-[120px] md:mt-0">
            <div
              style={r1.style}
              className={`${r1.className} flex h-[44px] items-center border border-line bg-surface px-[20px] md:block md:h-[114px] md:w-[157px] md:py-[16px]`}
            >
              <div className="whitespace-nowrap text-[14px] leading-[1.4] md:text-[16px]">{t("All Ventures")}</div>
              <div className="t-display hidden font-display text-[52px] leading-none tracking-[-0.06em] md:mt-[6px] md:block">14</div>
            </div>
            <a
              href="#"
              aria-label={t("All ventures")}
              style={r2.style}
              className={`${r2.className} flex size-[44px] items-center justify-center bg-coal text-surface`}
            >
              <PixelArrow />
            </a>
          </div>
        </div>

        {/* Slider area */}
        <div className="relative z-10 mt-[260px] md:mt-[72px]">
          <div style={r3.style} className={`${r3.className} inline-flex md:absolute md:left-[-41px] md:top-[129px]`}>
            <button
              type="button"
              aria-label={t("Previous")}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              className="-ml-px flex h-[44px] w-[52px] items-center justify-center border border-line bg-surface md:h-[88px] md:w-[42px]"
            >
              <PixelArrow className="size-5 -scale-x-100" />
            </button>
            <button
              type="button"
              aria-label={t("Next")}
              onClick={() => setIndex((i) => Math.min(13, i + 1))}
              className="-ml-px flex h-[44px] w-[52px] items-center justify-center border border-line bg-surface md:h-[88px] md:w-[42px]"
            >
              <PixelArrow className="size-5" />
            </button>
          </div>

          <div className="mt-[16px] track-clip overflow-hidden md:mt-0 md:pl-[66px]">
            <div
              className="flex gap-[26px] transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * (cardWidth + 26)}px)` }}
            >
              {VENTURES.map((v, i) => {
                const rv = cardReveals[i];
                return (
                  <a
                    key={v.name}
                    href="#"
                    style={rv?.style}
                    className={`${rv ? rv.className + " " : ""}group relative flex h-[300px] w-[235px] shrink-0 flex-col border border-line bg-surface md:h-[345px] md:w-[383px]`}
                  >
                    <span className="absolute -left-px -top-px border border-line px-[10px] py-[6px] text-[12px] leading-[1.35] tracking-[-0.02em]">
                      {t(v.tag)}
                    </span>
                    <div className="flex flex-1 items-center justify-center gap-[10px] text-muted">
                      <svg viewBox="0 0 28 28" fill="currentColor" className="size-7" aria-hidden="true">
                        {MARKS[i % 4]}
                      </svg>
                      <span className="text-[18px] font-semibold tracking-[-0.04em] md:text-[22px]">{v.name}</span>
                    </div>
                    <div className="grid h-[120px] grid-cols-[1fr_64px] border-t border-line md:h-[151px] md:grid-cols-[1fr_88px]">
                      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
                        {LABELS.map((label, j) => (
                          <div
                            key={label}
                            className={`flex items-baseline justify-between bg-surface px-[12px] py-[8px] md:block md:p-[16px]${j === 3 ? " hidden md:block" : ""}`}
                          >
                            <div className="text-[15px] leading-none md:text-[20px]">{t(v.values[j])}</div>
                            <div className="text-[11px] leading-[1.2] text-muted md:mt-[8px] md:text-[12px]">{t(label)}</div>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-center border-l border-line">
                        <span className="slide-arrow">
                          <PixelArrow />
                          <PixelArrow />
                        </span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pipe drawing */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-[320px] z-0 h-[250px] w-full md:right-[-20px] md:top-[43px] md:h-[628px] md:w-[740px]"
        >
          <PipeDrawing />
        </div>

        {/* Column rules */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 right-0 z-0 hidden md:block">
          {["0%", "25%", "50%", "75%", "100%"].map((left) => (
            <span key={left} className="absolute inset-y-0 w-px bg-rule" style={{ left }} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <LangProvider>
      <main className="relative min-h-screen bg-paper py-[10vh] font-sans text-ink">
        <PortfolioGrid />
      </main>
    </LangProvider>
  );
}
