/* index.css
@import url("https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Bricolage+Grotesque:wght@700;800&family=Noto+Sans+SC:wght@400;500;700&family=ZCOOL+KuaiLe&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Geist", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Bricolage Grotesque", "ZCOOL KuaiLe", "Geist", sans-serif;
  --color-page: #fbfbfd;
  --color-ink: #1d1d1f;
  --color-muted: #6e6e73;
  --color-line: rgba(29, 29, 31, 0.2);
  --color-night: #0b0c14;
  --color-coral: #ff6b6b;
  --color-teal: #22b5a6;
  --color-amber: #ffb020;
  --color-violet: #7b6cf6;
  --color-sky: #6ec8ff;
}
html { background: #fbfbfd; color: #1d1d1f; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .card-title { font-family: "ZCOOL KuaiLe", "Noto Sans SC", sans-serif; font-weight: 400; line-height: 1.3; }

.lang-switch { display: inline-flex; gap: 2px; padding: 3px; border: 1px solid rgba(29, 29, 31, 0.2); border-radius: 999px; background: #fbfbfd; }
.lang-switch button { height: 26px; min-width: 44px; padding: 0 10px; border-radius: 999px; font: 500 12.5px/26px "Geist", "Noto Sans SC", sans-serif; color: #6e6e73; transition: background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), color 0.2s cubic-bezier(0.4, 0, 0.2, 1); }
.lang-switch button:hover { color: #1d1d1f; }
.lang-switch button[aria-pressed="true"] { background: #1d1d1f; color: #fbfbfd; }
.decode-noise { color: #ff6b6b; }
html[lang="zh-CN"] .acc { margin: 0; }
.rise { opacity: 0; transform: translateY(30px); transition: transform 0.6s cubic-bezier(0.34, 1.4, 0.64, 1), opacity 0.3s ease-out; }
.rise-card { opacity: 0; transform: translateY(156.6px); transition: transform 0.6s cubic-bezier(0.34, 1.4, 0.64, 1), opacity 0.3s ease-out; }
.in .rise, .in .rise-card { opacity: 1; transform: none; }
.lift { transition: transform 0.45s cubic-bezier(0, 0, 0.2, 1); }
.lift:hover { transform: translateY(-4%) scale(1.04); }
.marble { background-image: radial-gradient(circle at 34% 30%, #ffffff 0, #ffffff 9%, var(--c) 10%, var(--c) 62%, var(--d) 100%); }
@media (prefers-reduced-motion: reduce) {
  .rise, .rise-card { opacity: 1; transform: none; transition: none; }
  .lift, .lang-switch button { transition: none; }
  .lift:hover { transform: none; }
}
*/
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Smartphone } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Tilt the tray and every marble rolls together. Guide each one into the pocket that matches its colour, in as few tilts as you can.": "倾斜托盘，所有弹珠一起滚动。用尽量少的步数，把每颗弹珠送进同色的洞里。",
  "Pull the pins of a tangled knot until no two lines cross. Each level is one quiet knot, and every knot has a tidy answer waiting.": "拉动缠在一起的钉子，直到没有两条线相交。每一关都是一个安静的结，每个结都有一个整齐的答案。",
  "Tap one spark and its ring lights its neighbours. Every light plays a note, so a good chain turns into a short, bright tune.": "点一颗火花，它的圆环会点亮旁边的火花。每次亮起都是一个音符，好的连锁就是一段短短的旋律。",
  "Get the app": "下载 App",
  "Join the beta": "加入测试",
  "Play in browser": "在浏览器里玩",
  "About Rollwell": "关于 Rollwell",
  "About Knotline": "关于 Knotline",
  "About Glimmer": "关于 Glimmer",
  "One tilt,": "轻轻一斜，",
  "every": "每一颗",
  "marble.": "弹珠都会动。",
  "Need a": "需要一点",
  "nudge": "提示",
  "?": "？",
  "Roll": "滚",
  "them home.": "回各自的家。",
  "Plan the path before you tip.": "倾斜之前，先想好路线。",
  "See where each marble will stop.": "看看每颗弹珠会停在哪里。",
  "Every marble moves at once, until a wall stops it.": "所有弹珠一起滚动，直到撞上墙。",
  "One pull, one": "拉一下，解开一个",
  "knot": "结",
  ".": "。",
  "Peek at a": "偷看一眼",
  "hint": "提示",
  "Unknot": "解开",
  "the lines.": "所有的线。",
  "Find the pin that frees the rest.": "找到那颗能放开其余线的钉子。",
  "A dotted ring marks the next pin.": "虚线圈标出下一颗钉子。",
  "Drag any pin, let go, and watch the crossings clear.": "拖动任意一颗钉子，松手，看交叉一条条消失。",
  "Stuck? Try the": "卡住了？试试",
  "first": "第一颗",
  "spark.": "火花。",
  "Every pop is a": "每次爆开都是一个",
  "note": "音符",
  "One tap. A whole": "点一下，就是一整串",
  "chain": "连锁",
  "One tap is all it takes.": "只需要点一下。",
  "Bigger rings ring lower.": "圈越大，音越低。",
  "Every spark lights the rings it touches.": "每颗火花都会点亮它碰到的圆环。",
  "Choose a game": "选择游戏",
  "Show Rollwell": "查看 Rollwell",
  "Show Knotline": "查看 Knotline",
  "Show Glimmer": "查看 Glimmer",
  "Language": "语言"
};

type Card = [before: string, accent: string, after: string, sub: string];
type Game = { id: string; name: string; accent: string; ink: string; sub: string; p: string; solid: string; about: string; cards: Card[] };

// cards are listed left, right, centre
const GAMES: Game[] = [
  {
    "id": "rollwell",
    "name": "Rollwell",
    "accent": "#e05555",
    "ink": "#2d2a33",
    "sub": "#5c5560",
    "p": "Tilt the tray and every marble rolls together. Guide each one into the pocket that matches its colour, in as few tilts as you can.",
    "solid": "Get the app",
    "about": "About Rollwell",
    "cards": [
      [
        "One tilt,",
        "every",
        "marble.",
        "Plan the path before you tip."
      ],
      [
        "Need a",
        "nudge",
        "?",
        "See where each marble will stop."
      ],
      [
        "",
        "Roll",
        "them home.",
        "Every marble moves at once, until a wall stops it."
      ]
    ]
  },
  {
    "id": "knotline",
    "name": "Knotline",
    "accent": "#2b6f97",
    "ink": "#26303a",
    "sub": "#59626b",
    "p": "Pull the pins of a tangled knot until no two lines cross. Each level is one quiet knot, and every knot has a tidy answer waiting.",
    "solid": "Get the app",
    "about": "About Knotline",
    "cards": [
      [
        "One pull, one",
        "knot",
        ".",
        "Find the pin that frees the rest."
      ],
      [
        "Peek at a",
        "hint",
        ".",
        "A dotted ring marks the next pin."
      ],
      [
        "",
        "Unknot",
        "the lines.",
        "Drag any pin, let go, and watch the crossings clear."
      ]
    ]
  },
  {
    "id": "glowchain",
    "name": "Glimmer",
    "accent": "#7fd6ff",
    "ink": "#f2f3ff",
    "sub": "#b9bfe6",
    "p": "Tap one spark and its ring lights its neighbours. Every light plays a note, so a good chain turns into a short, bright tune.",
    "solid": "Join the beta",
    "about": "About Glimmer",
    "cards": [
      [
        "Stuck? Try the",
        "first",
        "spark.",
        "One tap is all it takes."
      ],
      [
        "Every pop is a",
        "note",
        ".",
        "Bigger rings ring lower."
      ],
      [
        "One tap. A whole",
        "chain",
        ".",
        "Every spark lights the rings it touches."
      ]
    ]
  }
];

const SLOTS = [
  { z: "z-0", rot: "rotate(-8deg) translate(-150px, 30px)", f: -0.0041, delay: "0.15s", variant: 1 },
  { z: "z-0", rot: "rotate(8deg) translate(150px, 30px)", f: -0.0068, delay: "0.25s", variant: 2 },
  { z: "z-10", rot: "none", f: -0.0092, delay: "0.05s", variant: 0 },
];
const MARBLES = [
  { x: 30, y: 60, s: 22, c: "#7b6cf6", d: "#5245b0", f: -0.0146 },
  { x: 470, y: 40, s: 30, c: "#7b6cf6", d: "#5245b0", f: 0.0123 },
  { x: 60, y: 300, s: 34, c: "#22b5a6", d: "#187f74", f: -0.0146 },
  { x: 494, y: 330, s: 14, c: "#ff6b6b", d: "#b34b4b", f: 0.0123 },
  { x: 120, y: 520, s: 18, c: "#ff6b6b", d: "#b34b4b", f: -0.0146 },
  { x: 440, y: 520, s: 16, c: "#ffb020", d: "#b37a12", f: 0.0123 },
];
const DOT_COLORS = ["#ff6b6b", "#22b5a6", "#ffb020", "#7b6cf6", "#6ec8ff"];
const GLYPHS = "abcdefghijklmnopqrstuvwxyz#%&*+=?";
const GLYPHS_ZH = "安静聪明游戏慢点圆球方格滚动轻巧";

/** Draws one 294×522 phone screen as an SVG data URI. `v` 0 = centre card, 1 = left, 2 = right. */
function cardArt(game: string, v: number): string {
  let s = (game.length * 97 + v * 131 + 7) >>> 0;
  const rnd = () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pick = <X,>(a: X[]): X => a[(rnd() * a.length) | 0];
  const BALL: Record<string, string[]> = { coral: ["#ffd0d0", "#ff6b6b", "#b34b4b"], teal: ["#c9f1ec", "#22b5a6", "#187f74"], amber: ["#ffe6b0", "#ffb020", "#b37a12"], violet: ["#d9d4ff", "#7b6cf6", "#5245b0"] };
  const BG = ({
    rollwell: [["#ffd6d3", "#ffeeea"], ["#bfe9df", "#cbd3f6"], ["#fff1d4", "#ffe09c"]],
    knotline: [["#f7f5f0", "#ecebe5"], ["#f2f0ea", "#e3e1da"], ["#e7e6e2", "#c9c9c6"]],
    glowchain: [["#1f2649", "#10142a"], ["#2a1f3a", "#120f1f"], ["#173636", "#0e1a22"]],
  } as Record<string, string[][]>)[game][v];
  const dark = game === "glowchain";
  let defs = `<linearGradient id="bg" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="${BG[0]}"/><stop offset="1" stop-color="${BG[1]}"/></linearGradient>`;
  for (const [k, c] of Object.entries(BALL)) defs += `<radialGradient id="b-${k}" cx="0.34" cy="0.3" r="0.75"><stop offset="0" stop-color="${c[0]}"/><stop offset="0.45" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`;
  defs += `<filter id="glow" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="3"/></filter>`;
  let g = `<rect width="294" height="522" fill="url(#bg)"/>`;
  const panelFill = dark ? "#151a33" : game === "knotline" ? "#fbfaf7" : "#f6f0e7";
  const panelLine = dark ? "#2a3157" : "#e4dccd";
  const chip = dark ? "#222a4d" : "#ffffff";
  if (game === "knotline") {
    let d = "M-10 112";
    for (let x = 0; x <= 300; x += 60) d += ` Q ${x + 30} ${100 + rnd() * 24} ${x + 60} 112`;
    g += `<path d="${d}" fill="none" stroke="#2b5d7d" stroke-width="3"/>`;
    for (let i = 0; i < 3; i++) { const x = 50 + i * 95 + rnd() * 20; g += `<line x1="${x}" y1="112" x2="${x}" y2="140" stroke="#2b5d7d" stroke-width="2"/><circle cx="${x}" cy="112" r="5" fill="#fff" stroke="#2b5d7d" stroke-width="2"/>`; }
  }
  g += `<rect x="30" y="140" width="234" height="340" rx="18" fill="${panelFill}" stroke="${panelLine}"/>`;
  g += `<circle cx="54" cy="166" r="11" fill="${chip}" stroke="${panelLine}"/><path d="M57 160l-6 6 6 6" fill="none" stroke="${dark ? "#cfd5ff" : "#3a3633"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
  g += `<circle cx="240" cy="166" r="11" fill="${chip}" stroke="${panelLine}"/><circle cx="240" cy="164" r="4" fill="none" stroke="${dark ? "#cfd5ff" : "#3a3633"}" stroke-width="1.6"/><path d="M238 170h4" stroke="${dark ? "#cfd5ff" : "#3a3633"}" stroke-width="1.6"/>`;
  g += `<rect x="129" y="155" width="36" height="4" rx="2" fill="${dark ? "#4a5280" : "#cdc3b4"}"/><rect x="124" y="164" width="46" height="11" rx="3" fill="${dark ? "#e9ebff" : "#5f5953"}"/>`;
  for (let i = 0; i < 3; i++) g += `<circle cx="${135 + i * 12}" cy="190" r="4" fill="#ffb020"/>`;
  if (game === "rollwell") {
    g += `<rect x="44" y="210" width="206" height="206" rx="12" fill="#e7ddcc"/>`;
    for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) {
      const x = 50.5 + c * 28.5, y = 216.5 + r * 28.5, roll = rnd();
      if (roll < 0.16) g += `<rect x="${x}" y="${y}" width="25" height="25" rx="5" fill="#4b5060"/>`;
      else {
        g += `<rect x="${x}" y="${y}" width="25" height="25" rx="5" fill="#fbf7f0"/>`;
        if (roll > 0.9) g += `<circle cx="${x + 12.5}" cy="${y + 12.5}" r="9" fill="url(#b-${pick(Object.keys(BALL))})"/>`;
        else if (roll > 0.85) g += `<circle cx="${x + 12.5}" cy="${y + 12.5}" r="8" fill="#1d1d1f" stroke="${pick(["#ff6b6b", "#22b5a6", "#7b6cf6"])}" stroke-width="3"/>`;
      }
    }
    g += `<path d="M105 274 H190" stroke="#ff6b6b" stroke-opacity=".35" stroke-width="10" stroke-linecap="round"/><circle cx="105" cy="274" r="10" fill="#fff" stroke="#e05a5a" stroke-width="3"/>`;
  } else if (game === "knotline") {
    const pts: [number, number][] = Array.from({ length: 9 }, () => [64 + rnd() * 166, 222 + rnd() * 176] as [number, number]);
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i * 4 + 3) % pts.length]; g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${i % 3 ? "#2b5d7d" : "#c0504d"}" stroke-width="2"/>`; }
    g += `<line x1="${pts[0][0]}" y1="${pts[0][1]}" x2="${pts[5][0]}" y2="${pts[5][1]}" stroke="#2b5d7d" stroke-opacity=".3" stroke-width="12" stroke-linecap="round"/>`;
    for (const [x, y] of pts) g += `<circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="#2b5d7d" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2" fill="#2b5d7d"/>`;
    g += `<circle cx="${pts[5][0]}" cy="${pts[5][1]}" r="12" fill="#fff" stroke="#2b5d7d" stroke-width="3"/>`;
  } else {
    const cols = ["#ff8a8a", "#6ec8ff", "#ffc65c", "#a99bff", "#5fe0b8"];
    for (let i = 0; i < 26; i++) { const x = 48 + rnd() * 198, y = 214 + rnd() * 200, r = 3 + rnd() * 5, c = pick(cols); g += `<circle cx="${x}" cy="${y}" r="${r * 1.8}" fill="${c}" opacity=".35" filter="url(#glow)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`; }
    g += `<circle cx="196" cy="262" r="34" fill="none" stroke="#fff" stroke-width="3"/><circle cx="196" cy="262" r="11" fill="#fff4d6" filter="url(#glow)"/><circle cx="196" cy="262" r="7" fill="#fff4d6"/>`;
    g += `<circle cx="104" cy="352" r="44" fill="none" stroke="#fff" stroke-width="3"/><circle cx="104" cy="352" r="13" fill="#fff4d6" filter="url(#glow)"/><circle cx="104" cy="352" r="8" fill="#fff4d6"/><path d="M128 316 L172 290" stroke="#fff" stroke-width="3"/>`;
  }
  for (let i = 0; i < 3; i++) g += `<circle cx="${117 + i * 30}" cy="452" r="12" fill="${chip}" stroke="${panelLine}"/>`;
  const edge = [[8, 34, 9], [286, 210, 7], [262, 30, 12], [18, 300, 14], [276, 470, 8], [40, 500, 10]];
  for (const [x, y, r] of edge) g += `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#b-${pick(Object.keys(BALL))})"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="294" height="522" viewBox="0 0 294 522"><defs>${defs}</defs>${g}</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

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
    <div role="group" aria-label={t("Language")} className="lang-switch absolute right-5 top-5 z-30">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

/** Resolves `text` left to right over 900ms once `run` is true; 3 coloured noise glyphs run ahead. */
function Decode({ text, run, zh }: { text: string; run: boolean; zh: boolean }) {
  const [k, setK] = useState(0);
  const [junk, setJunk] = useState("");
  useEffect(() => {
    if (!run) { setK(0); return; }
    if (prefersReduced()) { setK(text.length); return; }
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
      <span aria-hidden="true" className="decode-noise">{k < text.length && run ? junk : ""}</span>
    </>
  );
}

type Dot = { x: number; y: number; vx: number; vy: number; hx: number; hy: number; a: number; c: string; gone: boolean };

/** Dot-particle title: samples the transparent <h2> and flies dots in once `seen`, re-targets on `word` change. */
function useDotTitle(section: React.RefObject<HTMLElement | null>, title: React.RefObject<HTMLElement | null>, canvas: React.RefObject<HTMLCanvasElement | null>, word: string, seen: boolean) {
  const state = useRef({ dots: [] as Dot[], r: 1.8, W: 0, H: 0, seen: false, ptr: null as { x: number; y: number } | null, retarget: (_scatter: boolean) => {} });
  state.current.seen = seen;

  useEffect(() => {
    const sec = section.current, h2 = title.current, cv = canvas.current;
    if (!sec || !h2 || !cv) return;
    const ctx = cv.getContext("2d")!;
    const st = state.current;
    const reduce = prefersReduced();
    let raf = 0;

    const homes = () => {
      const dpr = window.devicePixelRatio || 1, sr = sec.getBoundingClientRect(), wr = h2.getBoundingClientRect();
      st.W = sr.width; st.H = sr.height;
      cv.width = st.W * dpr; cv.height = st.H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cs = getComputedStyle(h2), fs = parseFloat(cs.fontSize), step = fs * 0.0362;
      st.r = step * 0.4;
      const off = document.createElement("canvas");
      off.width = Math.ceil(wr.width); off.height = Math.ceil(wr.height);
      const o = off.getContext("2d")!;
      o.font = `700 ${fs}px Geist`;
      (o as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${-0.035 * fs}px`;
      o.textBaseline = "middle";
      const center = cs.textAlign === "center";
      o.textAlign = center ? "center" : "left";
      o.fillText((h2.textContent || "").trim(), center ? off.width / 2 : 0, off.height / 2 + 0.04 * fs);
      const data = o.getImageData(0, 0, off.width, off.height).data;
      const ox = wr.left - sr.left, oy = wr.top - sr.top, out: [number, number][] = [];
      for (let y = step / 2; y < off.height; y += step)
        for (let x = step / 2; x < off.width; x += step)
          if (data[((y | 0) * off.width + (x | 0)) * 4 + 3] > 128) out.push([ox + x, oy + y]);
      return out;
    };

    st.retarget = (scatter: boolean) => {
      const hs = homes();
      const next: Dot[] = hs.map(([hx, hy], i) => {
        const d = st.dots[i] ?? { x: Math.random() * st.W * 0.6, y: hy - 120 - Math.random() * 200, vx: 0, vy: 0, hx, hy, a: 0, c: DOT_COLORS[(Math.random() * 5) | 0], gone: false };
        d.hx = hx; d.hy = hy; d.gone = false;
        if (scatter) { d.vx += (Math.random() - 0.5) * 30; d.vy += (Math.random() - 0.5) * 30; }
        if (reduce) { d.x = hx; d.y = hy; d.a = 1; }
        return d;
      });
      st.dots.slice(hs.length).forEach((d) => { d.gone = true; d.hx = d.x + (Math.random() - 0.5) * 300; d.hy = d.y - 200; next.push(d); });
      st.dots = next;
    };

    const frame = () => {
      ctx.clearRect(0, 0, st.W, st.H);
      st.dots = st.dots.filter((d) => !(d.gone && d.a <= 0.01));
      for (const d of st.dots) {
        if (st.ptr && !d.gone) {
          const dx = d.x - st.ptr.x, dy = d.y - st.ptr.y, dist = Math.hypot(dx, dy) || 1;
          if (dist < 120) {
            const f = 1 - dist / 120;
            d.vx += (dx / dist) * f * 2.2 - (dy / dist) * f * 1.6;
            d.vy += (dy / dist) * f * 2.2 + (dx / dist) * f * 1.6;
          }
        }
        if (st.seen || reduce) {
          d.vx = (d.vx + (d.hx - d.x) * 0.045) * 0.84;
          d.vy = (d.vy + (d.hy - d.y) * 0.045) * 0.84;
          d.x += d.vx; d.y += d.vy;
          d.a += ((d.gone ? 0 : 1) - d.a) * 0.08;
        }
        if (d.a > 0.01) { ctx.globalAlpha = d.a; ctx.beginPath(); ctx.arc(d.x, d.y, st.r, 0, Math.PI * 2); ctx.fillStyle = d.c; ctx.fill(); }
      }
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const b = sec.getBoundingClientRect();
      st.ptr = { x: e.clientX - b.left, y: e.clientY - b.top };
    };
    const onLeave = () => { st.ptr = null; };
    const onResize = () => { st.retarget(false); if (reduce) frame(); };
    let alive = true;
    document.fonts.ready.then(() => { if (alive) { st.retarget(false); frame(); } });
    window.addEventListener("resize", onResize);
    if (!reduce) { sec.addEventListener("pointermove", onMove); sec.addEventListener("pointerleave", onLeave); }
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      sec.removeEventListener("pointermove", onMove);
      sec.removeEventListener("pointerleave", onLeave);
    };
  }, [section, title, canvas]);

  // new word → scatter and re-target (after the <h2> has re-rendered)
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    state.current.retarget(true);
  }, [word]);
}

/** Horizontal mouse parallax for every [data-f] element inside `root`. */
function useFanParallax(section: React.RefObject<HTMLElement | null>, root: React.RefObject<HTMLElement | null>, active: number) {
  useEffect(() => {
    const sec = section.current, el = root.current;
    if (!sec || !el || prefersReduced()) return;
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-f]")).map((n) => ({ n, f: Number(n.dataset.f), x: 0 }));
    let px: number | null = null, raf = 0;
    const onMove = (e: PointerEvent) => { if (e.pointerType === "mouse") px = e.clientX; };
    const onLeave = () => { px = null; };
    const loop = () => {
      const cx = window.innerWidth / 2;
      for (const l of layers) {
        const goal = px == null ? 0 : (px - cx) * l.f;
        l.x += (goal - l.x) * 0.1;
        l.n.style.translate = `${l.x.toFixed(2)}px 0`;
      }
      raf = requestAnimationFrame(loop);
    };
    sec.addEventListener("pointermove", onMove);
    sec.addEventListener("pointerleave", onLeave);
    loop();
    return () => { cancelAnimationFrame(raf); sec.removeEventListener("pointermove", onMove); sec.removeEventListener("pointerleave", onLeave); };
  }, [section, root, active]);
}

function PhoneCard({ game, card, variant, t }: { game: Game; card: Card; variant: number; t: T }) {
  const art = useMemo(() => cardArt(game.id, variant), [game.id, variant]);
  const [before, accent, after, sub] = card;
  const acc = `acc${before ? " ml-[0.24em]" : ""}${/^[A-Za-z]/.test(after) ? " mr-[0.24em]" : ""}`;
  return (
    <button type="button" className="lift relative block h-[522px] w-[294px] overflow-hidden rounded-[26.1px] bg-night text-left shadow-[0_2px_6px_rgba(29,29,31,0.04),0_24px_60px_rgba(29,29,31,0.1)]">
      <img src={art} alt="" width={294} height={522} className="absolute inset-0 size-full" />
      <span className="absolute inset-x-0 top-[34px] block px-5 text-center">
        <span className="card-title block font-display text-[25px] font-bold leading-[1.1] tracking-[-0.01em]" style={{ color: game.ink }}>
          {before && t(before)}
          <span className={acc} style={{ color: game.accent }}>{t(accent)}</span>
          {after && t(after)}
        </span>
        <span className="mt-2 block text-[10.5px] font-medium leading-[1.4]" style={{ color: game.sub }}>{t(sub)}</span>
      </span>
    </button>
  );
}

function Showcase() {
  const t = useT();
  const { lang } = useContext(LangContext);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const [replay, setReplay] = useState(0);
  const section = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const game = GAMES[active];

  useDotTitle(section, title, canvas, game.name, seen);
  useFanParallax(section, stage, active);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // replay the rise: remove `in`, force a reflow, add it back
  useEffect(() => {
    const el = section.current;
    if (!el || !seen) return;
    el.classList.remove("in");
    void el.offsetWidth;
    el.classList.add("in");
  }, [seen, replay]);

  const choose = (i: number) => {
    if (i === active) return;
    setActive(i);
    setReplay((n) => n + 1);
  };

  return (
    <section ref={section} className="relative min-h-[812px] overflow-hidden bg-page md:h-screen md:min-h-[720px]">
      <div className="mx-auto grid h-full max-w-[1152px] grid-cols-1 content-start items-center gap-9 px-5 pb-12 pt-16 md:grid-cols-2 md:content-center md:px-10 md:pt-20">
        <div className="text-center md:text-left">
          <h2 ref={title} className="w-full select-none font-bold leading-none tracking-[-0.035em] text-transparent text-[18vw] md:text-[min(8.5vw,136px)]">{game.name}</h2>
          <div key={active}>
            <p className="rise decode mx-auto mt-12 max-w-[382px] text-[16px] leading-[1.55] text-muted md:mx-0 md:text-[19.2px]" style={{ transitionDelay: "0.1s" }}>
              <Decode key={`${active}-${lang}`} text={t(game.p)} run={seen} zh={lang === "zh"} />
            </p>
            <div className="rise mx-auto mt-[13px] max-w-[528px] md:-mx-[5px]" style={{ transitionDelay: "0.2s" }}>
              <a href="#" className="button m-[5px] inline-flex h-12 align-top items-center gap-2 rounded-full border border-ink bg-ink px-[19.2px] text-[15.2px] font-[550] text-page transition-colors duration-200 hover:border-current">
                <Smartphone size={18} />
                <span>{t(game.solid)}</span>
              </a>
              <a href="#" className="button m-[5px] inline-flex h-12 align-top items-center rounded-full border border-line bg-transparent px-[19.2px] text-[15.2px] font-[550] text-ink transition-colors duration-200 hover:border-current">{t("Play in browser")}</a>
              <a href="#" className="button m-[5px] inline-flex h-12 align-top items-center rounded-full border border-line bg-transparent px-[19.2px] text-[15.2px] font-[550] text-ink transition-colors duration-200 hover:border-current">{t(game.about)}</a>
            </div>
          </div>
          <div role="group" aria-label={t("Choose a game")} className="mt-8">
            {GAMES.map((g, i) => (
              <button
                key={g.id}
                type="button"
                aria-label={t(`Show ${g.name}`)}
                aria-current={i === active ? "true" : undefined}
                onClick={() => choose(i)}
                className="mx-1 inline-block h-2.5 w-2.5 rounded-full bg-line align-middle transition-all duration-300 aria-[current=true]:w-6 aria-[current=true]:bg-ink"
              />
            ))}
          </div>
        </div>
        <div className="relative mx-auto h-[360px] w-full max-w-[518px] md:h-[564px] min-[1680px]:h-[604px]">
          <div ref={stage} className="absolute left-1/2 top-0 h-[564px] w-[518px] origin-top -translate-x-1/2 scale-[0.62] md:scale-100 min-[1680px]:scale-[1.07]">
            {game.cards.map((card, ci) => (
              <div key={`${active}-${ci}`} className={`absolute left-1/2 top-[21px] -ml-[147px] ${SLOTS[ci].z}`} style={{ transform: SLOTS[ci].rot }} data-f={SLOTS[ci].f}>
                <div className="rise-card" style={{ transitionDelay: SLOTS[ci].delay }}>
                  <PhoneCard game={game} card={card} variant={SLOTS[ci].variant} t={t} />
                </div>
              </div>
            ))}
            {MARBLES.map((m, i) => (
              <span
                key={i}
                aria-hidden="true"
                data-f={m.f}
                className="marble absolute rounded-full"
                style={{ left: m.x, top: m.y, width: m.s, height: m.s, ["--c" as string]: m.c, ["--d" as string]: m.d }}
              />
            ))}
          </div>
        </div>
      </div>
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 size-full" />
      <LangSwitch />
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
        <Showcase />
      </main>
    </LangContext.Provider>
  );
}
