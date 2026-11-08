/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400&family=Newsreader:opsz,wght@6..72,400&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Newsreader", "Noto Serif SC", Georgia, serif;
  --color-cocoa: #331917;
  --color-blush: #edccbe;
  --color-linen: #f3ebe6;
}
html { background: #f3ebe6; color: #331917; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .invite { line-height: 1.3; }
*/
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Tell us about the room": "跟我们聊聊",
  "you keep picturing": "你一直在想象的那个房间",
  "Say Hello": "打个招呼",
  "White stepped facade against a pale sky": "淡色天空下层层退台的白色立面",
  "Pale gallery wall with a framed staircase photograph": "挂着楼梯照片的浅色墙面",
  "Language": "语言",
};

const PHOTO = { src: "https://picsum.photos/id/954/1920/990", alt: "Pale gallery wall with a framed staircase photograph" };
const THUMB = { src: "https://picsum.photos/id/1081/224/280", alt: "White stepped facade against a pale sky" };
const LINES = ["Tell us about the room", "you keep picturing"];
const LINK = "Say Hello";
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
          className={`h-7 w-11 border border-cocoa text-[13px] leading-none transition-colors duration-300 ${
            lang === l ? "bg-cocoa text-blush" : "bg-blush text-cocoa hover:bg-cocoa/20"
          }`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function ContactBanner() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  return (
    <section ref={ref} className="relative isolate overflow-hidden text-cocoa">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.img
          src={PHOTO.src}
          alt={t(PHOTO.alt)}
          style={{ y: reduce ? 0 : y }}
          className="absolute inset-x-0 -top-20 h-[calc(100%+160px)] w-full object-cover"
        />
      </div>
      <LangSwitch />
      <div className="grid grid-cols-1 px-2 py-24 lg:grid-cols-12 lg:gap-4 lg:py-[102px]">
        <div className="bg-blush p-4 text-cocoa lg:col-span-10 lg:col-start-2">
          <div className="flex justify-end">
            <img src={THUMB.src} alt={t(THUMB.alt)} className="h-[140px] w-[112px] object-cover" />
          </div>
          <div className="mt-[50px] flex flex-col gap-6">
            <h2 className="invite font-serif text-[24.3px] uppercase leading-none tracking-[-0.01em] lg:text-[44.87px]">
              {LINES.map((line, i) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
                  className="block"
                >
                  {t(line)}
                </motion.span>
              ))}
            </h2>
            <a
              href="#"
              className="group relative flex items-center justify-between gap-[42px] overflow-hidden border-t border-cocoa py-2 text-[18px] leading-[1.3] text-cocoa transition-colors duration-[400ms] ease-[cubic-bezier(0.65,0.05,0.36,1)] hover:text-blush lg:text-[19.75px]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 z-0 hidden translate-y-full bg-cocoa transition-transform duration-[400ms] ease-[cubic-bezier(0.65,0.05,0.36,1)] group-hover:translate-y-0 lg:block"
              />
              <span className="relative z-10">{t(LINK)}</span>
              <span className="relative z-10 flex size-6 items-center justify-center bg-cocoa/20 transition-colors duration-[400ms] group-hover:bg-blush/20">
                <ArrowRight size={16} />
              </span>
            </a>
          </div>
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
      <main className="bg-linen py-[10vh] font-sans text-cocoa">
        <ContactBanner />
      </main>
    </LangContext.Provider>
  );
}
