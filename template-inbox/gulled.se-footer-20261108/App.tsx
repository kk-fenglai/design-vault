/* index.css
@import url("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..500&family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75,700&family=Noto+Sans+SC:wght@400;500&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Hanken Grotesk", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-paper: #fbfaf8;
  --color-ink: #212120;
  --color-rule: #292928;
}
html { background: #fbfaf8; color: #212120; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
.wordmark { display: block; font-family: "Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif; font-weight: 700; font-variation-settings: "wdth" 75, "opsz" 48; font-size: 37.5vw; line-height: 1; letter-spacing: 0; white-space: nowrap; margin-left: -0.03em; }
@media (min-width: 768px) { .wordmark { font-size: 27vw; } }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
*/
import { createContext, useContext, useEffect, useState } from "react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Brygga · Giant Wordmark Showroom Footer": "Brygga · 巨型字标展厅页脚",
  "Language": "语言",
  "Mailing list": "邮件订阅",
  "Subscribe": "订阅",
  "for first looks at new pieces, studio openings and notes from Brygga, Fogh and Atelier Nord.": "我们的来信，抢先看新品、展厅开幕，以及 Brygga、Fogh 与 Atelier Nord 的近况。",
  "Showrooms": "展厅",
  "Copenhagen": "哥本哈根",
  "Aarhus": "奥胡斯",
  "Oslo": "奥斯陆",
  "Bergen": "卑尔根",
  "Elsewhere": "关注我们",
  "Discover": "探索",
  "Our story": "品牌故事",
  "Collection": "全部系列",
  "Denmark / DKK": "丹麦 / 丹麦克朗",
};

const TITLE = "Brygga · Giant Wordmark Showroom Footer";

const LINK = "block transition-opacity duration-200 ease-out hover:opacity-50";
const LABEL = "text-[12px] font-[450] uppercase leading-[1.4] tracking-[0.03em]";
const LIST = "mt-3 text-[21.9px] font-[450] leading-[1.3]";

const columns = (t: T) => [
  { label: t("Showrooms"), cls: "col-span-12 mt-[86px] md:col-span-2 md:col-start-7 md:mt-0", items: [t("Copenhagen"), t("Aarhus"), t("Oslo"), t("Bergen")] },
  { label: t("Elsewhere"), cls: "col-span-12 mt-[72px] md:col-span-2 md:col-start-9 md:mt-0", items: ["Instagram", "Pinterest"] },
  { label: t("Discover"), cls: "col-span-12 mt-[72px] md:col-span-2 md:col-start-11 md:mt-0", items: [t("Our story"), "Fogh", "Atelier Nord", t("Collection")] },
];

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const btn = "opacity-30 transition-opacity duration-200 ease-out hover:opacity-100 aria-pressed:opacity-100";
  return (
    <div role="group" aria-label={t("Language")} className="absolute right-4 top-3 flex items-center gap-1 text-[12px] font-[450] uppercase leading-[1.4] tracking-[0.03em] md:right-[18px]">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className={`uppercase ${btn}`}>EN</button>
      <span className="opacity-30">/</span>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className={btn}>中文</button>
    </div>
  );
}

function LinkColumns() {
  const t = useT();
  return (
    <div className="grid grid-cols-12 gap-x-4 pb-[51px] md:col-span-12 md:gap-x-[18px] md:pb-0">
      <div className="col-span-12 md:col-span-5">
        <h3 className={LABEL}>{t("Mailing list")}</h3>
        <p className="mt-[13px] max-w-[480px] text-[21.9px] font-normal leading-[1.3]">
          <a href="#" className="underline decoration-1 underline-offset-[3px] transition-opacity duration-200 ease-out hover:opacity-50">{t("Subscribe")}</a>{" "}
          {t("for first looks at new pieces, studio openings and notes from Brygga, Fogh and Atelier Nord.")}
        </p>
      </div>
      {columns(t).map((c) => (
        <div key={c.label} className={c.cls}>
          <h3 className={LABEL}>{c.label}</h3>
          <ul className={LIST}>
            {c.items.map((item) => (
              <li key={item}><a href="#" className={LINK}>{item}</a></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Wordmark() {
  return (
    <div className="mt-[27px] pb-[28px] md:col-span-9 md:col-start-1 md:mt-[149px] md:self-end md:pb-0">
      <span className="wordmark" aria-label="Brygga">brygga</span>
    </div>
  );
}

function MetaRow() {
  const t = useT();
  return (
    <div className="flex justify-between border-t border-rule pt-4 text-[12px] font-[450] uppercase leading-[1.4] tracking-[0.03em] text-paper/30 md:col-span-2 md:col-start-11 md:mt-0 md:block md:self-end md:border-0 md:pt-0">
      <button type="button" className="block uppercase transition-opacity duration-200 ease-out hover:opacity-50">{t("Denmark / DKK")}</button>
      <div className="md:mt-[5px]">© 2026 Brygga</div>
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
      <div className="flex min-h-screen flex-col bg-paper font-sans text-ink">
        <div data-s2t-ignore aria-hidden="true" className="min-h-[10vh] flex-1" />
        <footer className="relative grid grid-cols-1 overflow-hidden bg-ink px-4 pb-4 pt-10 text-paper md:grid-cols-12 md:gap-x-[18px] md:px-[18px] md:pb-10">
          <LanguageSwitch />
          <LinkColumns />
          <Wordmark />
          <MetaRow />
        </footer>
      </div>
    </LangContext.Provider>
  );
}
