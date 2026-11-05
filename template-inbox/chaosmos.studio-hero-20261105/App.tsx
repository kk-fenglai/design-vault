/* index.css
@import url("https://fonts.googleapis.com/css2?family=Geist:wght@400;500;700&family=Noto+Sans+SC:wght@400;500&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Geist", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-page: #fbfbfd;
  --color-ink: #1d1d1f;
  --color-muted: #6e6e73;
  --color-line: rgba(29, 29, 31, 0.2);
  --color-coral: #ff6b6b;
  --color-teal: #22b5a6;
  --color-amber: #ffb020;
  --color-violet: #7b6cf6;
  --color-sky: #6ec8ff;
}
html { background: #fbfbfd; color: #1d1d1f; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }

.lang-switch { display: inline-flex; gap: 2px; padding: 3px; border: 1px solid rgba(29, 29, 31, 0.2); border-radius: 999px; background: #fbfbfd; }
.lang-switch button { height: 26px; min-width: 44px; padding: 0 10px; border-radius: 999px; font: 500 12.5px/26px "Geist", "Noto Sans SC", sans-serif; color: #6e6e73; transition: background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), color 0.2s cubic-bezier(0.4, 0, 0.2, 1); }
.lang-switch button:hover { color: #1d1d1f; }
.lang-switch button[aria-pressed="true"] { background: #1d1d1f; color: #fbfbfd; }
.decode-noise { color: #7b6cf6; }
@media (prefers-reduced-motion: reduce) { .lang-switch button { transition: none; } }
*/
import { createContext, useContext, useEffect, useRef, useState } from "react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Small, thoughtful games.": "安静又聪明的小游戏。",
  Language: "语言",
};

const BRAND = "tumbolo";
const DOT_COLORS = ["#ff6b6b", "#22b5a6", "#ffb020", "#7b6cf6", "#6ec8ff"];
const GLYPHS = "abcdefghijklmnopqrstuvwxyz#%&*+=?";
const GLYPHS_ZH = "安静聪明游戏慢点圆球方格滚动轻巧";

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

const prefersReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="lang-switch absolute right-5 top-5 z-20">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

/** Text that resolves left to right over 900ms, with 3 coloured noise glyphs running ahead. */
function Decode({ text, zh }: { text: string; zh: boolean }) {
  const [k, setK] = useState(prefersReduced() ? text.length : 0);
  const [junk, setJunk] = useState("");
  useEffect(() => {
    if (prefersReduced()) { setK(text.length); return; }
    let raf = 0, last = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const n = Math.min(text.length, Math.floor(((now - t0) / 900) * text.length));
      setK(n);
      if (now - last > 40) {
        last = now;
        const set = zh ? GLYPHS_ZH : GLYPHS;
        setJunk(Array.from({ length: Math.min(3, text.length - n) }, () => set[(Math.random() * set.length) | 0]).join(""));
      }
      if (n < text.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, zh]);
  return (
    <>
      <span>{text.slice(0, k)}</span>
      <span aria-hidden="true" className="decode-noise">{k < text.length ? junk : ""}</span>
    </>
  );
}

type Dot = { x: number; y: number; vx: number; vy: number; hx: number; hy: number; c: string };

/** Samples the transparent <h1> into a dot grid and runs the spring + mouse-swirl simulation on a canvas. */
function useDotWordmark(section: React.RefObject<HTMLElement | null>, word: React.RefObject<HTMLElement | null>, canvas: React.RefObject<HTMLCanvasElement | null>, lang: Lang) {
  const dots = useRef<Dot[]>([]);
  useEffect(() => {
    const sec = section.current, w = word.current, cv = canvas.current;
    if (!sec || !w || !cv) return;
    const ctx = cv.getContext("2d")!;
    const reduce = prefersReduced();
    let r = 3.5, W = 0, H = 0, raf = 0;
    let ptr: { x: number; y: number } | null = null;

    const build = (intro: boolean) => {
      const dpr = window.devicePixelRatio || 1, sr = sec.getBoundingClientRect(), wr = w.getBoundingClientRect();
      W = sr.width; H = sr.height;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const fs = parseFloat(getComputedStyle(w).fontSize), step = fs * 0.0362;
      r = step * 0.4;
      const off = document.createElement("canvas");
      off.width = Math.ceil(wr.width); off.height = Math.ceil(wr.height);
      const o = off.getContext("2d")!;
      o.font = `700 ${fs}px Geist`;
      (o as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${-0.035 * fs}px`;
      o.textAlign = "center"; o.textBaseline = "middle";
      o.fillText(BRAND, off.width / 2, off.height / 2 + 0.04 * fs);
      const data = o.getImageData(0, 0, off.width, off.height).data;
      const ox = wr.left - sr.left, oy = wr.top - sr.top, next: Dot[] = [];
      for (let y = step / 2; y < off.height; y += step) {
        for (let x = step / 2; x < off.width; x += step) {
          if (data[((y | 0) * off.width + (x | 0)) * 4 + 3] <= 128) continue;
          const hx = ox + x, hy = oy + y, old = dots.current[next.length];
          const d: Dot = old && !intro ? old : { x: Math.random() * W, y: hy + (Math.random() - 0.5) * 420, vx: 0, vy: 0, hx, hy, c: DOT_COLORS[(Math.random() * 5) | 0] };
          d.hx = hx; d.hy = hy;
          if (reduce) { d.x = hx; d.y = hy; }
          next.push(d);
        }
      }
      dots.current = next;
    };

    const frame = () => {
      ctx.clearRect(0, 0, W, H);
      for (const d of dots.current) {
        if (ptr) {
          const dx = d.x - ptr.x, dy = d.y - ptr.y, dist = Math.hypot(dx, dy) || 1;
          if (dist < 120) {
            const f = 1 - dist / 120;
            d.vx += (dx / dist) * f * 2.2 - (dy / dist) * f * 1.6;
            d.vy += (dy / dist) * f * 2.2 + (dx / dist) * f * 1.6;
          }
        }
        d.vx = (d.vx + (d.hx - d.x) * 0.045) * 0.84;
        d.vy = (d.vy + (d.hy - d.y) * 0.045) * 0.84;
        d.x += d.vx; d.y += d.vy;
        ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.fillStyle = d.c; ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const b = sec.getBoundingClientRect();
      ptr = { x: e.clientX - b.left, y: e.clientY - b.top };
    };
    const onLeave = () => { ptr = null; };
    const onResize = () => { build(false); if (reduce) frame(); };

    let alive = true;
    document.fonts.ready.then(() => {
      if (!alive) return;
      build(dots.current.length === 0);
      frame();
    });
    window.addEventListener("resize", onResize);
    if (!reduce) { sec.addEventListener("pointermove", onMove); sec.addEventListener("pointerleave", onLeave); }
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      sec.removeEventListener("pointermove", onMove);
      sec.removeEventListener("pointerleave", onLeave);
    };
  }, [section, word, canvas, lang]);
}

function Hero() {
  const t = useT();
  const { lang } = useContext(LangContext);
  const section = useRef<HTMLElement>(null);
  const word = useRef<HTMLHeadingElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useDotWordmark(section, word, canvas, lang);
  return (
    <section ref={section} className="relative flex h-screen min-h-[640px] flex-col items-center justify-center gap-6 overflow-hidden bg-page">
      <LangSwitch />
      <h1 ref={word} className="relative z-0 w-full select-none text-center font-bold leading-none tracking-[-0.035em] text-transparent text-[18vw] md:text-[min(16.667vw,240px)]">
        {BRAND}
      </h1>
      <p className="relative z-10 px-5 text-center text-[16.8px] leading-[1.55] text-muted md:text-[21.6px]">
        <Decode key={lang} zh={lang === "zh"} text={t("Small, thoughtful games.")} />
      </p>
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 size-full" />
    </section>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try { if (localStorage.getItem("lang") === "zh") setLangState("zh"); } catch {}
  }, []);
  useEffect(() => { document.documentElement.lang = lang === "zh" ? "zh-CN" : "en"; }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch {}
  };
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="relative min-h-screen bg-page py-[10vh] font-sans text-ink">
        <Hero />
      </main>
    </LangContext.Provider>
  );
}
