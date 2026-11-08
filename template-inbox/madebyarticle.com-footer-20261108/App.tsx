/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400&family=Instrument+Serif&family=Noto+Sans+SC:wght@400;500&family=Noto+Serif+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Instrument Serif", "Noto Serif SC", ui-serif, Georgia, serif;
  --color-ink: #000000;
  --color-mist: #c4dbe0;
}
html { background: #000000; color: #c4dbe0; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .tagline { line-height: 1.3; }
body::after {
  content: ""; position: fixed; inset: 0; z-index: 30; pointer-events: none; opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
.wordmark-box { font-size: calc((100vw - 32px) * 0.3897); height: 0.79em; overflow: hidden; }
@media (min-width: 768px) { .wordmark-box { font-size: calc((100vw - 64px) * 0.3897); } }
.wordmark { display: block; white-space: nowrap; font-family: "Inter Tight", ui-sans-serif, system-ui, sans-serif; font-weight: 400; line-height: 1; letter-spacing: -0.02em; margin: -0.09em 0 0 -0.063em; }
.glow { transition: color 0.3s ease, text-shadow 0.3s ease; }
.glow:hover { text-shadow: 0 0 1.5px currentColor; }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
*/
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Link } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Say Hello": "打个招呼",
  "Let’s build something worth keeping.": "一起做点值得留下来的东西。",
  "Send email": "发送邮件",
  "Copy email": "复制邮箱",
  "Copied!": "已复制！",
  "© 2026 Mettle": "© 2026 Mettle 工作室",
  Jobs: "招聘",
  Journal: "手记",
  Terms: "条款",
  Language: "语言",
  "Mettle · Giant Wordmark Contact Footer": "Mettle · 巨型字标联系页脚",
};

const TITLE = "Mettle · Giant Wordmark Contact Footer";
const EMAIL = "hello@mettlestudio.co";
const WORDMARK = ["M", "e", "t", "t", "l", "e"];
// "Vimeo" is a platform name and stays in English.
const links = (t: T) => [t("Jobs"), t("Journal"), "Vimeo", t("Terms")];

const EASE = [0.25, 0.1, 0.25, 1] as const;
const PILL =
  "inline-flex h-[22px] items-center rounded-[22px] bg-mist px-2 text-[14px] text-ink md:h-[26px] md:rounded-[25.6px] md:px-[11px] md:text-[16px]";
const LANG_BTN =
  "inline-flex h-[22px] items-center rounded-[22px] border border-mist px-2 text-[12px] leading-none transition-colors duration-300 md:h-[26px] md:rounded-[25.6px] md:px-[11px] md:text-[13px]";

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="absolute right-0 top-4 flex gap-[6px] md:top-8">
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`${LANG_BTN} ${lang === l ? "bg-mist text-ink" : ""}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function CopyButton() {
  const t = useT();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = () => {
    try {
      navigator.clipboard?.writeText(EMAIL).catch(() => {});
    } catch {}
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  };
  return (
    <li className="relative">
      <button type="button" aria-label={t("Copy email")} onClick={copy} className={PILL}>
        <Link size={13} strokeWidth={2} aria-hidden="true" />
      </button>
      <span
        className={`pointer-events-none absolute left-full top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap text-[14px] transition-opacity duration-300 md:text-[16px] ${copied ? "opacity-100" : "opacity-0"}`}
      >
        {t("Copied!")}
      </span>
    </li>
  );
}

function Footer() {
  const t = useT();
  const still = useReducedMotion();
  const rise = (delay = 0) =>
    still
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "0px 0px -40px 0px" },
          transition: { duration: 0.6, ease: EASE, delay },
        };

  return (
    <footer className="footer-container relative border-t border-mist py-4 text-[14px] tracking-[-0.02em] md:py-8 md:text-[16px]">
      <motion.aside className="flex flex-wrap" {...rise()}>
        <div className="basis-full md:basis-1/4 md:pr-4">
          <h2 className="text-[14px] leading-[1.2] opacity-75 md:text-[16px]">{t("Say Hello")}</h2>
        </div>
        <div className="mt-[74px] basis-full md:mt-0 md:basis-3/4">
          <h3 className="tagline font-serif text-[24px] font-normal leading-[1.1] tracking-[-0.02em] md:text-[34px]">
            {t("Let’s build something worth keeping.")}
          </h3>
          <div className="mt-[3px] flex items-center gap-[10px] md:gap-3">
            <strong className="text-[24px] font-normal leading-[1.1] tracking-[-0.02em] md:text-[34px]">{EMAIL}</strong>
            <ul className="flex items-center gap-[6px]">
              <li>
                <a href={`mailto:${EMAIL}`} aria-label={t("Send email")} className={PILL}>
                  <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                </a>
              </li>
              <CopyButton />
            </ul>
          </div>
        </div>
      </motion.aside>

      <div className="mt-4 border-t border-mist pt-5 md:mt-[80px] md:border-t-0 md:pt-0">
        <a href="#" aria-label="Mettle" className="block">
          <div className="wordmark-box" aria-hidden="true">
            <span className="wordmark">
              {WORDMARK.map((ch, i) => (
                <motion.span
                  key={i}
                  initial={still ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, ease: "easeInOut", delay: i * 0.08 }}
                >
                  {ch}
                </motion.span>
              ))}
            </span>
          </div>
        </a>
        <div className="mt-4 flex items-baseline justify-between md:mt-8">
          <span className="whitespace-nowrap">{t("© 2026 Mettle")}</span>
          <ul className="flex gap-2 md:gap-4">
            {links(t).map((label, i) => (
              <motion.li key={label} {...rise(i * 0.08)}>
                <a href="#" className="glow">
                  {label}
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      <LanguageSwitch />
    </footer>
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
    document.title = lang === "zh" ? ZH[TITLE] : TITLE;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="min-h-screen bg-ink font-sans text-mist">
        <div data-s2t-ignore aria-hidden="true" className="h-[10vh]" />
        <div className="px-4 md:px-8">
          <Footer />
        </div>
      </main>
    </LangContext.Provider>
  );
}
