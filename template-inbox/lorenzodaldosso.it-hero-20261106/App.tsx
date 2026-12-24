/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400&family=Noto+Sans+SC:wght@400&display=swap");

@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-background: var(--paper);
  --color-foreground: #000310;
}
:root { --paper: #fffcf0; }
:root[data-theme="white"] { --paper: #ffffff; }
html, body { overflow-x: clip; }
html { background: var(--paper); color: #000310; -webkit-font-smoothing: antialiased; transition: background-color 0.6s ease; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }

.display-xl { font-size: min(15.5vw, max(135px, 9.375vw)); line-height: 1; font-weight: 400; letter-spacing: -0.01em; white-space: nowrap; }
html[lang="zh-CN"] .display-xl { letter-spacing: 0; }

.pixel-o { display: inline-block; width: 0.54em; height: 0.54em; margin: 0 0.035em; vertical-align: baseline; fill: currentColor; shape-rendering: crispEdges; }
.pixel-zero { display: inline-block; width: 0.5em; height: 0.72em; margin-right: 0.07em; vertical-align: baseline; fill: currentColor; shape-rendering: crispEdges; }

@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.marquee-track { display: flex; width: max-content; animation: marquee 48s linear infinite; }
@keyframes word-rise { from { transform: translateY(110%); } to { transform: translateY(0); } }
.word-rise { display: inline-block; animation: word-rise 1.4s cubic-bezier(0.19, 1, 0.22, 1) both; }
@media (prefers-reduced-motion: reduce) { .marquee-track, .word-rise { animation: none; } }
*/
import { createContext, useContext, useEffect, useState } from "react";
import { motion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "White Edition": "白色版",
  "Cream Edition": "米色版",
  Language: "语言",
  "Hi. I'm Nico. I untangle interfaces. Yes, I also ship the code.": "你好，我是 Nico。我负责把界面理顺，代码也一起交付。",
  Keep: "继续",
  Going: "向下",
  Down: "浏览",
  "Interface Design": "界面设计",
  "Motion Systems": "动效系统",
  "Brand Sites": "品牌网站",
  Prototyping: "原型制作",
  "Design Audits": "设计审查",
  "Front-end Builds": "前端搭建",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

const SERVICES = [
  { word: "Interface Design", href: "#interface-design" },
  { word: "Motion Systems", href: "#motion-systems" },
  { word: "Brand Sites", href: "#brand-sites" },
  { word: "Prototyping", href: "#prototyping" },
  { word: "Design Audits", href: "#design-audits" },
  { word: "Front-end Builds", href: "#front-end-builds" },
];

function PixelO() {
  return (
    <svg className="pixel-o" viewBox="0 0 6 6" aria-hidden="true">
      <rect x="2" y="0" width="2" height="1" />
      <rect x="1" y="1" width="1" height="1" />
      <rect x="4" y="1" width="1" height="1" />
      <rect x="0" y="2" width="1" height="2" />
      <rect x="5" y="2" width="1" height="2" />
      <rect x="1" y="4" width="1" height="1" />
      <rect x="4" y="4" width="1" height="1" />
      <rect x="2" y="5" width="2" height="1" />
    </svg>
  );
}

function PixelZero() {
  return (
    <svg className="pixel-zero" viewBox="0 0 4 6" aria-hidden="true">
      <rect x="1" y="0" width="2" height="1" />
      <rect x="0" y="1" width="1" height="4" />
      <rect x="3" y="1" width="1" height="4" />
      <rect x="1" y="5" width="2" height="1" />
    </svg>
  );
}

function Controls({ theme, setTheme }: { theme: "cream" | "white"; setTheme: (t: "cream" | "white") => void }) {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const langBtn = (l: Lang, label: string) => (
    <button
      type="button"
      data-lang={l}
      aria-pressed={lang === l}
      onClick={() => setLang(l)}
      className={`cursor-pointer transition-opacity duration-300 ${lang === l ? "opacity-100" : "opacity-40 hover:opacity-100"}`}
    >
      {label}
    </button>
  );
  return (
    <div className="absolute right-[4vw] top-6 z-10 flex items-center gap-6 text-[12px] leading-none">
      <button type="button" className="cursor-pointer" onClick={() => setTheme(theme === "cream" ? "white" : "cream")}>
        {theme === "cream" ? t("White Edition") : t("Cream Edition")}
      </button>
      <div role="group" aria-label={t("Language")} className="flex items-center gap-1.5">
        {langBtn("en", "EN")}
        <span aria-hidden="true">/</span>
        {langBtn("zh", "中文")}
      </div>
    </div>
  );
}

function Wordmark() {
  return (
    <div className="col-span-12 flex flex-1 basis-0 items-center justify-center border-b border-foreground px-[4vw]">
      <h1 className="display-xl" aria-label="Nico Forsby">
        Nic<PixelO /> F<PixelO />rsby
      </h1>
    </div>
  );
}

function Counter({ step }: { step: number }) {
  const t = useT();
  return (
    <div className="col-span-12 grid flex-1 basis-0 grid-cols-2 content-center items-center gap-y-6 border-b border-foreground px-[4vw] md:grid-cols-[1fr_minmax(0,864px)_1fr] md:px-0 min-[1441px]:grid-cols-[20vw_60vw_20vw]">
      <div className="display-xl flex items-baseline justify-self-start md:pl-[4vw]">
        <PixelZero />
        <span className="inline-block h-[1em] overflow-hidden">
          <motion.span
            className="flex flex-col"
            animate={{ y: `${-(step - 1)}em` }}
            transition={{ duration: 1.4, ease: [0.19, 1, 0.22, 1] }}
          >
            {[1, 2, 3, 4].map((d) => (
              <span key={d} className="block h-[1em]">{d}</span>
            ))}
          </motion.span>
        </span>
      </div>
      <div className="col-span-2 row-start-2 flex w-full max-w-[864px] min-[1441px]:max-w-[60vw] flex-col gap-[35px] justify-self-center md:col-span-1 md:col-start-2 md:row-start-1">
        <p className="text-center text-[12px] leading-none">{t("Hi. I'm Nico. I untangle interfaces. Yes, I also ship the code.")}</p>
        <div className="relative h-5 w-full border border-foreground">
          <div
            className="absolute inset-y-0 left-0 bg-foreground"
            style={{ width: `${step * 25}%`, transition: "width 0.85s cubic-bezier(0.075, 0.82, 0.165, 1)" }}
          />
        </div>
        <div className="flex justify-between text-[12px] leading-none">
          <span>{t("Keep")}</span>
          <span>{t("Going")}</span>
          <span>{t("Down")}</span>
        </div>
      </div>
      <div className="display-xl col-start-2 row-start-1 flex items-baseline justify-self-end md:col-start-3 md:pr-[4vw]">
        <PixelZero />4
      </div>
    </div>
  );
}

function ServiceList({ copy }: { copy: boolean }) {
  const t = useT();
  return (
    <div className="flex" aria-hidden={copy ? "true" : undefined}>
      {SERVICES.map((s, i) => {
        const inner = (
          <>
            <span className="inline-block overflow-hidden py-[0.12em]">
              <span className="word-rise" style={{ animationDelay: `${i * 0.07}s` }}>{t(s.word)}</span>
            </span>
            <span aria-hidden="true" className="mx-[0.68em] inline-block size-[0.13em] bg-foreground" />
          </>
        );
        return copy ? (
          <span key={s.href} className="display-xl flex items-center">{inner}</span>
        ) : (
          <a key={s.href} href={s.href} className="display-xl flex items-center">{inner}</a>
        );
      })}
    </div>
  );
}

function Marquee({ scrollY }: { scrollY: number }) {
  return (
    <div className="col-span-12 flex flex-1 basis-0 items-center overflow-hidden">
      <div style={{ transform: `translateX(${-scrollY * 0.6}px)` }}>
        <div className="marquee-track">
          <ServiceList copy={false} />
          <ServiceList copy />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setTheme] = useState<"cream" | "white">("cream");
  const [step, setStep] = useState(1);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
    } catch {}
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      setStep(Math.min(4, 1 + Math.floor(p * 4)));
      setScrollY(window.scrollY);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="relative bg-background text-foreground font-sans">
        <section className="relative flex min-h-screen flex-col max-md:grid max-md:grid-cols-12 max-md:grid-rows-3">
          <Controls theme={theme} setTheme={setTheme} />
          <Wordmark />
          <Counter step={step} />
          <Marquee scrollY={scrollY} />
        </section>
        <div data-s2t-ignore aria-hidden="true" className="h-[60vh] bg-background" />
      </main>
    </LangContext.Provider>
  );
}
