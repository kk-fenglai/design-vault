/* index.css
@import url("https://fonts.googleapis.com/css2?family=Barlow:wght@400;700&family=IBM+Plex+Mono:wght@400&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Noto+Sans+SC:wght@400;700&family=Noto+Serif+SC:wght@700;900&display=swap");

@import "tailwindcss";
@theme inline {
  --font-sans: "Barlow", "Noto Sans SC", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-display: "Playfair Display", "Noto Serif SC", Georgia, serif;
  --color-page: #040c16;
  --color-panel: #07101d;
  --color-field: #08101c;
  --color-cream: #eef3ff;
  --color-amber: #faa80f;
  --color-cyan: #00c8e8;
  --color-soft: rgba(200, 225, 255, 0.78);
  --color-faint: rgba(200, 225, 255, 0.55);
  --color-line-soft: rgba(200, 225, 255, 0.06);
  --color-line-mid: rgba(200, 225, 255, 0.12);
}
html { background: #040c16; color: #eef3ff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .ledger-title { line-height: 1.3; }

.float-card { opacity: 0; transform: translateY(16px); transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s; }
.float-card.is-shown { opacity: 1; transform: translateY(0); }
.lang-btn { font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 10px; line-height: 15px; letter-spacing: 0.1em; text-transform: uppercase; padding: 3px 8px; color: rgba(200, 225, 255, 0.55); background: transparent; border: 0; cursor: pointer; transition: color 0.15s, background-color 0.15s; }
.lang-btn:hover { color: #eef3ff; }
.lang-btn[aria-pressed="true"] { color: #040c16; background: #00c8e8; }
@media (prefers-reduced-motion: reduce) { .float-card { transition: none; } }
*/
import { createContext, useContext, useEffect, useRef, useState, type FormEvent } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { X } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Brimwater · Reservoir Ledger": "Brimwater · 水库台账",
  "Every reservoir in the network": "供水网络里的每一座水库",
  "The six reservoirs that supply Fennmoor": "为 Fennmoor 供水的六座水库",
  "Fennmoor draws nearly all of its water from six reservoirs in the Tarnby Basin supply network. Greyfell alone holds more than half of the total capacity; the two Skelly reservoirs sit closest to the city. Today the combined system stands at": "Fennmoor 几乎全部用水都来自 Tarnby Basin 供水网络里的六座水库。其中 Greyfell 一座就占了总库容的一半以上；两座 Skelly 水库离市区最近。目前全系统合计蓄水率为",
  ".": "。",
  "Per-reservoir figures below — 8 November 2026 · Source: Fennmoor Water Board daily reading ·": "以下为各水库数据 — 2026 年 11 月 8 日 · 来源：Fennmoor Water Board 每日读数 ·",
  "How we collect this data": "数据是怎么来的",
  "% · 412 Mm³ at full · -9% year-on-year": "% · 满库 4.12 亿立方米 · 同比 -9%",
  "% · 148 Mm³ at full · -38% year-on-year": "% · 满库 1.48 亿立方米 · 同比 -38%",
  "% · 118 Mm³ at full · -4% year-on-year": "% · 满库 1.18 亿立方米 · 同比 -4%",
  "% · 64 Mm³ at full · -3% year-on-year": "% · 满库 6400 万立方米 · 同比 -3%",
  "% · 29 Mm³ at full · -41% year-on-year": "% · 满库 2900 万立方米 · 同比 -41%",
  "% · 27 Mm³ at full · -2% year-on-year": "% · 满库 2700 万立方米 · 同比 -2%",
  "Fed by the Ashwell River. Currently at 68% of full storage, vs 77% in the same week last year.": "由 Ashwell River 补水。目前蓄水率 68%，去年同一周是 77%。",
  "Fed by the Moss Water. Currently at 57% of full storage, vs 95% in the same week last year.": "由 Moss Water 补水。目前蓄水率 57%，去年同一周是 95%。",
  "Fed by the Bracken River. Currently at 91% of full storage, vs 95% in the same week last year.": "由 Bracken River 补水。目前蓄水率 91%，去年同一周是 95%。",
  "Fed by the Wenlow Beck. Currently at 81% of full storage, vs 84% in the same week last year.": "由 Wenlow Beck 补水。目前蓄水率 81%，去年同一周是 84%。",
  "Fed by the Skelly River. Currently at 44% of full storage, vs 85% in the same week last year.": "由 Skelly River 补水。目前蓄水率 44%，去年同一周是 85%。",
  "Fed by the Skelly River. Currently at 97% of full storage, vs 99% in the same week last year.": "由 Skelly River 补水。目前蓄水率 97%，去年同一周是 99%。",
  "Full page →": "详情页 →",
  "Fennmoor reservoir levels →": "Fennmoor 水库水位 →",
  "Dry-day forecast →": "断水日预测 →",
  "The water outlook to 2035 →": "2035 年供水展望 →",
  "How to save water →": "怎样省水 →",
  "Why demand matters →": "为什么用水量很关键 →",
  "What is La Niña? →": "什么是拉尼娜？ →",
  "La Niña 2026 and the reservoirs →": "2026 拉尼娜与水库 →",
  "Fennmoor rainfall by month →": "Fennmoor 逐月降雨 →",
  "The 2019 drought, a data case study →": "2019 年大旱：一份数据案例 →",
  "Pumping and grid energy use →": "抽水与电网能耗 →",
  "Supply interruptions →": "停水通知 →",
  "Data sources →": "数据来源 →",
  "Newsletter · Weekly": "简报 · 每周一封",
  "The Brimwater brief,": "Brimwater 水情简报，",
  "in your inbox.": "每周送到你邮箱。",
  "One short email a week — what flowed in, what flowed out, and what the sky is bringing next.": "每周一封短邮件：进了多少水、用了多少水，接下来天上会下什么。",
  "Email address": "邮箱地址",
  "Subscribe": "订阅",
  "Hide newsletter": "收起订阅卡",
  "Thanks — you're on the list.": "谢谢，已加入订阅名单。",
  "Language": "语言"
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const RESERVOIRS = [
  { name: "Greyfell Reservoir", pct: 68, capacity: 412, change: -9, note: "Fed by the Ashwell River. Currently at 68% of full storage, vs 77% in the same week last year." },
  { name: "Mossvale Reservoir", pct: 57, capacity: 148, change: -38, note: "Fed by the Moss Water. Currently at 57% of full storage, vs 95% in the same week last year." },
  { name: "Brackenfold Reservoir", pct: 91, capacity: 118, change: -4, note: "Fed by the Bracken River. Currently at 91% of full storage, vs 95% in the same week last year." },
  { name: "Wenlow Reservoir", pct: 81, capacity: 64, change: -3, note: "Fed by the Wenlow Beck. Currently at 81% of full storage, vs 84% in the same week last year." },
  { name: "Skelly Lower Reservoir", pct: 44, capacity: 29, change: -41, note: "Fed by the Skelly River. Currently at 44% of full storage, vs 85% in the same week last year." },
  { name: "Skelly Upper Reservoir", pct: 97, capacity: 27, change: -2, note: "Fed by the Skelly River. Currently at 97% of full storage, vs 99% in the same week last year." },
];

const LINKS = [
  "Fennmoor reservoir levels →",
  "Dry-day forecast →",
  "The water outlook to 2035 →",
  "How to save water →",
  "Why demand matters →",
  "What is La Niña? →",
  "La Niña 2026 and the reservoirs →",
  "Fennmoor rainfall by month →",
  "The 2019 drought, a data case study →",
  "Pumping and grid energy use →",
  "Supply interruptions →",
  "Data sources →",
];

// Counts 0 → value over 1.4s (ease-out cubic) once `start` turns true.
function CountUp({ to, decimals = 0, delay = 0, start }: { to: number; decimals?: number; delay?: number; start: boolean }) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(to);
  useEffect(() => {
    if (!start || reduce) return;
    let raf = 0;
    let t0: number | null = null;
    const step = (ts: number) => {
      if (t0 === null) t0 = ts + delay * 1000;
      const p = Math.min(Math.max((ts - t0) / 1400, 0), 1);
      setValue(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    setValue(0);
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, reduce, to, delay]);
  return <>{decimals ? value.toFixed(decimals) : Math.round(value)}</>;
}

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="absolute right-6 top-[-4px] z-20 flex border border-line-soft bg-page md:right-10">
      {(["en", "zh"] as const).map((l) => (
        <button key={l} type="button" className="lang-btn" data-lang={l} aria-pressed={lang === l} onClick={() => setLang(l)}>
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function NewsletterCard({ shown }: { shown: boolean }) {
  const t = useT();
  const [open, setOpen] = useState(true);
  const [sent, setSent] = useState(false);
  if (!open) return null;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true); // no network request in the template
  };
  return (
    <aside className={`float-card absolute bottom-0 right-0 z-10 hidden w-[320px] border border-t-2 border-line-mid border-t-amber bg-panel px-[22px] pb-[18px] pt-[22px] text-cream shadow-[0_12px_32px_rgba(0,0,0,0.35)] md:block ${shown ? "is-shown" : ""}`}>
      <button type="button" aria-label={t("Hide newsletter")} onClick={() => setOpen(false)} className="absolute right-[10px] top-[10px] flex h-[26px] w-[26px] items-center justify-center text-faint transition-colors duration-[180ms] hover:text-cream">
        <X size={14} />
      </button>
      <div className="mb-[10px] font-mono text-[9.5px] uppercase tracking-[0.18em] text-amber">{t("Newsletter · Weekly")}</div>
      <h3 className="mb-2 font-display text-[22px] font-bold italic leading-[1.1] tracking-[-0.012em] text-cream">
        {t("The Brimwater brief,")}
        <br />
        {t("in your inbox.")}
      </h3>
      <p className="mb-[14px] text-[13px] leading-[1.5] text-soft">{t("One short email a week — what flowed in, what flowed out, and what the sky is bringing next.")}</p>
      <form onSubmit={submit}>
        <div className="flex border border-line-mid bg-field focus-within:border-amber">
          <input type="email" required placeholder="you@example.com" aria-label={t("Email address")} className="min-w-0 flex-1 bg-transparent px-3 py-[10px] font-mono text-[12.5px] text-cream outline-none placeholder:text-faint" />
          <button type="submit" className="border-l border-line-mid px-[14px] font-mono text-[10px] uppercase tracking-[0.16em] text-amber transition-colors duration-[180ms] hover:bg-amber hover:text-page">
            {t("Subscribe")}
          </button>
        </div>
        {sent && <p className="mt-2 font-display text-[13px] italic text-faint">{t("Thanks — you're on the list.")}</p>}
      </form>
    </aside>
  );
}

function Ledger() {
  const t = useT();
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const sectionInView = useInView(sectionRef, { once: true });
  const listInView = useInView(listRef, { once: true, amount: 0.3 });
  const [cardShown, setCardShown] = useState(false);
  useEffect(() => {
    if (!sectionInView) return;
    const id = setTimeout(() => setCardShown(true), 600);
    return () => clearTimeout(id);
  }, [sectionInView]);

  return (
    <section ref={sectionRef} className="relative mx-auto w-full max-w-[1280px] px-6 md:px-10">
      <div className="mb-3 border-b border-line-soft pb-2 font-mono text-[11px] uppercase leading-[16.5px] tracking-[0.1em] text-faint">{t("Every reservoir in the network")}</div>
      <h2 className="ledger-title mb-3 font-display text-[28px] font-black leading-[0.94] tracking-[-0.025em] text-cream md:text-[56px]">{t("The six reservoirs that supply Fennmoor")}</h2>
      <p className="mb-8 max-w-3xl text-[14px] leading-[1.55] text-soft md:text-[17px]">
        {t("Fennmoor draws nearly all of its water from six reservoirs in the Tarnby Basin supply network. Greyfell alone holds more than half of the total capacity; the two Skelly reservoirs sit closest to the city. Today the combined system stands at")}{" "}
        <strong className="font-bold text-cream">
          <CountUp to={71.4} decimals={1} start={listInView} />%
        </strong>
        {t(".")}
      </p>
      <p className="mb-8 font-mono text-[10px] uppercase leading-[15px] tracking-[0.1em] text-faint opacity-[0.78]">
        {t("Per-reservoir figures below — 8 November 2026 · Source: Fennmoor Water Board daily reading ·")}{" "}
        <a href="#" className="text-cyan hover:underline">{t("How we collect this data")}</a>
      </p>
      <ul ref={listRef} className="grid grid-cols-1 gap-x-10 gap-y-5 md:grid-cols-2">
        {RESERVOIRS.map((r, i) => (
          <li key={r.name} className="border-l-2 border-line-soft pl-4">
            <h3 className="font-display text-[20px] font-bold leading-tight text-cream md:text-[26px]">
              <a href="#" className="hover:underline">{r.name}</a>
            </h3>
            <div className="mt-1 font-mono text-[11px] uppercase leading-[16.5px] tracking-[0.1em] text-faint">
              <CountUp to={r.pct} delay={i * 0.08} start={listInView} />
              {t(`% · ${r.capacity} Mm³ at full · ${r.change}% year-on-year`)}
            </div>
            <p className="mt-1 text-[14px] leading-[1.5] text-soft">
              {t(r.note)}{" "}
              <a href="#" className="text-cyan hover:underline">{t("Full page →")}</a>
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-line-soft pt-4 font-mono text-[10px] uppercase leading-[15px] tracking-[0.1em]">
        {LINKS.map((l) => (
          <a key={l} href="#" className="text-cyan hover:underline">{t(l)}</a>
        ))}
      </div>
      <NewsletterCard shown={cardShown} />
      <LangSwitch />
    </section>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem("lang") === "zh" ? "zh" : "en";
    } catch {
      return "en";
    }
  });
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="flex min-h-screen flex-col justify-center bg-page py-[10vh] font-sans text-cream">
        <Ledger />
      </main>
    </LangContext.Provider>
  );
}
