/* index.css
@import url("https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400&family=Noto+Sans+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
}
html {
  background: #000000;
  color: #ffffff;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .quote-text { line-height: 1.3; }
html[lang="zh-CN"] .quote-text .sep { display: none; }
// pill text fades out at both ends of its window
.pill-mask {
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 7%, #000 90%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 7%, #000 90%, transparent 100%);
}
// the pill text slides left until its end is visible, then back (ping-pong)
@keyframes pill-yoyo {
  from { transform: translateX(0); }
  to { transform: translateX(var(--dist, 0px)); }
}
.pill-track { animation: pill-yoyo var(--dur, 10s) ease-in-out infinite alternate; }
@media (prefers-reduced-motion: reduce) { .pill-track { animation: none; } }
*/
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "“They took our noise": "“他们收下我们的噪音",
  "and gave it a beat": "把它调成了节拍，",
  "we still hum it at": "到现在我们开会时",
  "every meeting.”": "还会哼上两句。”",
  "“We came for a logo.": "“本来只想做个标志，",
  "We left with a way": "走时却多了一种",
  "of seeing the work": "看待自己每天",
  "we do every day.”": "手上活计的眼光。”",
  "“Nobody asked us why": "“没人问过我们为什么，",
  "until Ostinato did": "直到遇见 Ostinato。",
  "and now the answer": "如今那个答案，",
  "is on every box.”": "印在每一只盒子上。”",
  "From": "来自",
  "for": "致",
  "rough sketches, second guesses, and patient edits": "粗糙的草图、反复的犹豫，还有耐心的修改",
  "three workshops, one rename, and a lot of tea": "三场工作坊、一次改名，外加好多壶茶",
  "shelf audits, long arguments, and a packaging system": "货架调研、漫长的争论，和一整套包装系统",
  "Next quote": "下一条引语",
  "Client quotes": "客户评价",
  "Language": "语言",
  "Ostinato · Monospace Quote Carousel": "Ostinato · 等宽大字引语轮播",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

type Slide = { lines: string[]; work: string; client: string };

// Each English line is 18–20 monospace characters so the rows end at nearly the same x.
const slides = (t: T): Slide[] => [
  {
    lines: [t("“They took our noise"), t("and gave it a beat"), t("we still hum it at"), t("every meeting.”")],
    work: t("rough sketches, second guesses, and patient edits"),
    client: "Mara Okonkwo, Northbeam Coffee",
  },
  {
    lines: [t("“We came for a logo."), t("We left with a way"), t("of seeing the work"), t("we do every day.”")],
    work: t("three workshops, one rename, and a lot of tea"),
    client: "Jonas Rehn, Fieldnote Bikes",
  },
  {
    lines: [t("“Nobody asked us why"), t("until Ostinato did"), t("and now the answer"), t("is on every box.”")],
    work: t("shelf audits, long arguments, and a packaging system"),
    client: "Léa Marchetti, Solène Pantry",
  },
];

const EASE = [0.23, 1, 0.32, 1] as const;
const AUTO_MS = 9000;

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div className="absolute right-4 top-3 z-10 lg:right-[1.25vw] lg:top-[1.25vw]">
      <div role="group" aria-label={t("Language")} className="flex items-center gap-[2px] rounded-[100px] border border-white/60 p-[2px] text-[11px] leading-none">
        {(["en", "zh"] as const).map((l) => (
          <button
            key={l}
            type="button"
            data-lang={l}
            aria-pressed={lang === l}
            onClick={() => setLang(l)}
            className={`rounded-[100px] px-[8px] py-[4px] transition-colors duration-150 ${lang === l ? "bg-white text-black" : "text-white hover:bg-white/10"}`}
          >
            {l === "en" ? "EN" : "中文"}
          </button>
        ))}
      </div>
    </div>
  );
}

function Pill({ slide, onNext }: { slide: Slide; onNext: () => void }) {
  const t = useT();
  const { lang } = useContext(LangContext);
  const mask = useRef<HTMLSpanElement>(null);
  const track = useRef<HTMLSpanElement>(null);

  // Ping-pong distance: slide left until the end of the text is visible, then back at 40px/s.
  useLayoutEffect(() => {
    const measure = () => {
      if (!mask.current || !track.current) return;
      const dist = Math.max(0, track.current.scrollWidth - mask.current.clientWidth);
      track.current.style.setProperty("--dist", `${-dist}px`);
      track.current.style.setProperty("--dur", `${Math.max(6, dist / 40)}s`);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [slide, lang]);

  return (
    <button
      type="button"
      aria-label={t("Next quote")}
      onClick={onNext}
      className="pill inline-flex uppercase items-center rounded-[100px] border border-white/10 py-[4px] pl-[14px] pr-[14px] text-[15px] leading-[1.5] transition-colors duration-150 hover:bg-white hover:text-black lg:py-[0.25vw] lg:pl-[0.875vw] lg:pr-[0.875vw] lg:text-[0.9375vw]"
    >
      <span ref={mask} className="pill-mask block w-[286px] overflow-hidden lg:w-[17.83vw]">
        <span ref={track} className="pill-track inline-flex gap-[0.6em] whitespace-nowrap">
          <span className="opacity-30">{t("From")}</span>
          <span>{slide.work}</span>
          <span className="opacity-30">{t("for")}</span>
          <span>{slide.client}</span>
        </span>
      </span>
      <span aria-hidden="true" className="-mr-[9px] grid size-[22px] place-items-center rounded-[100px] lg:size-[1.5278vw]">
        <ArrowRight size={12} strokeWidth={2} />
      </span>
    </button>
  );
}

function Testimonials() {
  const t = useT();
  const reduce = useReducedMotion();
  const list = slides(t);
  const [index, setIndex] = useState(0);
  const [seen, setSeen] = useState(false);
  const [paused, setPaused] = useState(false);
  const next = useCallback(() => setIndex((i) => (i + 1) % 3), []);

  useEffect(() => {
    if (reduce || paused || !seen) return;
    const id = window.setTimeout(next, AUTO_MS);
    return () => window.clearTimeout(id);
  }, [index, paused, reduce, seen, next]);

  const slide = list[index];
  return (
    <motion.section
      aria-roledescription="carousel"
      aria-label={t("Client quotes")}
      className="testimonials relative"
      onViewportEnter={() => setSeen(true)}
      viewport={{ once: true, margin: "-80px" }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto w-full max-w-[calc(100vw-32px)] pt-[50px] pb-[100px] lg:max-w-[87.5vw] lg:pt-[3.125vw] lg:pb-[6.25vw]">
        <figure key={index} className="contents">
          <blockquote className="py-[50px] lg:py-[3.125vw]">
            <p className="quote-text -mx-4 px-4 text-center text-[12vw] leading-[1.1] tracking-[-0.04em] lg:-mx-[6.25vw] lg:px-[1vw] lg:text-[8vw]">
              {slide.lines.map((line, i) => (
                <span key={i}>
                  <motion.span
                    className="line inline lg:block lg:whitespace-nowrap"
                    initial={reduce ? false : { opacity: 0, y: 20, rotateX: -20 }}
                    animate={seen || reduce ? { opacity: 1, y: 0, rotateX: 0 } : undefined}
                    transition={{ duration: 0.7, ease: EASE, delay: i * 0.1 }}
                  >
                    {line}
                  </motion.span>
                  {i < slide.lines.length - 1 ? <span className="sep"> </span> : null}
                </span>
              ))}
            </p>
          </blockquote>
          <figcaption className="flex justify-center">
            <Pill slide={slide} onNext={next} />
          </figcaption>
        </figure>
      </div>
      <LanguageSwitch />
    </motion.section>
  );
}

function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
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

export default function App() {
  return (
    <LangProvider>
      <main className="py-[10vh] font-mono font-normal uppercase text-white">
        <Testimonials />
      </main>
    </LangProvider>
  );
}
