/* index.css
@import url("https://fonts.googleapis.com/css2?family=Figtree:wght@500;700&family=Noto+Sans+SC:wght@500;700&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Figtree", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-peach: #fee4d1;
  --color-ink: #231f20;
}
html, body { overflow-x: clip; }
html { background: #fee4d1; color: #231f20; -webkit-font-smoothing: antialiased; }
body { margin: 0; background: #fee4d1; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .hero-title { line-height: 1.3; }

.shape-board { position: absolute; left: 0; right: 0; bottom: 0; aspect-ratio: 1440 / 430; }
.shape { position: absolute; mix-blend-mode: multiply; }
.shape-float { width: 100%; height: 100%; animation: shape-float 7s ease-in-out infinite; }
.shape-fill { width: 100%; height: 100%; }
.shape-circle, .shape-ellipse { border-radius: 50%; }
.shape-hex { clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%); }
.shape-para { clip-path: polygon(36.5% 0, 100% 0, 63.5% 100%, 0 100%); }
@keyframes shape-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(8px); } }
@media (prefers-reduced-motion: reduce) { .shape-float { animation: none; } }
*/
import { createContext, useContext, useEffect, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  Language: "语言",
  "Feed Tomorrow": "为明天开饭",
  "A shared guide to kinder, greener kitchens": "一步步，让厨房更友善、更绿色",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

type Shape = { name: string; box: CSSProperties; className?: string; fill: CSSProperties };

// Positions are percentages of the 1440 × 430 artboard pinned to the bottom of the hero.
const SHAPES: Shape[] = [
  { name: "orange circle", box: { left: "20.625%", top: "27.21%", width: "21.667%", height: "72.56%" }, className: "shape-circle", fill: { background: "#ff9f50" } },
  { name: "green bar", box: { left: "0.104%", top: "47.79%", width: "65.49%", height: "13.02%" }, fill: { background: "#44d19d", transform: "rotate(-7.2deg)" } },
  { name: "yellow block", box: { left: "0.347%", top: "74.88%", width: "30.21%", height: "25.58%" }, fill: { background: "#feda3c" } },
  { name: "red block", box: { left: "43.33%", top: "47.91%", width: "28.47%", height: "39.53%" }, fill: { background: "#ff4d3c", transform: "rotate(15.8deg)" } },
  { name: "blue hexagon", box: { left: "50%", top: "51.63%", width: "16.46%", height: "48.84%" }, className: "shape-hex", fill: { background: "#7292f7" } },
  { name: "purple ellipse", box: { left: "70.07%", top: "0%", width: "29.58%", height: "49.3%" }, className: "shape-ellipse", fill: { background: "#c392ff" } },
  { name: "green parallelogram", box: { left: "69.79%", top: "49.53%", width: "29.51%", height: "50.47%" }, className: "shape-para", fill: { background: "#44d19d" } },
];

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const base = "h-6 rounded-full px-2.5 text-[11px] font-medium leading-none tracking-[0.06em] transition-colors duration-200";
  return (
    <div
      data-s2t-ignore
      role="group"
      aria-label={t("Language")}
      className="absolute right-4 top-4 z-20 flex rounded-full border border-ink p-[2px] md:right-8 md:top-8"
    >
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`${base} ${lang === l ? "bg-ink text-peach" : "text-ink hover:bg-ink/10"}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function Shapes() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden="true" className="shape-board">
      {SHAPES.map((s, i) => (
        <motion.div
          key={s.name}
          className="shape"
          style={s.box}
          initial={reduce ? undefined : { y: "-120vh" }}
          animate={reduce ? undefined : { y: ["-120vh", "0vh", "-2vh", "0vh"] }}
          transition={{ duration: 1.1, times: [0, 0.65, 0.82, 1], ease: ["easeIn", "easeOut", "easeIn"], delay: 0.15 + i * 0.09 }}
        >
          <div className="shape-float" style={{ animationDelay: `-${i * 1.1}s` }}>
            <div className={`shape-fill ${s.className ?? ""}`} style={s.fill} />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function Hero() {
  const t = useT();
  return (
    <section className="relative h-svh min-h-[600px] overflow-hidden bg-peach">
      <LanguageSwitch />
      <div className="absolute inset-x-0 top-[40%] z-10 mx-auto max-w-[350px] text-center md:top-[37.5%] md:max-w-[1100px]">
        <h1 className="hero-title text-[48px] font-bold leading-none tracking-[1.88px] text-white md:-mx-[20vw] md:whitespace-nowrap md:text-[10.2vw]">
          {t("Feed Tomorrow")}
        </h1>
        <h2 className="mt-[22px] text-[24px] font-medium leading-[1.45] tracking-[1.38px] text-ink md:-mx-[20vw] md:mt-[1.53vw] md:whitespace-nowrap md:text-[2.5vw]">
          {t("A shared guide to kinder, greener kitchens")}
        </h2>
      </div>
      <Shapes />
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
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="relative min-h-svh bg-peach font-sans text-ink">
        <div data-s2t-ignore aria-hidden="true" className="fixed inset-0 -z-10 bg-peach" />
        <Hero />
      </main>
    </LangContext.Provider>
  );
}
