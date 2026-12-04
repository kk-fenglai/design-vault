/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400&family=Newsreader:opsz,wght@6..72,400&family=Pinyon+Script&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Newsreader", "Noto Serif SC", Georgia, serif;
  --font-script: "Pinyon Script", cursive;
  --color-cocoa: #331917;
  --color-blush: #edccbe;
  --color-peony: #fc72c4;
}
html { background: #331917; color: #edccbe; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .manifesto { line-height: 1.3; }

@keyframes script-drift { from { transform: translateX(0); } to { transform: translateX(-100%); } }
.script-copy { flex-shrink: 0; padding-right: 80px; white-space: nowrap; animation: script-drift 55s linear -2s infinite; }
@media (min-width: 1024px) { .script-copy { animation-duration: 112s; animation-delay: -4s; } }
@media (prefers-reduced-motion: reduce) { .script-copy { animation: none; } }
*/
import { createContext, useContext, useEffect, useState } from "react";
import { motion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Atelier": "工作室",
  "Peony & Plume is a small band of interior": "Peony & Plume 是一支小型室内设计团队，",
  "designers who shape every room around the": "我们围绕住在其中的人，",
  "people who live inside it": "去塑造每一个房间",
  "We love a bold color, a soft corner and a promise kept": "我们偏爱大胆的颜色、柔软的转角，以及说到做到",
  "Language": "语言",
};

const BRAND = "Peony & Plume";
const EYEBROW = "Atelier";
const LINES = [
  "Peony & Plume is a small band of interior",
  "designers who shape every room around the",
  "people who live inside it",
];
const TAGLINE = "We love a bold color, a soft corner and a promise kept";

const EASE = [0.65, 0.05, 0.36, 1] as const;

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="absolute right-4 top-4 z-20 flex gap-1 lg:right-6 lg:top-6">
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-7 w-11 border border-blush text-[13px] leading-none transition-colors duration-300 ${
            lang === l ? "bg-blush text-cocoa" : "bg-cocoa text-blush hover:bg-blush/20"
          }`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function ScriptLayer() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[215px] -z-10 flex overflow-hidden py-20 lg:top-[101px]">
      {[0, 1].map((i) => (
        <div key={i} className="script-copy font-script text-[254px] leading-none text-peony lg:text-[537px]">
          {BRAND}
        </div>
      ))}
    </div>
  );
}

function rise(i: number) {
  return {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.8, ease: EASE, delay: i * 0.1 },
  };
}

function Manifesto() {
  const t = useT();
  return (
    <section className="relative isolate h-svh min-h-[640px] overflow-hidden bg-cocoa text-blush">
      <LangSwitch />
      <ScriptLayer />
      <div className="flex h-full flex-col gap-4 px-6 py-24 text-center lg:gap-6 lg:py-[102px]">
        <motion.p {...rise(0)} className="text-[16px] uppercase leading-[1.3] lg:text-[17.75px]">
          {t(EYEBROW)}
        </motion.p>
        <h2 className="manifesto font-serif text-[24.3px] uppercase leading-none tracking-[-0.01em] lg:text-[44.87px]">
          {LINES.map((line, i) => (
            <motion.span key={line} {...rise(i + 1)} className="inline-block lg:block">
              {t(line)}
              {i < LINES.length - 1 ? " " : ""}
            </motion.span>
          ))}
        </h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mt-auto font-serif text-[18px] uppercase leading-[1.3] tracking-[-0.01em] lg:text-[21.5px]"
        >
          {t(TAGLINE)}
        </motion.p>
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
      <main className="bg-cocoa py-[10vh] font-sans text-blush">
        <Manifesto />
      </main>
    </LangContext.Provider>
  );
}
