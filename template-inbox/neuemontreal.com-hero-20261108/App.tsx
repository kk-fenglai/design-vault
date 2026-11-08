/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;700&family=Noto+Sans+SC:wght@400;700&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-brand: #d82f2f;
  --color-ink: #1a1a1a;
  --color-paper: #ebebeb;
}
html, body { overflow-x: clip; }
html { background: #d82f2f; color: #1a1a1a; -webkit-font-smoothing: antialiased; }
body { margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .poster-title { line-height: 1.3; }
html[lang="zh-CN"] .wordmark { letter-spacing: -0.045em; }

.paper-grain {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 0.373 0 0 0 0 0.333 0 0 0 1 0.1'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 240px 240px;
}
.photo-warm { filter: sepia(0.18) saturate(1.1) contrast(1.04); }
*/
import { createContext, useContext, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

// Lorem Picsum image by Linh Nguyen on Unsplash
const PHOTO = "https://picsum.photos/id/164/836/632";

const ZH: Record<string, string> = {
  Language: "语言",
  "Visitor's": "旅人",
  "Field Manual": "随身手册",
  "A pocket handbook for setting Port Velmora": "一本口袋手册，带你用好 Port Velmora，",
  "at every size, weight and language.": "无论字号、字重还是语种。",
  "Canal lined with old townhouses and moored boats": "老房子沿运河排开，岸边停着小船",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

const MARK_ANGLES = Array.from({ length: 13 }, (_, i) => +((i + 1) * (360 / 14)).toFixed(3));

function Stamp() {
  const reduce = useReducedMotion();
  return (
    <div className="size-[19.5vw] justify-self-end md:-mt-0.5 md:size-[13.2vw]">
      <motion.div
        className="size-full"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 24, ease: "linear", repeat: Infinity }}
      >
        <svg
          className="size-full"
          aria-hidden="true"
          viewBox="-100 -100 200 200"
          fill="none"
          stroke="#1a1a1a"
          strokeWidth={5.5}
          strokeLinejoin="miter"
          strokeLinecap="butt"
        >
          <g id="stamp-mark">
            <path d="M-13 8 L-6.5 -8 L0 8 L6.5 -8 L13 8" transform="translate(0 -86)" />
          </g>
          {MARK_ANGLES.map((a) => (
            <use key={a} href="#stamp-mark" transform={`rotate(${a})`} />
          ))}
        </svg>
      </motion.div>
    </div>
  );
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const base = "h-6 rounded-full px-2.5 text-[11px] leading-none tracking-[0.06em] transition-colors duration-200";
  return (
    <div
      data-s2t-ignore
      role="group"
      aria-label={t("Language")}
      className="absolute right-4 top-6 z-20 flex rounded-full border border-ink p-[2px] md:right-6 md:top-[calc(109px+13.2vw)]"
    >
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`${base} ${lang === l ? "bg-ink text-brand" : "text-ink hover:bg-ink/10"}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function Hero() {
  const t = useT();
  const { lang } = useContext(LangContext);
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-brand px-4 pb-4 pt-20 text-ink md:px-6 md:pb-6">
      <div aria-hidden="true" className="paper-grain" />
      <LanguageSwitch />

      <div className="relative z-10 grid grid-cols-2 items-start pb-5">
        <h2 className="poster-title text-[7.6vw] font-bold leading-[0.9] text-paper md:text-[min(5.144vw,74.08px)]">
          {t("Visitor's")}
          <br />
          {t("Field Manual")}
        </h2>
        <Stamp />
      </div>

      <div className="relative z-10 border-t border-ink pt-2">
        <h1 className="max-w-[24em] text-[15px] font-normal leading-none tracking-[-0.03em] md:max-w-[21em] md:text-[min(1.667vw,24px)]">
          {t("A pocket handbook for setting Port Velmora")}
          <br className={lang === "en" ? "hidden md:block" : ""} />
          {lang === "en" && " "}
          {t("at every size, weight and language.")}
        </h1>
      </div>

      <div className="relative z-10 min-h-10 flex-1" />

      <div className="relative z-10 flex flex-col gap-4 border-t border-ink pt-4 md:flex-row md:items-end md:justify-between md:gap-6">
        <p className="wordmark text-[25.5vw] font-bold leading-[0.85] tracking-[-0.045em] md:text-[14.9vw]">
          Port
          <br />
          Velmora
        </p>
        <img
          src={PHOTO}
          alt={t("Canal lined with old townhouses and moored boats")}
          className="photo-warm aspect-[418/316] w-full object-cover md:w-[29.03vw] md:shrink-0"
        />
      </div>

      <div className="relative z-10 mt-4 border-t border-ink md:mt-[15px]" />
    </section>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "zh" || saved === "en") setLangState(saved);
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

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="relative min-h-svh bg-brand font-sans text-ink">
        <div data-s2t-ignore aria-hidden="true" className="fixed inset-0 -z-10 bg-brand" />
        <Hero />
      </main>
    </LangContext.Provider>
  );
}
