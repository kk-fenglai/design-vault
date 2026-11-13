/* index.css
@import url("https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400&family=Noto+Serif+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Newsreader", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-display: "Newsreader", "Noto Serif SC", ui-serif, Georgia, serif;
  --color-background: #231b1d;
  --color-foreground: #f3efeb;
  --color-photo: #685a47;
}
html, body { overflow-x: clip; }
html { background: #231b1d; color: #f3efeb; -webkit-font-smoothing: antialiased; font-optical-sizing: auto; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .hero-title { line-height: 1.3; }
*/
import { createContext, useContext, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const PHOTO = "https://images.unsplash.com/photo-1696599282496-2504004b3638?w=1900&h=1330&q=80&auto=format&fit=crop"; // Jean Vella on Unsplash

const ZH: Record<string, string> = {
  Language: "语言",
  "Verse in motion": "写在胶片上的诗",
  "Watch our films": "观看我们的影片",
  "Dark rocks in a still, misty sea at dusk": "暮色里，平静如雾的海面与深色礁石",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const base = "h-6 rounded-full px-2.5 text-[11px] uppercase leading-none tracking-[0.08em] transition-colors duration-300";
  return (
    <div
      data-s2t-ignore
      role="group"
      aria-label={t("Language")}
      className="absolute right-[28px] top-[28px] z-20 flex rounded-full border border-foreground p-[2px] md:right-[75px] md:top-[52px] min-[1920px]:right-[100px] min-[1920px]:top-[64px]"
    >
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`${base} ${lang === l ? "bg-foreground text-background" : "text-foreground hover:bg-foreground/15"}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function Hero() {
  const t = useT();
  const reduce = useReducedMotion();
  return (
    <section className="relative z-10 flex min-h-screen flex-col px-[28px] pt-[115px] pb-[45px] md:mx-auto md:block md:h-screen md:min-h-[640px] md:max-w-[2100px] md:p-0">
      <LanguageSwitch />

      <h1 className="hero-title relative z-10 font-display text-[30px] font-normal leading-[35px] md:absolute md:left-[75px] md:top-[calc(50%+7px)] md:-translate-y-1/2 md:whitespace-nowrap md:text-[70px] md:leading-[75px] min-[1920px]:left-[100px] min-[1920px]:top-[calc(50%+20px)] min-[1920px]:text-[90px] min-[1920px]:leading-[100px]">
        <motion.span
          className="block"
          initial={reduce ? false : { opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {t("Verse in motion")}
        </motion.span>
      </h1>

      <motion.a
        href="#films"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.75, delay: 0.9, ease: "easeOut" }}
        className="relative z-10 mt-[23px] self-start border-b border-foreground text-[10px] uppercase leading-[20px] tracking-[0.04em] transition-[border-color] duration-300 ease-out hover:border-transparent md:absolute md:bottom-[75px] md:left-[75px] md:mt-0 md:text-[12px] min-[1920px]:bottom-[100px] min-[1920px]:left-[100px] min-[1920px]:text-[15px]"
      >
        {t("Watch our films")}
        <span aria-hidden="true"> ↓</span>
      </motion.a>

      <div className="relative mt-[55px] md:absolute md:inset-x-0 md:bottom-[75px] md:top-[160px] md:mt-0 min-[1920px]:bottom-[100px] min-[1920px]:top-[220px]">
        <div className="relative h-[550px] w-full overflow-hidden bg-photo md:absolute md:inset-y-0 md:left-[28.75%] md:right-[75px] md:h-auto md:w-auto min-[1920px]:right-[100px]">
          <motion.img
            src={PHOTO}
            alt={t("Dark rocks in a still, misty sea at dusk")}
            initial={reduce ? false : { opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ opacity: { duration: 0.75, ease: "easeOut" }, scale: { duration: 3.5, ease: [0.075, 0.82, 0.165, 1] } }}
            className="absolute inset-0 h-full w-full object-cover"
          />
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
      <main className="relative min-h-screen bg-background text-foreground font-sans">
        <div data-s2t-ignore aria-hidden="true" className="fixed inset-0 bg-background" />
        <Hero />
      </main>
    </LangContext.Provider>
  );
}
