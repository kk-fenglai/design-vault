/* index.css
@import url("https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Bricolage+Grotesque:wght@800&family=Noto+Sans+SC:wght@500;700;900&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Geist", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Bricolage Grotesque", "Noto Sans SC", "Geist", sans-serif;
  --color-page: #fbfbfd;
  --color-sun: #ffd23f;
  --color-coal: #141414;
}
html { background: #fbfbfd; color: #141414; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }

.lang-switch { display: inline-flex; gap: 2px; padding: 3px; border: 1px solid rgba(20, 20, 20, 0.25); border-radius: 999px; background: #ffd23f; }
.lang-switch button { height: 26px; min-width: 44px; padding: 0 10px; border-radius: 999px; font: 600 12.5px/26px "Geist", "Noto Sans SC", sans-serif; color: rgba(20, 20, 20, 0.7); transition: background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), color 0.2s cubic-bezier(0.4, 0, 0.2, 1); }
.lang-switch button:hover { color: #141414; }
.lang-switch button[aria-pressed="true"] { background: #141414; color: #ffd23f; }
.decode-noise { color: #7b6cf6; }
.marble { background-image: radial-gradient(circle at 34% 30%, #ffffff 0, #ffffff 9%, var(--c) 10%, var(--c) 62%, var(--d) 100%); }
.mail { background: linear-gradient(#141414, #141414) no-repeat 0 100% / 0% 3px; transition: background-size 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
.mail:hover, .mail:focus-visible { background-size: 100% 3px; }
.tip { opacity: 0; transform: translateY(4px); transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.2s cubic-bezier(0.4, 0, 0.2, 1); pointer-events: none; }
.say:hover .tip, .say:focus-within .tip { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .mail, .tip, .lang-switch button { transition: none; } }
*/
import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { AtSign, Camera, Clapperboard, MessageCircle, Rss } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Small, thoughtful games, made slowly, one at a time.": "安静又聪明的小游戏，慢慢做，一次只做一款。",
  "Photos": "照片",
  "Videos": "视频",
  "Mentions": "提及",
  "Feed": "订阅",
  "Chat": "聊天",
  "Footer": "页脚",
  "Games": "游戏",
  "Type": "字体",
  "Journal": "日志",
  "Studio": "工作室",
  "Press": "媒体",
  "Help": "帮助",
  "Privacy": "隐私",
  "Patrons": "赞助",
  "© 2026 Tumbolo. Made by": "© 2026 Tumbolo。制作：",
  "You're one of": "你是此刻在线的",
  "players here, and": "位玩家之一，全站一共有",
  "across Tumbolo.": "位正在 Tumbolo 玩。",
  "Counted without cookies or trackers. The numbers refresh every minute and reset at midnight.": "统计不在浏览器里存任何东西，也不追踪你。数字每分钟刷新一次，午夜清零。",
  "Language": "语言"
};

const SOCIAL = [
  { label: "Photos", Icon: Camera },
  { label: "Videos", Icon: Clapperboard },
  { label: "Mentions", Icon: AtSign },
  { label: "Feed", Icon: Rss },
  { label: "Chat", Icon: MessageCircle },
];
const LINKS = ["Games", "Type", "Journal", "Studio", "Press", "Help", "Privacy", "Patrons"];
const SOLIDS = [
  { fill: "#ff6b6b", hi: "rgba(255,255,255,.55)" },
  { fill: "#22b5a6", hi: "rgba(255,255,255,.55)" },
  { fill: "#ffb020", hi: "rgba(255,255,255,.55)" },
  { fill: "#7b6cf6", hi: "rgba(255,255,255,.55)" },
  { fill: "#ffffff", hi: null },
  { fill: "#141414", hi: "rgba(255,255,255,.45)" },
];
const RINGS = ["#22b5a6", "#7b6cf6", "#ff6b6b", "#ffb020", "#141414"];
const GLYPHS = "abcdefghijklmnopqrstuvwxyz#%&*+=?";
const GLYPHS_ZH = "安静聪明游戏慢点圆球方格滚动轻巧";

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}
const prefersReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const marble = (c: string, d: string) => ({ "--c": c, "--d": d }) as CSSProperties;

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

function Decode({ text, run, zh }: { text: string; run: boolean; zh: boolean }) {
  const [k, setK] = useState(text.length);
  const [junk, setJunk] = useState("");
  useEffect(() => {
    if (!run || prefersReduced()) { setK(text.length); return; }
    let raf = 0, last = 0;
    const t0 = performance.now();
    const set = zh ? GLYPHS_ZH : GLYPHS;
    const tick = (now: number) => {
      const n = Math.min(text.length, Math.floor(((now - t0) / 900) * text.length));
      setK(n);
      if (now - last > 40) { last = now; setJunk(Array.from({ length: Math.min(3, text.length - n) }, () => set[(Math.random() * set.length) | 0]).join("")); }
      if (n < text.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, run, zh]);
  return (
    <>
      <span>{text.slice(0, k)}</span>
      <span aria-hidden="true" className="decode-noise">{k < text.length ? junk : ""}</span>
    </>
  );
}

type Ball = { x: number; y: number; vx: number; vy: number; r: number; ring: boolean; fill: string; hi: string | null };

/** Marble box: balls fall in once `start` is true, pile up, and can be dragged and thrown. */
function useMarbleBox(box: React.RefObject<HTMLElement | null>, canvas: React.RefObject<HTMLCanvasElement | null>, start: boolean) {
  useEffect(() => {
    const foot = box.current, cv = canvas.current;
    if (!start || !foot || !cv) return;
    const ctx = cv.getContext("2d")!;
    const reduce = prefersReduced();
    let W = 0, H = 0, raf = 0;
    let grab: Ball | null = null, last = { x: 0, y: 0 };

    const size = () => {
      const dpr = window.devicePixelRatio || 1, b = foot.getBoundingClientRect();
      W = b.width; H = b.height;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const n = Math.max(18, Math.min(80, Math.round(W / 18))), k = W < 768 ? 0.75 : 1;
    const balls: Ball[] = Array.from({ length: n }, () => {
      const r = (14 + Math.random() * 36) * k, ring = Math.random() < 0.25;
      const look = ring ? { fill: RINGS[(Math.random() * RINGS.length) | 0], hi: null } : SOLIDS[(Math.random() * SOLIDS.length) | 0];
      return { x: r + Math.random() * (W - 2 * r), y: reduce ? H - r - Math.random() * 120 : -r - Math.random() * H * 0.9, vx: 0, vy: 0, r, ring, ...look };
    });

    const step = () => {
      for (const b of balls) {
        if (b === grab) continue;
        b.vy += 0.35; b.vx *= 0.995; b.vy *= 0.995;
        b.x += b.vx; b.y += b.vy;
      }
      for (let it = 0; it < 3; it++) {
        for (let i = 0; i < balls.length; i++) {
          for (let j = i + 1; j < balls.length; j++) {
            const a = balls[i], c = balls[j];
            const dx = c.x - a.x, dy = c.y - a.y, min = a.r + c.r, d2 = dx * dx + dy * dy;
            if (d2 >= min * min || d2 === 0) continue;
            const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, over = min - d;
            const wa = a === grab ? 0 : c === grab ? 1 : 0.5, wc = 1 - wa;
            a.x -= nx * over * wa; a.y -= ny * over * wa;
            c.x += nx * over * wc; c.y += ny * over * wc;
            const rv = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
            if (rv < 0) {
              const imp = (-1.3 * rv) / 2;
              if (a !== grab) { a.vx -= imp * nx; a.vy -= imp * ny; }
              if (c !== grab) { c.vx += imp * nx; c.vy += imp * ny; }
            }
          }
        }
        for (const b of balls) {
          if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.3; }
          if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * 0.3; }
          if (b.y > H - b.r) { b.y = H - b.r; b.vy = -Math.abs(b.vy) * 0.3; b.vx *= 0.92; }
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const b of balls) {
        if (b.y < -b.r) continue;
        ctx.beginPath();
        if (b.ring) {
          ctx.arc(b.x, b.y, b.r * 0.78, 0, Math.PI * 2);
          ctx.lineWidth = b.r * 0.44; ctx.strokeStyle = b.fill; ctx.stroke();
        } else {
          ctx.arc(b.x, b.y, b.r - 1.25, 0, Math.PI * 2);
          ctx.fillStyle = b.fill; ctx.fill();
          ctx.lineWidth = 2.5; ctx.strokeStyle = "#141414"; ctx.stroke();
          if (b.hi) { ctx.beginPath(); ctx.arc(b.x - b.r * 0.38, b.y - b.r * 0.38, b.r * 0.2, 0, Math.PI * 2); ctx.fillStyle = b.hi; ctx.fill(); }
        }
      }
    };

    const loop = () => { step(); draw(); raf = requestAnimationFrame(loop); };
    if (reduce) { for (let i = 0; i < 400; i++) step(); draw(); } else loop();

    const at = (e: PointerEvent) => { const b = foot.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
    const onDown = (e: PointerEvent) => {
      const p = at(e);
      for (let i = balls.length - 1; i >= 0; i--) {
        const b = balls[i];
        if (Math.hypot(p.x - b.x, p.y - b.y) <= b.r) { grab = b; last = p; b.vx = b.vy = 0; cv.setPointerCapture(e.pointerId); break; }
      }
    };
    const onMove = (e: PointerEvent) => {
      if (!grab) return;
      const p = at(e);
      grab.vx = p.x - last.x; grab.vy = p.y - last.y; grab.x = p.x; grab.y = p.y; last = p;
      if (reduce) { for (let i = 0; i < 3; i++) step(); draw(); }
    };
    const onUp = () => {
      if (grab) { grab.vx = Math.max(-40, Math.min(40, grab.vx)); grab.vy = Math.max(-40, Math.min(40, grab.vy)); }
      grab = null;
    };
    const onResize = () => {
      const oldW = W;
      size();
      balls.forEach((b) => { b.x = Math.min(b.x * (W / oldW), W - b.r); });
      if (reduce) draw();
    };
    cv.addEventListener("pointerdown", onDown);
    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerup", onUp);
    cv.addEventListener("pointercancel", onUp);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      cv.removeEventListener("pointerdown", onDown);
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerup", onUp);
      cv.removeEventListener("pointercancel", onUp);
      window.removeEventListener("resize", onResize);
    };
  }, [box, canvas, start]);
}

function Footer() {
  const t = useT();
  const { lang } = useContext(LangContext);
  const foot = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [seen, setSeen] = useState(false);
  const [here, setHere] = useState(212);

  useEffect(() => {
    const el = foot.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (prefersReduced()) return;
    const id = setInterval(() => setHere((n) => Math.max(180, n + Math.round(Math.random() * 2 - 1))), 4000);
    return () => clearInterval(id);
  }, []);
  useMarbleBox(foot, canvas, seen);

  const pill = "rounded-full bg-coal px-[8.8px] py-[3.2px] font-[750] tabular-nums text-sun";
  return (
    <footer ref={foot} className="relative h-screen min-h-[760px] overflow-hidden bg-sun text-coal">
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full [touch-action:pan-y]" />
      <div className="pointer-events-none relative z-10 mx-auto max-w-[1152px] px-5 pb-[192px] pt-[101px] md:px-10 md:pt-[108px]">
        <p aria-label="tumbolo" className="font-display text-[17vw] font-extrabold leading-[0.9] tracking-[-0.04em] md:text-[min(13.9vw,200px)]">
          <span aria-hidden="true">tumb</span>
          <span aria-hidden="true" className="marble mx-[0.02em] inline-block size-[0.56em] rounded-full" style={marble("#ff6b6b", "#b34b4b")} />
          <span aria-hidden="true">l</span>
          <span aria-hidden="true" className="marble mx-[0.02em] inline-block size-[0.56em] rounded-full" style={marble("#22b5a6", "#187f74")} />
        </p>
        <p className="decode mt-4 text-[16px] font-semibold leading-[1.55] md:text-[18.4px]">
          <Decode key={lang} text={t("Small, thoughtful games, made slowly, one at a time.")} run={seen} zh={lang === "zh"} />
        </p>
        <div className="mt-[63px] flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href="mailto:hello@tumbolo.example" className="mail pointer-events-auto font-display text-[24px] font-extrabold leading-[1.55] tracking-[-0.03em] md:text-[38.4px]">hello@tumbolo.example</a>
          <ul className="flex gap-2">
            {SOCIAL.map(({ label, Icon }) => (
              <li key={label}>
                <a href="#" aria-label={t(label)} className="pointer-events-auto grid size-11 place-items-center rounded-full transition-colors duration-200 hover:bg-coal hover:text-sun">
                  <Icon size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-[27px] text-[14.72px] font-medium leading-[1.55]">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <nav aria-label={t("Footer")} className="flex flex-wrap gap-x-5 gap-y-2 font-[650]">
              {LINKS.map((l) => (
                <a key={l} href="#" className="pointer-events-auto underline-offset-4 hover:underline">{t(l)}</a>
              ))}
            </nav>
            <p>
              {t("© 2026 Tumbolo. Made by")} <a href="#" className="pointer-events-auto underline underline-offset-2">Mira Okafor</a>.
            </p>
          </div>
          <p className="mt-3 leading-[2]">
            <span tabIndex={0} className="say pointer-events-auto relative inline-flex items-center gap-2">
              <span aria-hidden="true" className="marble inline-block size-[13px] shrink-0 rounded-full" style={marble("#ff6b6b", "#b34b4b")} />
              <span>
                {t("You're one of")} <b className={pill}>{here}</b> {t("players here, and")} <b className={pill}>1 486</b> {t("across Tumbolo.")}
              </span>
              <span role="tooltip" className="tip absolute bottom-[calc(100%+8px)] left-0 w-[352px] max-w-[80vw] rounded-[14px] bg-coal px-[14.4px] py-[11.2px] text-[13.12px] font-medium leading-[1.45] text-sun">
                {t("Counted without cookies or trackers. The numbers refresh every minute and reset at midnight.")}
              </span>
            </span>
          </p>
        </div>
      </div>
      <LangSwitch />
    </footer>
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
      <main className="relative min-h-screen bg-page py-[10vh] font-sans">
        <Footer />
      </main>
    </LangContext.Provider>
  );
}
