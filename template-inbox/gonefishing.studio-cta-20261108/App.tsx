/* index.css
@import url("https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500&family=Noto+Sans+SC:wght@400;500&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Instrument Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ink: #000000;
  --color-cream: #fef7ee;
  --color-clay: #d97757;
}
html { background: #fef7ee; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
.cta-pill { font-size: 10.25vw; line-height: 1.3; letter-spacing: -0.01em; }
@media (min-width: 768px) { .cta-pill { font-size: 80px; } }
html[lang="zh-CN"] .cta-head span { display: block; }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
*/
import { createContext, useContext, useEffect, useState } from "react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Slackwater · Giant Pill Contact CTA": "Slackwater · 巨型胶囊联系 CTA",
  "Language": "语言",
  "Have an idea worth building?": "有个值得做的想法？",
  "Tell us about it over coffee.": "来杯咖啡，说给我们听。",
  "Start a chat": "聊聊看",
};

const TITLE = "Slackwater · Giant Pill Contact CTA";
const EMAIL = "hello@slackwater.studio";
const LINK = "underline decoration-[0.09em] underline-offset-2 hover:no-underline";
const socials = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
];

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const btn = "uppercase opacity-40 transition-opacity duration-200 ease-out hover:opacity-100 aria-pressed:opacity-100";
  return (
    <div role="group" aria-label={t("Language")} className="absolute right-3 top-3 flex items-center gap-1 text-[12px] font-medium uppercase leading-[1.3] md:top-4">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className={btn}>EN</button>
      <span className="opacity-40">/</span>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className={btn}>中文</button>
    </div>
  );
}

function ContactCta() {
  const t = useT();
  return (
    <footer className="relative bg-ink px-3 pb-6 pt-8 text-cream md:pb-8 md:pt-12">
      <LanguageSwitch />
      <p className="cta-head text-[32px] font-normal leading-[1.3] tracking-[-0.01em] md:text-[48px]">
        <span className="md:block">{t("Have an idea worth building?")}</span>{" "}
        <span className="md:block">{t("Tell us about it over coffee.")}</span>
      </p>
      <a
        href={`mailto:${EMAIL}`}
        className="cta-pill mt-6 flex h-[120px] w-full items-center justify-center rounded-full bg-cream font-normal uppercase text-ink transition-[color,background-color,transform] duration-[350ms] ease-[cubic-bezier(0.165,0.84,0.44,1)] hover:scale-[1.01] hover:bg-clay md:h-[224px]"
      >
        {t("Start a chat")}
      </a>
      <div className="mt-6 flex flex-col gap-3 pt-2 text-[12px] font-medium uppercase leading-[1.3] tracking-[-0.01em] md:flex-row md:items-start md:justify-between md:text-[14px]">
        <a href={`mailto:${EMAIL}`} className={`block ${LINK}`}>{EMAIL}</a>
        <ul className="flex gap-6">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} className={LINK}>{s.label}</a>
            </li>
          ))}
        </ul>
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
      <div className="flex min-h-screen flex-col justify-center bg-cream font-sans text-ink">
        <div data-s2t-ignore aria-hidden="true" className="h-[10vh] shrink-0" />
        <ContactCta />
        <div data-s2t-ignore aria-hidden="true" className="h-[10vh] shrink-0" />
      </div>
    </LangContext.Provider>
  );
}
