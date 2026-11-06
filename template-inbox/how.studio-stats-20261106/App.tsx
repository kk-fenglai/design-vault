/* index.css
@import url("https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,300&family=Azeret+Mono:wght@300..400&family=Noto+Sans+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-mono: "Azeret Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-serif: "Newsreader", "Noto Serif SC", ui-serif, Georgia, serif;
  --color-cream: #f9f8f2;
  --color-strip: rgba(224, 221, 210, 0.5);
  --color-lime: #ecffb4;
  --color-ink: #333333;
  --color-graphite: #666666;
}
html {
  background: #f9f8f2;
  color: #333333;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
.proof-num {
  font-family: "Newsreader", ui-serif, Georgia, serif;
  font-weight: 300;
  font-optical-sizing: auto;
  line-height: 0.85;
  letter-spacing: -0.04em;
  white-space: nowrap;
}
@media (min-width: 1024px) {
  .proof-num { letter-spacing: -0.07em; }
}
*/
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Numbers don't bluff": "数字不说空话",
  "valuation of Nimbra after relaunch": "Nimbra 焕新上线后的估值",
  "Holloway Pay acquisition": "Holloway Pay 收购成交额",
  "rise in Pico Dumpling's repeat orders": "Pico Dumpling 复购订单增幅",
  Language: "语言",
  "Corvane · Serif Proof Stats": "Corvane · 衬线巨型数字成果",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

const strips = (t: T) => [
  { client: "Nimbra", value: "$2.4B", note: t("valuation of Nimbra after relaunch") },
  { client: "Holloway Pay", value: "$218M", note: t("Holloway Pay acquisition") },
  { client: "Pico Dumpling", value: "512%", note: t("rise in Pico Dumpling's repeat orders") },
];

// "$2.4B" -> { prefix: "$", target: 2.4, decimals: 1, suffix: "B" }
function parseValue(v: string) {
  const m = /^([^\d]*)([\d.]+)(.*)$/.exec(v)!;
  return { prefix: m[1], target: parseFloat(m[2]), decimals: (m[2].split(".")[1] || "").length, suffix: m[3] };
}

function CountUp({ value, start, delay }: { value: string; start: boolean; delay: number }) {
  const [text, setText] = useState(value);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!start || reduce) return;
    const { prefix, target, decimals, suffix } = parseValue(value);
    let raf = 0;
    const t0 = performance.now() + delay * 1000;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - t0) / 1600));
      const eased = 1 - Math.pow(1 - t, 3);
      setText(prefix + (target * eased).toFixed(decimals) + suffix);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    setText(prefix + (0).toFixed(decimals) + suffix);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, reduce, value, delay]);
  return <>{text}</>;
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="flex items-center gap-1 rounded-[8px] bg-strip p-1 backdrop-blur-[50px]">
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-8 rounded-[6px] px-3 font-mono text-[12px] font-[360] transition-colors duration-150 ${
            lang === l ? "bg-lime text-ink" : "text-graphite hover:text-ink"
          }`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function Results() {
  const t = useT();
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [counting, setCounting] = useState(false);

  // Scroll scale: rows 2 and 3 grow from 0.85 / +32px to 1 / 0 as they rise into view
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const list = listRef.current;
      if (!list) return;
      const listTop = list.getBoundingClientRect().top;
      rowRefs.current.forEach((row, i) => {
        if (!row || i === 0) return;
        const h = row.offsetHeight;
        const top = listTop + i * (h + 12);
        const p = Math.min(1, Math.max(0, (window.innerHeight - top) / (h + 32)));
        row.style.transform = `translateY(${32 * (1 - p)}px) scale(${0.85 + 0.15 * p})`;
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  // Count-up starts once the list is 30% in view
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setCounting(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section aria-labelledby="proof-label" className="w-full px-4">
      <div className="relative mx-auto max-w-[1768px] pt-8 lg:grid lg:grid-cols-12 lg:gap-x-4 lg:pb-12 lg:pt-20">
        <div className="relative mb-8 lg:col-span-12 lg:mb-12 xl:col-span-10 xl:col-start-2">
          <h2 id="proof-label" className="font-mono text-[12px] font-[360] uppercase leading-[1.15]">
            {t("Numbers don't bluff")}
          </h2>
          <div className="absolute right-0 top-[-13px]">
            <LanguageSwitch />
          </div>
        </div>
        <div ref={listRef} className="grid gap-y-3 pb-8 lg:col-span-12 xl:col-span-10 xl:col-start-2">
          {strips(t).map((s, i) => (
            <div key={s.client} className="sticky bottom-8">
              <div ref={(el) => { rowRefs.current[i] = el; }}>
                <a
                  href="#"
                  className="group grid gap-y-4 rounded-[8px] bg-strip p-4 backdrop-blur-[40px] transition duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] lg:grid-cols-12 lg:items-center lg:gap-x-4 lg:p-6 lg:hover:bg-lime"
                >
                  <div className="font-mono text-[12px] font-[360] leading-[1.15] lg:order-1 lg:col-span-2 lg:col-start-11 lg:text-right lg:text-graphite">
                    {s.client}
                  </div>
                  <div className="proof-num text-[clamp(48px,16.4vw,112px)] lg:col-span-6 lg:text-[142px] xl:col-span-5">
                    <CountUp value={s.value} start={counting} delay={i * 0.12} />
                  </div>
                  <p className="font-mono text-[12px] font-[360] leading-[1.15] text-graphite lg:col-span-4">{s.note}</p>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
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
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="flex min-h-screen flex-col justify-center bg-cream py-[10vh] text-ink">
        <Results />
      </main>
    </LangContext.Provider>
  );
}
