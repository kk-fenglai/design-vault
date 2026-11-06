/* index.css
@import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400&family=Noto+Sans+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Manrope", "Noto Sans SC", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --color-signal: #e32118;
  --color-ink: #000000;
  --color-paper: #ffffff;
  --color-mist: #ececec;
}
html { background: #ffffff; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }

.stripe-field { position: relative; isolation: isolate; overflow: hidden; }
.stripe-field::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: repeating-linear-gradient(135deg, #e32118 0 100px, #ffffff 100px 175px);
}
.field-input { box-shadow: inset 1px 2px 30px rgba(0, 0, 0, 0.13); }
.field-input::placeholder { color: #767676; opacity: 1; }
.pill-shadow { box-shadow: 8px 10px 37px rgba(0, 0, 0, 0.2); }
.pill-shadow:not(:disabled):hover { box-shadow: 8px 10px 37px rgba(227, 33, 24, 0.43); }
*/

import { createContext, useContext, useEffect, useRef, useState, type FormEvent } from "react";
import { Check } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "The Hemline Hall letter": "Hemline Hall 通讯",
  "Get new exhibitions first: join the Hemline Hall letter.": "新展开幕抢先知道：订阅 Hemline\u00a0Hall 通讯。",
  "Please enter a valid email address.": "请输入有效的邮箱地址。",
  "Thanks, you're on the list. See you at the next opening.": "订阅成功，下次开幕见。",
  "Add your email here": "在这里填写邮箱",
  "Email address": "邮箱地址",
  "Sign up": "订阅",
  "Subscribed": "已订阅",
  "Language": "语言",
  "Hemline Hall · Striped Newsletter Strip": "Hemline Hall · 红白斜纹订阅条",
};

const COPY = {
  title: "The Hemline Hall letter",
  idle: "Get new exhibitions first: join the Hemline Hall letter.",
  error: "Please enter a valid email address.",
  success: "Thanks, you're on the list. See you at the next opening.",
  placeholder: "Add your email here",
  label: "Email address",
  button: "Sign up",
  done: "Subscribed",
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
  const cls = (active: boolean) =>
    `h-[40px] px-[12px] text-[18px] font-normal text-ink transition-opacity duration-200 ${active ? "underline underline-offset-4" : "opacity-40 hover:opacity-100"}`;
  return (
    <div
      role="group"
      aria-label={t("Language")}
      className="pill-shadow absolute right-[15px] top-[15px] z-10 flex rounded-[100px] bg-paper px-[6px] md:right-[55px] md:top-[40px]"
    >
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className={cls(lang === "en")}>EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className={cls(lang === "zh")}>中文</button>
    </div>
  );
}

function NewsletterStrip() {
  const t = useT();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  const inputRef = useRef<HTMLInputElement>(null);
  const done = state === "done";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (done) return;
    const v = email.trim();
    if (!EMAIL.test(v)) {
      setState("error");
      inputRef.current?.focus();
      return;
    }
    setEmail(v);
    setState("done");
  };

  const message = state === "error" ? COPY.error : done ? COPY.success : COPY.idle;

  return (
    <aside aria-labelledby="letter-title" className="stripe-field w-full py-[100px] md:py-[175px]">
      <h2 id="letter-title" className="sr-only text-[34.5px] font-normal md:text-[37.5px]">{t(COPY.title)}</h2>
      <div className="px-[15px] md:px-[55px]">
        <form noValidate onSubmit={submit} className="mx-auto w-full max-w-[660px]">
          <p aria-live="polite" className="text-center text-[23px] font-normal leading-[32px] text-ink md:text-left md:text-[25px] md:leading-[33px]">
            {t(message)}
          </p>
          <div className="mt-[25px] flex flex-col md:flex-row">
            <input
              ref={inputRef}
              type="email"
              name="email"
              value={email}
              readOnly={done}
              aria-invalid={state === "error" || undefined}
              aria-label={t(COPY.label)}
              placeholder={t(COPY.placeholder)}
              onChange={(e) => {
                setEmail(e.target.value);
                if (state === "error") setState("idle");
              }}
              className={`field-input block h-[60px] w-full rounded-none border-2 bg-paper p-[15px] text-[23px] leading-[1.15] text-ink focus:outline-none md:h-[63px] md:flex-1 md:text-[25px] ${state === "error" ? "border-ink" : "border-mist"}`}
            />
            <button
              type="submit"
              disabled={done}
              className="pill-shadow mt-[15px] h-[62px] w-full flex-shrink-0 rounded-[100px] bg-paper px-[15px] pb-[7px] pt-[5px] text-[23px] font-normal text-ink transition-all duration-200 ease-out md:ml-[20px] md:mt-0 md:h-[63px] md:w-auto md:text-[25px]"
            >
              {done ? (
                <>
                  <Check size={22} strokeWidth={1.75} className="-mt-1 mr-2 inline-block" />
                  {t(COPY.done)}
                </>
              ) : (
                t(COPY.button)
              )}
            </button>
          </div>
        </form>
      </div>
      <LanguageSwitch />
    </aside>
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
      <main className="flex min-h-screen flex-col justify-center bg-paper py-[10vh] font-sans text-ink">
        <NewsletterStrip />
      </main>
    </LangContext.Provider>
  );
}
