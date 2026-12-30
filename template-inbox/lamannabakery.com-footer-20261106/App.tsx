/* index.css
@import url("https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Noto+Sans+SC:wght@400;700;900&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Archivo", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-sun: #ffc700;
  --color-blush: #fdbeba;
  --color-flame: #ff4100;
  --color-cream: #ffe3c3;
  --color-ink: #292a2c;
}
html { background: #ffc700; color: #ff4100; -webkit-font-smoothing: antialiased; -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
html, body { overflow-x: clip; }
body { margin: 0; padding-top: 10vh; background: #ffc700; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }

.display { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 400; font-variation-settings: "wdth" 125, "wght" 900; }
.wide { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 400; font-variation-settings: "wdth" 125, "wght" 400; }
html[lang="zh-CN"] .display { font-weight: 900; }

.extrude { color: #ffc700; -webkit-text-stroke: 0.015em #ff4100; text-shadow: 0.01em 0.01em 0 #ff4100, 0.02em 0.02em 0 #ff4100, 0.03em 0.03em 0 #ff4100, 0.04em 0.04em 0 #ff4100, 0.05em 0.05em 0 #ff4100, 0.06em 0.06em 0 #ff4100, 0.07em 0.07em 0 #ff4100, 0.08em 0.08em 0 #ff4100, 0.09em 0.09em 0 #ff4100, 0.1em 0.1em 0 #ff4100, 0.11em 0.11em 0 #ff4100, 0.12em 0.12em 0 #ff4100, 0.13em 0.13em 0 #ff4100, 0.14em 0.14em 0 #ff4100, 0.15em 0.15em 0 #ff4100, 0.16em 0.16em 0 #ff4100, 0.17em 0.17em 0 #ff4100, 0.18em 0.18em 0 #ff4100, 0.19em 0.19em 0 #ff4100, 0.2em 0.2em 0 #ff4100, 0.21em 0.21em 0 #ff4100, 0.22em 0.22em 0 #ff4100, 0.23em 0.23em 0 #ff4100, 0.24em 0.24em 0 #ff4100, 0.25em 0.25em 0 #ff4100, 0.26em 0.26em 0 #ff4100, 0.27em 0.27em 0 #ff4100, 0.28em 0.28em 0 #ff4100, 0.29em 0.29em 0 #ff4100, 0.3em 0.3em 0 #ff4100, 0.31em 0.31em 0 #ff4100, 0.32em 0.32em 0 #ff4100, 0.33em 0.33em 0 #ff4100, 0.34em 0.34em 0 #ff4100, 0.35em 0.35em 0 #ff4100, 0.36em 0.36em 0 #ff4100, 0.37em 0.37em 0 #ff4100, 0.38em 0.38em 0 #ff4100, 0.39em 0.39em 0 #ff4100, 0.4em 0.4em 0 #ff4100, 0.41em 0.41em 0 #ff4100, 0.42em 0.42em 0 #ff4100, 0.43em 0.43em 0 #ff4100, 0.44em 0.44em 0 #ff4100, 0.45em 0.45em 0 #ff4100; }

@layer components { .extrude-sm { color: #ffc700; text-shadow: calc(1em / 30) calc(1em / 30) 0 #ff4100, calc(2em / 30) calc(2em / 30) 0 #ff4100, calc(3em / 30) calc(3em / 30) 0 #ff4100, calc(4em / 30) calc(4em / 30) 0 #ff4100, calc(5em / 30) calc(5em / 30) 0 #ff4100, calc(6em / 30) calc(6em / 30) 0 #ff4100; } }
.strip-fit { --need: 29.4; --label: min(30px, calc((100vw - 24px) / var(--need))); --side: clamp(12px, calc((100vw - 30px * var(--need)) / 2), 43px); --strip: max(34px, calc(var(--label) * 5 / 3)); }
html[lang="zh-CN"] .strip-fit { --need: 19; }

.arc { position: absolute; z-index: 0; border-radius: 50%; background: #ffe3c3; pointer-events: none; }
.arc-tl { left: -566px; top: -616px; width: 832px; height: 832px; }
.arc-br { right: -1025px; bottom: -682px; width: 1280px; height: 1280px; }

.lang-btn { border-radius: 9999px; padding: 4px 12px; font-size: 13px; line-height: 1; color: #ff4100; background: transparent; transition: color .2s linear, background-color .2s linear; cursor: pointer; }
.lang-btn[aria-pressed="true"] { background: #ff4100; color: #ffc700; }
*/
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Shop merch": "周边小铺",
  "Order online": "在线下单",
  "1180 Ovenstone Ave,": "Ovenstone 大道 1180 号",
  "Port Haven, Ontario K0L 2B0": "安大略省 Port Haven",
  "Canada": "K0L 2B0 加拿大",
  "© 2026 by Panetto's Bakery.": "© 2026 Panetto's 烘焙坊",
  "Call Panetto's": "致电 Panetto's",
  "Panetto's home": "Panetto's 首页",
  "Social links": "社交账号",
  "Back to top": "回到顶部",
  "Language": "语言",
  "Panetto's · Extruded Phone Footer": "Panetto's · 立体电话页脚",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

const PHONE = { display: "310·555·0144", href: "tel:+13105550144" };
const ADDRESS = ["1180 Ovenstone Ave,", "Port Haven, Ontario K0L 2B0", "Canada"];

const SOCIALS: { label: string; icon: ReactNode }[] = [
  { label: "Instagram", icon: (<><rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="none" stroke="#ff4100" strokeWidth="2" /><circle cx="12" cy="12" r="4.5" fill="none" stroke="#ff4100" strokeWidth="2" /><circle cx="17.5" cy="6.5" r="1.3" fill="#ff4100" /></>) },
  { label: "Facebook", icon: <path d="M14 22v-8h3l.5-3.5H14V8.6c0-1 .3-1.7 1.8-1.7h1.8V3.8c-.3 0-1.4-.1-2.7-.1-2.7 0-4.4 1.6-4.4 4.6v2.2H7.5V14h3v8z" fill="#ff4100" /> },
  { label: "Pinterest", icon: (<><circle cx="12" cy="12" r="10" fill="none" stroke="#ff4100" strokeWidth="2" /><path d="M11 7.5c3-.6 5.3 1 5.3 3.6 0 2.6-1.7 4.4-3.8 4.4-1 0-1.7-.5-1.9-1.2L9.4 20" fill="none" stroke="#ff4100" strokeWidth="2" strokeLinecap="round" /></>) },
  { label: "X", icon: <path d="M4 4l16 16M20 4L4 20" stroke="#ff4100" strokeWidth="2.6" strokeLinecap="round" /> },
  { label: "YouTube", icon: (<><rect x="1" y="5" width="22" height="14" rx="4" fill="#ff4100" /><path d="M10 9l6 3-6 3z" fill="#fdbeba" /></>) },
  { label: "Tumblr", icon: <path d="M10 3v4H7.5v3H10v6.5c0 2.5 1.5 4 4.2 4h2.6v-3h-2c-1 0-1.6-.5-1.6-1.6V10h3.4V7h-3.4V3z" fill="#ff4100" /> },
];

const stripLink = "display extrude-sm flex-1 basis-0 uppercase whitespace-nowrap tracking-[-0.02em] transition-colors duration-200 ease-linear hover:text-ink";
const stripIcon = "h-[calc(28em/30)] w-[calc(28em/30)]";

function FaceIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={stripIcon}>
      <circle cx="12" cy="12" r="10" fill="#ffc700" stroke="#ff4100" strokeWidth="2" />
      <path d="M5 9h14v2.5a2.5 2.5 0 0 1-2.5 2.5h-1A2.5 2.5 0 0 1 13 11.5V11h-2v.5A2.5 2.5 0 0 1 8.5 14h-1A2.5 2.5 0 0 1 5 11.5z" fill="#ff4100" />
      <path d="M8.5 16.5c2 1.6 5 1.6 7 0" fill="none" stroke="#ff4100" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function SliceIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={stripIcon}>
      <path d="M3 4c6-2 12-2 18 0L12 22z" fill="#ffc700" stroke="#ff4100" strokeWidth="2" strokeLinejoin="round" />
      <path d="M3 4c6-2 12-2 18 0" fill="none" stroke="#ff4100" strokeWidth="3" />
      <circle cx="9" cy="8" r="1.6" fill="#ff4100" />
      <circle cx="14.5" cy="9.5" r="1.6" fill="#ff4100" />
      <circle cx="11.5" cy="14" r="1.4" fill="#ff4100" />
    </svg>
  );
}

function Logo() {
  return (
    <svg viewBox="0 0 269 284" aria-hidden="true" className="block h-auto w-full">
      <text x="134.5" y="46" textAnchor="middle" textLength="259" lengthAdjust="spacingAndGlyphs" fontFamily="Archivo, sans-serif" fontSize="50" fontWeight="900" style={{ fontVariationSettings: "'wdth' 125, 'wght' 900" }} fill="#ff4100">PANETTO'S</text>
      <rect x="5" y="53" width="259" height="5" fill="#ff4100" />
      <rect x="3" y="67" width="263" height="214" fill="#ffc700" stroke="#ff4100" strokeWidth="5" />
      <path d="M5.5 69.5H98V200l50 78.5H5.5z" fill="#ffe3c3" />
      <path d="M98 69.5V200l50 78.5" fill="none" stroke="#ff4100" strokeWidth="5" />
      <circle cx="186" cy="146" r="46" fill="#ff4100" />
      <circle cx="186" cy="146" r="24" fill="#ffc700" />
      <path d="M186 90V80M226 110l8-7M146 110l-8-7" stroke="#ff4100" strokeWidth="5" strokeLinecap="round" />
      <path d="M128 278.5l22-34 18 22 22-38 22 30 18-24 32 44z" fill="#ff4100" />
    </svg>
  );
}

function Strip() {
  const t = useT();
  return (
    <div className="relative z-[2] flex h-[var(--strip)] items-center border-y border-flame bg-sun text-[length:var(--label)]">
      <a href="#shop" className={`${stripLink} flex items-center justify-start gap-[0.4em] pl-[var(--side)]`}>
        {t("Shop merch")}
        <FaceIcon />
      </a>
      <a href="#footer" className={`${stripLink} flex items-center justify-center`}>Panetto's</a>
      <a href="#order" className={`${stripLink} flex items-center justify-end gap-[0.4em] pr-[var(--side)]`}>
        <SliceIcon />
        {t("Order online")}
      </a>
    </div>
  );
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="display absolute right-[var(--side)] top-[calc(var(--strip)*1.75-13.5px)] z-[3] flex gap-[2px] rounded-full border-2 border-flame bg-blush p-[2px]">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className="lang-btn">EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className="lang-btn">中文</button>
    </div>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer id="footer" className="strip-fit relative overflow-hidden bg-blush pb-[90px] text-flame md:pb-[130px]">
      <Strip />
      <span aria-hidden="true" data-s2t-ignore className="arc arc-tl hidden md:block" />
      <span aria-hidden="true" data-s2t-ignore className="arc arc-br hidden md:block" />
      <LanguageSwitch />

      <div className="relative z-[1] mx-auto flex max-w-[1230px] mt-[60px] flex-col items-center px-[20px] text-center md:mt-[80px]">
        <a href="#footer" aria-label={t("Panetto's home")} className="block w-[49vw] max-w-[269px]">
          <Logo />
        </a>

        <h2 className="display extrude mt-[40px] w-full whitespace-nowrap text-[min(9.17vw,132px)] leading-[0.833] tracking-[-0.003em]">
          <a href={PHONE.href} aria-label={t("Call Panetto's")} className="inline-block">
            {PHONE.display}
          </a>
        </h2>

        <h3 className="display mt-[60px] text-[24px] leading-[1.08] tracking-[-0.01em] text-flame md:mt-[114px] md:text-[clamp(24px,3.75vw,54px)] md:leading-[0.926]">
          {ADDRESS.map((line) => (
            <span key={line} className="block">{t(line)}</span>
          ))}
        </h3>

        <ul aria-label={t("Social links")} className="mt-[56px] flex items-center justify-center gap-[8px] md:mt-[88px] md:gap-[10px]">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a href="#" aria-label={s.label} className="block p-[10px] md:py-[20px]">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[30px] w-[30px] md:h-[24px] md:w-[24px]">{s.icon}</svg>
              </a>
            </li>
          ))}
        </ul>

        <p className="wide mt-[20px] text-[14px] leading-[31px] md:text-[21px]">{t("© 2026 by Panetto's Bakery.")}</p>
      </div>

      <a href="#footer" aria-label={t("Back to top")} className="absolute bottom-[28px] right-[20px] z-[2] text-flame md:bottom-[50px] md:right-[50px]">
        <svg viewBox="0 0 36 18" width="36" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M1 17 18 1l17 16" />
        </svg>
      </a>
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
    document.title = lang === "zh" ? ZH["Panetto's · Extruded Phone Footer"] : "Panetto's · Extruded Phone Footer";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <Footer />
    </LangContext.Provider>
  );
}
