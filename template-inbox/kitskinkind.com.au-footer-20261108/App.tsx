/* index.css
@import url("https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Courier+Prime:wght@400&family=Noto+Serif+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-mono: "Courier Prime", "Noto Serif SC", ui-monospace, monospace;
  --color-paper: #fbf8f4;
  --color-cream: #faf3e8;
  --color-red: #c20019;
  --color-ink: #000000;
}
html { background: #fbf8f4; color: #c20019; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
.dotted-rule { height: 2px; background: repeating-linear-gradient(90deg, #c20019 0 2px, transparent 2px 5px); }
.wordmark { display: block; font-family: "Alfa Slab One", Georgia, serif; font-weight: 400; font-size: calc((100vw - 32px) / 1.69); line-height: 0.854; margin-bottom: -0.074em; overflow-x: visible; overflow-y: clip; letter-spacing: 0; white-space: nowrap; margin-left: -0.018em; }
@media (min-width: 768px) { .wordmark { font-size: calc((100vw - 80px) / 1.69); } }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
*/
import { createContext, useContext, useEffect, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Lilt · Giant Slab Wordmark Footer": "Lilt · 巨型粗衬线字标页脚",
  "Language": "语言",
  "Get Lilt Notes below, say “hey” to": "在下方订阅 Lilt 来信，想打招呼就找",
  ", or": "，或者",
  "send a note": "给我们写封信",
  ".": "。",
  "Your email": "你的邮箱",
  "Subscribe": "订阅",
  "Please enter a valid email.": "请输入有效的邮箱地址。",
  "You're on the list — talk soon.": "订阅成功，我们很快会来信。",
  "Footer": "页脚",
  "More": "更多",
  "Help": "帮助中心",
  "Privacy Notice": "隐私声明",
  "Shipping & Returns": "配送与退换",
  "Terms of Use": "使用条款",
  "Terms of Use: Giveaways & Offers": "使用条款：赠品与优惠活动",
  "Lilt home": "Lilt 首页",
};

const TITLE = "Lilt · Giant Slab Wordmark Footer";
const LINK = "underline underline-offset-[3px] transition-colors duration-300 ease-[cubic-bezier(.55,0,.1,1)] hover:text-ink";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const links = (t: T) => [t("Help"), t("Privacy Notice"), t("Shipping & Returns"), t("Terms of Use"), t("Terms of Use: Giveaways & Offers")];

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

function DottedRule() {
  return <div aria-hidden="true" className="dotted-rule md:col-span-2" />;
}

function Subscribe() {
  const t = useT();
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) return setError(true);
    setError(false);
    setDone(true);
  };

  return (
    <div className="pt-8 md:pr-20">
      <p className="text-xl leading-7 lg:text-2xl lg:leading-8">
        {t("Get Lilt Notes below, say “hey” to")} <a href="#" className={LINK}>@liltskin</a>
        <span>{t(", or")}</span> <a href="#" className={LINK}>{t("send a note")}</a>
        <span>{t(".")}</span>
      </p>
      <form noValidate onSubmit={onSubmit} className="pb-6 pt-[35px]">
        {done ? (
          <p role="status" className="flex h-[47px] items-center text-xl leading-7 lg:text-2xl lg:leading-8">{t("You're on the list — talk soon.")}</p>
        ) : (
          <div className="relative w-full md:w-[430px]">
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(false); }}
              placeholder={t("Your email")}
              aria-label={t("Your email")}
              className="block w-full appearance-none rounded-full bg-transparent px-5 py-3 text-[15px] leading-5 md:leading-[22.5px] text-red shadow-sm ring-1 ring-inset ring-red outline-none placeholder:text-red focus:ring-2"
            />
            <button type="submit" aria-label={t("Subscribe")} className="absolute right-2 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center text-base text-red transition-colors duration-300 hover:text-ink">
              <ArrowRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        )}
        {error && !done && <p role="alert" className="mt-2 text-[13px] leading-5">{t("Please enter a valid email.")}</p>}
      </form>
    </div>
  );
}

function LinkColumn() {
  const t = useT();
  return (
    <nav aria-label={t("Footer")} className="my-6 text-xl leading-7 md:my-0 md:pt-8 lg:text-2xl lg:leading-8">
      <span className="mb-2 flex items-center gap-3">{t("More")} <ArrowRight size={22} strokeWidth={1.5} /></span>
      <ul className="flex flex-col gap-2 md:flex-row md:flex-wrap md:gap-x-6 md:gap-y-0">
        {links(t).map((label) => (
          <li key={label}><a href="#" className={LINK}>{label}</a></li>
        ))}
      </ul>
    </nav>
  );
}

function Wordmark() {
  const t = useT();
  return (
    <a href="#" aria-label={t("Lilt home")} className="block text-red md:col-span-2">
      <span aria-hidden="true" className="wordmark">lilt:</span>
    </a>
  );
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const btn = "rounded-full px-2 py-[3px] transition-colors duration-300 aria-pressed:bg-red aria-pressed:text-cream";
  return (
    <div role="group" aria-label={t("Language")} className="absolute right-4 top-[7px] flex rounded-full border border-red p-[2px] text-[12px] leading-4 tracking-normal md:right-10">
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
      <div className="min-h-screen bg-paper font-mono text-red">
        <div data-s2t-ignore aria-hidden="true" className="h-[10vh]" />
        <footer className="relative grid grid-cols-1 overflow-hidden bg-cream px-4 pb-4 pt-10 tracking-[0.077em] text-red md:grid-cols-2 md:gap-8 md:p-10">
          <DottedRule />
          <Subscribe />
          <LinkColumn />
          <Wordmark />
          <LanguageSwitch />
        </footer>
      </div>
    </LangContext.Provider>
  );
}
