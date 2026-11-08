/* index.css
@import url("https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400&family=DM+Mono:wght@400&family=Noto+Serif+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-serif: "Newsreader", "Noto Serif SC", Georgia, serif;
  --font-mono: "DM Mono", "Noto Serif SC", ui-monospace, monospace;
  --color-ink: #000000;
  --color-paper: #ffffff;
  --color-mist: #d4d4d4;
}
html, body { background: #000000; color: #ffffff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .band-copy { line-height: 1.35; }

.page-field { position: fixed; inset: 0; z-index: 0; background: #000000; pointer-events: none; }
.band-media { filter: brightness(0.62) saturate(0.85); transform-origin: 70% 50%; animation: band-drift 24s ease-in-out infinite alternate; }
@keyframes band-drift { from { transform: scale(1.04) translateX(0); } to { transform: scale(1.12) translateX(-2%); } }
.band-shade { background-image: linear-gradient(90deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 55%, rgba(0,0,0,0) 100%), linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,0.35) 100%); }
.band-button { transition: background-color 0.2s ease; }
.band-button:hover { background-color: #d4d4d4; }
.lang-btn { height: 22px; padding: 0 9px; border: 1px solid rgba(255,255,255,0.75); border-radius: 999px; line-height: 1; color: #ffffff; transition: color 0.15s, background-color 0.15s; }
.lang-btn[aria-pressed="true"] { background: #ffffff; color: #000000; }
@media (prefers-reduced-motion: reduce) { .band-media { animation: none; transform: scale(1.04); } * { transition: none !important; } }
*/
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Umbra House · Founding Patron CTA": "Umbra House · 创始赞助人 CTA",
  "Language": "语言",
  "Dim vaulted hall with warm light across stone arches": "暖光斜照石拱的昏暗长廊",
  "Claim a founding seat": "认领一席创始席位",
  "As one of 150 founding patrons of Umbra House, you keep a lifetime seat in our salon and see every new commission before anyone else.": "作为 Umbra House 仅有的 150 位创始赞助人之一，你在沙龙里保有终身席位，新委托作品都由你最先看到。",
  "Enquire": "申请入会",
};

const TITLE = "Umbra House · Founding Patron CTA";
const PHOTO = "https://picsum.photos/id/546/1440/320";

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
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
    document.title = lang === "zh" ? ZH[TITLE] : TITLE;
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div
      data-s2t-ignore
      role="group"
      aria-label={t("Language")}
      className="absolute right-2 top-2 z-10 flex items-center gap-1 font-mono text-[11px] uppercase md:right-4 md:top-4"
    >
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className="lang-btn">
        EN
      </button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className="lang-btn">
        中文
      </button>
    </div>
  );
}

function PatronBand() {
  const t = useT();
  return (
    <div className="patron-band relative w-[min(868px,calc(100%-40px))] overflow-hidden">
      <img src={PHOTO} alt={t("Dim vaulted hall with warm light across stone arches")} className="band-media absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden="true" className="band-shade absolute inset-0" />
      <div className="relative">
        <h2 className="band-copy pr-[25%] font-serif text-[24px] font-normal leading-[31.2px] tracking-[-0.3px] text-paper md:pr-[50%] md:text-[34px] md:leading-[41px]">
          {t("Claim a founding seat")}
          <br />
          <span className="opacity-70">
            {t("As one of 150 founding patrons of Umbra House, you keep a lifetime seat in our salon and see every new commission before anyone else.")}
          </span>
        </h2>
        <a href="#" className="band-button mt-5 inline-flex h-12 items-center bg-paper px-[18px] font-mono text-[14px] font-normal uppercase text-ink">
          {t("Enquire")}
        </a>
      </div>
      <LanguageSwitch />
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <div data-s2t-ignore aria-hidden="true" className="page-field" />
      <div className="relative z-10 flex min-h-screen items-center justify-center py-[10vh]">
        <PatronBand />
      </div>
    </LangProvider>
  );
}
