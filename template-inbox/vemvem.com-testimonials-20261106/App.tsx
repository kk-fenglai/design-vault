/* index.css
@import url("https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@500&family=Noto+Sans+SC:wght@500&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Instrument Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-paper: #f2f2eb;
  --color-ink: #000000;
}
html {
  background: #f2f2eb;
  color: #000000;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .quote-text { line-height: 1.3; }
*/
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Every figure we cast begins as a doubt in clay, and only becomes an object once someone picks it up and decides to keep it on their desk": "我们浇铸的每一个小人，起初都只是一团带着犹豫的黏土；直到有人把它拿起来，决定摆在自己桌上，它才真正成为一件物品",
  "A toy does not ask to be useful. It sits on a shelf and quietly holds a memory, a color, a small joke between you and the person who made it, and that is more than most things in a room can do": "玩具从不要求自己有用。它只是待在架子上，安静地替你收着一段记忆、一种颜色、一个只有你和做它的人才懂的小玩笑——房间里大多数东西都做不到这一点",
  "We spent three winters sanding the same rabbit until its ears felt right under a thumb. People ask why it took so long. The shape was always there; we only had to keep removing everything that was not the rabbit, one quiet layer at a time, until it looked back at us.": "同一只兔子，我们打磨了三个冬天，直到拇指抚过耳朵时感觉刚刚好。有人问为什么要这么久。其实形状一直都在，我们只是一层一层、不声不响地去掉所有不属于兔子的部分，直到它回头看向我们。",
  "Play is the oldest kind of design. Long before anyone drew plans or wrote rules, someone balanced one stone on another just to see what would happen, and that same question still sits inside every object we release under the Tumblewick name": "玩，是最古老的设计。早在有人画图纸、立规矩之前，就有人把一块石头叠在另一块上，只为看看会发生什么；这个问题至今仍藏在每一件以 Tumblewick 之名推出的作品里",
  "Language": "语言",
  "Tumblewick · Uppercase Quote Poster": "Tumblewick · 大写引文海报",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

// Cells run left to right, then the second row.
const quotes = (t: T) => [
  t("Every figure we cast begins as a doubt in clay, and only becomes an object once someone picks it up and decides to keep it on their desk"),
  t("A toy does not ask to be useful. It sits on a shelf and quietly holds a memory, a color, a small joke between you and the person who made it, and that is more than most things in a room can do"),
  t("We spent three winters sanding the same rabbit until its ears felt right under a thumb. People ask why it took so long. The shape was always there; we only had to keep removing everything that was not the rabbit, one quiet layer at a time, until it looked back at us."),
  t("Play is the oldest kind of design. Long before anyone drew plans or wrote rules, someone balanced one stone on another just to see what would happen, and that same question still sits inside every object we release under the Tumblewick name"),
];

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div className="absolute right-[9px] top-2 z-10 lg:right-[18px] lg:top-3">
      <div role="group" aria-label={t("Language")} className="flex items-center gap-2 text-[18px] leading-none">
        {(["en", "zh"] as const).map((l, i) => (
          <span key={l} className="flex items-center gap-2">
            {i === 1 && <span aria-hidden="true">/</span>}
            <button
              type="button"
              data-lang={l}
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
              className={`border-b-[3px] pb-0.5 uppercase transition-colors duration-200 ${lang === l ? "border-ink" : "border-transparent hover:border-ink"}`}
            >
              {l === "en" ? "EN" : "中文"}
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}

function Testimonials() {
  const t = useT();
  const reduce = useReducedMotion();
  return (
    <section className="relative border-b-[3px] border-ink bg-ink">
      <div className="grid bg-paper lg:grid-cols-12">
        {quotes(t).map((q, i) => (
          <motion.blockquote
            key={i}
            className="bg-paper px-[9px] py-9 text-left lg:col-span-6 lg:px-[18px]"
            {...(reduce
              ? {}
              : {
                  initial: { opacity: 0, y: 24 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, margin: "-80px" },
                  transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: i * 0.12 },
                })}
          >
            <div className="flex flex-col items-start gap-2">
              <div aria-hidden="true" className="h-[1ch] w-full text-left text-[35.15px] leading-none tracking-[-0.05em] lg:text-[85.82px]">
                “
              </div>
              <p className="quote-text text-[18px] leading-none tracking-[-0.05em] lg:text-[28.13px]">{q}</p>
            </div>
          </motion.blockquote>
        ))}
      </div>
      <LanguageSwitch />
    </section>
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
      <main className="py-[10vh] font-sans font-medium uppercase text-ink">
        <Testimonials />
      </main>
    </LangProvider>
  );
}
