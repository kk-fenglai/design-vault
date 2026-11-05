/* index.css
@import url("https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Geist+Mono:wght@500&family=Noto+Sans+SC:wght@400;500;700&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Instrument Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-page: #d8d7d2;
  --color-well: #d3d4d0;
  --color-plate: #e6e6e2;
  --color-paper: #f2f2ef;
  --color-ink: #1b1c1e;
  --color-ink2: #26272a;
  --color-muted: #45474b;
  --color-vfd: #080b0b;
  --color-vfdink: #c6f3ea;
  --color-green: #3fa34d;
  --color-amber: #f29f05;
  --breakpoint-3xl: 100rem;
}
html { background: #d8d7d2; color: #1b1c1e; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .foot-title { line-height: 1.3; }

.rail { background-color: #e6e6e2; box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 0 0 1px rgba(24,25,28,.094), 0 30px 60px -36px rgba(24,25,28,.48); }
.cell { background-color: #f2f2ef; box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 0 0 1px rgba(27,28,30,.16); }
.well { background-color: #d3d4d0; background-image: linear-gradient(#b6b7b4, #d3d4d0 55%); box-shadow: inset 0 3px 3px -2px rgba(24,25,28,.62), inset 0 9px 12px -9px rgba(24,25,28,.43), inset 0 0 0 1px rgba(24,25,28,.11), inset 0 -1px 0 rgba(255,255,255,.54), 0 1px 0 rgba(255,255,255,.9); }
.vfd { background-color: #080b0b; box-shadow: inset 0 2px 8px rgba(0,0,0,.8), 0 1px 0 rgba(255,255,255,.9); color: #c6f3ea; text-shadow: 0 0 6px rgba(198,243,234,.35); }
.key { background-color: transparent; background-image: radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,.9), rgba(255,255,255,0) 60%), linear-gradient(#f2f2ef, #e1e1dd); box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 2px 0 #646561, 0 3px 2px rgba(24,25,28,.34), 0 8px 12px -6px rgba(24,25,28,.24); color: #1b1c1e; transition: transform 70ms cubic-bezier(.2,.7,.2,1), box-shadow 70ms cubic-bezier(.2,.7,.2,1), filter 120ms ease; }
.key-dark { background-image: radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,.1), rgba(255,255,255,0) 60%), linear-gradient(#2d2e31, #1e1f21); box-shadow: inset 0 1px 0 rgba(255,255,255,.14), 0 2px 0 #070708, 0 3px 2px rgba(24,25,28,.34), 0 8px 12px -6px rgba(24,25,28,.24); color: #efede8; }
.key:hover { filter: brightness(1.03); }
.key:active { transform: translateY(2px); box-shadow: inset 0 1px 0 rgba(255,255,255,.6), 0 0 0 #646561, 0 1px 1px rgba(24,25,28,.3); }
.lamp { display: inline-block; width: 7px; height: 7px; flex: none; border-radius: 50%; background-color: var(--lamp); background-image: radial-gradient(circle at 35% 30%, rgba(255,255,255,.85), rgba(255,255,255,0) 45%); box-shadow: 0 0 0 1px rgba(0,0,0,.2), 0 0 6px 1px color-mix(in srgb, var(--lamp) 70%, transparent), 0 0 14px 2px color-mix(in srgb, var(--lamp) 30%, transparent); }
.lamp-off { background-color: #b9c2b6; background-image: radial-gradient(circle at 35% 30%, rgba(255,255,255,.25), rgba(255,255,255,0) 55%); box-shadow: inset 0 1px 1.5px rgba(0,0,0,.45), 0 1px 0 rgba(255,255,255,.9); }
.rod { background: linear-gradient(90deg, #8f908c, #e6e6e2 45%, #9fa09c); }
.cap { background: linear-gradient(90deg, #7d7e7a, #d9dad6 45%, #8f908c); }
.shade { border-radius: 90px 90px 6px 6px / 80px 80px 6px 6px; background: linear-gradient(100deg, #8f908c, #d9dad6 38%, #c4c5c1 60%, #8f908c); box-shadow: inset 0 2px 0 rgba(255,255,255,.6), 0 18px 30px -18px rgba(24,25,28,.55); }
.rim { border-radius: 50%; background: radial-gradient(ellipse at 50% 30%, #fbe3b4, #e9a65a 55%, #b77a3c); box-shadow: inset 0 -2px 0 rgba(24,25,28,.3); transition: filter .3s ease; }
.bulb { border-radius: 50%; background: radial-gradient(circle at 45% 40%, #fffdf6, #f7dfae 60%, #e2b46e); transition: opacity .3s ease; }
.glow { background: radial-gradient(closest-side, rgba(242,159,5,.22), rgba(242,159,5,0)); transition: opacity .3s ease; pointer-events: none; }
.is-off .rim { filter: grayscale(1) brightness(.85); }
.is-off .bulb { opacity: .35; }
.is-off .glow { opacity: 0; }
.cord { background: linear-gradient(90deg, #9fa09c, #e6e6e2, #9fa09c); transition: transform 160ms cubic-bezier(.2,.7,.2,1); }
.bead { border-radius: 50% 50% 45% 45%; background: radial-gradient(circle at 40% 35%, #f4f4f1, #8f908c); box-shadow: 0 2px 3px rgba(24,25,28,.35); }
.is-pulled .cord-group { transform: translateY(12px); }
.cord-group { transition: transform 160ms cubic-bezier(.2,.7,.2,1); }
@media (prefers-reduced-motion: reduce) { .cord-group, .rim, .bulb, .glow { transition: none; } }
*/
import { createContext, useContext, useEffect, useMemo, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import { ChevronDown, Code, Hammer, MessageCircle, Newspaper, Package, Radio, ShieldCheck, Zap, type LucideIcon } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  Language: "语言",
  "That's every panel. Tug the cord before you go.": "面板就这些，走前拉下灯绳。",
  "The cord turns the lamp above on and off, nothing more.": "灯绳只管这盏灯的开关，别的不管。",
  "Pull the lamp cord": "拉灯绳",
  "Control panels for homes that like knobs, for people and their assistants.": "给喜欢旋钮的家准备的控制面板，人和语音助手都能用。",
  "Featured in": "报道过我们的",
  "Pick of the week": "本周精选",
  "Reviewed on Homebench": "Homebench 测评通过",
  "Early boxes": "首批盒子",
  "Until 31 Jan ·": "截至 1 月 31 日 · 还剩",
  days: "天",
  Product: "产品",
  Panels: "面板",
  Scenes: "场景",
  Pricing: "价格",
  Changelog: "更新日志",
  Roadmap: "路线图",
  Learn: "学习",
  "Setup guide": "安装指南",
  Docs: "文档",
  Journal: "随笔",
  "Own it": "拥有它",
  "Early box": "预订首批",
  Legal: "法律",
  License: "许可",
  Terms: "条款",
  Privacy: "隐私",
  Account: "账户",
  "Sign in": "登录",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

// ---- data ----
type Group = { title: string; links: string[]; dark?: boolean };
const DECK: Group[][] = [
  [{ title: "Product", links: ["Panels", "Scenes", "Pricing", "Changelog", "Roadmap"] }],
  [
    { title: "Learn", links: ["Setup guide", "Docs", "Journal"] },
    { title: "Own it", links: ["Early box"] },
  ],
  [
    { title: "Legal", links: ["License", "Terms", "Privacy"] },
    { title: "Account", links: ["Sign in"], dark: true },
  ],
];
const LISTINGS: [LucideIcon, string][] = [
  [Newspaper, "Makerlog"],
  [Hammer, "Homebench"],
  [Radio, "Wirecut"],
  [Package, "Kitstand"],
];
const daysUntilJan31 = () => {
  const now = new Date();
  let end = new Date(now.getFullYear(), 0, 31, 23, 59, 59);
  if (now > end) end = new Date(now.getFullYear() + 1, 0, 31, 23, 59, 59);
  return Math.ceil((end.getTime() - now.getTime()) / 86400000);
};

const reveal = (i: number) => ({
  initial: { opacity: 0, y: 8 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] as const, delay: i * 0.04 },
});
const lampStyle = (c: string) => ({ "--lamp": c }) as CSSProperties;

function Lamp() {
  const t = useT();
  const [on, setOn] = useState(true);
  const [pulled, setPulled] = useState(false);
  const pull = () => {
    setOn((v) => !v);
    setPulled(true);
    setTimeout(() => setPulled(false), 260);
  };
  const center = "absolute left-[84px] -translate-x-1/2";
  return (
    <div className={`relative h-[300px] lg:h-auto ${on ? "" : "is-off"} ${pulled ? "is-pulled" : ""}`}>
      <div className={`rod ${center} bottom-[calc(100%-30px)] h-[calc(10vh+30px)] w-[6px]`} />
      <div className={`cap ${center} top-[22px] h-[14px] w-[24px] rounded-[3px]`} />
      <div className={`glow ${center} top-[60px] h-[260px] w-[300px]`} />
      <div className={`shade ${center} top-[34px] h-[78px] w-[170px]`} />
      <div className={`rim ${center} top-[100px] h-[26px] w-[166px]`} />
      <div className={`bulb ${center} top-[92px] h-[30px] w-[30px]`} />
      <div className="cord-group absolute left-[120px] top-[108px] flex flex-col items-center">
        <span className="cord h-[176px] w-[3px] rounded-full" />
        <button type="button" aria-label={t("Pull the lamp cord")} aria-pressed={!on} onClick={pull} className="bead -mt-[2px] h-[16px] w-[12px] text-[13px] font-semibold" />
      </div>
    </div>
  );
}

function BrandCell() {
  const t = useT();
  const badge = "inline-flex h-[36px] items-center gap-2 rounded-[6px] border-[1.5px] px-2.5 text-[11px] font-bold leading-[1.05]";
  return (
    <div className="cell rounded-[4.32px] p-4 lg:h-[207px] 3xl:h-auto">
      <div className="flex items-center gap-2.5 text-[18.2px] font-bold leading-none tracking-[0.14em] text-ink">
        <span className="lamp" style={lampStyle("#3fa34d")} />
        <svg viewBox="0 0 24 24" fill="none" className="size-[18px]" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="#1b1c1e" strokeWidth="2" />
          <path d="M12 5.5v6.5" stroke="#1b1c1e" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="12" cy="12" r="2.2" fill="#1b1c1e" />
        </svg>
        OHMFIELD
      </div>
      <p className="mt-3 text-[14.5px] leading-[1.55] text-ink2">{t("Control panels for homes that like knobs, for people and their assistants.")}</p>
      <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[13px] leading-[1.55] text-muted">
        {t("Featured in")}
        {LISTINGS.map(([Icon, name]) => (
          <a key={name} href="#" className="inline-flex items-center gap-1.5 text-ink2 transition-colors hover:text-ink">
            <Icon size={13} strokeWidth={2} />
            {name}
          </a>
        ))}
      </p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        <a href="#" className={`${badge} border-[#c97f04] text-[#c97f04]`}>
          <Zap size={16} />
          <span className="max-w-[70px]">{t("Pick of the week")}</span>
        </a>
        <a href="#" className={`${badge} border-muted text-muted`}>
          <ShieldCheck size={16} />
          <span className="max-w-[86px]">{t("Reviewed on Homebench")}</span>
        </a>
      </div>
    </div>
  );
}

function StatusScreen() {
  const t = useT();
  const days = useMemo(daysUntilJan31, []);
  const link = "inline-flex items-center gap-2 transition-colors hover:text-white";
  return (
    <div className="vfd flex flex-col justify-between rounded-[4.32px] p-4 font-mono text-[13.6px] font-medium uppercase leading-[1.5] lg:col-start-2 lg:row-start-1 lg:h-[207px] 3xl:col-start-3 3xl:h-auto">
      <div className="flex justify-between">
        <span>{t("Early boxes")}</span>
        <span>37/40</span>
      </div>
      <div className="flex gap-6 py-4 tracking-[0.04em]">
        <a href="#" className={link}>
          <Code size={14} />
          GitHub
        </a>
        <a href="#" className={link}>
          <MessageCircle size={14} />
          Discord
        </a>
      </div>
      <div className="flex items-center justify-between text-vfdink/60">
        <span>
          {t("Until 31 Jan ·")} {days} {t("days")}
        </span>
        <span className="lamp" style={lampStyle("#3fa34d")} />
      </div>
    </div>
  );
}

function DeckGroup({ g }: { g: Group }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const key = "key flex h-[38px] items-center rounded-[7px] px-4 text-[13px] font-semibold tracking-[0.01em]";
  return (
    <div>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between text-[12px] font-semibold uppercase leading-none tracking-[0.12em] text-ink2 lg:pointer-events-none">
        {t(g.title)}
        <ChevronDown size={14} className={`transition-transform lg:hidden ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`mt-2.5 flex-col gap-2 ${open ? "flex" : "hidden"} lg:flex`}>
        {g.links.map((l) =>
          g.dark ? (
            <button key={l} type="button" className={`${key} key-dark`}>
              {t(l)}
            </button>
          ) : (
            <a key={l} href="#" className={key}>
              {t(l)}
            </a>
          ),
        )}
      </div>
    </div>
  );
}

function Device() {
  return (
    <motion.div {...reveal(2)} className="rail mt-6 rounded-[20.16px] p-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 3xl:grid-cols-[1fr_2fr_1fr]">
        <BrandCell />
        <div className="well rounded-[4.32px] p-4 lg:col-span-2 3xl:col-span-1 3xl:col-start-2 3xl:row-start-1">
          <div className="grid grid-cols-1 gap-x-3 gap-y-4 lg:grid-cols-3">
            {DECK.map((col, i) => (
              <div key={i} className="flex flex-col gap-4">
                {col.map((g) => (
                  <DeckGroup key={g.title} g={g} />
                ))}
              </div>
            ))}
          </div>
        </div>
        <StatusScreen />
      </div>
    </motion.div>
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
  const t = (s: string) => (lang === "zh" ? ZH[s] ?? s : s);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="relative min-h-screen bg-page font-sans text-ink">
        <footer className="relative px-5 py-[10vh] lg:px-[150px]">
          <div className="relative mx-auto lg:px-[4vw]">
            <div className="grid grid-cols-1 gap-[43.2px] lg:grid-cols-[1fr_3fr] lg:gap-[3vw]">
              <Lamp />
              <div>
                <motion.h2 {...reveal(0)} className="foot-title max-w-[519px] lg:max-w-[36vw] text-[28px] font-bold leading-[1.02] tracking-[-0.035em] text-ink lg:text-[2.4vw]">
                  {t("That's every panel. Tug the cord before you go.")}
                </motion.h2>
                <motion.p {...reveal(1)} className="mt-3 text-[16px] leading-[1.55] text-ink2 lg:text-[calc(12px+0.35vw)]">
                  {t("The cord turns the lamp above on and off, nothing more.")}
                </motion.p>
                <Device />
                <div className="mt-4 flex items-center justify-between px-1 text-[12px] font-semibold leading-[1.3] tracking-[0.1em] text-muted">
                  <span className="uppercase">© MMXXVI</span>
                  <span className="flex items-center gap-2">
                    <span className="lamp lamp-off" />
                    Ohmfield Works
                  </span>
                </div>
              </div>
            </div>
            <LangSwitch />
          </div>
        </footer>
      </div>
    </LangContext.Provider>
  );
}
