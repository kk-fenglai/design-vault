/* index.css
@import url("https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400&family=Noto+Sans+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-condensed: "Roboto Condensed", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ink: #ebffff;
  --color-haze: #d6e8ff;
  --color-night: #0a0e14;
}
html { background: #000000; color: #ebffff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }

.lang-switch { position: absolute; top: 12px; right: 12px; z-index: 20; display: flex; gap: 2px; padding: 2px; border: 1px solid rgba(235, 255, 255, 0.45); border-radius: 9999px; }
.lang-switch button { height: 22px; padding: 0 9px; border: 0; border-radius: 9999px; background: transparent; color: #d6e8ff; font: 400 10px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; letter-spacing: 0.5px; text-transform: uppercase; cursor: pointer; transition: background-color 0.35s cubic-bezier(0.16, 1, 0.3, 1), color 0.35s cubic-bezier(0.16, 1, 0.3, 1); }
.lang-switch button:hover { color: #ebffff; }
.lang-switch button[aria-pressed="true"] { background: #ebffff; color: #000000; }
@media (min-width: 1024px) { .lang-switch { top: 24px; right: 24px; } }

@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
.twinkle { animation: blink 2.5s ease infinite; }
@media (prefers-reduced-motion: reduce) { .twinkle { animation: none; } }
*/
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Larkspur Holdings · Principles": "Larkspur Holdings · 四条原则",
  "Larkspur Holdings principles": "Larkspur Holdings 的四条原则",
  Language: "语言",
  "What We Hold True": "我们坚信",
  "Signal Over Noise": "信号胜过噪音",
  "Slow, Then Sudden": "慢慢积累，骤然成形",
  "One Idea, Many Hands": "一个想法，众人接力",
  "Focus by Exclusion": "懂得取舍，才有专注",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

type Glyph = "ring" | "spiral" | "tree" | "target";
const PRINCIPLES: { title: string; glyph: Glyph }[] = [
  { title: "Signal Over Noise", glyph: "ring" },
  { title: "Slow, Then Sudden", glyph: "spiral" },
  { title: "One Idea, Many Hands", glyph: "tree" },
  { title: "Focus by Exclusion", glyph: "target" },
];

const SPIRAL = "M149.7 11.8 L151.5 14.5 L149.8 17.1 L144.6 19.6 L136.4 21.8 L125.6 23.7 L112.7 25.3 L98.5 26.4 L83.6 27.2 L68.8 27.5 L54.9 27.3 L42.5 26.8 L32.1 26.0 L24.4 24.9 L19.5 23.7 L17.8 22.3 L19.2 20.9 L23.7 19.7 L30.9 18.6 L40.5 17.7 L52.0 17.1 L64.7 16.9 L78.0 17.1 L91.3 17.6 L103.9 18.6 L115.2 19.8 L124.7 21.4 L131.9 23.2 L136.6 25.1 L138.5 27.2 L137.7 29.2 L134.2 31.2 L128.2 33.0 L120.1 34.6 L110.4 35.9 L99.5 36.9 L88.0 37.6 L76.6 37.9 L65.7 37.8 L55.9 37.5 L47.6 36.9 L41.3 36.0 L37.2 35.0 L35.4 33.9 L36.1 32.8 L39.0 31.8 L44.1 30.9 L51.0 30.2 L59.3 29.7 L68.6 29.5 L78.4 29.6 L88.3 30.0 L97.7 30.7 L106.2 31.7 L113.3 33.0 L118.9 34.4 L122.6 36.0 L124.2 37.6 L123.9 39.3 L121.6 40.9 L117.6 42.4 L112.0 43.8 L105.1 44.9 L97.5 45.8 L89.4 46.4 L81.2 46.8 L73.5 46.9 L66.5 46.7 L60.5 46.3 L55.9 45.7 L52.9 45.0 L51.4 44.3 L51.6 43.5 L53.3 42.7 L56.5 42.1 L60.9 41.6 L66.3 41.2 L72.3 41.1 L78.7 41.2 L85.1 41.5 L91.2 42.1 L96.6 42.9 L101.2 43.8 L104.8 45.0 L107.1 46.2 L108.2 47.5 L108.0 48.8 L106.6 50.1 L104.1 51.3 L100.7 52.4 L96.6 53.3 L92.0 54.1 L87.2 54.6 L82.4 55.0 L77.9 55.2 L73.9 55.2 L70.5 55.0 L67.9 54.7 L66.1 54.3 L65.3 53.8 L65.4 53.4 L66.3 52.9 L68.0 52.5 L70.2 52.3 L72.9 52.1 L75.8 52.1 L78.8 52.2 L81.8 52.5 L84.5 53.0 L86.8 53.6 L88.6 54.3 L89.9 55.2 L90.7 56.1 L90.8 57.0 L90.4 58.0 L89.6 58.9 L88.4 59.8 L86.9 60.6 L85.3 61.3 L83.7 61.9 L82.1 62.4 C76.1 66.4 80 64.4 80 72.4 L80 128";
const TREE = "M80 37 L80 86 M80 86 L44 123 M80 86 L62 123 M80 86 L80 123 M80 86 L98 123 M80 86 L116 123";
const ROW_X = [44, 62, 80, 98, 116];
const INK = "#ebffff";
const EASE = [0.16, 1, 0.3, 1] as const;

// 33 dots on three rings around (80, 52)
const RING_DOTS = (() => {
  const out: { x: number; y: number }[] = [];
  [[20, 10], [31, 14], [42, 18]].forEach(([r, n], k) => {
    for (let i = 0; i < n; i++) {
      if ((i * 7 + k * 3) % 5 === 0) continue;
      const a = (i / n) * 2 * Math.PI + k * 0.35;
      out.push({ x: Math.round((80 + r * Math.cos(a)) * 10) / 10, y: Math.round((52 + r * Math.sin(a)) * 10) / 10 });
    }
  });
  return out;
})();

function GlyphArt({ glyph, delay }: { glyph: Glyph; delay: number }) {
  const reduce = useReducedMotion();
  const vp = { once: true, amount: 0.3 } as const;
  const draw = reduce
    ? {}
    : { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: vp, transition: { duration: 2.4, ease: EASE, delay } };
  const fade = reduce
    ? {}
    : { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: vp, transition: { duration: 0.65, ease: EASE, delay: delay + 0.9 } };
  const ball = <motion.circle {...fade} cx={80} cy={136} r={7} fill={INK} stroke="none" />;

  return (
    <svg viewBox="0 0 160 160" fill="none" stroke={INK} strokeWidth={1} aria-hidden="true" className="h-full w-full">
      {glyph === "ring" && (
        <>
          <g fill="#d6e8ff" stroke="none">
            {RING_DOTS.map((d, i) => (
              <circle key={i} className="twinkle" cx={d.x} cy={d.y} r={0.9} style={{ animationDelay: `${((i * 0.17) % 2.5).toFixed(2)}s` }} />
            ))}
          </g>
          <motion.circle {...fade} cx={80} cy={52} r={8} strokeDasharray="1.2 2.2" />
          <motion.path {...draw} d="M80 64 L80 128" />
          {ball}
        </>
      )}
      {glyph === "spiral" && (
        <>
          <motion.path {...draw} d={SPIRAL} />
          {ball}
        </>
      )}
      {glyph === "tree" && (
        <>
          <motion.circle {...fade} cx={80} cy={30} r={13} strokeDasharray="1 2.5" />
          <motion.circle {...fade} cx={80} cy={30} r={7} fill={INK} stroke="none" />
          <motion.path {...draw} d={TREE} />
          {ROW_X.map((x) => (
            <motion.circle key={x} {...fade} cx={x} cy={128} r={5} />
          ))}
        </>
      )}
      {glyph === "target" && (
        <>
          <motion.circle {...draw} cx={80} cy={44} r={22} />
          <motion.circle {...fade} cx={80} cy={44} r={15} fill={INK} stroke="none" />
          <motion.circle {...fade} cx={80} cy={44} r={2.5} fill="#000000" stroke="none" />
          <motion.path {...fade} d="M80 66 L80 122" strokeDasharray="1 2.5" />
          {ROW_X.map((x) =>
            x === 80 ? (
              <circle key={x} className="twinkle" cx={x} cy={128} r={5} fill={INK} stroke="none" />
            ) : (
              <motion.circle key={x} {...fade} cx={x} cy={128} r={5} />
            ),
          )}
        </>
      )}
    </svg>
  );
}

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

function Principles() {
  const t = useT();
  return (
    <section
      aria-label={t("Larkspur Holdings principles")}
      className="relative z-10 px-[10px] py-[72px] lg:grid lg:min-h-[900px] lg:grid-cols-12 lg:place-items-center lg:gap-x-[10px] lg:px-[10px] lg:py-0"
    >
      <LangSwitch />
      <div className="mx-auto w-full max-w-[1124px] lg:col-span-8 lg:col-start-3">
        <h2 className="text-center text-[12px] font-normal leading-6 tracking-[0.6px] uppercase text-ink">{t("What We Hold True")}</h2>
        <ul className="mt-5 grid grid-cols-2 gap-x-[10px] gap-y-10 lg:grid-cols-4 lg:gap-y-0">
          {PRINCIPLES.map((p, n) => (
            <li key={p.title}>
              <div className="flex aspect-square w-full items-center justify-center border border-ink p-6 pb-8 lg:p-8 lg:pb-10">
                <GlyphArt glyph={p.glyph} delay={n * 0.15} />
              </div>
              <h3 className="mt-3 text-left text-[12px] font-normal leading-6 tracking-[0.6px] uppercase text-ink">{t(p.title)}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return typeof localStorage !== "undefined" && localStorage.getItem("lang") === "zh" ? "zh" : "en";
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
    document.title = lang === "zh" ? ZH["Larkspur Holdings · Principles"] : "Larkspur Holdings · Principles";
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export default function App() {
  return (
    <LangProvider>
      <main className="relative min-h-screen bg-black py-[10vh] font-condensed text-ink">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-night">
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,#000000_50%,transparent_100%)]" />
        </div>
        <Principles />
      </main>
    </LangProvider>
  );
}
