/* index.css
@import url("https://fonts.googleapis.com/css2?family=Arimo:wght@400&family=Noto+Sans+SC:wght@400&display=swap");

@import "tailwindcss";
@theme inline {
  --font-sans: "Arimo", "Noto Sans SC", Helvetica, Arial, sans-serif;
  --color-page: #c8cbcd;
  --color-sun: #ffd931;
  --color-ink: #231f20;
  --color-jet: #000000;
  --color-bar: #c8cbcd;
}
html { background: #c8cbcd; color: #231f20; -webkit-font-smoothing: antialiased; -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
.thin { font-weight: 100; }

.scallop {
  --h: 210px; --bw: 96px; --bh: 96px; --e: 62px; --k: 0px;
  --rx: 52%; --ry: 50%; --irx: 50.4%; --iry: 48.4%;
  position: relative; height: var(--h); padding: 0 34px; box-sizing: border-box;
  background: #231f20;
}
.scallop, .scallop::before {
  -webkit-mask:
    radial-gradient(ellipse var(--rx) var(--ry) at 50% 50%, #000 calc(100% - 1px), #0000 100%) left top / var(--bw) var(--bh) round no-repeat content-box,
    radial-gradient(ellipse var(--rx) var(--ry) at 50% 50%, #000 calc(100% - 1px), #0000 100%) left bottom / var(--bw) var(--bh) round no-repeat content-box,
    radial-gradient(ellipse calc(var(--e) - var(--k)) calc(var(--h) / 2 - var(--k)) at var(--e) 50%, #000 calc(100% - 1px), #0000 100%) left center / calc(var(--e) * 2) 100% no-repeat border-box,
    radial-gradient(ellipse calc(var(--e) - var(--k)) calc(var(--h) / 2 - var(--k)) at var(--e) 50%, #000 calc(100% - 1px), #0000 100%) right center / calc(var(--e) * 2) 100% no-repeat border-box,
    linear-gradient(#000 0 0) center / calc(100% - var(--e) * 2) calc(100% - var(--bh)) no-repeat border-box;
  mask:
    radial-gradient(ellipse var(--rx) var(--ry) at 50% 50%, #000 calc(100% - 1px), #0000 100%) left top / var(--bw) var(--bh) round no-repeat content-box,
    radial-gradient(ellipse var(--rx) var(--ry) at 50% 50%, #000 calc(100% - 1px), #0000 100%) left bottom / var(--bw) var(--bh) round no-repeat content-box,
    radial-gradient(ellipse calc(var(--e) - var(--k)) calc(var(--h) / 2 - var(--k)) at var(--e) 50%, #000 calc(100% - 1px), #0000 100%) left center / calc(var(--e) * 2) 100% no-repeat border-box,
    radial-gradient(ellipse calc(var(--e) - var(--k)) calc(var(--h) / 2 - var(--k)) at var(--e) 50%, #000 calc(100% - 1px), #0000 100%) right center / calc(var(--e) * 2) 100% no-repeat border-box,
    linear-gradient(#000 0 0) center / calc(100% - var(--e) * 2) calc(100% - var(--bh)) no-repeat border-box;
}
.scallop::before { content: ""; position: absolute; inset: 0; padding: inherit; box-sizing: border-box; background: #c8cbcd; --k: 1.5px; --rx: var(--irx); --ry: var(--iry); }
@media (max-width: 767px) {
  .scallop { --h: 104px; --bw: 42px; --bh: 44px; --e: 30px; --irx: 48.4%; --iry: 46.6%; padding: 0 16px; }
}
.scallop-input::placeholder { color: #231f20; opacity: 1; }

.lang-group { display: inline-flex; border: 1px solid #231f20; border-radius: 25px; overflow: hidden; }
.lang-btn { height: 28px; padding: 0 12px; font-size: 12px; letter-spacing: 1px; color: #231f20; background: transparent; transition: background-color .15s, color .15s; cursor: pointer; }
.lang-btn[aria-pressed="true"], .lang-btn:hover { background: #231f20; color: #ffd931; }
html[lang="zh-CN"] .lang-btn { letter-spacing: 0; }
@media (min-width: 768px) {
  footer .lang-group { right: max(70px, calc((100% - 1440px) / 2 + 70px)); }
  .footer-inner { max-width: 1440px; margin-inline: auto; }
}
*/
import { createContext, useContext, useEffect, useRef, useState, type FormEvent } from "react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Email for the odd puzzle post": "留个邮箱，偶尔收到拼图来信",
  "Email address": "邮箱地址",
  "Subscribe": "订阅",
  "Subscribed": "已订阅",
  "Please enter a valid email address.": "请填写有效的邮箱地址。",
  "Subscribed — the next puzzle post is on its way.": "已订阅，下一封拼图来信在路上。",
  "Footer": "页脚导航",
  "About": "关于我们",
  "Journal": "拼图日志",
  "Help": "常见问题",
  "Find a Shop": "线下门店",
  "Say Hello": "联系我们",
  "Delivery & Returns": "配送与退换",
  "Trade": "批发合作",
  "Happy with your puzzle? Tell your friends.": "拼得开心？告诉你的朋友。",
  "Not happy? Tell us at": "不太满意？写信告诉我们",
  "Privacy": "隐私政策",
  "Terms": "使用条款",
  "Language": "语言",
  "© 2026 Jigwell Puzzle Co.": "© 2026 Jigwell 拼图公司"
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const LINKS = ["About", "Journal", "Help", "Find a Shop", "Say Hello", "Delivery & Returns", "Trade"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INPUT =
  "scallop-input relative z-[1] min-w-0 flex-1 bg-transparent pl-[14px] text-[15px] tracking-[1px] text-ink outline-none md:pl-4 md:text-[18px]";
const LINK =
  "thin flex h-[46px] items-center justify-center border-b border-ink text-[18px] tracking-[0.2px] text-jet md:h-auto md:border-0 md:text-[16px] md:leading-[24px] md:tracking-[1px]";

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="lang-group absolute right-5 top-[12px] z-10">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className="lang-btn">
        EN
      </button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className="lang-btn">
        中文
      </button>
    </div>
  );
}

function Subscribe() {
  const t = useT();
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (done) return;
    if (!EMAIL_RE.test(value.trim())) {
      setError(true);
      inputRef.current?.focus();
      return;
    }
    setError(false);
    setDone(true);
  };

  return (
    <>
      <form noValidate onSubmit={onSubmit} className="scallop order-1 flex items-center md:order-none">
        {done ? (
          <p aria-live="polite" className={`${INPUT} m-0`}>
            {t("Subscribed — the next puzzle post is on its way.")}
          </p>
        ) : (
          <input
            ref={inputRef}
            type="email"
            aria-label={t("Email address")}
            placeholder={t("Email for the odd puzzle post")}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError(false);
            }}
            className={INPUT}
          />
        )}
        <button
          type="submit"
          disabled={done}
          aria-label={t(done ? "Subscribed" : "Subscribe")}
          className="relative z-[1] mr-[2px] flex h-[46px] w-[56px] shrink-0 cursor-pointer items-center justify-center disabled:cursor-default md:mr-4 md:w-[88px]"
        >
          {done ? (
            <svg viewBox="0 0 46 46" fill="none" stroke="#231f20" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-[46px] w-[46px]">
              <path d="M8 24l10 10L38 12" />
            </svg>
          ) : (
            <svg className="w-full" height={46} viewBox="0 0 88 46" fill="none" stroke="#231f20" strokeWidth={1.5} strokeLinecap="round">
              <path d="M2 23H85" />
              <path d="M85 23C77 21 72 15 70 6" />
              <path d="M85 23C77 25 72 31 70 40" />
            </svg>
          )}
        </button>
      </form>
      {error && (
        <p role="alert" className="order-1 mt-3 text-center text-[13px] tracking-[0.9px] text-ink md:order-none md:pl-[50px] md:text-left">
          {t("Please enter a valid email address.")}
        </p>
      )}
    </>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="relative bg-sun pb-[10px] pt-[50px] md:pb-[50px]">
      <LangSwitch />
      <div className="footer-inner flex flex-col px-5 md:block md:px-[70px] md:[display:flow-root]">
        <Subscribe />
        <nav
          aria-label={t("Footer")}
          className="order-3 -mx-5 mt-[32px] grid grid-cols-4 border-t border-ink md:order-none md:mx-0 md:mt-[57px] md:flex md:justify-between md:border-0 md:pr-[30px]"
        >
          {LINKS.map((label, i) => (
            <a
              key={label}
              href="#"
              className={`${LINK} ${i === 6 ? "col-span-4" : "col-span-2"} ${i % 2 === 1 ? "border-l md:border-l-0" : ""}`}
            >
              {t(label)}
            </a>
          ))}
        </nav>
        <p className="thin order-2 mt-[60px] text-center text-[11px] leading-[18px] tracking-[0.9px] text-ink md:order-none md:float-left md:mt-[54px] md:text-left md:text-[13px] md:leading-[21px]">
          {t("Happy with your puzzle? Tell your friends.")}
          <br />
          {t("Not happy? Tell us at")}{" "}
          <a href="mailto:hello@jigwell.example" className="uppercase">
            hello@jigwell.example
          </a>
        </p>
        <p className="thin order-4 mb-[16px] mt-[38px] flex justify-center gap-[14px] text-[11px] leading-[18px] tracking-[0.9px] text-ink md:order-none md:float-right md:mb-0 md:mt-[56px] md:pr-[30px] md:text-[13px]">
          <a href="#">{t("Privacy")}</a>
          <a href="#">{t("Terms")}</a>
          <span>{t("© 2026 Jigwell Puzzle Co.")}</span>
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="relative min-h-screen bg-page pt-[10vh] font-sans text-ink">
        <Footer />
      </main>
    </LangContext.Provider>
  );
}
