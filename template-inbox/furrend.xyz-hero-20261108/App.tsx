/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Rubik:wght@300..900&family=Noto+Sans+SC:wght@400;700&family=ZCOOL+KuaiLe&display=swap");

@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-brand: #ff4b00;
  --color-ember: #d63f00;
  --color-cream: #fff8f0;
}
html, body { overflow-x: clip; }
html { background: #ff4b00; color: #fff8f0; -webkit-font-smoothing: antialiased; }
body { margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }

.display-black {
  font-family: "Rubik", "ZCOOL KuaiLe", ui-sans-serif, system-ui, sans-serif;
  font-weight: 400;
  font-variation-settings: "wght" 900;
  letter-spacing: -1px;
}
html[lang="zh-CN"] .display-black { line-height: 1.3; letter-spacing: 0; }

.marble-sky {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  background-color: #ff4b00;
  background-image:
    radial-gradient(38% 30% at 96% 30%, rgba(255, 255, 255, 0.30), transparent 70%),
    radial-gradient(34% 26% at 4% 88%, rgba(255, 255, 255, 0.26), transparent 70%),
    radial-gradient(30% 22% at 84% 100%, rgba(255, 255, 255, 0.22), transparent 70%);
}
.marble-sky::before {
  content: "";
  position: absolute;
  inset: -10%;
  opacity: 0.32;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Cfilter id='c' x='0' y='0' width='1' height='1'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.01' numOctaves='4' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 1.8 0 0 0 -0.75'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23c)'/%3E%3C/svg%3E");
  background-size: 600px 600px;
  animation: sky-drift 60s linear infinite alternate;
}
@keyframes sky-drift { to { transform: translate3d(-4%, 2%, 0); } }
@media (prefers-reduced-motion: reduce) { .marble-sky::before { animation: none; } }
*/
import { createContext, useContext, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Story of the week": "本周故事",
  "Biscuit and Juno": "Biscuit 和 Juno",
  "In a tiny Lisbon bakery, two shop dogs run the early shift their own way.": "里斯本一间小面包店里，两只店狗用自己的方式守着清早的班。",
  "October 28, 2026": "2026 年 10 月 28 日",
  "Read the tale": "读这个故事",
  "Two happy dogs sitting in front of yellow flowers": "两只开心的小狗坐在一片黄花前",
  Language: "语言",
};

const STORY = {
  eyebrow: "Story of the week",
  title: "Biscuit and Juno",
  intro: "In a tiny Lisbon bakery, two shop dogs run the early shift their own way.",
  date: "October 28, 2026",
  cta: "Read the tale",
  href: "#story",
  image: "https://images.unsplash.com/photo-1782022491533-267c13b410bf?w=1152&h=1536&fit=crop&q=75&auto=format",
  alt: "Two happy dogs sitting in front of yellow flowers",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div
      role="group"
      aria-label={t("Language")}
      data-s2t-ignore
      className="absolute right-8 top-8 z-20 flex overflow-hidden rounded-full border border-white/90 bg-black/15 text-[12px] font-semibold text-white"
    >
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-6 px-2.5 transition-colors duration-200 ${lang === l ? "bg-white text-ember" : "hover:bg-white/20"}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

const child = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } } as const;

function Hero() {
  const t = useT();
  const reduce = useReducedMotion();
  return (
    <section className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1184px] items-stretch p-4">
      <div className="grid w-full grid-cols-1 md:grid-cols-2">
        <a href={STORY.href} className="relative block aspect-[3/4] overflow-hidden rounded-[20px_20px_0_0] md:aspect-auto md:rounded-[24px_0_0_24px]">
          <motion.img
            src={STORY.image}
            alt={t(STORY.alt)}
            className="absolute inset-0 h-full w-full object-cover"
            initial={reduce ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </a>
        <motion.div
          className="flex flex-col justify-center -mt-px rounded-[0_0_20px_20px] bg-ember px-7 pb-10 pt-8 md:mt-0 md:rounded-[0_24px_24px_0] md:px-14 md:py-12"
          initial={reduce ? false : "hidden"}
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
        >
          <motion.p variants={child} className="text-[13.6px] font-semibold uppercase tracking-[0.12em] text-cream/[0.78]">
            {t(STORY.eyebrow)}
          </motion.p>
          <motion.h1 variants={child} className="display-black mt-4 max-w-[340px] text-[28px] leading-[30.24px] text-cream md:text-[52px] md:leading-[56.16px]">
            {t(STORY.title)}
          </motion.h1>
          <motion.p variants={child} className="mt-[25px] max-w-[464px] text-[16px] leading-[24.8px] text-cream/[0.78] md:text-[18.4px] md:leading-[28.52px]">
            {t(STORY.intro)}
          </motion.p>
          <motion.p variants={child} className="mt-[18px] text-[14.4px] text-cream/[0.78]">
            {t(STORY.date)}
          </motion.p>
          <motion.a
            variants={child}
            href={STORY.href}
            className="mt-[22px] inline-flex h-[43px] w-fit items-center rounded-[25px] bg-cream px-6 text-[15.2px] font-bold text-ember transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,0,0,0.2)]"
          >
            {t(STORY.cta)}
          </motion.a>
        </motion.div>
      </div>
      <LangSwitch />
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
      <main className="relative min-h-screen bg-brand font-sans text-cream">
        <div aria-hidden="true" data-s2t-ignore className="marble-sky" />
        <Hero />
      </main>
    </LangContext.Provider>
  );
}
