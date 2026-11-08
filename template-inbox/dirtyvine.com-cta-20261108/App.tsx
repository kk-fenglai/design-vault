/* index.css
@import url("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400&family=DM+Mono:wght@500&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@500&display=swap");
@import "tailwindcss";
@theme inline {
  --font-display: "Fraunces", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-mono: "DM Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-cloud: #f9f5ee;
  --color-earth: #3a6443;
  --color-sand: #f4ebde;
  --color-vine: #29a45a;
  --color-leaf: #2e9a4e;
}
html {
  background-color: #f9f5ee;
  color: #3a6443;
  font-family: var(--font-display);
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; margin: 0; }
.font-display { font-variation-settings: "WONK" 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .bc-title { line-height: 1.3; word-break: keep-all; }
html[lang="zh-CN"] p { text-wrap: pretty; }

.bc-lang[aria-pressed="true"] { background: #3a6443; color: #f9f5ee; }
(The `.bc-art` fade from the prompt is done with motion `whileInView` below.)
*/
import { createContext, useContext, useEffect, useState } from "react";
import { motion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Monthly box": "每月酒盒",
  "Chosen by hand, sent every month": "亲手挑选，每月寄到",
  "Each month Bramblecup gathers three living wines from growers we know by name. Every box arrives with tasting notes, a seasonal recipe and the story behind each bottle.": "每个月，Bramblecup 从熟识的酒农那里挑出三瓶自然酒。每一盒都附有品鉴笔记、一道应季食谱，以及每瓶酒背后的故事。",
  "Start your box": "开始订阅",
  "A sprouting plant, a wine bottle and a bird in flight": "发芽的植物、酒瓶和飞鸟",
  "Language": "语言",
  "Bramblecup — Monthly box CTA": "Bramblecup — 每月酒盒 CTA",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} data-s2t-ignore className="absolute right-3 top-3 z-10 flex items-center gap-0.5 rounded-[20px] border border-earth bg-cloud p-0.5 lg:right-6 lg:top-6">
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className="bc-lang rounded-[20px] px-2.5 py-1 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.06em] text-earth transition-colors duration-200"
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

// A sprouting plant, a wine bottle and a bird in flight — flat cut-paper silhouettes
function Silhouettes({ label }: { label: string }) {
  return (
    <svg className="block h-auto w-full" viewBox="0 0 384 179" fill="#2e9a4e" role="img" aria-label={label}>
      <path d="M52 176 C49 150 50 118 48 66" fill="none" stroke="#2e9a4e" strokeWidth="5" strokeLinecap="round" />
      <path d="M48 70 C30 62 16 46 18 30 C20 18 32 14 40 22 C38 10 44 2 52 2 C60 2 66 10 63 22 C72 14 84 18 84 30 C84 46 68 62 48 70 Z" />
      <path d="M50 118 C62 100 86 94 108 104 C96 122 72 130 50 118 Z" />
      <path d="M49 150 C40 136 18 132 2 140 C12 156 34 162 49 150 Z" />
      <path d="M164 4 C164 2 166 1 168 1 H178 C180 1 182 2 182 4 V46 C182 60 198 70 198 104 V172 C198 175 196 177 193 177 H153 C150 177 148 175 148 172 V104 C148 70 164 60 164 46 Z" />
      <path d="M238 12 C266 2 300 6 318 30 C324 38 328 44 330 50 L382 40 C376 54 364 62 348 66 C356 98 352 136 336 168 C330 178 316 178 318 164 C322 132 316 110 302 98 L268 128 C262 112 254 96 246 80 L298 70 C286 46 264 28 238 12 Z" />
    </svg>
  );
}

function Cta() {
  const t = useT();
  return (
    <section className="relative mx-[0.87rem] md:mx-6 min-[1920px]:mx-auto min-[1920px]:max-w-[1872px]">
      <div className="rounded-[8px] bg-sand px-4 py-8 text-center lg:rounded-[20px] lg:px-0 lg:py-[100px]">
        <div className="mx-auto max-w-[640px]">
          <h2 className="font-mono text-[0.87rem] font-medium uppercase leading-none tracking-[0.02em]">{t("Monthly box")}</h2>
          <p className="bc-title mt-8 font-display text-[44px] font-normal leading-[0.89] tracking-[-0.02em] lg:mt-4 lg:text-[64px]">{t("Chosen by hand, sent every month")}</p>
        </div>
        <motion.figure
          className="bc-art mx-auto mt-8 w-[224px] lg:mt-10 lg:w-[384px]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <Silhouettes label={t("A sprouting plant, a wine bottle and a bird in flight")} />
        </motion.figure>
        <div className="mx-auto mt-8 max-w-[480px] lg:mt-10">
          <p className="text-[16px] leading-[1.14] tracking-[-0.02em] lg:text-[24px]">
            {t("Each month Bramblecup gathers three living wines from growers we know by name. Every box arrives with tasting notes, a seasonal recipe and the story behind each bottle.")}
          </p>
          <a
            href="#"
            className="bc-btn mt-8 inline-flex h-[70px] min-w-[160px] items-center justify-center rounded-[100%] border border-vine bg-vine px-4 font-mono text-[0.87rem] font-medium uppercase leading-none tracking-[0.02em] text-cloud transition-colors duration-300 ease-in-out hover:border-earth hover:bg-transparent hover:text-earth lg:mt-5 lg:h-20 lg:min-w-[192px] lg:px-5"
          >
            {t("Start your box")}
          </a>
        </div>
      </div>
      <LangSwitch />
    </section>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem("lang") === "zh" ? "zh" : "en";
    } catch {
      return "en";
    }
  });
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* storage unavailable */
    }
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Bramblecup — Monthly box CTA"] : "Bramblecup — Monthly box CTA";
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="relative isolate min-h-screen py-[10vh] font-display text-earth">
        <div aria-hidden="true" data-s2t-ignore className="absolute inset-0 -z-10 bg-cloud" />
        <Cta />
      </main>
    </LangContext.Provider>
  );
}
