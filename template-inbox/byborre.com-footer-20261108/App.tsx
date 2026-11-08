/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Noto+Sans+SC:wght@400;500&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-paper: #f5f5f0;
  --color-ink: #1b1b1b;
  --color-yarn: #f0eee4;
  --color-label: #888888;
  --color-seam: #3d3d3b;
  --color-signal: #fae210;
}
html { background: #1b1b1b; color: #ffffff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }

.slogan { display: block; font-size: 28vw; font-weight: 500; line-height: 1; letter-spacing: -0.03em; white-space: nowrap; }
@media (min-width: 768px) { .slogan { font-size: min(15vw, 288px); line-height: 0.93; } }
.cap { max-width: 1920px; margin-inline: auto; }
html[lang="zh-CN"] .slogan { line-height: 1.3; letter-spacing: 0; }
.knit {
  color: #f0eee4;
  -webkit-mask-image: repeating-linear-gradient(90deg, #000 0 0.1em, transparent 0.1em 0.12em), repeating-linear-gradient(180deg, #000 0 0.085em, transparent 0.085em 0.12em);
  mask-image: repeating-linear-gradient(90deg, #000 0 0.1em, transparent 0.1em 0.12em), repeating-linear-gradient(180deg, #000 0 0.085em, transparent 0.085em 0.12em);
  -webkit-mask-composite: source-over;
  mask-composite: add;
  animation: knit-drift 1.6s linear infinite;
}
@keyframes knit-drift { from { -webkit-mask-position: 0 0, 0 0; mask-position: 0 0, 0 0; } to { -webkit-mask-position: 0 0, 0 0.12em; mask-position: 0 0, 0 0.12em; } }
.legal-link { position: relative; }
.legal-link::after { content: ""; position: absolute; left: 0; right: 0; bottom: -3px; height: 1px; background: #ffffff; opacity: 0; transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
.legal-link:hover::after { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .knit { animation: none; } * { transition: none !important; } }
*/
import { createContext, useContext, useEffect, useState } from "react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Purlhaus · Knit-Texture Slogan Footer": "Purlhaus · 针织纹理标语页脚",
  "Language": "语言",
  "Purlhaus home": "Purlhaus 首页",
  "Footer": "页脚导航",
  "Ideas,": "所想，",
  "looped": "织成形",
  "Studio": "工作室",
  "Open roles": "加入我们",
  "People": "团队",
  "Our origins": "品牌由来",
  "Making": "制造",
  "Showroom": "展厅",
  "Questions": "常见问题",
  "How we knit": "我们怎么织",
  "Library": "资料",
  "Newsroom": "新闻",
  "Swatch tool": "色样工具",
  "Support": "帮助中心",
  "Reach": "联系",
  "Write to us": "写信给我们",
  "Terms of use": "使用条款",
  "Privacy": "隐私政策",
  "Cookie preferences": "Cookie 设置",
};

const TITLE = "Purlhaus · Knit-Texture Slogan Footer";

const columns = (t: T) => [
  { heading: t("Studio"), links: [t("Open roles"), t("People"), t("Our origins")] },
  { heading: t("Making"), links: [t("Showroom"), t("Questions"), t("How we knit")] },
  { heading: t("Library"), links: [t("Newsroom"), t("Swatch tool"), t("Support")] },
  { heading: t("Reach"), links: [t("Write to us"), "LinkedIn", "Instagram"] },
];

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

function SloganRow() {
  const t = useT();
  return (
    <div className="border-b border-seam">
      <div className="cap flex flex-wrap px-4 pb-7 pt-9 lg:px-6 lg:pb-9 lg:pt-14">
        <span className="slogan w-full text-white md:w-1/2">{t("Ideas,")}</span>
        <span className="slogan knit w-full md:w-1/2">{t("looped")}</span>
      </div>
    </div>
  );
}

function Wordmark() {
  const t = useT();
  return (
    <a href="#" aria-label={t("Purlhaus home")} className="flex h-[18px] w-fit items-center gap-2 md:col-start-1 md:row-start-1">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 2 L9 8 L16 2" />
        <path d="M2 9 L9 15 L16 9" />
      </svg>
      <span className="text-[15px] font-medium uppercase leading-none tracking-[0.18em]">Purlhaus</span>
    </a>
  );
}

function LinkGrid() {
  const t = useT();
  return (
    <nav aria-label={t("Footer")} className="my-16 grid grid-cols-2 gap-8 md:col-start-2 md:row-span-2 md:row-start-1 md:mb-16 md:mt-0 md:grid-cols-3 md:gap-y-12 xl:grid-cols-4">
      {columns(t).map((col) => (
        <div key={col.heading} className="flex flex-col gap-4">
          <h2 className="text-[10px] font-normal uppercase leading-tight text-label">{col.heading}</h2>
          <ul className="flex flex-col gap-2">
            {col.links.map((link) => (
              <li key={link}>
                <a href="#" className="text-[16px] leading-6 text-white transition-colors duration-150">{link}</a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function LegalRow() {
  const t = useT();
  return (
    <div className="flex flex-col gap-9 text-[10px] leading-[1.25] md:col-start-1 md:row-start-2 md:flex-row md:items-center md:gap-8 md:self-end">
      <p className="pt-1">©2026 PURLHAUS<sup>®</sup></p>
      <div className="flex flex-row items-center gap-8 uppercase">
        <a href="#" className="legal-link transition-colors duration-150">{t("Terms of use")}</a>
        <a href="#" className="legal-link transition-colors duration-150">{t("Privacy")}</a>
        <button type="button" className="legal-link uppercase transition-colors duration-150">{t("Cookie preferences")}</button>
      </div>
    </div>
  );
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const btn = "rounded-lg px-2 py-1 text-[10px] uppercase leading-[1.25] text-white transition-colors duration-150 hover:bg-signal hover:text-ink aria-pressed:bg-paper aria-pressed:text-ink";
  return (
    <div role="group" aria-label={t("Language")} className="absolute right-4 top-3 flex items-center gap-1 lg:right-6">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className={btn}>EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className={btn}>中文</button>
    </div>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "en" || saved === "zh") setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH[TITLE] ?? TITLE : TITLE;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch {}
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="bg-paper font-sans">
        <div data-s2t-ignore aria-hidden="true" className="h-[10vh]" />
        <footer className="relative rounded-t-[24px] bg-ink text-[13px] leading-[1.5] text-white">
          <SloganRow />
          <div className="cap grid grid-cols-1 px-4 py-7 md:grid-cols-2 md:grid-rows-[auto_1fr] lg:px-6 lg:py-8">
            <Wordmark />
            <LinkGrid />
            <LegalRow />
          </div>
          <LanguageSwitch />
        </footer>
      </div>
    </LangContext.Provider>
  );
}
