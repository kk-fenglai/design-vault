/* index.css
@import url("https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Geist+Mono:wght@500&family=Noto+Sans+SC:wght@400;500;700&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Instrument Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-page: #d8d7d2;
  --color-well: #d3d4d0;
  --color-plate: #e6e6e2;
  --color-slip: #f3efe4;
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

.desk { background-color: #d3d4d0; box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 0 0 1px rgba(24,25,28,.09), 0 30px 60px -36px rgba(24,25,28,.48); }
.well { background-color: #d3d4d0; background-image: linear-gradient(#b6b7b4, #d3d4d0 55%); box-shadow: inset 0 3px 3px -2px rgba(24,25,28,.62), inset 0 9px 12px -9px rgba(24,25,28,.43), inset 0 0 0 1px rgba(24,25,28,.11), inset 0 -1px 0 rgba(255,255,255,.54), 0 1px 0 rgba(255,255,255,.9); }
.plate { background-color: #e6e6e2; box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 0 0 1px rgba(24,25,28,.08), 0 1px 1.5px rgba(24,25,28,.29), 0 5px 12px -5px rgba(24,25,28,.24); }
.key { background-color: transparent; background-image: radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,.9), rgba(255,255,255,0) 60%), linear-gradient(#f2f2ef, #e1e1dd); box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 2px 0 #646561, 0 3px 2px rgba(24,25,28,.34), 0 8px 12px -6px rgba(24,25,28,.24); color: #1b1c1e; transition: transform 70ms cubic-bezier(.2,.7,.2,1), box-shadow 70ms cubic-bezier(.2,.7,.2,1), filter 120ms ease; }
.key:hover { filter: brightness(1.03); }
.key:active { transform: translateY(2px); box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 0 0 #646561, 0 1px 1px rgba(24,25,28,.3); }
.lcd { background-color: #b8bea9; background-image: linear-gradient(170deg, rgba(255,255,255,.18), rgba(255,255,255,0) 40%); box-shadow: inset 0 2px 4px rgba(0,0,0,.28), inset 0 0 0 1px rgba(0,0,0,.18), 0 1px 0 rgba(255,255,255,.9); color: #1d2318; }
.lamp { display: inline-block; width: 7px; height: 7px; flex: none; border-radius: 50%; background-color: var(--lamp); background-image: radial-gradient(circle at 35% 30%, rgba(255,255,255,.85), rgba(255,255,255,0) 45%); box-shadow: 0 0 0 1px rgba(0,0,0,.2), 0 0 6px 1px color-mix(in srgb, var(--lamp) 70%, transparent), 0 0 14px 2px color-mix(in srgb, var(--lamp) 30%, transparent); }
.knob { border-radius: 50%; background-image: radial-gradient(circle at 50% 50%, rgba(255,255,255,0) 52%, rgba(24,25,28,.18) 53%, rgba(255,255,255,0) 56%), conic-gradient(#d9dad6, #f7f7f4, #a9aaa6, #efefec, #c4c5c1, #f7f7f4, #a9aaa6, #e8e8e5, #d9dad6); box-shadow: 0 0 0 5px #bdbeba, 0 0 0 6px rgba(24,25,28,.25), 0 10px 18px -6px rgba(24,25,28,.55), inset 0 1px 0 rgba(255,255,255,.9); cursor: grab; touch-action: none; }
.knob:active { cursor: grabbing; }
.printer { background-color: #e6e6e2; background-image: linear-gradient(#f4f4f1, #d9dad6); box-shadow: inset 0 1px 0 rgba(255,255,255,.95), 0 0 0 1px rgba(24,25,28,.14), 1px 1.7px 3.6px rgba(24,25,28,.3), 6px 11px 24px -9px rgba(24,25,28,.5); }
.printer-teeth { background-image: linear-gradient(#8f908c, #c9cac6), repeating-linear-gradient(90deg, #6e6f6b 0 2px, transparent 2px 5px); background-size: 100% 6px, 100% 4px; background-position: 0 0, 0 6px; background-repeat: no-repeat; }
.slip { background-color: #f3efe4; background-image: linear-gradient(rgba(27,28,30,.025) 1px, transparent 1px), linear-gradient(90deg, rgba(27,28,30,.025) 1px, transparent 1px); background-size: 6px 6px; box-shadow: 0 6px 14px -8px rgba(24,25,28,.45); }
.slip-roll { transform: translateY(-100%); }
.slip-roll.is-printed { transform: none; transition: transform 1.6s steps(24); }
@media (prefers-reduced-motion: reduce) { .slip-roll { transform: none; transition: none; } }
*/
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowDownToLine, Scissors } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  Language: "语言",
  Rate: "时薪",
  "Your hourly rate": "你的时薪",
  "Your rate: turn the dial": "你的时薪：转动旋钮",
  "Receipt unit": "小票打印机",
  Feed: "进纸",
  Cut: "裁切",
  "What a contractor would quote": "请师傅上门的报价",
  "Estimate · rates of 05 Nov 2026": "估算 · 按 2026-11-05 价格",
  "Rooms to wire": "要布线的房间",
  "Scenes, sensors, switches": "场景、传感器、开关",
  "Parts and hubs": "零件和网关",
  "Visits per room": "每间上门次数",
  "Their hours": "师傅工时",
  "Per hour": "每小时",
  Total: "合计",
  "The Box, one payment": "Ohmfield Box，一次付清",
  "Setup calls after install: zero.": "装好后的咨询电话：零。",
  "Hire a contractor": "请师傅来装",
  "48–96 hours of theirs, at the rate on the dial": "师傅的 48–96 小时，按旋钮上的时薪算",
  "Parts and hubs:": "零件和网关：",
  "Visits per room:": "每个房间上门",
  ", each one billed": " 次，每次都收费",
  "And a weekend of yours to walk them through the house": "还要搭上你一个周末，带师傅熟悉整套房子",
  "Or get the Ohmfield Box": "或者买一台 Ohmfield Box",
  once: "买断",
  "One payment, every panel now and later": "付一次，现在和以后的面板全都有",
  "Every scene already": "每个场景都已经",
  "tested in real homes": "在真实住宅里测过",
  "Your assistant reads the panel notes, so setup questions cost": "语音助手会读面板说明，设置问题的成本",
  "next to nothing": "几乎为零",
  "Point your hub at": "把网关指向",
  ": it imports every panel,": "：它会导入全部面板，",
  "no account needed": "不用注册账号",
  "Add Ohmfield from your voice assistant's skill list in one tap.": "在语音助手的技能列表里一键添加 Ohmfield。",
  "Pair it": "去配对",
  "Other hubs": "其他网关",
  "At $149, a full refund within": "$149 的盒子，",
  "30 days": "30 天",
  ", for any reason": "内无理由全额退款",
  "The slip shows its working. Parts and hubs run $640–$1,180 for six rooms at current supplier prices. A contractor needs 5 to 10 hours a room to wire and pair, plus 2 to 4 return visits of 1.5 hours each. The box's own panels aren't billed.":
    "小票把算法都打出来了。按现在的供货价，六个房间的零件和网关要 $640–$1,180。师傅布线加配对每间要 5 到 10 小时，另外还要回访 2 到 4 次，每次 1.5 小时。盒子自带的面板不另收费。",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

// ---- pricing data ----
const RATE = { min: 20, max: 200, step: 5, initial: 60 };
const PARTS = { low: 640, high: 1180 };
const HOURS = { low: 48, high: 96 };
const usd = (n: number) => "$" + n.toLocaleString("en-US");
const totals = (rate: number) => usd(PARTS.low + rate * HOURS.low) + "–" + usd(PARTS.high + rate * HOURS.high);

const reveal = {
  initial: { opacity: 0, y: 8 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};
const ease = [0.16, 1, 0.3, 1] as const;
const at = (i: number) => ({ duration: 0.28, ease, delay: i * 0.04 });

function Lamp({ color, className = "" }: { color: string; className?: string }) {
  return <span className={`lamp ${className}`} style={{ "--lamp": color } as CSSProperties} />;
}

// ---- Dial column ----
const angleOf = (rate: number) => -135 + ((rate - RATE.min) / (RATE.max - RATE.min)) * 270;
const TICKS = Array.from({ length: 19 }, (_, i) => RATE.min + i * 10);
const LABELS = Array.from({ length: 10 }, (_, i) => RATE.min + i * 20);

function Dial({ rate, setRate, zoom }: { rate: number; setRate: (r: number) => void; zoom: number }) {
  const t = useT();
  const box = useRef<HTMLDivElement>(null);
  const clamp = (v: number) => Math.min(RATE.max, Math.max(RATE.min, v));

  const fromPointer = (e: PointerEvent<HTMLDivElement>) => {
    const r = box.current!.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const a = Math.max(-135, Math.min(135, (Math.atan2(dx, -dy) * 180) / Math.PI));
    const raw = RATE.min + ((a + 135) / 270) * (RATE.max - RATE.min);
    setRate(clamp(Math.round(raw / RATE.step) * RATE.step));
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const map: Record<string, number> = { ArrowRight: rate + 5, ArrowUp: rate + 5, ArrowLeft: rate - 5, ArrowDown: rate - 5, Home: RATE.min, End: RATE.max };
    if (e.key in map) {
      e.preventDefault();
      setRate(clamp(map[e.key]));
    }
  };

  return (
    <motion.div {...reveal} transition={at(0)} style={{ zoom }} className="flex flex-col items-center justify-center lg:self-center lg:pt-[120px]">
      <div className="flex flex-col items-center">
        <div ref={box} className="relative size-[150px]">
          {TICKS.map((v) => (
            <span key={v} className="absolute left-1/2 top-1/2 -ml-[0.75px] -mt-[3px] h-[6px] w-[1.5px] rounded-full bg-muted" style={{ transform: `rotate(${angleOf(v)}deg) translateY(-55px)` }} />
          ))}
          {LABELS.map((v) => {
            const rad = (angleOf(v) * Math.PI) / 180;
            return (
              <span key={v} className="absolute -translate-x-1/2 -translate-y-1/2 font-mono text-[8.5px] text-muted" style={{ left: 75 + Math.sin(rad) * 68, top: 75 - Math.cos(rad) * 68 }}>
                {v}
              </span>
            );
          })}
          <div
            role="slider"
            tabIndex={0}
            aria-label={t("Your hourly rate")}
            aria-valuemin={RATE.min}
            aria-valuemax={RATE.max}
            aria-valuenow={rate}
            className="knob absolute left-1/2 top-1/2 -ml-[44px] -mt-[44px] size-[88px]"
            style={{ transform: `rotate(${angleOf(rate)}deg)` }}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              fromPointer(e);
            }}
            onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && fromPointer(e)}
            onKeyDown={onKey}
          >
            <span className="absolute left-1/2 top-[9px] h-[24px] w-[3px] -translate-x-1/2 rounded-full bg-ink" />
          </div>
        </div>
        <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">{t("Rate")}</span>
      </div>
      <div className="flex flex-col items-center">
        <div className="lcd relative mt-4 flex h-[42px] w-[72px] items-center justify-end rounded-[4px] px-2 font-mono text-[24.64px] font-medium tracking-[-0.02em]">
          <span className="absolute right-2 opacity-[0.08]">$888</span>
          <span className="relative">{usd(rate)}</span>
        </div>
        <span className="mt-3 text-[12px] font-medium uppercase tracking-[0.09em] text-muted">{t("Your rate: turn the dial")}</span>
      </div>
    </motion.div>
  );
}

// ---- Printer column ----
function Row({ a, b, bold = false }: { a: string; b?: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between gap-2 ${bold ? "font-bold" : ""}`}>
      <span>{a}</span>
      {b && <span>{b}</span>}
    </div>
  );
}

function Printer({ rate, zoom }: { rate: number; zoom: number }) {
  const t = useT();
  const [printed, setPrinted] = useState(false);
  const feed = () => {
    setPrinted(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setPrinted(true)));
  };
  return (
    <motion.div {...reveal} transition={at(1)} style={{ zoom }} onViewportEnter={() => setPrinted(true)} className="hidden flex-col items-center lg:flex lg:pt-[170px]">
      <div className="printer flex h-[92px] w-[265px] flex-col rounded-[15px_15px_2.7px_2.7px]">
        <div className="flex flex-1 items-center gap-3 px-4">
          <Lamp color="#f29f05" className="size-[12px]" />
          <div>
            <div className="text-[11px] font-bold text-ink">RX-7</div>
            <div className="text-[8px] font-semibold uppercase tracking-[0.14em] text-muted">{t("Receipt unit")}</div>
          </div>
          <div className="ml-auto flex gap-1.5">
            <button type="button" onClick={feed} className="key flex h-[36px] w-[46px] flex-col items-center justify-center gap-[2px] rounded-[5.4px] text-[9px] font-bold uppercase tracking-[0.08em]">
              <ArrowDownToLine size={10} />
              {t("Feed")}
            </button>
            <button type="button" className="key flex h-[36px] w-[46px] flex-col items-center justify-center gap-[2px] rounded-[5.4px] text-[9px] font-bold uppercase tracking-[0.08em]">
              <Scissors size={10} />
              {t("Cut")}
            </button>
          </div>
        </div>
        <div className="printer-teeth mx-1 mb-1 h-[10px] rounded-b-[2px]" />
      </div>
      <div className="-mt-[2px] w-[212px] overflow-hidden">
        <div className={`slip slip-roll px-3 pb-3 pt-2 font-mono text-[9.5px] leading-[1.45] text-ink2 ${printed ? "is-printed" : ""}`}>
          <div className="text-center font-bold">OHMFIELD</div>
          <div className="text-center">{t("What a contractor would quote")}</div>
          <div className="text-center">{t("Estimate · rates of 05 Nov 2026")}</div>
          <div className="my-1.5 border-t-[3px] border-double border-ink/70" />
          <Row a={t("Rooms to wire")} b="6" bold />
          <div className="pl-2">{t("Scenes, sensors, switches")}</div>
          <Row a={t("Parts and hubs")} b="$640–$1,180" />
          <div className="my-1.5 border-t border-dashed border-ink/40" />
          <Row a={t("Visits per room")} b="2–4" />
          <Row a={t("Their hours")} b="48–96 h" />
          <Row a={t("Per hour")} b={usd(rate)} bold />
          <div className="my-1.5 border-t border-dashed border-ink/40" />
          <Row a={t("Total")} b={totals(rate)} bold />
          <div className="my-1.5 border-t-2 border-dotted border-ink/50" />
          <Row a={t("The Box, one payment")} b="$149" bold />
          <div className="pl-2">{t("Setup calls after install: zero.")}</div>
        </div>
      </div>
    </motion.div>
  );
}

// ---- Plans column ----
const B = ({ children }: { children: ReactNode }) => <b className="font-semibold text-ink">{children}</b>;
const link = "font-medium underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink";

function Plans({ rate }: { rate: number }) {
  const t = useT();
  const label = "flex items-center gap-2 text-[12px] font-semibold uppercase leading-none tracking-[0.12em] text-ink2";
  const price = "mt-3 text-[34.72px] font-bold leading-none tracking-[-0.04em] text-ink";
  const small = "mt-1.5 block text-[13px] font-medium leading-[1.35] tracking-normal text-ink2";
  const list = "mt-3 text-[14px] leading-[1.55] text-ink2";
  const li = "border-t border-ink/10 py-2.5";
  return (
    <div className="flex flex-col gap-3">
      <motion.div {...reveal} transition={at(2)} className="well rounded-[17.28px] px-[22px] pb-4 pt-5">
        <h3 className={label}>
          <Lamp color="#f29f05" />
          {t("Hire a contractor")}
        </h3>
        <p className={price}>
          <span>{totals(rate)}</span>
          <small className={small}>{t("48–96 hours of theirs, at the rate on the dial")}</small>
        </p>
        <ul className={list}>
          <li className={li}>
            {t("Parts and hubs:")} <B>$640–$1,180</B>
          </li>
          <li className={li}>
            {t("Visits per room:")} <B>2–4</B>
            {t(", each one billed")}
          </li>
          <li className={li}>{t("And a weekend of yours to walk them through the house")}</li>
        </ul>
      </motion.div>

      <motion.div {...reveal} transition={at(3)} className="plate rounded-[17.28px] px-[22px] pb-4 pt-5">
        <h3 className={label}>
          <Lamp color="#3fa34d" />
          {t("Or get the Ohmfield Box")}
        </h3>
        <p className={price}>
          <span>$149</span> {t("once")}
          <small className={small}>{t("One payment, every panel now and later")}</small>
        </p>
        <ul className={list}>
          <li className={li}>
            {t("Every scene already")} <B>{t("tested in real homes")}</B>
          </li>
          <li className={li}>
            {t("Your assistant reads the panel notes, so setup questions cost")} <B>{t("next to nothing")}</B>
          </li>
          <li className={li}>
            {t("Point your hub at")} <code className="font-mono text-[13px]">ohmfield.local/hub</code>
            {t(": it imports every panel,")} <B>{t("no account needed")}</B>
          </li>
          <li className={li}>
            {t("Add Ohmfield from your voice assistant's skill list in one tap.")}{" "}
            <a href="#" className={link}>{t("Pair it")}</a> · <a href="#" className={link}>{t("Other hubs")}</a>
          </li>
          <li className={li}>
            {t("At $149, a full refund within")} <B>{t("30 days")}</B>
            {t(", for any reason")}
          </li>
        </ul>
      </motion.div>

      <motion.p {...reveal} transition={at(4)} className="mt-2 text-[14px] leading-[1.55] text-muted">
        {t("The slip shows its working. Parts and hubs run $640–$1,180 for six rooms at current supplier prices. A contractor needs 5 to 10 hours a room to wire and pair, plus 2 to 4 return visits of 1.5 hours each. The box's own panels aren't billed.")}
      </motion.p>
    </div>
  );
}

// ---- Language switch ----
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
          className={`h-6 rounded-[6px] px-2.5 text-[11px] font-semibold ${lang === l ? "key text-ink" : "text-muted"}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");
  const [rate, setRate] = useState(RATE.initial);
  // from lg the dial and printer columns grow with the desk: zoom = desk inner width / 950 (exactly 1 at a 1440px viewport)
  const desk = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    const el = desk.current!;
    const ro = new ResizeObserver(() => {
      const cs = getComputedStyle(el);
      const inner = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      setZoom(window.matchMedia("(min-width: 1024px)").matches ? inner / 950 : 1);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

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
            <div ref={desk} className="desk relative rounded-[20.16px] p-5 lg:p-[2.6vw]">
              <div className="grid grid-cols-1 gap-[34.56px] lg:grid-cols-[1fr_1fr_1.35fr] lg:gap-[2.4vw] lg:items-start">
                <Dial rate={rate} setRate={setRate} zoom={zoom} />
                <Printer rate={rate} zoom={zoom} />
                <Plans rate={rate} />
              </div>
            </div>
            <LangSwitch />
          </div>
        </section>
      </main>
    </LangContext.Provider>
  );
}
