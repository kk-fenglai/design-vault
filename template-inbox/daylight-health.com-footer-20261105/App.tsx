/* index.css
@import url("https://fonts.googleapis.com/css2?family=Newsreader:wght@300&family=DM+Sans:wght@400;700&family=Noto+Sans+SC:wght@400;700&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "DM Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Newsreader", "Noto Serif SC", ui-serif, Georgia, serif;
  --color-sun: #fffab4;
  --color-glow: #f7c02b;
  --color-pearl: #fffbf0;
  --color-ink: #1b1b1b;
  --color-rule: #2c2c2c;
}
html {
  min-height: 100%;
  background-color: #fffab4;
  background-image: linear-gradient(#fffab4 0 50%, #f7c02b 50% 100%);
  color: #1b1b1b;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
.sun-glow {
  background-image: linear-gradient(#fffab4 40%, #f7c02b 89%, #f7c02b);
}
.wordmark-box { height: 0.75em; overflow: hidden; line-height: 1; font-size: calc((100vw - 30px) / 3.6); }
@media (min-width: 768px) { .wordmark-box { font-size: calc(96vw / 3.6); } }
.wordmark {
  display: block;
  font-family: "Newsreader", ui-serif, Georgia, serif;
  font-weight: 300;
  letter-spacing: -0.02em;
  white-space: nowrap;
  line-height: 1;
}
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
*/
import { createContext, useContext, useEffect, useState } from "react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  Newsletter: "订阅简讯",
  "Get a short note each month on new programs and care tips.": "每月一封短信，告诉你新的照护项目和日常小贴士。",
  "Your email address": "你的邮箱地址",
  "Email address": "邮箱地址",
  "Sign up": "订阅",
  "© 2026 Sunmere Care": "© 2026 Sunmere Care 版权所有",
  "Privacy Notice": "隐私声明",
  "Terms of Use": "使用条款",
  "Our care": "我们的照护",
  "How care works": "照护流程",
  Programs: "照护项目",
  "Client stories": "客户故事",
  "Reach us": "联系我们",
  Contact: "联络方式",
  "Member login": "会员登录",
  "Follow along": "关注我们",
  Language: "语言",
  "Sunmere · Giant Serif Wordmark Footer": "Sunmere · 巨型衬线字标页脚",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

// "Sunmere", "Instagram" and "LinkedIn" are names and stay in English.
const columns = (t: T) => [
  { title: t("Our care"), links: [t("How care works"), t("Programs"), t("Client stories")] },
  { title: t("Reach us"), links: [t("Contact"), t("Member login")] },
  { title: t("Follow along"), links: ["Instagram", "LinkedIn"] },
];

const HEADING = "mb-4 text-[12px] font-bold uppercase leading-[1.5] tracking-[1.6px]";

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div
      role="group"
      aria-label={t("Language")}
      className="absolute right-[15px] top-3 flex items-center gap-0.5 rounded-full bg-pearl/60 p-1 text-[11px] uppercase tracking-[2px] md:right-[2vw] md:top-5"
    >
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-7 rounded-full px-3 transition-colors duration-300 ${lang === l ? "bg-pearl text-ink" : "text-ink/70 hover:text-ink"}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="sun-glow relative">
      <div className="footer-container mx-auto w-[calc(100%-30px)] pt-[46px] md:w-[96%] md:pt-20">
        <div className="grid grid-cols-2 gap-4 pb-[30px] md:grid-cols-3 md:gap-x-16 md:gap-y-10 md:pb-8 lg:grid-cols-[2.5fr_1fr_1fr_1fr] lg:gap-y-4">
          <div className="col-span-2 pb-[30px] md:col-span-3 md:pb-0 lg:col-span-1 lg:border-r lg:border-ink lg:pr-16">
            <h3 className={HEADING}>{t("Newsletter")}</h3>
            <p className="mb-4 text-[14.4px] leading-[1.4]">{t("Get a short note each month on new programs and care tips.")}</p>
            <form className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                aria-label={t("Email address")}
                placeholder={t("Your email address")}
                className="h-[42px] w-full border-0 border-b border-ink bg-transparent py-2 text-[14.4px] outline-none placeholder:text-ink md:h-11 md:w-[329px]"
              />
              <button
                type="submit"
                className="h-[50px] w-full rounded-full border border-ink bg-transparent px-5 text-[12px] uppercase tracking-[1.6px] transition-colors duration-300 ease-[cubic-bezier(0.215,0.61,0.355,1)] hover:bg-ink hover:text-pearl md:h-11 md:w-[131px]"
              >
                {t("Sign up")}
              </button>
            </form>
            <div className="flex flex-col gap-2 pt-4 text-[11.2px] leading-[1.5] md:flex-row md:gap-6">
              <span>{t("© 2026 Sunmere Care")}</span>
              <a href="#" className="transition-opacity duration-300 hover:opacity-70">{t("Privacy Notice")}</a>
              <a href="#" className="transition-opacity duration-300 hover:opacity-70">{t("Terms of Use")}</a>
            </div>
          </div>

          {columns(t).map((col) => (
            <div key={col.title}>
              <h3 className={HEADING}>{col.title}</h3>
              <ul className="flex flex-col">
                {col.links.map((label) => (
                  <li key={label}>
                    <a href="#" className="block py-2 text-[14.4px] leading-6 opacity-70 transition-opacity duration-300 hover:opacity-100">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="h-px bg-rule" />

        <div aria-hidden="true" className="pt-[30px] md:pt-8">
          <div className="wordmark-box">
            <span className="wordmark">Sunmere</span>
          </div>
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
    document.title = lang === "zh" ? ZH["Sunmere · Giant Serif Wordmark Footer"] : "Sunmere · Giant Serif Wordmark Footer";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="py-[10vh] font-sans text-ink">
        <Footer />
      </main>
    </LangContext.Provider>
  );
}
