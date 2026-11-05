/* index.css
@import url("https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Geist+Mono:wght@500&family=Noto+Sans+SC:wght@400;500;700&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Instrument Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-page: #d8d7d2;
  --color-well: #d3d4d0;
  --color-plate: #e6e6e2;
  --color-ink: #1b1c1e;
  --color-ink2: #26272a;
  --color-muted: #45474b;
  --color-lcd: #b8bea9;
  --color-lcdink: #1d2318;
  --color-green: #3fa34d;
  --color-amber: #f29f05;
}
html { background: #d8d7d2; color: #1b1c1e; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .cta-title { line-height: 1.3; word-break: keep-all; }

.well { background-color: #d3d4d0; background-image: linear-gradient(#b6b7b4, #d3d4d0 55%); box-shadow: inset 0 3px 3px -2px rgba(24,25,28,.62), inset 0 9px 12px -9px rgba(24,25,28,.43), inset 0 0 0 1px rgba(24,25,28,.11), inset 0 -1px 0 rgba(255,255,255,.54), 0 1px 0 rgba(255,255,255,.9); }
.lamp { display: inline-block; width: 7px; height: 7px; flex: none; border-radius: 50%; background-color: var(--lamp); background-image: radial-gradient(circle at 35% 30%, rgba(255,255,255,.85), rgba(255,255,255,0) 45%); box-shadow: 0 0 0 1px rgba(0,0,0,.2), 0 0 6px 1px color-mix(in srgb, var(--lamp) 70%, transparent), 0 0 14px 2px color-mix(in srgb, var(--lamp) 30%, transparent); }
.lamp-blink { animation: lamp-blink 1.2s linear infinite; }
@keyframes lamp-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: .25; } }
.lcd { background-color: #b8bea9; background-image: linear-gradient(170deg, rgba(255,255,255,.18), rgba(255,255,255,0) 40%); color: #1d2318; }
.screw { position: absolute; width: 7px; height: 7px; border-radius: 50%; background: radial-gradient(circle at 40% 35%, #f4f4f1, #9fa09c); box-shadow: inset 0 0 0 1px rgba(24,25,28,.35); }
.screw::after { content: ""; position: absolute; left: 1px; right: 1px; top: 3px; height: 1px; background: rgba(24,25,28,.55); transform: rotate(-35deg); }
.ladder { background-color: #080b0b; }
.ladder i { flex: 1; height: 100%; background: #1f2a20; }
.ladder i.on { background: #3fa34d; }
.grille { background-color: #cbccc8; background-image: radial-gradient(circle, rgba(0,0,0,.6) 1.1px, rgba(255,255,255,.9) 1.5px, rgba(255,255,255,0) 1.9px); background-size: 7px 7px; }

.studio .panel { background-color: #e6e6e2; box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 0 0 1px rgba(24,25,28,.08), 0 1px 1.5px rgba(24,25,28,.29), 0 5px 12px -5px rgba(24,25,28,.24); }
.studio .lcd, .studio .ladder { box-shadow: inset 0 2px 4px rgba(0,0,0,.28), inset 0 0 0 1px rgba(0,0,0,.18), 0 1px 0 rgba(255,255,255,.9); }
.studio .grille { box-shadow: inset 0 3px 3px -2px rgba(24,25,28,.62), inset 0 0 0 1px rgba(24,25,28,.11), 0 1px 0 rgba(255,255,255,.9); }
.studio .seg { background-color: #d3d4d0; background-image: linear-gradient(#b6b7b4, #d3d4d0 55%); box-shadow: inset 0 3px 3px -2px rgba(24,25,28,.62), inset 0 0 0 1px rgba(24,25,28,.11), 0 1px 0 rgba(255,255,255,.9); }
.studio .seg-opt { background-image: linear-gradient(#f2f2ef, #e1e1dd); box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 1.5px 0 #646561, 0 2px 4px rgba(24,25,28,.2); }
.studio .seg-opt[aria-pressed="true"] { box-shadow: inset 0 5px 5px -4px rgba(24,25,28,.72), inset 4px 0 4px -4px rgba(24,25,28,.34), inset -4px 0 4px -4px rgba(24,25,28,.34), 0 -1px 0 rgba(24,25,28,.68); }
.studio .switch { background-color: #b9bab6; box-shadow: inset 0 0 0 1px rgba(24,25,28,.68), inset 0 1.5px 3px rgba(0,0,0,.3), 0 1px 0 rgba(255,255,255,.9); }
.studio .switch[aria-checked="true"] { background-color: #5aae63; box-shadow: inset 0 0 0 1px rgba(24,25,28,.68), inset 0 1.5px 3px rgba(0,0,0,.3), 0 1px 0 rgba(255,255,255,.9), 0 0 10px -2px rgba(63,163,77,.6); }
.studio .thumb { background-image: repeating-linear-gradient(90deg, rgba(24,25,28,.25) 0 1px, transparent 1px 3px), linear-gradient(#f7f7f4, #dcddd9); background-size: 7px 10px, 100% 100%; background-position: center; background-repeat: no-repeat; box-shadow: inset 0 1px 0 #fff, 0 1px 2px rgba(24,25,28,.45); }
.studio .k { background-color: transparent; background-image: radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,.9), rgba(255,255,255,0) 60%), linear-gradient(#f2f2ef, #e1e1dd); box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 2px 0 #646561, 0 3px 2px rgba(24,25,28,.34), 0 8px 12px -6px rgba(24,25,28,.24); color: #1b1c1e; }
.studio .k-dark { background-color: transparent; background-image: radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,.1), rgba(255,255,255,0) 60%), linear-gradient(#2d2e31, #1e1f21); box-shadow: inset 0 1px 0 rgba(255,255,255,.14), 0 2px 0 #070708, 0 3px 2px rgba(24,25,28,.34), 0 8px 12px -6px rgba(24,25,28,.24); color: #efede8; }
.studio .k:active, .studio .k-dark:active { transform: translateY(2px); box-shadow: inset 0 1px 0 rgba(255,255,255,.4), 0 0 0 #646561, 0 1px 1px rgba(24,25,28,.3); }
.studio .dial { background-image: conic-gradient(#d9dad6, #f7f7f4, #a9aaa6, #efefec, #c4c5c1, #f7f7f4, #a9aaa6, #e8e8e5, #d9dad6); box-shadow: 0 0 0 4px #bdbeba, 0 0 0 5px rgba(24,25,28,.25), 0 8px 14px -6px rgba(24,25,28,.55), inset 0 1px 0 rgba(255,255,255,.9); }

.plain .panel { background-color: #e6e6e2; box-shadow: inset 0 1px 0 rgba(255,255,255,.8), 0 0 0 1px rgba(27,28,30,.13), 0 1px 2px rgba(24,25,28,.07); }
.plain .lcd, .plain .ladder, .plain .grille { box-shadow: inset 0 0 0 1px rgba(27,28,30,.5); }
.plain .screw { background: #d3d4d0; }
.plain .seg { background-color: #dcddd9; box-shadow: inset 0 0 0 1px rgba(27,28,30,.5); }
.plain .seg-opt { background-image: linear-gradient(#f3f3f0, #f3f3f0); box-shadow: 0 0 0 1px rgba(27,28,30,.5); }
.plain .seg-opt[aria-pressed="true"] { box-shadow: 0 0 0 1px rgba(27,28,30,.5), inset 0 1px 1px rgba(24,25,28,.12), inset 0 0 0 2px rgba(27,28,30,.22); }
.plain .switch { background-color: #b9bab6; box-shadow: inset 0 0 0 1px rgba(0,0,0,.55); }
.plain .switch[aria-checked="true"] { background-color: #1e1f21; }
.plain .thumb { background-color: #f3f3f0; }
.plain .k { background-color: transparent; background-image: linear-gradient(#f3f3f0, #f3f3f0); box-shadow: inset 0 1px 0 rgba(255,255,255,.8), 0 0 0 1px rgba(27,28,30,.5), 0 1px 2px rgba(24,25,28,.07); color: #1b1c1e; }
.plain .k-dark { background-color: #1e1f21; box-shadow: inset 0 1px 0 rgba(255,255,255,.12), 0 0 0 1px rgba(0,0,0,.55), 0 1px 2px rgba(24,25,28,.18); color: #efede8; transition: background-color 120ms ease; }
.plain .k-dark:hover { background-color: #2d2e31; }
.plain .dial { background-color: #f3f3f0; box-shadow: 0 0 0 1px rgba(27,28,30,.5); }

.btn-key { background-color: transparent; background-image: radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,.9), rgba(255,255,255,0) 60%), linear-gradient(#f2f2ef, #e1e1dd); box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 2px 0 #646561, 0 3px 2px rgba(24,25,28,.34), 0 8px 12px -6px rgba(24,25,28,.24); transition: transform 70ms cubic-bezier(.2,.7,.2,1), box-shadow 70ms cubic-bezier(.2,.7,.2,1), filter 120ms ease; }
.btn-key:hover { filter: brightness(1.03); }
.btn-key:active { transform: translateY(2px); box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 0 0 #646561, 0 1px 1px rgba(24,25,28,.3); }
.k, .k-dark, .seg-opt { transition: transform 70ms cubic-bezier(.2,.7,.2,1), box-shadow 70ms cubic-bezier(.2,.7,.2,1); }
.thumb { transition: transform 160ms cubic-bezier(.2,.7,.2,1); }
@media (prefers-reduced-motion: reduce) { .lamp-blink { animation: none; } }
*/
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { motion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  Language: "语言",
  "The panel, two finishes": "同一块面板，两种质感",
  "Same keys. Pick your finish.": "按键都一样，质感你来挑。",
  "148 controls for every room: dimmers, timers, meters, scenes and alerts. Drag the seam to see each one raised (Studio) and flat (Plain).":
    "148 个控件，覆盖每个房间：调光、定时、仪表、场景和提醒。拖动中间的分割线，看看每个控件凸起（Studio）和扁平（Plain）的样子。",
  "Browse the panels": "浏览全部面板",
  "See a kitchen set up with it": "看一个用它装好的厨房",
  "Drag to compare finishes": "拖动对比两种质感",
  "Kitchen scene · routine 07": "厨房场景 · 例程 07",
  "Heating · 2 rooms": "供暖中 · 2 个房间",
  "1 door open": "1 扇门没关",
  Level: "亮度",
  Dawn: "清晨",
  Day: "白天",
  Dusk: "黄昏",
  "Lock at midnight": "午夜自动上锁",
  Snooze: "稍后",
  Run: "运行",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

const STAGES = ["Dawn", "Day", "Dusk"];
const SEGMENTS = 32;
const TICKS = Array.from({ length: 11 }, (_, i) => -135 + i * 27);
const PAD = 29; // console padding around the panel, px
const STAGE = { w: 580, h: 413 }; // design size of the console at lg; it scales to the column width

type PanelState = {
  stage: string;
  setStage: (s: string) => void;
  locked: boolean;
  setLocked: (v: boolean) => void;
  level: number;
  bumpLevel: () => void;
  seconds: number;
};

const mmss = (n: number) => `${String(Math.floor(n / 60) % 100).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
const lampStyle = (c: string) => ({ "--lamp": c }) as CSSProperties;

function Panel({ s }: { s: PanelState }) {
  const t = useT();
  const lit = Math.round((s.level / 100) * SEGMENTS);
  return (
    <div className="panel relative rounded-[12px] p-[23px] lg:h-[355px]">
      <span className="screw left-[7px] top-[7px]" />
      <span className="screw right-[7px] top-[7px]" />
      <span className="screw bottom-[7px] left-[7px]" />
      <span className="screw bottom-[7px] right-[7px]" />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div>
          <div className="text-[12px] font-medium uppercase leading-[1.2] tracking-[0.09em] text-muted">{t("Kitchen scene · routine 07")}</div>
          <div className="lcd mt-2 flex h-[75px] w-[180px] items-center justify-center rounded-[4px] font-mono text-[44px] font-medium tracking-[-0.02em]">{mmss(s.seconds)}</div>
        </div>
        <div className="flex flex-col gap-1.5 sm:mt-[30px] text-[12px] leading-[1.55] text-muted">
          <span className="flex items-center gap-2">
            <span className="lamp" style={lampStyle("#3fa34d")} />
            {t("Heating · 2 rooms")}
          </span>
          <span className="flex items-center gap-2">
            <span className="lamp lamp-blink" style={lampStyle("#f29f05")} />
            {t("1 door open")}
          </span>
        </div>
      </div>

      <div className="ladder mt-[14px] flex h-[10px] gap-[2px] rounded-[2px] p-[2px]">
        {Array.from({ length: SEGMENTS }, (_, i) => (
          <i key={i} className={i < lit ? "on" : ""} />
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-start gap-x-8 gap-y-4">
        <div className="flex w-[86px] flex-col items-center">
          <div className="relative size-[86px]">
            {TICKS.map((a) => (
              <span key={a} className="absolute left-1/2 top-1/2 -ml-[0.75px] -mt-[2.5px] h-[5px] w-[1.5px] rounded-full bg-muted" style={{ transform: `rotate(${a}deg) translateY(-40px)` }} />
            ))}
            <button
              type="button"
              aria-label={t("Level")}
              onClick={s.bumpLevel}
              className="dial absolute left-1/2 top-1/2 -ml-[28px] -mt-[28px] size-[56px] rounded-full"
              style={{ transform: `rotate(${-135 + s.level * 2.7}deg)` }}
            >
              <span className="absolute left-1/2 top-[6px] h-[16px] w-[2.5px] -translate-x-1/2 rounded-full bg-ink" />
            </button>
          </div>
          <span className="mt-1 text-[12px] font-medium uppercase tracking-[0.09em] text-muted">{t("Level")}</span>
        </div>

        <div className="flex flex-col gap-3">
          <div className="seg flex w-max gap-[3px] rounded-[9px] p-[3px]">
            {STAGES.map((st) => (
              <button
                key={st}
                type="button"
                aria-pressed={s.stage === st}
                onClick={() => s.setStage(st)}
                className="seg-opt flex h-[30px] items-center gap-1.5 rounded-[6px] px-3 text-[12px] font-semibold text-muted aria-pressed:text-ink"
              >
                <span className="size-[5px] rounded-full" style={{ background: s.stage === st ? "#f29f05" : "rgba(27,28,30,.25)" }} />
                {t(st)}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2.5 text-[13.5px] text-ink">
            <button type="button" role="switch" aria-checked={s.locked} aria-label={t("Lock at midnight")} onClick={() => s.setLocked(!s.locked)} className="switch relative h-[26px] w-[48px] rounded-full">
              <span className={`thumb absolute left-[3px] top-[3px] size-[20px] rounded-full ${s.locked ? "translate-x-[22px]" : ""}`} />
            </button>
            {t("Lock at midnight")}
          </div>
          <div className="flex gap-2.5">
            <button type="button" className="k h-[36px] rounded-[7px] px-4 text-[12px] font-semibold tracking-[0.01em]">{t("Snooze")}</button>
            <button type="button" className="k-dark h-[36px] min-w-[72px] rounded-[7px] px-4 text-[12px] font-semibold tracking-[0.01em]">{t("Run")}</button>
          </div>
        </div>
      </div>

      <div className="grille mt-4 h-[22px] rounded-[7px]" />
    </div>
  );
}

function SplitConsole() {
  const t = useT();
  const box = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(50);
  const [width, setWidth] = useState(580);
  const [scale, setScale] = useState<number | null>(null); // null below lg: natural size
  const [stage, setStage] = useState("Dawn");
  const [locked, setLocked] = useState(true);
  const [level, setLevel] = useState(62);
  const [seconds, setSeconds] = useState(462);

  useEffect(() => {
    const id = setInterval(() => setSeconds((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    const el = box.current!;
    const measure = () => {
      const lg = window.matchMedia("(min-width: 1024px)").matches;
      setScale(lg ? el.clientWidth / STAGE.w : null);
      setWidth(stageRef.current!.offsetWidth);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const clamp = (v: number) => Math.min(96, Math.max(4, v));
  const fromPointer = (e: PointerEvent<HTMLDivElement>) => {
    const r = stageRef.current!.getBoundingClientRect();
    setSplit(clamp(((e.clientX - r.left) / r.width) * 100));
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      setSplit((v) => clamp(v + (e.key === "ArrowRight" ? 4 : -4)));
    }
  };

  // seam position in the stage -> clip start inside the panel
  const panelClip = Math.min(100, Math.max(0, (((split / 100) * width - PAD) / (width - PAD * 2)) * 100));
  const state: PanelState = { stage, setStage, locked, setLocked, level, bumpLevel: () => setLevel((l) => (l >= 100 ? 10 : l + 10)), seconds };

  return (
    <div ref={box} className="well relative w-full select-none overflow-hidden rounded-[20.16px]" style={scale ? { height: STAGE.h * scale } : undefined}>
      <div
        ref={stageRef}
        className="relative px-[29px] pb-[29px] pt-[28px] lg:absolute lg:left-0 lg:top-0 lg:h-[413px] lg:w-[580px] lg:origin-top-left lg:pb-0"
        style={scale ? { transform: `scale(${scale})` } : undefined}
      >
        <span className="absolute left-[29px] top-[9px] text-[12px] font-semibold uppercase leading-none tracking-[0.14em] text-ink2">Studio</span>
        <span className="absolute right-[29px] top-[9px] text-[12px] font-semibold uppercase leading-none tracking-[0.14em] text-ink2">Plain</span>

        <div className="studio">
          <Panel s={state} />
        </div>
        <div className="plain absolute inset-x-[29px] top-[28px]" style={{ clipPath: `inset(0 0 0 ${panelClip}%)` }}>
          <Panel s={state} />
        </div>

        <span className="absolute inset-y-0 w-px bg-ink/70" style={{ left: `${split}%` }} />
        <div className="studio">
          <div
            role="slider"
            tabIndex={0}
            aria-label={t("Drag to compare finishes")}
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(split)}
            className="k absolute top-1/2 flex h-[44px] w-[26px] -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none items-center justify-center gap-[3px] rounded-[7px]"
            style={{ left: `${split}%` }}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              fromPointer(e);
            }}
            onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && fromPointer(e)}
            onKeyDown={onKey}
          >
            <span className="h-[16px] w-px bg-ink/30" />
            <span className="h-[16px] w-px bg-ink/30" />
          </div>
        </div>
      </div>
    </div>
  );
}

const reveal = (i: number) => ({
  initial: { opacity: 0, y: 8 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] as const, delay: i * 0.04 },
});

function Copy() {
  const t = useT();
  return (
    <div>
      <motion.p {...reveal(0)} className="text-[12px] font-semibold uppercase leading-[1.3] tracking-[0.1em] text-muted">
        {t("The panel, two finishes")}
      </motion.p>
      <motion.h2 {...reveal(1)} className="cta-title mt-[30px] max-w-[400px] lg:max-w-none text-[34px] font-bold leading-none tracking-[-0.038em] text-ink lg:text-[3.6vw]">
        {t("Same keys. Pick your finish.")}
      </motion.h2>
      <motion.p {...reveal(2)} className="mt-6 text-[18px] leading-[1.5] text-ink2 lg:text-[calc(14.04px+0.41vw)]">
        {t("148 controls for every room: dimmers, timers, meters, scenes and alerts. Drag the seam to see each one raised (Studio) and flat (Plain).")}
      </motion.p>
      <motion.div {...reveal(3)} className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
        <a href="#" className="btn-key inline-flex h-[44px] items-center rounded-[8px] px-5 text-[14.5px] font-semibold text-ink">
          {t("Browse the panels")}
        </a>
        <a href="#" className="text-[14px] font-medium text-ink2 underline decoration-ink/30 underline-offset-[6px] transition-colors hover:decoration-ink">
          {t("See a kitchen set up with it")}
        </a>
      </motion.div>
    </div>
  );
}

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="well absolute -top-12 right-0 flex gap-1 rounded-[9px] p-1 lg:right-[4vw]">
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-6 rounded-[6px] px-2.5 text-[11px] font-semibold ${lang === l ? "btn-key text-ink" : "text-muted"}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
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
      <main className="relative min-h-screen bg-page font-sans text-ink">
        <section className="relative px-5 py-[10vh] lg:px-[150px]">
          <div className="relative mx-auto lg:px-[4vw]">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-[4vw]">
              <Copy />
              <SplitConsole />
            </div>
            <LangSwitch />
          </div>
        </section>
      </main>
    </LangContext.Provider>
  );
}
