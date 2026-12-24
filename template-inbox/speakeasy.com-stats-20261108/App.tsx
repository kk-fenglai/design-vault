/* index.css
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,500;1,300&family=Inter:wght@300;600&family=IBM+Plex+Mono:wght@300&family=Noto+Serif+SC:wght@300&family=Noto+Sans+SC:wght@300&display=swap");

@import "tailwindcss";
@theme inline {
  --font-display: "Cormorant Garamond", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-ink: #0f0a07;
  --color-bone: #fafafa;
}
html { background-color: #0f0a07; color: #fafafa; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .sg-title { line-height: 1.3; font-weight: 300; }
.sg-title span:last-child { font-style: italic; }
html[lang="zh-CN"] .sg-title span:last-child { font-style: normal; }
html[lang="zh-CN"] p, html[lang="zh-CN"] span { text-wrap: pretty; }

.sg-eyebrow { font-family: var(--font-mono); font-size: 14px; font-weight: 300; line-height: 1.2; letter-spacing: 0.08em; text-transform: uppercase; }
.sg-num { font-variant-numeric: lining-nums; }
.sg-frame { position: relative; border-top: 1px solid rgba(250,250,250,0.25); }
.sg-row { position: relative; border-bottom: 1px solid rgba(250,250,250,0.25); }
.sg-ext { position: absolute; display: none; width: 40px; height: 1px; pointer-events: none; }
.sg-ext.t { top: -1px; }
.sg-ext.b { bottom: -1px; }
.sg-ext.l { right: 100%; background: linear-gradient(to left, rgba(250,250,250,0.25), rgba(250,250,250,0)); }
.sg-ext.r { left: 100%; background: linear-gradient(to right, rgba(250,250,250,0.25), rgba(250,250,250,0)); }
@media (min-width: 1024px) { .sg-ext { display: block; } }
.sg-node { position: absolute; z-index: 2; width: 7px; height: 7px; box-sizing: border-box; border: 1px solid rgba(250,250,250,0.25); background: #0f0a07; }
.sg-node.l { left: -4px; }
.sg-node.r { right: -4px; }
.sg-node.t { top: -4px; }
.sg-node.b { bottom: -4px; }
.sg-node.mid { border-color: #242424; background: #000000; }
.sg-node::before, .sg-node::after { content: ""; position: absolute; left: 2px; width: 1px; height: 40px; pointer-events: none; display: none; }
@media (min-width: 1024px) { .sg-node::before, .sg-node::after { display: block; } }
.sg-node::before { bottom: 100%; background: linear-gradient(to top, rgba(250,250,250,0.2), rgba(250,250,250,0)); }
.sg-node::after { top: 100%; background: linear-gradient(to bottom, rgba(250,250,250,0.2), rgba(250,250,250,0)); }
.sg-node.t::after { display: none !important; }
.sg-node.end::before { display: none !important; }
.sg-lang-btn[aria-pressed="true"] { background: rgba(250,250,250,0.12); color: #fafafa; }
*/
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "When data is trusted,": "数据一旦可信，",
  "usage compounds": "用量就会滚雪球",
  "Figures from teams on the catalog every day: company-wide access in weeks, pipelines audited by default, and queries that climb once approvals stop queueing.":
    "数字来自每天都在用数据目录的团队：几周内全公司开放取数，管道默认留痕审计；审批不再排队，查询量随之上涨。",
  "Read the Brisa story": "阅读 Brisa 的故事",
  "Analysts with self-serve access": "分析师自助取数覆盖率",
  "Queries audited per day": "每日审计查询数",
  "Pipeline growth year over year": "数据管道同比增长",
  "opened the warehouse to every analyst.": "为每位分析师开放了数仓。",
  "traces every query back to an owner.": "每条查询都能追溯到负责人。",
  "now ships pipelines without a review queue.": "上线新管道再也不用排队等审批。",
  Language: "语言",
  "Sablegate — Stats ledger": "Sablegate — 数据展示",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Sablegate — Stats ledger"] : "Sablegate — Stats ledger";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

/* ---------- client wordmarks (fictional) ---------- */
const markText = "ml-1 font-sans text-[15px] font-semibold tracking-[-0.02em]";
const Halcyne = () => <span className="font-display text-[15px] font-medium uppercase tracking-[0.06em]">HALCYNE</span>;
const Brisa = () => (
  <>
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <circle cx="7" cy="9" r="5" />
      <circle cx="13.5" cy="3" r="2" />
    </svg>
    <span className={markText}>Brisa</span>
  </>
);
const Kelpie = () => (
  <>
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="7" fill="currentColor" />
      <path d="M3.5 12.5 L12.5 3.5" stroke="#0f0a07" strokeWidth="2" />
    </svg>
    <span className={markText}>Kelpie</span>
  </>
);

const rows = [
  { value: 100, suffix: "%", label: "Analysts with self-serve access", Mark: Halcyne, note: "opened the warehouse to every analyst." },
  { value: 48, suffix: "K", label: "Queries audited per day", Mark: Brisa, note: "traces every query back to an owner." },
  { value: 300, suffix: "%", label: "Pipeline growth year over year", Mark: Kelpie, note: "now ships pipelines without a review queue." },
];

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (!inView || reduce) return;
    setShown(0);
    const controls = animate(0, value, { duration: 1.6, ease: [0.25, 1, 0.5, 1], onUpdate: (v: number) => setShown(v) });
    return () => controls.stop();
  }, [inView, reduce, value]);
  return (
    <p ref={ref} className="sg-num m-0 font-display text-[clamp(3.25rem,4.6vw,4.75rem)] font-light leading-none tracking-[-0.02em]">
      {Math.round(shown) + suffix}
    </p>
  );
}

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} data-s2t-ignore className="absolute right-4 top-4 z-10 flex items-center gap-0.5 rounded-full border border-bone/30 p-0.5 lg:right-6 lg:top-6">
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className="sg-lang-btn rounded-full px-2.5 py-1 font-mono text-[11px] uppercase leading-none tracking-[0.08em] text-bone/60 transition-colors duration-200 hover:text-bone"
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function Stats() {
  const t = useT();
  return (
    <section className="relative mx-auto max-w-[1920px] bg-ink px-6 py-16 text-bone lg:px-12 lg:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 className="sg-title mb-8 font-display text-[clamp(2.5rem,5.4vw,5.25rem)] font-light leading-[1] tracking-[-0.02em]">
            <span className="block">{t("When data is trusted,")}</span>
            <span className="block">{t("usage compounds")}</span>
          </h2>
          <p className="m-0 max-w-[560px] text-[20px] font-light leading-[1.35] text-bone/70">
            {t("Figures from teams on the catalog every day: company-wide access in weeks, pipelines audited by default, and queries that climb once approvals stop queueing.")}
          </p>
          <a href="#" className="sg-eyebrow mt-10 inline-block text-bone underline decoration-1 underline-offset-4 transition-opacity duration-200 hover:opacity-70">
            {t("Read the Brisa story")}
          </a>
        </div>
        <div className="lg:pl-[4.8%] lg:pt-1.5">
          <div className="sg-frame">
            <span className="sg-ext t l" aria-hidden="true" />
            <span className="sg-ext t r" aria-hidden="true" />
            <span className="sg-node t l" aria-hidden="true" />
            <span className="sg-node t r" aria-hidden="true" />
            {rows.map(({ value, suffix, label, Mark, note }, i) => {
              const tail = i < rows.length - 1 ? "mid" : "end";
              return (
                <div key={label} className="sg-row py-8 pl-6 lg:pl-8">
                  <span className="sg-ext b l" aria-hidden="true" />
                  <span className="sg-ext b r" aria-hidden="true" />
                  <span className={`sg-node b l ${tail}`} aria-hidden="true" />
                  <span className={`sg-node b r ${tail}`} aria-hidden="true" />
                  <CountUp value={value} suffix={suffix} />
                  <p className="sg-eyebrow mt-4 text-bone/50">{t(label)}</p>
                  <div className="mt-2.5 flex items-center gap-1.5 text-[16px] font-light leading-6 text-bone/70">
                    <span className="inline-flex h-6 shrink-0 items-center text-bone opacity-90">
                      <Mark />
                    </span>
                    <span>{t(note)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <LangSwitch />
    </section>
  );
}

export default function App() {
  return (
    <LangProvider>
      <main className="relative isolate min-h-screen py-[10vh] font-sans text-bone">
        <div aria-hidden="true" data-s2t-ignore className="absolute inset-0 -z-10 bg-ink" />
        <Stats />
      </main>
    </LangProvider>
  );
}
