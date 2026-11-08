/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400..500&family=Noto+Sans+SC:wght@400;500&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-paper: #ffffff;
  --color-ink: #232323;
  --color-mint: #a1ffcb;
  --color-stone: #d9d9d9;
}
html {
  min-height: 100%;
  background-color: #ffffff;
  color: #232323;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .stat-cap { line-height: 1.5; }

.odo { display: inline-flex; align-items: flex-start; height: 1em; overflow: hidden; line-height: 1; }
.odo-ch { display: block; height: 1em; line-height: 1; }
.odo-col { position: relative; display: block; height: 1em; overflow: hidden; }
.odo-sizer { display: block; height: 1em; line-height: 1; visibility: hidden; }
.odo-strip {
  position: absolute; top: 0; left: 50%; margin-left: -0.5em; width: 1em;
  display: flex; flex-direction: column; text-align: center;
  transform: translateY(0);
  transition: transform 1.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.odo-strip > span { display: block; height: 1em; line-height: 1; }
@media (prefers-reduced-motion: reduce) { .odo-strip { transition: none; } }
*/
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useInView, useReducedMotion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Track record": "业绩概览",
  Language: "语言",
  "Hires closed since 2009": "2009 年以来完成的录用",
  "Span of signed packages": "近期签约薪酬区间",
  "Years on the hiring desk": "深耕招聘一线的年数",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "en" || saved === "zh") setLangState(saved);
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

type Stat = {
  key: "dark" | "mint" | "stone";
  value: string;
  caption: string;
  cell: string;
  panel: string;
  size: string;
  capAlign: string;
};

const STATS: Stat[] = [
  {
    key: "dark",
    value: "600+",
    caption: "Hires closed since 2009",
    cell: "col-span-4 md:col-span-1 md:col-start-3 md:row-start-1 md:border-l md:border-ink",
    panel: "stat-panel relative flex h-[200px] flex-col justify-between bg-ink p-[20px] text-paper md:sticky md:top-0",
    size: "text-[80px]",
    capAlign: "",
  },
  {
    key: "mint",
    value: "$2M-6M",
    caption: "Span of signed packages",
    cell: "col-span-4 md:col-span-2 md:col-start-1 md:row-start-1 md:pt-[200px]",
    panel: "stat-panel relative flex h-[200px] flex-col justify-between bg-mint p-[20px] md:h-full md:shadow-[inset_0_1px_0_0_#232323]",
    size: "text-[80px] md:text-[clamp(80px,61.6px_+_4.9vw,140px)]",
    capAlign: "self-end text-right",
  },
  {
    key: "stone",
    value: "17+",
    caption: "Years on the hiring desk",
    cell: "col-span-4 md:col-span-1 md:col-start-4 md:row-start-1 md:pt-[200px]",
    panel:
      "stat-panel relative flex h-[200px] flex-col justify-between bg-stone p-[20px] shadow-[0_1px_0_0_#232323] md:sticky md:top-0 md:h-[400px] md:shadow-[inset_1px_0_0_0_#232323,0_1px_0_0_#232323]",
    size: "text-[80px] md:text-[clamp(64px,67.7px_+_3.27vw,120px)]",
    capAlign: "",
  },
];

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

function Odometer({ value, shown }: { value: string; shown: boolean }) {
  let digitIndex = 0;
  return (
    <span aria-hidden="true" className="odo">
      {value.split("").map((ch, i) => {
        if (!/\d/.test(ch)) {
          return (
            <span key={i} className="odo-ch">
              {ch}
            </span>
          );
        }
        const d = Number(ch);
        const delay = digitIndex++ * 0.08;
        return (
          <span key={i} className="odo-col">
            <span className="odo-sizer">{ch}</span>
            <span
              className="odo-strip"
              style={{ transform: `translateY(-${shown ? d : 0}em)`, transitionDelay: `${delay}s` }}
            >
              {DIGITS.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

function StatPanel({ stat }: { stat: Stat }) {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const shown = Boolean(reduce) || inView;
  return (
    <div className={stat.cell}>
      <div ref={ref} className={stat.panel}>
        <div className={`stat-num font-[450] leading-none tracking-[-0.04em] ${stat.size}`}>
          <span className="sr-only">{stat.value}</span>
          <Odometer value={stat.value} shown={shown} />
        </div>
        <p className={`stat-cap text-[16px] font-[450] leading-[1.3] tracking-[-0.04em] ${stat.capAlign}`}>{t(stat.caption)}</p>
      </div>
    </div>
  );
}

function LangSwitch() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const btn = (l: Lang, label: string) => (
    <button
      type="button"
      data-lang={l}
      aria-pressed={lang === l}
      onClick={() => setLang(l)}
      className={`rounded-full px-[10px] py-[5px] transition-colors duration-200 ${
        lang === l ? "bg-ink text-paper" : "text-ink hover:bg-ink/10"
      }`}
    >
      {label}
    </button>
  );
  return (
    <div
      role="group"
      aria-label={t("Language")}
      className="absolute -top-[44px] right-[16px] z-10 flex items-center gap-[2px] rounded-full border border-ink p-[2px] text-[12px] font-[450] leading-none md:right-[20px] md:top-[20px]"
    >
      {btn("en", "EN")}
      {btn("zh", "中文")}
    </div>
  );
}

function Stats() {
  const t = useT();
  return (
    <section aria-label={t("Track record")} className="relative grid grid-cols-4 border-t border-ink bg-paper md:h-[1000px]">
      {STATS.map((s) => (
        <StatPanel key={s.key} stat={s} />
      ))}
      <LangSwitch />
    </section>
  );
}

export default function App() {
  return (
    <LangProvider>
      <div aria-hidden="true" className="fixed inset-0 -z-10 bg-paper" />
      <main className="relative flex min-h-screen flex-col justify-center py-[10vh] font-sans text-ink">
        <Stats />
      </main>
    </LangProvider>
  );
}
