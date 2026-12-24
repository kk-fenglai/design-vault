/* index.css
@import url("https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400&family=Inter:wght@400&family=Geist+Mono:wght@400&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@400&display=swap");

@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Newsreader", "Noto Serif SC", Georgia, serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-paper: #fbfaf6;
  --color-tile: #f8f8f8;
  --color-ink: rgba(0, 0, 0, 0.85);
  --color-muted: rgba(0, 0, 0, 0.6);
  --color-chip: rgba(235, 235, 235, 0.7);
  --color-chip-hover: #ebebeb;
  --color-cta: #efefef;
  --color-cta-hover: #e6e4dd;
  --color-on: #f2fcb3;
  --color-off: #ffdc5c;
}
html, body { overflow-x: clip; }
html { background: var(--color-paper); color: var(--color-ink); -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-title { line-height: 1.3; }

@keyframes toggle-marquee { from { transform: translateX(0); } to { transform: translateX(-10%); } }
.toggle-track { display: flex; width: max-content; animation: toggle-marquee 90s linear infinite; }
.toggle-group { display: flex; flex-shrink: 0; gap: 20px; padding-right: 20px; }
.toggle-chip .state-off { display: none; }
.toggle-chip[aria-pressed="false"] .state-on { display: none; }
.toggle-chip[aria-pressed="false"] .state-off { display: inline-block; }
.toggle-chip .dot { background-color: var(--color-off); }
.toggle-chip[aria-pressed="true"] .dot { background-color: var(--color-on); }
@media (prefers-reduced-motion: reduce) { .toggle-track { animation: none; } }
*/

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowRight, Shield } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Language": "语言",
  "Yours by default, with you at the wheel": "数据默认归你，方向盘握在你手里",
  "Yours by default": "数据默认归你",
  "with you at the wheel": "方向盘握在你手里",
  "Remember tabs": "记住标签页",
  "Strip trackers": "拦截追踪器",
  "Send crash reports": "发送崩溃报告",
  "Hide my IP": "隐藏 IP",
  "Learn from my notes": "从笔记中学习",
  "On": "开",
  "Off": "关",
  "You decide what Hushwell remembers between sessions and which apps it can talk to. Your browsing is never sold or turned into ad profiles, and synced tabs stay end-to-end encrypted.": "Hushwell 在会话间记住什么、能连哪些应用，都由你决定。浏览记录从不出售，也不会变成广告画像；同步的标签页全程端到端加密。",
  "Hushwell for Teams layers on the controls admins ask for, like SSO and audit logs, so every seat stays locked down.": "Hushwell 团队版补上管理员需要的控制项，比如 SSO 和审计日志，让每个席位都守得住。",
  "Read how Hushwell handles data": "了解 Hushwell 如何处理数据",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function LangProvider({ children }: { children: ReactNode }) {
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
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

// Settings shown in the marquee, with their starting state
const settings = (t: T) => [
  { key: "tabs", label: t("Remember tabs"), on: true },
  { key: "trackers", label: t("Strip trackers"), on: true },
  { key: "crash", label: t("Send crash reports"), on: false },
  { key: "ip", label: t("Hide my IP"), on: true },
  { key: "notes", label: t("Learn from my notes"), on: false },
];

const GROUPS = 10; // the track moves -10% per loop = exactly one group

const reveal = (delay: number) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.4, ease: "easeOut" as const, delay },
});

const titleClass =
  "t-title font-display text-[34px] leading-[40px] font-normal tracking-[-0.04em] text-ink lg:text-[52px] lg:leading-[58px]";

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div
      role="group"
      aria-label={t("Language")}
      data-s2t-ignore
      className="absolute right-3 top-3 z-10 flex items-center gap-0.5 rounded-full border border-muted p-0.5 lg:right-4 lg:top-4"
    >
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-6 rounded-full px-2.5 text-[12px] leading-6 transition-colors duration-200 ${
            lang === l ? "bg-ink text-paper" : "bg-transparent text-muted hover:text-ink"
          }`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function ToggleMarquee() {
  const t = useT();
  const list = settings(t);
  const [state, setState] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(settings((s) => s).map((s) => [s.key, s.on])),
  );
  const flip = (key: string) => setState((s) => ({ ...s, [key]: !s[key] }));

  return (
    <motion.div {...reveal(0.08)} className="my-5 w-full overflow-hidden">
      <div className="toggle-track">
        {Array.from({ length: GROUPS }, (_, g) => (
          <div key={g} className="toggle-group" aria-hidden={g > 0 ? true : undefined}>
            {list.map((s) => (
              <button
                key={s.key}
                type="button"
                aria-pressed={state[s.key]}
                tabIndex={g > 0 ? -1 : undefined}
                onClick={() => flip(s.key)}
                className="toggle-chip flex h-[35px] shrink-0 items-center gap-[14px] rounded-[20px] bg-chip px-4 font-mono text-[15px] leading-[35px] text-ink transition-colors duration-200 hover:bg-chip-hover"
              >
                <span className="dot size-3 rounded-[50%] transition-colors duration-200" />
                <span>{s.label}</span>
                <span className="rounded-[5px] bg-white px-2 text-[15px] leading-5">
                  <span className="state-on">{t("On")}</span>
                  <span className="state-off">{t("Off")}</span>
                </span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function DottedOutline() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
      <rect
        x="0.5"
        y="0.5"
        width="calc(100% - 1px)"
        height="calc(100% - 1px)"
        rx="12"
        ry="12"
        fill="none"
        stroke="rgba(0,0,0,0.6)"
        strokeWidth="1"
        strokeDasharray="1 6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Privacy() {
  const t = useT();
  return (
    <section className="relative mx-auto flex w-full max-w-[1180px] flex-col items-center py-[70px] text-center">
      <DottedOutline />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 z-[2] flex h-11 w-[78px] -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-tile"
      >
        <Shield size={30} strokeWidth={1.25} className="text-ink" />
      </div>
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 z-[2] flex h-7 w-[76px] -translate-x-1/2 translate-y-1/2 items-start justify-center bg-tile"
      >
        <svg width="34" height="18" viewBox="0 0 34 18" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" className="text-ink">
          <path d="M1.5 17.5 A15.5 15.5 0 0 1 32.5 17.5" />
        </svg>
      </div>
      <LanguageSwitch />
      <h2 className="sr-only font-display text-[48px] font-normal">{t("Yours by default, with you at the wheel")}</h2>

      <div className="flex w-full flex-col items-center">
        <motion.p {...reveal(0)} aria-hidden="true" className={titleClass}>
          {t("Yours by default")}
        </motion.p>
        <ToggleMarquee />
        <motion.p {...reveal(0.16)} aria-hidden="true" className={titleClass}>
          {t("with you at the wheel")}
        </motion.p>
        <motion.div
          {...reveal(0.24)}
          className="mt-10 flex max-w-[675px] flex-col gap-2 px-4 text-[16px] leading-6 text-muted lg:px-0 lg:text-[22px] lg:leading-[30px]"
        >
          <p>
            {t(
              "You decide what Hushwell remembers between sessions and which apps it can talk to. Your browsing is never sold or turned into ad profiles, and synced tabs stay end-to-end encrypted.",
            )}
          </p>
          <p>
            {t("Hushwell for Teams layers on the controls admins ask for, like SSO and audit logs, so every seat stays locked down.")}
          </p>
        </motion.div>
        <motion.a
          {...reveal(0.32)}
          href="#"
          className="group mt-10 flex h-[35px] items-center justify-center gap-3 rounded-[20px] bg-cta px-6 text-[16px] leading-[35px] text-ink transition-colors duration-300 hover:bg-cta-hover"
        >
          {t("Read how Hushwell handles data")}
          <ArrowRight size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-1" />
        </motion.a>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <LangProvider>
      <div aria-hidden="true" data-s2t-ignore className="fixed inset-0 -z-10 bg-paper" />
      <main className="relative min-h-screen px-[10px] py-[10vh] font-sans text-ink lg:px-[130px]">
        <Privacy />
      </main>
    </LangProvider>
  );
}
