/* index.css
Google Fonts: https://fonts.googleapis.com/css2?family=Inter+Tight:wght@700&family=Instrument+Sans:wght@400&family=Chivo+Mono:wght@400&family=Noto+Sans+SC:wght@400;700&display=swap

@import "tailwindcss";
@theme inline {
  --font-sans: "Instrument Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Chivo Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-ink: #151e1d;
  --color-paper: #e0dcd1;
  --color-signal: #2981e0;
  --color-alert: #ed462d;
  --color-line: rgba(224, 220, 209, 0.18);
}
html { background: #151e1d; color: #e0dcd1; -webkit-font-smoothing: antialiased; }
body { font-family: var(--font-sans); }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-headline { line-height: 1.3; word-break: keep-all; }
html[lang="zh-CN"] .diagram .dg-vert { transform: translate(376px, 178px); writing-mode: vertical-rl; text-orientation: upright; letter-spacing: 0.2em; }

.scanlines { position: fixed; inset: 0; z-index: 30; pointer-events: none; background-image: repeating-linear-gradient(0deg, transparent 0 2px, rgba(0, 0, 0, 0.08) 2px 4px); }

.diagram text { font-family: "Chivo Mono", "Noto Sans SC", monospace; letter-spacing: 0.1em; fill: #e0dcd1; }
.diagram .dg-label { font-size: 12px; }
.diagram .dg-small { font-size: 10px; }
.diagram .dg-blue { fill: #2981e0; }
.diagram .dg-red { fill: #ed462d; }
.diagram .dg-guide { fill: none; stroke: rgba(224, 220, 209, 0.3); stroke-width: 1; }
.diagram .dg-box rect { fill: none; stroke: rgba(224, 220, 209, 0.45); stroke-width: 1; }
.diagram .dg-box text { font-size: 11px; letter-spacing: 0; text-anchor: middle; }
.diagram .dg-band rect { fill: rgba(41, 129, 224, 0.15); stroke: #2981e0; stroke-width: 1; }
.diagram .dg-band path { fill: none; stroke: #2981e0; stroke-width: 1; opacity: 0.7; }
.diagram .dg-rework { fill: none; stroke: #ed462d; stroke-width: 1; }
.diagram .dg-ship { fill: none; stroke: #2981e0; stroke-width: 1.2; }
.queued { animation: queue 12s ease-in-out infinite; }
.flow { animation: flow 1.6s linear infinite; }
@keyframes queue { 0%, 100% { opacity: 0.25; } 20%, 70% { opacity: 1; } }
@keyframes flow { to { stroke-dashoffset: -14; } }

.lang-switch { position: absolute; top: 12px; right: 12px; z-index: 20; display: flex; gap: 2px; padding: 2px; border: 1px solid rgba(224, 220, 209, 0.6); border-radius: 9999px; }
.lang-switch button { height: 24px; padding: 0 10px; border: 0; border-radius: 9999px; background: transparent; color: rgba(224, 220, 209, 0.75); font: 400 11px/1 "Chivo Mono", "Noto Sans SC", monospace; letter-spacing: 0.06em; cursor: pointer; transition: background-color 0.15s ease, color 0.15s ease; }
.lang-switch button:hover { color: #e0dcd1; }
.lang-switch button[aria-pressed="true"] { background: #e0dcd1; color: #151e1d; }
@media (min-width: 1024px) { .lang-switch { top: 16px; right: 16px; } }

@media (prefers-reduced-motion: reduce) { .queued, .flow { animation: none; } .queued { opacity: 1; } }
*/
import { createContext, useContext, useEffect, useState } from "react";
import { X } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Vettrail · Problem Grid": "Vettrail · 问题网格",
  "Language": "语言",
  "What breaks": "症结所在",
  "Speed Outran the Review": "写得太快，审得太慢",
  "Review flow diagram": "代码审阅流程图",
  "REVIEW": "审阅",
  "REWORK": "返工",
  "SHIP": "上线",
  "Queue": "积压",
  "Pull Requests Pile Up": "待审的合并请求越堆越高",
  "Agents open branches by the dozen, yet reviewers still read every diff one at a time, line by line.": "代理一口气开出几十个分支，审阅的人却还得一份一份、一行一行地看。",
  "Blast radius": "波及面",
  "One Bad Merge Travels Far": "一次错误合并，殃及全线",
  "A single unchecked dependency can reach every service before anyone has looked at the change.": "一个没人检查过的依赖，可能在有人看到改动之前，就已经扩散到所有服务。",
  "Drift": "漂移",
  "Standards Slip Quietly": "规范在悄悄走样",
  "Each team patches its own lint rules, so the same mistake passes in one repo and fails in the next.": "各团队各改各的检查规则，同一个错误在这个仓库能过，换个仓库就报错。",
  "Static": "噪音",
  "Alerts Nobody Reads Anymore": "告警多到没人再看",
  "Legacy scanners flag hundreds of harmless lines. The real issues hide in that noise until they reach production.": "老旧扫描器标出成百上千行无害代码，真正的问题就藏在这些噪音里，一路混进生产环境。",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const issues = (t: T) => [
  { label: t("Queue"), num: "001", title: t("Pull Requests Pile Up"), body: t("Agents open branches by the dozen, yet reviewers still read every diff one at a time, line by line."), extra: "lg:border-r lg:border-b" },
  { label: t("Blast radius"), num: "002", title: t("One Bad Merge Travels Far"), body: t("A single unchecked dependency can reach every service before anyone has looked at the change."), extra: "lg:border-b" },
  { label: t("Drift"), num: "003", title: t("Standards Slip Quietly"), body: t("Each team patches its own lint rules, so the same mistake passes in one repo and fails in the next."), extra: "lg:border-r" },
  { label: t("Static"), num: "004", title: t("Alerts Nobody Reads Anymore"), body: t("Legacy scanners flag hundreds of harmless lines. The real issues hide in that noise until they reach production."), extra: "" },
];

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div className="lang-switch" role="group" aria-label={t("Language")}>
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

const queued = [
  { x: 112, y: 96, d: "0s" },
  { x: 112, y: 134, d: "1.5s" },
  { x: 112, y: 172, d: "3s" },
  { x: 244, y: 96, d: "0.75s" },
  { x: 244, y: 134, d: "2.25s" },
  { x: 244, y: 172, d: "3.75s" },
];

function Diagram() {
  const t = useT();
  return (
    <svg viewBox="0 0 400 420" className="diagram block h-auto w-full" role="img" aria-label={t("Review flow diagram")}>
      <path className="dg-guide" d="M24 48V24h24M352 24h24v24M24 372v24h24M352 396h24v-24" />
      <text className="dg-label" x="200" y="60" textAnchor="middle">PRs</text>
      <path className="dg-guide" d="M96 84v112l54 40v114" />
      <path className="dg-guide" d="M304 84v112l-54 40v114" />
      <path className="dg-guide flow" d="M200 76v284" strokeDasharray="2 5" />
      {queued.map((b) => (
        <g key={`${b.x}-${b.y}`} className="dg-box queued" style={{ animationDelay: b.d }}>
          <rect x={b.x} y={b.y} width="44" height="26" />
          <text x={b.x + 22} y={b.y + 17}>{"</>"}</text>
        </g>
      ))}
      <g className="dg-band">
        <rect x="70" y="236" width="80" height="24" />
        <path d="M84 254l10-12M104 254l10-12M124 254l10-12" />
      </g>
      <g className="dg-band">
        <rect x="250" y="236" width="80" height="24" />
        <path d="M264 242l10 12M284 242l10 12M304 242l10 12" />
      </g>
      <text className="dg-small dg-blue" x="70" y="280">{t("REVIEW")}</text>
      <g className="dg-box">
        <rect x="178" y="290" width="44" height="26" />
        <text x="200" y="307">{"</>"}</text>
      </g>
      <path className="dg-rework flow" d="M330 248h30V109h-64" strokeDasharray="3 4" />
      <path className="dg-rework" d="M302 103l-6 6 6 6" />
      <text className="dg-small dg-red dg-vert" transform="translate(376 178) rotate(-90)" textAnchor="middle">{t("REWORK")}</text>
      <path className="dg-ship" d="M194 364l6 6 6-6" />
      <text className="dg-label" x="200" y="394" textAnchor="middle">{t("SHIP")}</text>
    </svg>
  );
}

function ProblemBlock() {
  const t = useT();
  return (
    <section className="relative mx-auto w-full max-w-[1200px] border-x border-line">
      <LangSwitch />
      <div className="px-5 pt-6 pb-6 lg:px-12 lg:pt-12 lg:pb-10">
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-3 border border-line bg-[rgba(10,10,10,0.88)] px-4 py-2 font-mono text-[12px] uppercase leading-none tracking-[0.12em] text-signal">
            <X size={14} strokeWidth={1.5} />
            {t("What breaks")}
          </span>
        </div>
        <h2 className="t-headline mt-8 font-display text-[48px] font-bold leading-[0.92] tracking-[-0.03em] text-paper lg:text-[72px]">
          {t("Speed Outran the Review")}
        </h2>
      </div>
      <div className="border-t border-line" />
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-[210px_210px]">
        <div className="flex items-center justify-center px-5 py-8 lg:row-span-2 lg:border-r lg:border-line lg:p-0">
          <div className="w-full max-w-[350px] lg:max-w-[400px]">
            <Diagram />
          </div>
        </div>
        {issues(t).map((it) => (
          <div key={it.num} className={`border-t border-line p-6 lg:border-t-0 lg:p-8 ${it.extra}`}>
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[10.4px] uppercase tracking-[0.1em] text-signal">{it.label}</span>
              <span className="font-mono text-[9.6px] tracking-[0.2em] text-[rgba(240,237,230,0.2)]">{it.num}</span>
            </div>
            <h3 className="mt-3 font-display text-[21.6px] font-bold leading-[1.05] tracking-[-0.02em] text-paper">{it.title}</h3>
            <p className="mt-3 max-w-[336px] text-[12.8px] leading-[1.6] text-paper/75">{it.body}</p>
          </div>
        ))}
      </div>
    </section>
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
      <main className="relative min-h-screen bg-ink py-[10vh] text-paper font-sans">
        <div className="scanlines" aria-hidden="true" />
        <ProblemBlock />
      </main>
    </LangContext.Provider>
  );
}
