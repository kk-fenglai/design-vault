/* index.css
Google Fonts: https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=DM+Mono:wght@400&family=Noto+Sans+SC:wght@400;500&display=swap

@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "DM Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-background: #131412;
  --color-foreground: #e3e5e1;
  --color-muted: #a8aba6;
  --color-accent: #7fee64;
  --color-ink: #10120f;
  --color-signal: #56d8ff;
  --color-ember: #fb7455;
  --color-violet: #ad75f7;
}
html { background: #131412; color: #e3e5e1; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .headline { line-height: 1.3; }

.lang-switch { position: absolute; top: 16px; right: 24px; z-index: 20; display: flex; gap: 2px; padding: 2px; border: 1px solid rgba(227, 229, 225, 0.4); border-radius: 48px; }
.lang-switch button { height: 24px; padding: 0 10px; border: 0; border-radius: 48px; background: transparent; color: #a8aba6; font: 400 12px/1 "DM Mono", "Noto Sans SC", ui-monospace, monospace; cursor: pointer; transition: background-color 0.2s cubic-bezier(0.165, 0.84, 0.44, 1), color 0.2s cubic-bezier(0.165, 0.84, 0.44, 1); }
.lang-switch button:hover { color: #e3e5e1; }
.lang-switch button[aria-pressed="true"] { background: #e3e5e1; color: #10120f; }
@media (min-width: 1024px) { .lang-switch { top: 40px; right: 64px; } }

@keyframes dash-flow { to { stroke-dashoffset: -12; } }
.flow { stroke-dasharray: 2 4; animation: dash-flow 2s linear infinite; }
@keyframes breathe { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
.node { animation: breathe 2.8s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .flow, .node { animation: none; } }
*/
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Ferrite · Platform Features": "Ferrite · 平台功能",
  "Ferrite platform features": "Ferrite 平台功能",
  Language: "语言",
  Runtime: "运行时",
  "Compute shaped around the way your models actually run": "围绕模型真实的运行方式，重新打造的算力平台",
  "Learn more": "了解更多",
  "Building blocks for every kind of workload": "覆盖各类工作负载的基础组件",
  "Jobs for batch compute, isolated runners for untrusted scripts, and endpoints for real-time inference, plus queues and secrets.":
    "批量计算用任务，不可信脚本交给隔离运行器，实时推理走接口端点，队列和密钥也一并备好。",
  "A shared volume layer for checkpoints and datasets": "检查点和数据集共用的一层存储卷",
  "A cached file layer that streams weights, images, and training data at full speed to every region your jobs start in.":
    "带缓存的文件层，把权重、镜像和训练数据全速送到每个启动任务的区域。",
  "Cold starts measured in seconds": "冷启动以秒计",
  "Ferrite runs a purpose-built container runtime tuned for large images and fast GPU placement.":
    "Ferrite 自研容器运行时，专为大镜像和快速分配 GPU 调校。",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Ferrite · Platform Features"] : "Ferrite · Platform Features";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

/* ---------- data ---------- */

const columns = (t: T) => [
  {
    index: "1",
    art: "orbit" as const,
    title: t("Building blocks for every kind of workload"),
    body: t("Jobs for batch compute, isolated runners for untrusted scripts, and endpoints for real-time inference, plus queues and secrets."),
  },
  {
    index: "2",
    art: "stack" as const,
    title: t("A shared volume layer for checkpoints and datasets"),
    body: t("A cached file layer that streams weights, images, and training data at full speed to every region your jobs start in."),
  },
  {
    index: "3",
    art: "hex" as const,
    title: t("Cold starts measured in seconds"),
    body: t("Ferrite runs a purpose-built container runtime tuned for large images and fast GPU placement."),
  },
];

const NODE = { stroke: "#131412", strokeWidth: 2 };
const delay = (s: number) => ({ animationDelay: `${s}s` });

/* ---------- art ---------- */

function Art({ kind }: { kind: "orbit" | "stack" | "hex" }) {
  return (
    <svg viewBox="0 0 240 240" width="290" height="290" fill="none" stroke="#e3e5e1" strokeWidth="1" aria-hidden="true">
      {kind === "orbit" && (
        <>
          <circle cx="120" cy="120" r="100" strokeOpacity="0.7" />
          <circle className="flow" cx="120" cy="120" r="60" strokeOpacity="0.45" />
          <path
            className="flow"
            strokeOpacity="0.5"
            d="M120 96V20M120 144V220M96 120H20M144 120H220M137 103 190.7 49.3M137 137 190.7 190.7M103 137 49.3 190.7M103 103 49.3 49.3"
          />
          <rect x="96" y="96" width="48" height="48" strokeOpacity="0.7" />
          <path className="flow" strokeOpacity="0.6" d="M120 106 134 120 120 134 106 120Z" />
          <g fill="#56d8ff" {...NODE}>
            {[
              ["M120 14 126 20 120 26 114 20Z", 0],
              ["M220 114 226 120 220 126 214 120Z", 0.7],
              ["M120 214 126 220 120 226 114 220Z", 1.4],
              ["M20 114 26 120 20 126 14 120Z", 2.1],
              ["M162.4 73.6 166.4 77.6 162.4 81.6 158.4 77.6Z", 0.35],
              ["M162.4 158.4 166.4 162.4 162.4 166.4 158.4 162.4Z", 1.05],
              ["M77.6 158.4 81.6 162.4 77.6 166.4 73.6 162.4Z", 1.75],
              ["M77.6 73.6 81.6 77.6 77.6 81.6 73.6 77.6Z", 2.45],
            ].map(([d, s]) => (
              <path key={d as string} className="node" style={delay(s as number)} d={d as string} />
            ))}
          </g>
        </>
      )}
      {kind === "stack" && (
        <>
          <path className="flow" strokeOpacity="0.45" d="M44 150 120 194 196 150M44 150V166L120 210 196 166V150M120 194V210" />
          <path strokeOpacity="0.7" d="M56.8 102.6 44 110M183.2 102.6 196 110M44 110 120 154 196 110M44 110V126L120 170 196 126V110M120 154V170" />
          <path strokeOpacity="0.7" d="M120 17 212 70 120 123 28 70ZM28 70V86L120 139 212 86V70M120 123V139" />
          <path className="flow" strokeOpacity="0.5" d="M120 123 120 17M28 70 212 70" />
          <g fill="#fb7455" {...NODE}>
            {[
              [120, 17, 0],
              [212, 70, 0.7],
              [28, 70, 1.4],
              [120, 154, 2.1],
            ].map(([cx, cy, s]) => (
              <circle key={`${cx}-${cy}`} className="node" style={delay(s)} cx={cx} cy={cy} r="4.5" />
            ))}
          </g>
        </>
      )}
      {kind === "hex" && (
        <>
          <path strokeOpacity="0.7" d="M120 20 206.6 70V170L120 220 33.4 170V70Z" />
          <path
            className="flow"
            strokeOpacity="0.5"
            d="M120 84V20M151.2 102 206.6 70M151.2 138 206.6 170M120 156V220M88.8 138 33.4 170M88.8 102 33.4 70"
          />
          <path strokeOpacity="0.8" d="M120 84 151.2 102V138L120 156 88.8 138V102ZM120 120 88.8 102M120 120 151.2 102M120 120V156" />
          <g fill="#ad75f7" {...NODE}>
            {[
              [116, 16, 0],
              [202.6, 66, 0.47],
              [202.6, 166, 0.93],
              [116, 216, 1.4],
              [29.4, 166, 1.87],
              [29.4, 66, 2.33],
            ].map(([x, y, s]) => (
              <rect key={`${x}-${y}`} className="node" style={delay(s)} x={x} y={y} width="8" height="8" />
            ))}
          </g>
        </>
      )}
    </svg>
  );
}

/* ---------- section ---------- */

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div className="lang-switch" role="group" aria-label={t("Language")}>
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
        EN
      </button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>
        中文
      </button>
    </div>
  );
}

function Features() {
  const t = useT();
  return (
    <section aria-label={t("Ferrite platform features")} className="relative mx-auto w-full max-w-[1546px] px-6 py-16 lg:px-16 lg:py-36">
      <div className="mx-auto flex max-w-[1418px] flex-col gap-16 lg:gap-20">
        <div className="flex flex-col gap-8">
          <div className="grid grid-cols-6 items-end gap-x-5 gap-y-8 lg:grid-cols-[repeat(24,minmax(0,1fr))]">
            <div className="col-span-6 flex flex-col gap-4 lg:col-span-9">
              <div className="flex items-center gap-1.5">
                <span className="flex size-5 items-center justify-center rounded-[4px] bg-accent/15">
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                    <path
                      d="M6 0.8 10.6 3.4v5.2L6 11.2 1.4 8.6V3.4Z M6 3.2 3.6 4.6v2.8L6 8.8l2.4-1.4V4.6Z"
                      fill="#7fee64"
                      fillRule="evenodd"
                    />
                  </svg>
                </span>
                <span className="text-[12px] font-medium leading-5 tracking-[0.03em] text-accent lg:text-[13px]">{t("Runtime")}</span>
              </div>
              <h2 className="headline text-[31px] font-normal leading-9 tracking-[-0.01em] text-foreground lg:text-[38px] lg:leading-[44px]">
                {t("Compute shaped around the way your models actually run")}
              </h2>
            </div>
          </div>
          <a
            href="#"
            className="cta-button inline-flex h-9 w-fit items-center rounded-[48px] bg-foreground px-4 text-[16px] font-medium leading-6 text-ink transition-colors duration-200 ease-out hover:bg-white"
          >
            {t("Learn more")}
          </a>
        </div>

        <div className="grid grid-cols-1 gap-y-14 lg:grid-cols-[repeat(24,minmax(0,1fr))] lg:gap-x-5 lg:gap-y-12">
          {columns(t).map((c) => (
            <article
              key={c.index}
              className="flex flex-col items-start gap-4 border-t border-white/10 pt-4 lg:col-span-8 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0"
            >
              <span className="font-mono text-[13px] leading-5 tracking-[0.03em] text-muted lg:text-[14px] lg:leading-6">{c.index}</span>
              <div className="flex h-[325px] w-full items-center justify-center lg:h-[375px]">
                <Art kind={c.art} />
              </div>
              <div className="flex flex-1 flex-col items-start gap-6 lg:pr-8">
                <div className="flex flex-col gap-2">
                  <h3 className="text-[17px] font-normal leading-6 text-foreground lg:text-[18px]">{c.title}</h3>
                  <p className="text-[16px] leading-6 text-muted">{c.body}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <LangSwitch />
    </section>
  );
}

export default function App() {
  return (
    <LangProvider>
      <main className="relative min-h-screen bg-background py-[10vh] font-sans text-foreground">
        <div data-s2t-ignore aria-hidden="true" className="pointer-events-none fixed inset-0 bg-background" />
        <Features />
      </main>
    </LangProvider>
  );
}
