/* index.css
@import url("https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wdth,wght@112,400&family=Fraunces:opsz,wght@9..144,400&family=Noto+Sans+SC:wght@400;900&family=Noto+Serif+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Archivo", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Fraunces", "Noto Serif SC", Georgia, serif;
  --font-display: "Anton", "Noto Sans SC", Impact, sans-serif;
  --color-page: #efeee8;
  --color-blush: #fde7fe;
  --color-lilac: #d2c9f7;
  --color-cream: #fffaf0;
  --color-plum: #4f384f;
  --color-ink: #281926;
  --color-rose: #fd665c;
}
html { background: #efeee8; color: #4f384f; -webkit-font-smoothing: antialiased; font-stretch: 112%; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .headline-serif { line-height: 1.3; }
.fine-gap { margin-left: 0.25em; }
html[lang="zh-CN"] .fine-gap { margin-left: 0; }

.giant-word {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: calc((100vw - 32px) * 0.30);
  line-height: 1;
  white-space: nowrap;
  color: #4f384f;
  transform: translateY(calc((100vw - 32px) * 0.03)) scaleY(1.85);
  transform-origin: center;
  user-select: none;
}
@media (min-width: 640px) {
  .giant-word { font-size: min(157px, calc((100vw - 32px) * 0.15)); transform: scaleY(2.1); }
}
html[lang="zh-CN"] .giant-word { font-weight: 900; font-size: calc((100vw - 32px) * 0.34); transform: translateY(calc((100vw - 32px) * 0.03)) scaleY(1.6); }
@media (min-width: 640px) {
  html[lang="zh-CN"] .giant-word { font-size: min(190px, calc((100vw - 32px) * 0.181)); transform: scaleY(1.7); }
}
*/

import { createContext, useContext, useEffect, useRef, useState, type FormEvent } from "react";
import { Check } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "The Mapleyard Post": "Mapleyard 校园通讯",
  "Fresh classroom news, monthly.": "每月一封校园新鲜事。",
  "Your email address": "你的邮箱地址",
  "Email address": "邮箱地址",
  "Count me in": "算我一个",
  "Subscribed": "已订阅",
  "We never send junk mail. See our": "我们从不发垃圾邮件，详见",
  "Privacy Policy": "隐私政策",
  "for details.": "。",
  "Please enter a valid email address.": "请输入有效的邮箱地址。",
  "You're on the list. Look out for our next letter.": "订阅成功，下一期通讯会准时送到。",
  "Sign Up": "订阅",
  "Language": "语言",
  "Mapleyard · Giant Sign Up Newsletter Block": "Mapleyard · 巨型字订阅表单",
};

const COPY = {
  kicker: "The Mapleyard Post",
  headline: "Fresh classroom news, monthly.",
  placeholder: "Your email address",
  button: "Count me in",
  done: "Subscribed",
  fineBefore: "We never send junk mail. See our",
  fineLink: "Privacy Policy",
  fineAfter: "for details.",
  error: "Please enter a valid email address.",
  success: "You're on the list. Look out for our next letter.",
  giant: "Sign Up",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const btn = (active: boolean) => `h-8 px-3 text-[13px] transition-colors duration-300 ${active ? "bg-plum text-blush" : "text-ink hover:text-plum"}`;
  return (
    <div role="group" aria-label={t("Language")} className="absolute right-3 top-3 z-10 flex overflow-hidden rounded-full bg-blush">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className={btn(lang === "en")}>EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className={btn(lang === "zh")}>中文</button>
    </div>
  );
}

function GiantPanel() {
  const t = useT();
  return (
    <div className="w-full bg-lilac sm:w-1/2">
      <div className="relative aspect-[4/3] sm:aspect-square">
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden p-6">
          <span className="giant-word" aria-hidden="true">{t(COPY.giant)}</span>
        </div>
      </div>
    </div>
  );
}

function FormPanel() {
  const t = useT();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  const inputRef = useRef<HTMLInputElement>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (state === "done") return;
    if (!EMAIL.test(email.trim())) {
      setState("error");
      inputRef.current?.focus();
      return;
    }
    setEmail(email.trim());
    setState("done");
  };

  const done = state === "done";
  const small = "my-1 text-[9.75px] leading-[1.3] md:text-[11.7px]";

  return (
    <div className="flex w-full flex-col bg-blush p-4 sm:w-1/2 sm:p-6 md:p-10">
      <div className="flex-grow">
        <h2 id="signup-title" className="text-[24px] font-normal leading-[1.3] tracking-[-0.03em] text-plum md:text-[40px]">
          {t(COPY.kicker)}
          <span className="headline-serif block font-serif text-[26px] leading-[1.1] tracking-normal md:text-[43px]">{t(COPY.headline)}</span>
        </h2>
      </div>
      <div className="mt-12 flex-shrink-0 md:mt-6">
        <form noValidate onSubmit={submit} className="overflow-hidden rounded-[3px] md:flex md:flex-row">
          <input
            ref={inputRef}
            type="email"
            name="email"
            value={email}
            readOnly={done}
            onChange={(e) => {
              setEmail(e.target.value);
              if (state === "error") setState("idle");
            }}
            placeholder={t(COPY.placeholder)}
            aria-label={t("Email address")}
            aria-invalid={state === "error"}
            className={`block h-[57px] w-full flex-1 border-0 bg-cream p-4 text-center text-[16px] text-ink placeholder:text-ink/60 focus:outline-none md:h-[78px] md:p-5 md:text-left md:text-[19.5px] ${state === "error" ? "outline outline-2 -outline-offset-2 outline-plum" : ""}`}
          />
          <button
            type="submit"
            disabled={done}
            className={`block h-[57px] w-full flex-shrink-0 px-4 text-[16px] font-normal transition-colors duration-300 md:h-[78px] md:w-auto md:px-5 md:text-[19.5px] ${done ? "bg-plum text-lilac" : "bg-lilac text-ink hover:bg-plum hover:text-lilac"}`}
          >
            {done ? (
              <>
                <Check size={18} className="-mt-1 mr-2 inline-block" />
                {t(COPY.done)}
              </>
            ) : (
              t(COPY.button)
            )}
          </button>
        </form>
        {state === "error" && <p role="alert" className={`${small} text-ink`}>{t(COPY.error)}</p>}
        {done ? (
          <p role="status" className={`${small} text-plum`}>{t(COPY.success)}</p>
        ) : (
          <p className={`${small} tracking-[-0.02em] text-plum`}>
            {t(COPY.fineBefore)}
            <a href="#privacy" className="fine-gap text-ink transition-colors duration-300 hover:text-rose">{t(COPY.fineLink)}</a>
            <span className="fine-gap">{t(COPY.fineAfter)}</span>
          </p>
        )}
      </div>
    </div>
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
      <main className="flex min-h-screen flex-col justify-center bg-page py-[10vh] font-sans text-plum">
        <div className="relative mx-auto overflow-hidden rounded-[3px]" style={{ width: "min(1050px, calc(100% - 32px))" }}>
          <section aria-labelledby="signup-title" className="flex flex-row-reverse flex-wrap">
            <GiantPanel />
            <FormPanel />
          </section>
          <LanguageSwitch />
        </div>
      </main>
    </LangContext.Provider>
  );
}
