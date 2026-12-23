import { createContext, useContext, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { motion, MotionConfig } from "motion/react";
import { ArrowUpRight } from "lucide-react";

/* index.css: `@import "tailwindcss";` is optional. The component carries its own stylesheet and font link. */
const FONTS = "https://fonts.googleapis.com/css2?family=Exo+2:wght@800&family=Noto+Sans+SC:wght@400;700;900&family=Public+Sans:wght@400;600;700&display=swap";
const css = `
*, *::before, *::after { box-sizing: border-box; }
html, body { height: 100%; margin: 0; overflow-x: clip; background: #0a0b0c; }
.frame {
  --u: min(100svh / 900, 100vw / 806);
  --hs: max(133svh, 57vw);
  --front: 77svh;
  position: relative; width: 100%; height: 100svh; overflow: hidden; background: #0a0b0c; color: #f9f9f9;
  font-family: "Public Sans", "Noto Sans SC", sans-serif; -webkit-font-smoothing: antialiased;
}
.frame a { color: inherit; text-decoration: none; }

/* The scene keeps the photo's own shape. The truck's nose always lands on --front, its axis on the middle of the window. */
.scene {
  position: absolute; width: calc(var(--hs) * 1.7774); height: var(--hs);
  left: calc(50vw - var(--hs) * .8783); top: calc(var(--front) - var(--hs) * .643);
  transform-origin: 49.4% 64%; will-change: transform; animation: drift 48s ease-in-out infinite alternate;
}
.scene img { display: block; width: 100%; height: 100%; object-fit: cover; filter: brightness(.74) saturate(.5) contrast(1.06); }
.beam {
  position: absolute; left: 49.4%; top: 64%; width: 9%; height: 17%; transform: translateX(-50%);
  background: radial-gradient(60% 100% at 50% 0, rgba(255, 226, 178, .5), rgba(255, 214, 150, .16) 55%, transparent 100%);
  clip-path: polygon(41% 0, 59% 0, 100% 100%, 0 100%);
}
.night, .dawn, .shade { position: absolute; inset: 0; pointer-events: none; }
.backdrop { position: absolute; inset: 0; overflow: hidden; }
.night { background: rgba(14, 24, 36, .3); }
.dawn { background: linear-gradient(200deg, rgba(255, 158, 96, .3), rgba(255, 178, 130, .12) 45%, transparent 78%); opacity: 0; animation: dawn 48s ease-in-out infinite alternate; }
.shade {
  background:
    radial-gradient(46% 34% at 50% 26%, rgba(6, 8, 9, .5), transparent 100%),
    radial-gradient(30% 32% at 33% 80%, rgba(6, 8, 9, .72), transparent 100%),
    radial-gradient(30% 32% at 67% 80%, rgba(6, 8, 9, .72), transparent 100%),
    linear-gradient(rgba(6, 8, 9, .5), transparent 16%);
}
.mist { position: absolute; width: 70%; height: 34%; border-radius: 50%; background: radial-gradient(closest-side, rgba(196, 208, 216, .2), transparent); pointer-events: none; }
.mist.a { left: -18%; top: 16%; animation: mist 38s ease-in-out infinite alternate; }
.mist.b { right: -22%; top: 34%; animation: mist 46s ease-in-out infinite alternate-reverse; }

.bar { position: absolute; z-index: 2; inset: 0 0 auto; display: flex; align-items: center; justify-content: space-between; padding: clamp(16px, 1.55vw, 40px) clamp(20px, 2.8vw, 64px); }
.brand { display: flex; align-items: center; gap: 10px; font: 800 calc(22 * max(var(--u), .9px))/1 "Exo 2", sans-serif; color: #f7f5ef; }
.brand svg { width: 1.5em; height: 1.1em; }
.tools { display: flex; align-items: center; gap: clamp(18px, 2vw, 40px); font-size: calc(15 * max(var(--u), .94px)); font-weight: 600; }
.book { display: flex; align-items: center; gap: 6px; min-height: 32px; white-space: nowrap; }
.book span { background: linear-gradient(currentColor, currentColor) 0 100% / 100% 1.5px no-repeat; padding-bottom: 3px; transition: background-size .35s; }
.book svg { width: 1.1em; height: 1.1em; transition: transform .25s; }
.book:hover span { background-size: 0 1.5px; background-position: 100% 100%; }
.book:hover svg { transform: translate(2px, -2px); }
.lang { display: flex; gap: 10px; }
.lang button { all: unset; cursor: pointer; min-height: 32px; display: grid; place-items: center; color: #c9ccce; }
.lang button[aria-pressed="true"] { color: #f9f9f9; background: linear-gradient(#d6523a, #d6523a) 0 100% / 100% 1.5px no-repeat; }
.frame :is(a, button):focus-visible { outline: 2px solid #f7f5ef; outline-offset: 4px; }

.stage { position: absolute; left: 50%; top: 0; width: calc(1280 * var(--u)); height: 100%; transform: translateX(-50%); }
.eyebrow { position: absolute; top: calc(104 * var(--u)); width: 100%; margin: 0; text-align: center; font-size: calc(13.5 * max(var(--u), .9px)); line-height: 1; font-weight: 700; letter-spacing: .16em; text-indent: .16em; text-transform: uppercase; color: #f7f5ef; }
.headline { position: absolute; top: calc(134 * var(--u)); width: 100%; margin: 0; text-align: center; font: 800 calc(69.5 * var(--u))/.86 "Exo 2", "Noto Sans SC", sans-serif; letter-spacing: -.012em; text-transform: uppercase; color: #f7f5ef; text-shadow: 0 .22em .52em rgba(0, 0, 0, .5); }
.headline span { display: block; white-space: nowrap; animation: line .9s cubic-bezier(.16, 1, .3, 1) both; animation-delay: calc(.28s + var(--i) * .09s); }

.mark { position: absolute; left: calc(50% - 92 * var(--u)); top: calc(var(--front) - 172 * var(--u)); width: calc(52 * var(--u)); height: calc(52 * var(--u)); overflow: visible; fill: none; stroke: #d6523a; stroke-width: 1.7; stroke-linecap: round; }
.hand { transform-origin: 26px 26px; animation: hand 48s ease-in-out infinite alternate; }

.feature { position: absolute; top: calc(var(--front) - 90 * var(--u)); width: calc(268 * var(--u)); }
.f-left { right: calc(50% + 122 * var(--u)); text-align: right; animation: left .75s cubic-bezier(.16, 1, .3, 1) .82s both; }
.f-right { left: calc(50% + 122 * var(--u)); animation: right .75s cubic-bezier(.16, 1, .3, 1) .9s both; }
.feature svg { display: block; width: calc(40 * var(--u)); height: calc(36 * var(--u)); fill: #f9f9f9; }
.f-left svg { margin-left: auto; }
.feature h2 { margin: calc(26 * var(--u)) 0 calc(14 * var(--u)); font-size: calc(21.5 * var(--u)); line-height: 1.04; font-weight: 700; letter-spacing: -.008em; text-transform: uppercase; }
.feature h2 span { display: block; white-space: nowrap; }
.feature p { margin: 0; font-size: calc(13.75 * var(--u)); line-height: 1.45; color: #e6e8e9; text-wrap: balance; }

html[lang="zh-CN"] .headline { font-weight: 900; line-height: 1.09; letter-spacing: .04em; text-indent: .04em; top: calc(130 * var(--u)); font-size: calc(57 * var(--u)); }
html[lang="zh-CN"] .eyebrow { letter-spacing: .08em; text-indent: .08em; }
html[lang="zh-CN"] .feature h2 { letter-spacing: 0; line-height: 1.2; }
html[lang="zh-CN"] .feature p { line-height: 1.65; word-break: keep-all; }
html[lang="zh-CN"] .f-left p { margin-right: -.5em; }

@keyframes line { from { opacity: 0; transform: translateY(.26em); clip-path: inset(100% -30% 0 -30%); } to { opacity: 1; transform: none; clip-path: inset(-80% -30% -100% -30%); } }
@keyframes left { from { opacity: 0; transform: translate(-12px, 8px); } }
@keyframes right { from { opacity: 0; transform: translate(12px, 8px); } }
@keyframes drift { to { transform: scale(1.035); } }
@keyframes dawn { to { opacity: 1; } }
@keyframes mist { to { transform: translate(16%, 8%); } }
@keyframes hand { to { transform: rotate(270deg); } }

@media (max-width: 699px), (max-aspect-ratio: 1/1) {
  .frame { --u: min(100svh / 844, 100vw / 390); --hs: max(111svh, 76vw); --front: 61svh; }
  .stage { width: 100%; }
  .shade { background: linear-gradient(rgba(6, 8, 9, .6), rgba(6, 8, 9, .34) 34%, transparent 42%, transparent 54%, rgba(6, 8, 9, .82) 72%); }
  .eyebrow { top: calc(88 * var(--u)); font-size: calc(12 * var(--u)); }
  .headline { top: calc(112 * var(--u)); font-size: calc(46 * var(--u)); line-height: .88; }
  html[lang="zh-CN"] .headline { top: calc(110 * var(--u)); font-size: calc(37 * var(--u)); }
  .mark { left: calc(50% - 84 * var(--u)); top: calc(var(--front) - 96 * var(--u)); }
  .feature, .f-right { left: calc(20 * var(--u)); right: calc(20 * var(--u)); width: auto; text-align: left; padding-left: calc(56 * var(--u)); }
  .f-left { top: calc(568 * var(--u)); }
  .f-right { top: calc(702 * var(--u)); }
  .feature svg { position: absolute; left: 0; top: 0; }
  .feature h2 { margin: 0 0 calc(8 * var(--u)); font-size: calc(20 * var(--u)); }
  .feature p { font-size: calc(14.5 * var(--u)); max-width: 21em; }
}
@media (prefers-reduced-motion: reduce) {
  .frame *, .frame *::before { animation: none !important; transition: none !important; }
}
/* motion/react runs these entrances, so the CSS versions are off */
.headline span, .f-left, .f-right { animation: none; }
`;

const ZH: Record<string, string> = {
  "Owlroad · Night freight": "Owlroad · 夜间货运",
  "White articulated lorry seen from above on a narrow road through dark forest": "俯拍：一辆白色半挂货车行驶在穿过深色森林的窄路上",
  "Language": "语言",
  "Book a run": "预订一趟",
  "Night freight, 9pm to 6am": "夜间货运，晚九点到早六点",
  "Loaded": "天黑装车",
  "after dark,": "连夜赶路",
  "there before": "你开门前",
  "you open.": "货已到店",
  "One driver,": "一名司机",
  "dock to dock": "从头送到尾",
  "The person who loads your pallets is the person who hands them over. No depot in between.": "谁装的货，就由谁交到对方手上，中途不进中转仓。",
  "Three texts": "早饭之前",
  "before breakfast": "收到三条消息",
  "You hear from us when the doors shut, at the halfway stop and when your goods are inside.": "关上车厢门时、中途休息时、货物入库时，我们都会告诉你。"
};

type Lang = "en" | "zh";
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = () => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

const EASE = [0.16, 1, 0.3, 1] as const;
const PHOTO = "https://images.pexels.com/photos/10841111/pexels-photo-10841111.jpeg?auto=compress&cs=tinysrgb&w=2600";
const HEADLINE = ["Loaded", "after dark,", "there before", "you open."];
const FEATURES = [
  {
    side: "f-left", from: -12, delay: 0.82,
    icon: "M0 4h11v28H0zM29 4h11v28H29zM14 16.5h3v3h-3zM18.5 16.5h3v3h-3zM23 16.5h3v3h-3z",
    title: ["One driver,", "dock to dock"],
    text: "The person who loads your pallets is the person who hands them over. No depot in between.",
  },
  {
    side: "f-right", from: 12, delay: 0.9,
    icon: "M0 0h22v9H5l-5 3zM9 13h22v9H14l-5 3zM18 26h22v9H23l-5 1z",
    title: ["Three texts", "before breakfast"],
    text: "You hear from us when the doors shut, at the halfway stop and when your goods are inside.",
  },
];

/** Photo, headlight, night and dawn washes, mist. The 48s dawn wash runs in step with the clock hand. */
function Backdrop() {
  const t = useT();
  return (
    <div className="backdrop">
      <div className="scene">
        <img src={PHOTO} alt={t("White articulated lorry seen from above on a narrow road through dark forest")} width={2600} height={1463} fetchPriority="high" />
        <i className="beam" />
      </div>
      <div className="night" />
      <div className="dawn" />
      <i className="mist a" /><i className="mist b" />
      <div className="shade" />
    </div>
  );
}

function Bar() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const option = (id: Lang, label: string): ReactNode => (
    <button type="button" data-lang={id} aria-pressed={lang === id} onClick={() => setLang(id)}>{label}</button>
  );
  return (
    <header className="bar">
      <a className="brand" href="#top">
        <svg viewBox="0 0 30 22" aria-hidden="true">
          <path fill="#f7f5ef" fillRule="evenodd" d="M8 0a8 8 0 0 1 7 4 8 8 0 1 1 0 8 8 8 0 1 1-7-12Zm0 4.6a3.4 3.4 0 1 0 0 6.8a3.4 3.4 0 0 0 0-6.8Zm14 0a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Z" />
          <path fill="#d6523a" d="M11.6 15.5h6.8L15 22z" />
        </svg>
        <span>Owlroad</span>
      </a>
      <div className="tools">
        <a className="book" href="mailto:nights@owlroad.example"><span>{t("Book a run")}</span><ArrowUpRight strokeWidth={2} aria-hidden /></a>
        <div className="lang" role="group" aria-label={t("Language")}>{option("en", "EN")}{option("zh", "中文")}</div>
      </div>
    </header>
  );
}

function Stage() {
  const t = useT();
  return (
    <main className="stage">
      <p className="eyebrow">{t("Night freight, 9pm to 6am")}</p>
      <h1 className="headline">
        {HEADLINE.map((line, i) => (
          <motion.span
            key={line} style={{ "--i": i } as CSSProperties}
            initial={{ opacity: 0, y: "0.26em", clipPath: "inset(100% -30% 0% -30%)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(-80% -30% -100% -30%)" }}
            transition={{ duration: 0.9, delay: 0.28 + i * 0.09, ease: EASE }}
          >
            {t(line)}
          </motion.span>
        ))}
      </h1>
      <svg className="mark" viewBox="0 0 52 52" aria-hidden="true">
        <path d="M3 26a23 23 0 1 1 23 23" />
        <g className="hand"><path d="M26 26H13" /><circle cx="26" cy="26" r="2.4" fill="#d6523a" /></g>
      </svg>
      {FEATURES.map((f) => (
        <motion.section
          key={f.side} className={`feature ${f.side}`}
          initial={{ opacity: 0, x: f.from, y: 8 }} animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.75, delay: f.delay, ease: EASE }}
        >
          <svg viewBox="0 0 40 36" aria-hidden="true"><path d={f.icon} /></svg>
          <h2>{f.title.map((line) => <span key={line}>{t(line)}</span>)}</h2>
          <p>{t(f.text)}</p>
        </motion.section>
      ))}
    </main>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => { try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; } });
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    try { localStorage.setItem("lang", lang); } catch { /* storage is blocked in some frames */ }
  }, [lang]);
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <link rel="stylesheet" href={FONTS} />
      <style>{css}</style>
      <MotionConfig reducedMotion="user">
        <div className="frame"><Backdrop /><Bar /><Stage /></div>
      </MotionConfig>
    </LangContext.Provider>
  );
}
