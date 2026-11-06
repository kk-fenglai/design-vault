/* index.css
@import url("https://fonts.googleapis.com/css2?family=Montagu+Slab:wght@400&family=IBM+Plex+Mono:wght@400&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-serif: "Montagu Slab", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-mono: "IBM Plex Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-background: #f5f3ec;
  --color-surface: #ebeae3;
  --color-foreground: #000000;
  --color-muted: #8d8c88;
  --color-highlight: #f4bb40;
}
html { background: var(--color-background); color: var(--color-foreground); -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .tier-name { line-height: 1.3; }

.price-split { position: relative; }
@media (min-width: 768px) {
  .price-split::after { content: ""; position: absolute; top: 0; right: -9px; width: 0.5px; height: 100%; background: #000000; }
}
@media (prefers-reduced-motion: reduce) {
  * { transition: none !important; }
}
*/
import { createContext, useContext, useEffect, useState } from "react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Quietmark Studio price list": "Quietmark Studio 价目表",
  Language: "语言",
  Flagship: "旗舰档",
  Standard: "标准档",
  Starter: "入门档",
  "Brand System": "品牌系统",
  "Web Flagship": "官网旗舰版",
  "Launch Film": "发布短片",
  "Packaging Line": "包装系列",
  "Editorial Site": "编辑型网站",
  "Social Kit": "社媒套件",
  "Logo Refresh": "标志焕新",
  "Landing Page": "落地页",
  "Pitch Deck": "路演幻灯片",
  "Type Audit": "字体体检",
  "Book now": "立即预约",
  "Flat fee": "一次买断",
  "Get a quote": "咨询报价",
  "Retainer (first year)": "年度陪跑（首年）",
  "/month": "/月",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

type Row = { name: string; flat: string; monthly: string };
const TIERS: { name: string; rows: Row[] }[] = [
  {
    name: "Flagship",
    rows: [
      { name: "Brand System", flat: "$48,000", monthly: "$2,400" },
      { name: "Web Flagship", flat: "$36,000", monthly: "$1,800" },
      { name: "Launch Film", flat: "$30,000", monthly: "$1,500" },
    ],
  },
  {
    name: "Standard",
    rows: [
      { name: "Packaging Line", flat: "$22,000", monthly: "$1,100" },
      { name: "Editorial Site", flat: "$18,000", monthly: "$900" },
      { name: "Social Kit", flat: "$12,000", monthly: "$650" },
    ],
  },
  {
    name: "Starter",
    rows: [
      { name: "Logo Refresh", flat: "$8,000", monthly: "$420" },
      { name: "Landing Page", flat: "$6,500", monthly: "$380" },
      { name: "Pitch Deck", flat: "$4,800", monthly: "$300" },
      { name: "Type Audit", flat: "$3,200", monthly: "$240" },
    ],
  },
];

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const btn = (l: Lang, label: string) => (
    <button
      type="button"
      data-lang={l}
      aria-pressed={lang === l}
      onClick={() => setLang(l)}
      className={`uppercase transition-colors duration-200 hover:text-foreground ${lang === l ? "text-foreground" : "text-muted"}`}
    >
      {label}
    </button>
  );
  return (
    <div role="group" aria-label={t("Language")} className="absolute -top-8 right-2 flex items-center gap-2 text-[18px] leading-5 uppercase md:right-0">
      {btn("en", "EN")}
      <span className="text-muted">/</span>
      {btn("zh", "中文")}
    </div>
  );
}

function PriceRow({ row, first }: { row: Row; first: boolean }) {
  const t = useT();
  return (
    <div className="flex flex-col pb-4 last:pb-0">
      <div
        className={`group flex items-center justify-between border-b border-foreground pt-1 pb-px text-[18px] leading-5 uppercase transition-all duration-300 hover:bg-highlight hover:pl-2 ${first ? "" : "border-t"}`}
      >
        <a href="#" className="text-foreground">{t(row.name)}</a>
        <button type="button" className="uppercase text-muted transition-colors duration-300 group-hover:text-foreground hover:text-foreground">
          {t("Book now")}
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 pt-px pb-1 text-[18px] leading-5 uppercase md:grid-cols-2">
        <div className="price-split py-1">
          <div className="grid grid-cols-[1fr_auto]">
            <span className="text-muted">{t("Flat fee")}</span>
            <a href="#" className="text-muted transition-colors duration-300 hover:text-foreground">{t("Get a quote")}</a>
          </div>
          <p className="text-foreground">{row.flat}</p>
        </div>
        <div className="py-1">
          <p className="text-muted">{t("Retainer (first year)")}</p>
          <p className="text-foreground">
            {row.monthly}
            <span>{t("/month")}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function PriceList() {
  const t = useT();
  return (
    <section aria-label={t("Quietmark Studio price list")} className="relative mx-auto flex max-w-[1240px] flex-col gap-2">
      <LangSwitch />
      {TIERS.map((tier) => (
        <div key={tier.name} className="grid grid-cols-1 gap-2 md:grid-cols-2">
          <div className="h-[208px] bg-surface p-2 md:h-auto">
            <h3 className="tier-name font-serif text-[32px] leading-[40px] font-normal tracking-[-1px]">{t(tier.name)}</h3>
          </div>
          <div className="bg-surface px-2 py-1">
            {tier.rows.map((row, i) => (
              <PriceRow key={row.name} row={row} first={i === 0} />
            ))}
          </div>
        </div>
      ))}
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
      <main className="min-h-screen bg-background py-[10vh] font-mono text-foreground md:px-[100px]">
        <PriceList />
      </main>
    </LangContext.Provider>
  );
}
