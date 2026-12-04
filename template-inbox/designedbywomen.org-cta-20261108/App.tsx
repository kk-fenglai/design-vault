/* index.css
@import url("https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Figtree:wght@400&family=Noto+Sans+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Figtree", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "DM Serif Display", Georgia, serif;
  --color-ink: #231f20;
  --color-paper: #ffffff;
  --color-flame: #ff5000;
}
html { background: #ffffff; color: #231f20; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
@keyframes name-drift { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.marquee { display: flex; width: max-content; animation: name-drift 20s linear infinite; }
@media (min-width: 768px) { .marquee { animation-duration: 28s; } }
.mq-item { position: relative; white-space: nowrap; padding-right: 60px; }
.mq-item::after { content: ""; position: absolute; right: 26px; top: 55%; width: 8px; height: 8px; border-radius: 50%; background: #ff5000; transform: translateY(-50%); }
@media (min-width: 768px) { .mq-item { padding-right: 100px; } .mq-item::after { right: 44px; width: 12px; height: 12px; } }
.ring-pill { position: relative; isolation: isolate; overflow: hidden; display: inline-flex; align-items: center; justify-content: center; border: 1px solid #ffffff; border-radius: 70px; padding: 16px 30px; font-size: 17px; line-height: 19px; color: #ffffff; transition: color 0.4s cubic-bezier(0.19, 1, 0.22, 1); }
@media (min-width: 768px) { .ring-pill { border-radius: 110px; padding: 24px 42px; font-size: 19px; line-height: 21px; } }
.pill-fill { position: absolute; left: -25%; top: 0; z-index: -1; width: 150%; height: 200%; border-radius: 50%; background: #ffffff; transform: translateY(-105%); transition: transform 0.6s cubic-bezier(0.19, 1, 0.22, 1); }
.ring-pill:hover { color: #231f20; }
.ring-pill:hover .pill-fill { transform: translateY(-25%); }
@media (prefers-reduced-motion: reduce) { .marquee { animation: none; } }
*/
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Maker of the Month": "本月创作者",
  "Explore her studio": "走进她的工作室",
  "Portrait of Isolde Varenne": "Isolde Varenne 的肖像",
  "Woven wall hanging by Isolde Varenne": "Isolde Varenne 的编织壁挂",
  "Language": "语言",
  "Ardent Archive · Maker of the Month": "Ardent Archive · 本月创作者",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

const MAKER = "Isolde Varenne";
const PORTRAIT_DESKTOP = "https://images.unsplash.com/photo-1775567991644-977acbc641fc?auto=format&fit=crop&w=1440&h=1754&q=80";
const PORTRAIT_MOBILE = "https://images.unsplash.com/photo-1775567991644-977acbc641fc?auto=format&fit=crop&crop=faces&w=780&h=560&q=80";
const ARTWORK = "https://images.unsplash.com/photo-1580661485007-c7d629416f73?auto=format&fit=crop&w=632&h=632&q=80";

const REVEAL_EASE = [0.19, 1, 0.22, 1] as const;
const PHOTO_EASE = [0.25, 0.46, 0.45, 0.94] as const;

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="absolute right-5 top-5 z-20 flex gap-1 md:right-[30px] md:top-6">
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-8 w-11 rounded-[110px] border border-paper text-[13px] leading-none transition-colors duration-300 ${lang === l ? "bg-paper text-ink" : "bg-ink text-paper"}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function MakerBanner() {
  const t = useT();
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [56, -56]);

  const reveal = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 10 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: { duration: 1, delay, ease: REVEAL_EASE },
  });
  const photoIn = {
    initial: reduce ? false : { opacity: 0, scale: 1.08 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true, margin: "-40px" },
    transition: { duration: 1.6, delay: 0.2, ease: PHOTO_EASE },
  };

  return (
    <section ref={section} className="relative grid overflow-hidden bg-ink text-paper md:h-[877px] md:grid-cols-2">
      <LangSwitch />

      <div className="flex min-w-0 flex-col items-center overflow-hidden pt-[62px] pb-[65px] text-center md:pt-[96px] md:pb-[90px]">
        <motion.h2 {...reveal()} className="text-[15px] uppercase leading-[20px] text-paper">
          {t("Maker of the Month")}
        </motion.h2>

        <motion.img {...photoIn} src={PORTRAIT_MOBILE} alt={t("Portrait of Isolde Varenne")} className="mt-[44px] block h-[280px] w-full object-cover grayscale md:hidden" />

        <h3 className="w-full overflow-hidden pt-[48px] pb-[30px] text-[16px] md:pt-[30px] md:pb-[40px]">
          <div className="marquee">
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i} aria-hidden={i > 0} className="mq-item font-display text-[50px] leading-[50px] md:text-[90px] md:leading-[89px]">
                {MAKER}
              </span>
            ))}
          </div>
        </h3>

        <motion.img {...photoIn} src={ARTWORK} alt={t("Woven wall hanging by Isolde Varenne")} className="block size-[296px] object-cover md:mt-[48px] md:size-[316px]" />

        <motion.div {...reveal(0.15)} className="mt-6 md:mt-[70px]">
          <a href="#" className="ring-pill">
            <span className="pill-fill" aria-hidden="true" />
            {t("Explore her studio")}
          </a>
        </motion.div>
      </div>

      <div className="relative hidden overflow-hidden md:block">
        <motion.img
          src={PORTRAIT_DESKTOP}
          alt={t("Portrait of Isolde Varenne")}
          style={reduce ? { scale: 1.1 } : { y, scale: 1.1 }}
          className="absolute inset-0 h-full w-full object-cover grayscale"
        />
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
    document.title = lang === "zh" ? ZH["Ardent Archive · Maker of the Month"] : "Ardent Archive · Maker of the Month";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="relative min-h-screen bg-paper py-[10vh] font-sans text-ink">
        <MakerBanner />
      </main>
    </LangContext.Provider>
  );
}
