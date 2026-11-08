// Tove · Cobalt Wordmark Footer
// React + Tailwind CSS v4 + motion/react + lucide-react (no icons or animations are used in this block).
// index.css:
//   Google Fonts: https://fonts.googleapis.com/css2?family=DM+Mono:wght@400&family=Libre+Caslon+Display&family=Inter:wght@400&family=Noto+Sans+SC:wght@400&display=swap
//   @import "tailwindcss";
//   @theme inline {
//     --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
//     --font-mono: "DM Mono", "Noto Sans SC", ui-monospace, monospace;
//     --font-display: "Libre Caslon Display", ui-serif, Georgia, serif;
//     --color-cobalt: #003db7;
//   }
//   (the remaining global rules are injected below in <GlobalStyles />)
import { createContext, useContext, useEffect, useState } from "react";

const CSS = `
html { background: #ffffff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
.wordmark { display: inline-block; color: #ffffff; text-decoration: none; font-size: 77vw; line-height: 1; }
@media (min-width: 768px) { .wordmark { font-size: 23.6vw; } }
.wordmark-word { display: block; font-family: "Libre Caslon Display", ui-serif, Georgia, serif; font-weight: 400; font-size: 0.59em; line-height: 0.8; letter-spacing: -0.035em; margin-left: -0.03em; }
.wordmark-sub { display: block; margin-top: 0.035em; font-family: "Inter", ui-sans-serif, system-ui, sans-serif; font-weight: 400; font-size: 0.0856em; line-height: 1; letter-spacing: 0.06em; text-transform: uppercase; white-space: nowrap; }
html[lang="zh-CN"] .wordmark-sub { letter-spacing: 1.25em; }
.ul-hover:hover { text-decoration: underline; }
.pill { display: inline-flex; align-items: center; border: 1px solid #ffffff; border-radius: 20px; color: #ffffff; background: transparent; }
.pill:hover, .pill[aria-pressed="true"] { background: #ffffff; color: #003db7; }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
`;

const TITLE = "Tove · Cobalt Wordmark Footer";
const INTRO = "At Tove, brewing live-culture tea slowly and passing on what we learn is the whole point. From our taproom by the old harbour warehouses we open the doors for tastings, brewery walks and private evenings for teams and friends. Every batch ferments for three weeks in small vessels and is bottled raw, never pasteurised. Follow along for new flavours, fermentation notes and the odd open-house night. Come by and say hello any Saturday.";
const EMAIL = "hello@tovetea.com";

const ZH: Record<string, string> = {
  "Tove · Cobalt Wordmark Footer": "Tove · 钴蓝巨型字标页脚",
  "Language": "语言",
  "At Tove, brewing live-culture tea slowly and passing on what we learn is the whole point. From our taproom by the old harbour warehouses we open the doors for tastings, brewery walks and private evenings for teams and friends. Every batch ferments for three weeks in small vessels and is bottled raw, never pasteurised. Follow along for new flavours, fermentation notes and the odd open-house night. Come by and say hello any Saturday.": "在 Tove，慢慢酿一壶活菌茶，再把学到的东西分享出去，就是我们做这件事的全部意义。品饮室就在老港口的仓库旁，平时开放品鉴和酒坊参观，也承接团队和朋友的私人聚会。每一批茶都在小罐里发酵三周，生鲜装瓶，从不巴氏杀菌。关注我们，第一时间收到新口味、发酵笔记和不定期的开放日消息。每个周六都欢迎来坐坐。",
  "Information": "信息",
  "Tove Brewing": "Tove 酿造坊",
  "2450 Copenhagen SV": "2450 哥本哈根西南区",
  "Mail": "邮箱",
  "Navigation": "导航",
  "Shop": "商店",
  "Taproom": "品饮室",
  "Batches": "本季批次",
  "Home Fermenting Guide": "家庭发酵指南",
  "Journal": "手记",
  "Culture Club": "菌种俱乐部",
  "Account": "我的账户",
  "Contact": "联系我们",
  "Hygiene Inspection Report": "卫生检查报告",
  "Privacy Policy": "隐私政策",
  "Terms of Sale": "销售条款",
  "Returns and Withdrawal": "退货与撤销",
  "Live Culture Tea": "鲜活发酵茶",
};

type Lang = "en" | "zh";
type T = (s: string) => string;
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const navLinks = (t: T) => [
  ["S", t("Shop")],
  ["T", t("Taproom")],
  ["B", t("Batches")],
  ["H", t("Home Fermenting Guide")],
  ["J", t("Journal")],
  ["C", t("Culture Club")],
  ["A", t("Account")],
  ["C", t("Contact")],
];

const legalLinks = (t: T) => [t("Hygiene Inspection Report"), t("Privacy Policy"), t("Terms of Sale"), t("Returns and Withdrawal")];

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="absolute right-[10px] top-[20px] z-10 flex gap-[6px]">
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className="pill h-[32px] px-[14px] font-mono text-[14px] uppercase leading-none"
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
    <footer className="relative bg-cobalt px-[10px] pb-0 pt-[20px] text-white md:grid md:grid-cols-2 md:pb-[20px]">
      <LanguageSwitch />
      <p className="mt-[60px] max-w-[440px] pl-[10px] pr-[10px] text-[16px] leading-[20px] tracking-[0.2px] md:col-start-1 md:row-start-1 md:mt-0 md:max-w-[450px] md:pr-0">
        {t(INTRO)}
      </p>
      <div className="md:contents">
        <div className="pl-[10px] font-mono text-[14px] uppercase leading-[20px] tracking-[0.2px] md:col-start-2 md:row-span-2 md:row-start-1 md:flex md:pl-[15px]">
          <div className="mt-[30px] md:mt-0 md:w-[262px] md:shrink-0">
            <p>{t("Information")}</p>
            <p className="mt-[20px]">
              {t("Tove Brewing")}
              <br />
              Kølhusvej 12
              <br />
              {t("2450 Copenhagen SV")}
            </p>
            <p className="mt-[40px]">
              <span>{t("Mail")}</span>
              {"\u00a0 "}
              <a href={`mailto:${EMAIL}`} className="ul-hover">
                {EMAIL}
              </a>
            </p>
            <a href="#" className="pill mt-[30px] h-[40px] px-[20px] text-[14px] uppercase">
              Instagram
            </a>
          </div>
          <div className="mt-[30px] md:mt-0 md:flex-1">
            <p>{t("Navigation")}</p>
            <ul className="mt-[20px]">
              {navLinks(t).map(([letter, label], i) => (
                <li key={i}>
                  <a href="#" className="ul-hover">
                    [{letter}] <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <ul className="mt-[30px] w-[124px] text-[12px] leading-[16px] md:mt-[44px] md:shrink-0 md:text-right">
            {legalLinks(t).map((label) => (
              <li key={label}>
                <a href="#" className="ul-hover">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="pb-[20px] pl-[10px] pt-[30px] md:col-start-1 md:row-start-2 md:pb-0 md:pl-[14px] md:pt-[34px]">
          <a href="#" aria-label="Tove" className="wordmark">
            <span className="wordmark-word">Tove</span>
            <span className="wordmark-sub">{t("Live Culture Tea")}</span>
          </a>
        </div>
      </div>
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
      <style>{CSS}</style>
      <main className="bg-white font-sans">
        <div data-s2t-ignore aria-hidden="true" className="h-[10vh]" />
        <Footer />
        <div data-s2t-ignore aria-hidden="true" className="h-[10vh]" />
      </main>
    </LangContext.Provider>
  );
}
