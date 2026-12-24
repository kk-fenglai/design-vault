/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Permanent+Marker&family=Noto+Sans+SC:wght@400;500;700&display=swap");

@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-tag: "Permanent Marker", cursive;
  --color-page: #ffffff;
  --color-coral: #ff634b;
  --color-ink: #231f20;
  --color-paper: #ffffff;
}
html { background: #ffffff; color: #231f20; -webkit-font-smoothing: antialiased; -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }

.lockup { --u: min(1vw, 15.8px); position: absolute; right: -15px; bottom: calc(var(--u) * -1.6); width: calc(var(--u) * 77); height: calc(var(--u) * 29); pointer-events: none; color: #ffffff; }
.lockup-tag { position: absolute; left: calc(var(--u) * 0.5); top: calc(var(--u) * 5); font-family: "Permanent Marker", cursive; font-size: calc(var(--u) * 21.5); line-height: 0.8; letter-spacing: -0.01em; white-space: nowrap; transform: rotate(-6deg); transform-origin: 0 100%; }
.lockup-sub { position: absolute; left: calc(var(--u) * 13); bottom: 0; font-family: "Inter", sans-serif; font-weight: 500; font-size: calc(var(--u) * 8.2); line-height: 0.82; letter-spacing: -0.035em; white-space: nowrap; }
.drip { position: absolute; width: 0.044em; border-radius: 0 0 0.023em 0.023em; background: #ffffff; }
.drip::after { content: ""; position: absolute; left: 50%; bottom: -0.021em; width: 0.063em; height: 0.063em; border-radius: 50%; background: #ffffff; transform: translateX(-50%); }
@media (max-width: 767px) {
  .lockup { right: auto; bottom: auto; left: 50%; top: 50%; width: 112vw; height: 44vw; transform: translate(-50%, -50%) translate(2px, -34px) rotate(-90deg); }
  .lockup-tag { top: 10vw; font-size: 27vw; }
  .lockup-sub { left: 16vw; font-size: 11.6vw; }
}

.lang-btn { height: 30px; padding: 0 12px; font-size: 12px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: #231f20; background: #ff634b; transition: background-color .2s, color .2s; }
.lang-btn[aria-pressed="true"] { background: #231f20; color: #ffffff; }
.lang-btn[aria-pressed="false"]:hover { background: #ffffff; }
html[lang="zh-CN"] .lang-btn { letter-spacing: 0; }
*/
import { createContext, useContext, useEffect, useState } from "react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Shop Sweet Supreme": "选购 Sweet Supreme 系列",
  "Mixed Crate": "什锦糖盒",
  "Burnt Caramel": "焦香焦糖",
  "Yuzu Fizz": "柚子气泡",
  "Toasted Sesame": "烘烤芝麻",
  "Triple Cocoa Crunch": "三重可可脆",
  "Questions": "常见问题",
  "Find a Shop": "附近门店",
  "Privacy": "隐私政策",
  "Terms of sale": "销售条款",
  "Say hello": "联系我们",
  "Language": "语言",
  "Mondo · Graffiti Wordmark Footer": "Mondo · 涂鸦字标页脚"
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const PRODUCTS = ["Mixed Crate", "Burnt Caramel", "Yuzu Fizz", "Toasted Sesame", "Triple Cocoa Crunch"];
const HELP = ["Questions", "Find a Shop"];
const LEGAL = ["Privacy", "Terms of sale", "Say hello"];
const DRIPS = [
  { left: "0.112em", top: "0.66em", height: "0.214em" },
  { left: "0.726em", top: "0.66em", height: "0.121em" },
  { left: "1.256em", top: "0.68em", height: "0.251em" },
  { left: "2.186em", top: "0.66em", height: "0.14em" },
  { left: "2.698em", top: "0.67em", height: "0.195em" },
];

const LINK = "block text-[14px] uppercase leading-[16px] tracking-[0.8px] underline-offset-[3px] transition-all duration-300 hover:underline";
const BIG = "block text-[18px] font-medium uppercase leading-[20px] tracking-[0.8px] underline-offset-[3px] transition-all duration-300 hover:underline";
const ICON = "size-[24px] transition-transform duration-300 hover:scale-[1.07] md:size-[30px]";

function Social() {
  return (
    <ul className="mb-[45px] mt-auto flex gap-[30px] pt-[40px] md:mb-[76px] md:gap-[40px] md:pt-[70px]">
      <li>
        <a href="#" aria-label="Instagram" className="block">
          <svg className={ICON} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4}>
            <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
            <circle cx="12" cy="12" r="4.2" />
            <circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none" />
          </svg>
        </a>
      </li>
      <li>
        <a href="#" aria-label="TikTok" className="block">
          <svg className={ICON} viewBox="0 0 24 24" fill="currentColor">
            <path d="M13.2 2h3.1c.3 2.3 1.7 3.8 4 4.1v3.1c-1.5 0-2.8-.4-4-1.2v6.6a6.1 6.1 0 1 1-6.1-6.1c.3 0 .6 0 .9.1v3.2a3 3 0 1 0 2.1 2.8V2z" />
          </svg>
        </a>
      </li>
      <li>
        <a href="#" aria-label="YouTube" className="block">
          <svg className={ICON} viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.4 7.2a2.8 2.8 0 0 0-2-2C18.7 4.7 12 4.7 12 4.7s-6.7 0-8.4.5a2.8 2.8 0 0 0-2 2C1.2 8.9 1.2 12 1.2 12s0 3.1.4 4.8a2.8 2.8 0 0 0 2 2c1.7.5 8.4.5 8.4.5s6.7 0 8.4-.5a2.8 2.8 0 0 0 2-2c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM9.8 15.1V8.9l5.6 3.1-5.6 3.1z" />
          </svg>
        </a>
      </li>
    </ul>
  );
}

function LinkColumn() {
  const t = useT();
  return (
    <div className="flex w-1/2 flex-col md:w-[266px] md:shrink-0">
      <h2 className="mb-[20px] text-[18px] font-medium uppercase leading-none tracking-[0.8px]">{t("Shop Sweet Supreme")}</h2>
      <ul className="flex flex-col gap-[10px] md:gap-[11px]">
        {PRODUCTS.map((p) => (
          <li key={p}>
            <a href="#" className={LINK}>{t(p)}</a>
          </li>
        ))}
        {HELP.map((h) => (
          <li key={h} className="mt-[10px] md:mt-[9px]">
            <a href="#" className={BIG}>{t(h)}</a>
          </li>
        ))}
      </ul>
      <Social />
    </div>
  );
}

function Wordmark() {
  return (
    <div aria-hidden="true" className="relative w-1/2 md:h-[min(29vw,458px)] md:w-auto md:flex-1">
      <div className="lockup">
        <div className="lockup-tag">
          MONDO
          {DRIPS.map((d, i) => (
            <span key={i} className="drip" style={d} />
          ))}
        </div>
        <div className="lockup-sub">Sweet Supreme</div>
      </div>
    </div>
  );
}

function BottomBar() {
  const t = useT();
  return (
    <div className="bg-ink py-[17px] max-md:mt-[-9px]">
      <div className="px-[30px] text-[10px] leading-[17px] md:pl-[max(50px,calc((100%-1480px)/2+50px))] md:text-[12px] md:leading-[20px]">
        <p className="text-[12px] uppercase leading-[22px] tracking-[0.8px] text-paper md:text-[16px] md:leading-[27px]">
          <span className="mr-[8px] inline-block leading-[16px]">© 2026 Mondo</span>
          {LEGAL.map((l, i) => (
            <a key={l} href="#" className={`${i < LEGAL.length - 1 ? "mr-[8px] " : ""}inline-block border-l border-paper pl-[7px] leading-[16px] underline-offset-[3px] hover:underline`}>
              {t(l)}
            </a>
          ))}
        </p>
      </div>
    </div>
  );
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="absolute right-[14px] top-[14px] z-10 flex border-2 border-ink md:right-[30px] md:top-[24px]">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className="lang-btn">EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className="lang-btn">中文</button>
    </div>
  );
}

function Footer() {
  return (
    <footer className="relative overflow-x-clip bg-coral pt-[30px] text-ink md:pt-[80px]">
      <div className="pl-[30px] md:pl-[max(50px,calc((100%-1480px)/2+50px))]">
        <div className="flex max-w-[1540px] gap-[8px] md:gap-[16px]">
          <LinkColumn />
          <Wordmark />
        </div>
      </div>
      <BottomBar />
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
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="min-h-screen bg-page font-sans text-ink">
        <div data-s2t-ignore className="h-[10vh]" />
        <Footer />
      </div>
    </LangContext.Provider>
  );
}
