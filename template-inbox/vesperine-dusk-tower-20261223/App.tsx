/* index.css (React 19 + Tailwind CSS v4 + lucide-react)
@import url("https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500&family=Pinyon+Script&family=Noto+Sans+SC:wght@300;400;500&family=Noto+Serif+SC:wght@400&display=swap");
@import "tailwindcss";

:root { --sky: #6372c8; --night: #151f3f; --ink: #2b2a52; --quiet: #5d5b7a; --s: 1; }
* { box-sizing: border-box; }
html { background: var(--night); -webkit-font-smoothing: antialiased; }
html, body { margin: 0; overflow-x: clip; }
body { background: var(--night); color: #fff; font-family: "Outfit", "Noto Sans SC", sans-serif; font-weight: 300; }
.vp a { color: inherit; text-decoration: none; }
.vp button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
.vp h1, .vp h2, .vp h3, .vp p, .vp dl, .vp dd { margin: 0; }
.vp h2, .vp p { text-wrap: pretty; }
.vp :focus-visible { outline: 2px solid #fff; outline-offset: 3px; border-radius: 6px; }

/ * header * /
.vp-head { position: fixed; inset: 0 0 auto 0; z-index: 20; pointer-events: none; }
.vp-head::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 150px; background: linear-gradient(#131b3a 62%, rgba(19,27,58,0)); opacity: 0; transition: opacity .4s; }
.vp-head.solid::before { opacity: 1; }
.vp-head > * { pointer-events: auto; }
.vp-brand { position: absolute; left: 6.5vw; top: 58px; transform: translateY(-50%); font-size: 22px; font-weight: 500; letter-spacing: .1em; text-transform: uppercase; line-height: 1; }
.vp-nav { position: absolute; left: 50%; top: 58px; transform: translate(-50%, -50%); display: flex; gap: 4px; padding: 5px; border-radius: 999px; background: rgba(255,255,255,.12); border: 1px solid rgba(255,255,255,.35); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
.vp-nav a { padding: 0 20px; line-height: 37px; font-size: 15px; font-weight: 400; border-radius: 999px; white-space: nowrap; transition: background-color .3s, color .3s; }
.vp-nav a:hover { background: rgba(255,255,255,.18); }
.vp-nav a.on { background: #fff; color: var(--ink); }
.vp-tools { position: absolute; right: 6.5vw; top: 58px; transform: translateY(-50%); display: flex; align-items: center; gap: 22px; }
.vp-lang { display: flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 400; }
.vp-lang button { padding: 6px 0; opacity: .78; border-bottom: 1px solid transparent; line-height: 1.2; transition: opacity .3s; }
.vp-lang button:hover, .vp-lang button[aria-pressed="true"] { opacity: 1; }
.vp-lang button[aria-pressed="true"] { border-bottom-color: #fff; }
.vp-btn { display: inline-block; background: #fff; color: var(--ink) !important; font-size: 15px; font-weight: 400; line-height: 40px; padding: 0 21px; border-radius: 999px; white-space: nowrap; transition: background-color .3s, transform .3s; }
.vp-btn:hover { background: #ffe3dc; transform: translateY(-2px); }

/ * pinned stage * /
.vp-story { position: relative; }
.vp-still { position: absolute; left: 0; top: 100vh; top: 100svh; width: 100%; height: 100vh; height: 100svh; }
.vp-still img { width: 100%; height: 100%; object-fit: cover; display: block; }
.vp-stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; background: var(--sky); z-index: 1; }
.vp-layer { position: absolute; inset: 0; transform-origin: 0 0; will-change: transform; }
.vp-plate { position: absolute; }
.vp-plate img { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.vp-city { -webkit-mask-image: linear-gradient(transparent 2%, #000 22%); mask-image: linear-gradient(transparent 2%, #000 22%); filter: brightness(1.18) saturate(1.1); }
.vp-dusk { position: absolute; inset: 0; background: linear-gradient(#6372c8 8%, rgba(104,116,202,.96) 22%, rgba(140,124,208,.92) 31%, rgba(196,134,190,.90) 40%, rgba(233,142,158,.86) 46%, rgba(247,164,136,.66) 49.6%, rgba(238,140,140,.34) 52.5%, rgba(160,96,150,.16) 58%, rgba(60,40,110,0) 66%); }
.vp-hush { position: absolute; inset: 0; mix-blend-mode: multiply; clip-path: polygon(89.95% 47%, 92.4% 46.6%, 98.2% 52%, 98.2% 56.4%, 99.4% 57%, 99.4% 68%, 94.4% 68%, 94.4% 72%, 89.95% 72%); background: linear-gradient(#a98fb8 46%, #8a78b4 56%, #8a78b4 62%, #fff 72%); }
.vp-tower { clip-path: polygon(51.23% 23.36%, 52.79% 22.55%, 55.07% 23.1%, 55.08% 60%, 51.15% 60%); filter: brightness(1.42) saturate(1.12); }
.vp-word { position: absolute; left: 0; top: 0; white-space: nowrap; font-weight: 300; line-height: 1; transform-origin: 0 0; text-shadow: 0 2px 30px rgba(60,40,120,.22); }
.vp-script { position: absolute; left: 0; top: 0; white-space: nowrap; font-family: "Pinyon Script", "Noto Serif SC", serif; font-weight: 400; line-height: 1; }
.vp-lead { position: absolute; left: 6.5vw; top: 150px; display: flex; align-items: center; gap: 28px; }
.vp-thumb { width: 121px; height: 95px; border-radius: 14px; overflow: hidden; flex: none; box-shadow: 0 6px 18px rgba(30,20,70,.35); }
.vp-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .6s; }
.vp-lead:hover .vp-thumb img { transform: scale(1.06); }
.vp-lead b { font-weight: 300; font-size: 34px; line-height: 1.1; }
.vp-para { position: absolute; right: 6.5vw; top: 158px; width: 336px; font-size: 15px; line-height: 1.5; font-weight: 400; }
.vp-room { position: absolute; left: 0; top: 0; transform-origin: 0 0; will-change: transform, opacity; opacity: 0; }
.vp-room img { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.vp-room::before, .vp-room::after { content: ""; position: absolute; background: #0d1330; }
.vp-dim { position: absolute; inset: 0; background: linear-gradient(rgba(21,31,63,.80), rgba(21,31,63,.94)); opacity: 0; }
.vp-shade { display: none; }

/ * entrance * /
@keyframes vp-up { from { opacity: 0; transform: translateY(var(--from, 70px)); } to { opacity: 1; transform: none; } }
@keyframes vp-settle { from { transform: scale(1.08); } to { transform: none; } }
.vp-in { position: absolute; inset: 0; pointer-events: none; opacity: 0; }
.vp-in > * { pointer-events: auto; }
.vp.ready .vp-in { animation: vp-up 1.1s cubic-bezier(.2,.75,.2,1) both; animation-delay: var(--d, 0ms); }
.vp-settle { position: absolute; inset: 0; transform-origin: 42% 60%; }
.vp.ready .vp-settle { animation: vp-settle 2s cubic-bezier(.2,.75,.2,1) both; }

/ * chapters that scroll over the stage * /
.vp-chapters { position: relative; z-index: 2; }
.vp-view { height: 100vh; height: 100svh; min-height: 620px; width: 34vw; margin-left: 6.5vw; padding-top: 15.5vh; display: flex; flex-direction: column; }
.vp-view h2 { font-size: clamp(34px, 3.25vw, 64px); line-height: 1.08; letter-spacing: -.02em; font-weight: 300; width: 27vw; }
.vp-view p { margin-top: 24px; width: 25vw; font-size: clamp(15px, 1.1vw, 20px); line-height: 1.55; font-weight: 400; color: #dfe2f5; }
.vp-facts { margin-top: 34px !important; width: 25vw; }
.vp-facts div { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding: 11px 0; border-top: 1px solid rgba(255,255,255,.24); }
.vp-facts dt { font-size: 15px; font-weight: 400; color: #dfe2f5; }
.vp-facts dd { font-size: 24px; white-space: nowrap; }
.vp-homes { padding: 96px 6.5vw 0; scroll-margin-top: 40px; }
.vp-homes header { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; }
.vp-homes h2, .vp-close h2 { font-size: clamp(34px, 3.6vw, 72px); line-height: 1.08; letter-spacing: -.02em; font-weight: 300; }
.vp-homes header p { width: 330px; font-size: 15px; line-height: 1.5; font-weight: 400; color: #dfe2f5; }
.vp-cards { margin-top: 40px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
.vp-card { background: #fff; color: var(--ink); border-radius: 24px; padding: 12px 12px 18px; box-shadow: 0 14px 40px rgba(8,10,40,.35); display: flex; flex-direction: column; transition: transform .45s cubic-bezier(.2,.75,.2,1); }
.vp-card:hover { transform: translateY(-8px); }
.vp-ph { position: relative; aspect-ratio: 4 / 3; border-radius: 16px; overflow: hidden; }
.vp-ph img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .8s cubic-bezier(.2,.75,.2,1); }
.vp-card:hover .vp-ph img { transform: scale(1.05); }
.vp-ph::after { content: ""; position: absolute; inset: 0; background: linear-gradient(rgba(99,114,200,.34), rgba(233,142,158,.26)); mix-blend-mode: multiply; }
.vp-row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 16px 8px 0; }
.vp-card h3 { font-size: 20px; font-weight: 500; line-height: 1.2; }
.vp-card strong { font-size: 18px; font-weight: 400; white-space: nowrap; }
.vp-spec { padding: 6px 8px 0; font-size: 15px; font-weight: 400; color: var(--quiet); line-height: 1.45; }
.vp-line { margin: 14px 8px 0; padding-top: 12px; border-top: 1px solid #e6e5ee; }
.vp-ask { font-size: 15px; font-weight: 500; display: flex; justify-content: space-between; align-items: center; }
.vp-ask svg { transition: transform .3s; }
.vp-ask:hover svg { transform: translateX(4px); }
.vp-close { padding: 122px 6.5vw 38px; }
.vp-close-row { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; }
.vp-close p { margin-top: 18px; width: 470px; font-size: 17px; line-height: 1.5; font-weight: 400; color: #dfe2f5; }
.vp-foot { margin-top: 104px; padding-top: 22px; border-top: 1px solid rgba(255,255,255,.24); display: flex; justify-content: space-between; gap: 24px; font-size: 14px; font-weight: 400; color: #dfe2f5; }

/ * Chinese * /
html[lang="zh-CN"] .vp [class] { letter-spacing: 0; }
html[lang="zh-CN"] .vp .vp-brand { letter-spacing: .1em; }
html[lang="zh-CN"] .vp h2 { line-height: 1.3; letter-spacing: 0; }
html[lang="zh-CN"] .vp p { line-height: 1.7; }
html[lang="zh-CN"] .vp-lead b { line-height: 1.3; font-size: 31px; }
.vp .nb { white-space: nowrap; }

@media (max-width: 1100px) and (orientation: landscape) { .vp-cards { grid-template-columns: repeat(2, 1fr); } }
@media (orientation: landscape) and (max-height: 800px) {
  .vp-lead { top: 98px; gap: 20px; }
  .vp-thumb { width: 92px; height: 70px; }
  .vp-lead b, html[lang="zh-CN"] .vp-lead b { font-size: 26px; }
  .vp-para { top: 100px; }
}
@media (min-width: 1900px) and (orientation: landscape) {
  .vp-brand { font-size: 1.55vw; }
  .vp-nav a, .vp-lang, .vp-btn, .vp-card h3 + *, .vp-spec, .vp-ask, .vp-homes header p, .vp-facts dt { font-size: 1vw; }
  .vp-para { font-size: 1.05vw; width: 23vw; top: 17vh; }
  .vp-lead { top: 16.6vh; gap: 1.9vw; }
  .vp-thumb { width: 8.4vw; height: 6.6vw; border-radius: 18px; }
  .vp-lead b, html[lang="zh-CN"] .vp-lead b { font-size: 2.4vw; }
  .vp-facts dd { font-size: 1.7vw; }
  .vp-card h3 { font-size: 1.4vw; }
  .vp-nav a { line-height: 2.4vw; padding: 0 1.35vw; }
  .vp-btn { height: auto; line-height: 2.6vw; padding: 0 1.4vw; }
  .vp-view p { font-size: 1.1vw; }
  .vp-foot { font-size: .85vw; }
  .vp-close p { font-size: 1.1vw; width: 31vw; }
}
@media (orientation: portrait) {
  .vp-brand { left: 20px; top: 36px; font-size: 17px; }
  .vp-tools { right: 20px; top: 36px; gap: 14px; }
  .vp-lang { gap: 8px; font-size: 14px; }
  .vp-tools .vp-btn { font-size: 14px; line-height: 36px; padding: 0 15px; }
  .vp-nav { top: 84px; }
  .vp-nav a { padding: 0 17px; line-height: 31px; font-size: 14px; }
  .vp-lead { left: 20px; top: 122px; gap: 14px; }
  .vp-thumb { width: 98px; height: 76px; border-radius: 12px; }
  .vp-lead b, html[lang="zh-CN"] .vp-lead b { font-size: 24px; }
  .vp-para { left: 20px; right: 20px; top: auto; bottom: 34px; width: auto; font-size: 14px; }
  .vp-shade { display: block; position: absolute; inset: auto 0 0 0; height: 34%; background: linear-gradient(to top, rgba(22,16,50,.86), rgba(22,16,50,0)); }
  .vp-view { width: auto; margin: 0 20px; padding: 0 0 26px; justify-content: flex-end; min-height: 0; }
  .vp-view h2 { font-size: 30px; width: auto; }
  .vp-view p { width: auto; margin-top: 10px; font-size: 14px; }
  .vp-facts { width: auto; margin-top: 16px !important; display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
  .vp-facts div { flex-direction: column-reverse; gap: 2px; padding: 10px 0 0; justify-content: flex-end; }
  .vp-facts dt { font-size: 13px; line-height: 1.3; }
  .vp-facts dd { font-size: 21px; }
  .vp-homes { padding: 72px 20px 0; }
  .vp-homes header { display: block; }
  .vp-homes header p { margin-top: 14px; width: auto; }
  .vp-cards { margin-top: 28px; grid-template-columns: 1fr; gap: 16px; }
  .vp-close { padding: 72px 20px 28px; }
  .vp-close-row { display: block; }
  .vp-close p { width: auto; font-size: 16px; }
  .vp-close .vp-btn { margin-top: 26px; }
  .vp-foot { margin-top: 48px; flex-direction: column; gap: 6px; font-size: 13px; }
}
@media (orientation: portrait) and (min-width: 700px) {
  .vp-cards { grid-template-columns: 1fr 1fr; }
  .vp-view p { width: 560px; }
}
@media (prefers-reduced-motion: reduce) {
  .vp *, .vp *::before, .vp *::after { animation: none !important; transition: none !important; }
  .vp-in { opacity: 1; }
}
*/

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Lang = "en" | "zh";

const ZH: Record<string, string> = {
  "Main": "主导航",
  "Language": "语言",
  "The tower": "大楼",
  "The view": "窗外",
  "Homes": "房源",
  "Book a viewing": "预约看房",
  "City at dusk with one slim lit tower": "黄昏的城市，一座细长的塔楼亮着灯",
  "Live at altitude": "住在云端灯火里",
  "ALT": "云端",
  "TUDE": "灯火里",
  "Live at": "住在",
  "Homes from the": "四十一层",
  "41st floor up": "以上的家",
  "One slim tower on the east side of the park. Four homes are left, from $1.9m to $7.6m, and every living room looks west at sunset.": "公园东侧的一座细长塔楼。|只剩四套，$1.9m 到 $7.6m，|每间客厅都朝西，正对日落。",
  "Dark living room with an armchair facing a wide window": "昏暗的客厅，一把扶手椅正对着宽大的窗",
  "You buy the window. The flat comes with it.": "买下这扇窗，|房子是附带的。",
  "From the 41st floor nothing stands level with you. The sun goes down behind the park, the lamps come on below, and the chair is already facing the right way.": "四十一层以上，再没有楼与你齐平。|太阳落到公园后面，|脚下的灯一盏盏亮起，|椅子早已朝对了方向。",
  "Floors with homes": "住宅楼层",
  "Glass height": "玻璃高度",
  "Homes for sale": "在售房源",
  "41–88": "41–88 层",
  "3.1 m": "3.1 米",
  "4": "4 套",
  "Four homes left": "还剩四套",
  "Prices include a parking space, a storage room and the lamp by the window.": "房价包含一个车位、|一间储藏室，和窗边那盏灯。",
  "The Reading Flat": "读书的家",
  "The Corner Flat": "转角的家",
  "The Long Flat": "长厅的家",
  "The Last Light": "最后一缕光",
  "Come at dusk": "黄昏时来看房",
  "Viewings run Tuesday to Saturday and start forty minutes before sunset, one household at a time.": "周二至周六开放看房，|日落前四十分钟开始，|每次只接待一家人。",
  "© 2026 Vesperine Residences": "© 2026 Vesperine 公寓",
  "18 Ferrier Street, sales suite on floor 41": "费里尔街 18 号，售楼处在 41 层",
  "Room and view are illustrations": "室内与窗景均为示意图",
};

const pexels = (id: number, w: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const CITY = pexels(29580335, 2400);
const MAIL = "mailto:dusk@vesperine.example";

const HOMES = [
  { name: "The Reading Flat", floor: 52, price: "$1.9m", beds: 2, area: 96, photo: 18470967 },
  { name: "The Corner Flat", floor: 63, price: "$3.2m", beds: 3, area: 148, photo: 19399818 },
  { name: "The Long Flat", floor: 74, price: "$4.1m", beds: 3, area: 171, photo: 20259352 },
  { name: "The Last Light", floor: 86, price: "$7.6m", beds: 4, area: 236, photo: 39829383, crop: "100% 50%" },
];

const FACTS = [
  ["Floors with homes", "41–88"],
  ["Glass height", "3.1 m"],
  ["Homes for sale", "4"],
];

/* Photo plate: 2400 × 1600 px. The tower is centred on x = 1275 and is 95 px wide. */
const PLATE = { w: 2400, h: 1600, towerX: 1275.5, towerHalf: 47.5, bottom: 1376, bottomTall: 1480 };
/* Clear glass in the room render, as fractions of the image. */
const ROOM = {
  wide: { w: 1680, h: 1050, x0: 0.394, x1: 0.873, y0: 0.138, y1: 0.655 },
  tall: { w: 780, h: 1690, x0: 0.122, x1: 0.878, y0: 0.137, y1: 0.453 },
};
const TOWER_AT = 0.42;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const ease = (t: number) => t * t * (3 - 2 * t);

const delay = (ms: number, from = 40) => ({ "--d": `${ms}ms`, "--from": `${from}px` }) as CSSProperties;

/* Keeps the last characters of a Chinese line together, so no single one is left alone. */
function Keep({ text, lang, tail = 5 }: { text: string; lang: Lang; tail?: number }): ReactNode {
  if (lang === "en") {
    const cut = text.lastIndexOf(" ");
    return cut < 0 ? text : `${text.slice(0, cut)}\u00a0${text.slice(cut + 1)}`;
  }
  return <Phrases text={text} tail={tail} />;
}

function Phrases({ text, tail }: { text: string; tail: number }) {
  const parts = text.split("|");
  if (parts.length > 1) return <>{parts.map((p, i) => <span key={i} className="nb">{p}</span>)}</>;
  return <>{text.slice(0, -tail)}<span className="nb">{text.slice(-tail)}</span></>;
}

export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [ready, setReady] = useState(false);
  const [at, setAt] = useState(0);
  const [solid, setSolid] = useState(false);
  const t = (s: string) => (lang === "zh" ? ZH[s] ?? s : s);

  const stage = useRef<HTMLDivElement>(null);
  const city = useRef<HTMLDivElement>(null);
  const tower = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const room = useRef<HTMLDivElement>(null);
  const dim = useRef<HTMLDivElement>(null);
  const wall = useRef<HTMLDivElement>(null);
  const left = useRef<HTMLSpanElement>(null);
  const right = useRef<HTMLSpanElement>(null);
  const script = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    try { if (localStorage.getItem("lang") === "zh") setLang("zh"); } catch { /* storage blocked */ }
  }, []);

  const pick = (l: Lang) => {
    setLang(l);
    try { localStorage.setItem("lang", l); } catch { /* storage blocked */ }
  };

  const glide = (e: MouseEvent<HTMLElement>) => {
    const id = (e.target as Element).closest('a[href^="#"]')?.getAttribute("href")?.slice(1);
    const to = id && document.getElementById(id);
    if (!to) return;
    e.preventDefault();
    history.pushState(null, "", `#${id}`);
    to.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    let W = 0, H = 0, tall = false, rw = 0, rh = 0;
    let glass = { x: 0, y: 0, w: 0, h: 0 };
    let frame = 0, eased = -1, shown = -1;
    const still = matchMedia("(prefers-reduced-motion: reduce)");

    const layout = () => {
      const box = stage.current!;
      W = box.clientWidth; H = box.clientHeight; tall = H > W;
      const k = Math.max(H / (tall ? PLATE.bottomTall : 1219), ((1 - TOWER_AT) * W + 6) / (PLATE.w - PLATE.towerX), (TOWER_AT * W) / PLATE.towerX);
      const top = tall ? H - PLATE.bottomTall * k : Math.min(0, H * 0.165 - 361 * k);
      const cx = TOWER_AT * W;
      for (const el of [city.current!, tower.current!]) {
        const p = el.querySelector<HTMLElement>(".vp-plate")!;
        p.style.cssText = `width:${PLATE.w * k}px;height:${PLATE.h * k}px;left:${cx - PLATE.towerX * k}px;top:${top}px`;
      }

      /* The word is split in two and the tower stands in the gap as its missing letter. */
      const half = PLATE.towerHalf * k, gap = half + W * (tall ? 0.022 : 0.011), edge = tall ? 20 : W * 0.049;
      const zh = lang === "zh";
      const L = left.current!, R = right.current!, S = script.current!;
      const roomL = cx - gap - edge, roomR = W - edge - cx - gap;
      const capEm = zh ? 0.9 : 0.7;
      let size = (H * (tall ? 0.16 : zh ? 0.24 : 0.168)) / capEm;
      L.style.fontSize = R.style.fontSize = `${size}px`;
      L.style.transform = R.style.transform = "none";
      const fit = Math.min(roomL / L.offsetWidth, roomR / R.offsetWidth);
      const maxStretch = zh ? 1 : 1.3;
      const stretch = clamp(fit, 1, maxStretch);
      if (fit < 1) size *= fit;
      L.style.fontSize = R.style.fontSize = `${size}px`;
      const wL = L.offsetWidth * stretch;
      const base = tall ? H * 0.44 : Math.min(H * 0.615, top + 930 * k) + (zh ? H * 0.035 : 0);
      const y = base - size * (zh ? 0.88 : 0.855);
      L.style.transform = `translate(${cx - gap - wL}px,${y}px) scaleX(${stretch})`;
      R.style.transform = `translate(${cx + gap}px,${y}px) scaleX(${stretch})`;
      const sSize = zh ? size * (tall ? 0.5 : 0.29) : size * (tall ? 0.64 : 0.72);
      S.style.fontSize = `${sSize}px`;
      const capTop = base - size * capEm;
      S.style.transform = `translate(${Math.max(edge, cx - gap - wL) + (zh ? size * 0.05 : 0)}px,${capTop - sSize * (zh ? 1.2 : 0.80)}px)`;

      const r = tall ? ROOM.tall : ROOM.wide;
      const c = Math.max(W / r.w, H / r.h);
      rw = r.w * c; rh = r.h * c;
      const ox = (W - rw) / 2, oy = tall ? 0 : (H - rh) / 2;
      glass = { x: ox + ((r.x0 + r.x1) / 2) * rw, y: oy + ((r.y0 + r.y1) / 2) * rh, w: (r.x1 - r.x0) * rw, h: (r.y1 - r.y0) * rh };
      const q = room.current!;
      q.style.width = `${rw}px`; q.style.height = `${rh}px`;
      q.dataset.gx = String(glass.x - ox); q.dataset.gy = String(glass.y - oy);
      shown = -1;
    };

    const paint = (u: number) => {
      const push = ease(span(u, 0, 0.4));
      const q = ease(span(u, 0.2, 0.95));
      const S0 = Math.max(W / glass.w, H / glass.h);
      const S = Math.exp(lerp(Math.log(S0 * 1.7), 0, q));
      const gx = lerp(W / 2, glass.x, q), gy = lerp(H / 2, glass.y, q);
      /* the view always covers the part of the glass that is on screen */
      const x0 = Math.max(0, gx - (glass.w * S) / 2), x1 = Math.min(W, gx + (glass.w * S) / 2);
      const y0 = Math.max(0, gy - (glass.h * S) / 2), y1 = Math.min(H, gy + (glass.h * S) / 2);
      const k = Math.max((x1 - x0) / W, (y1 - y0) / H) * (1 + 0.2 * push * (1 - q) + 0.03 * q);
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
      const view = `translate(${mx - (W / 2) * k}px,${my - (H / 2) * k}px) scale(${k})`;
      city.current!.style.transform = view;
      tower.current!.style.transform = view;
      const out = span(u, 0.03, 0.24);
      head.current!.style.transform = `translateY(${out * -70}px)`;
      head.current!.style.opacity = String(1 - out);
      copy.current!.style.transform = `translateY(${out * -40}px)`;
      copy.current!.style.opacity = String(1 - span(u, 0.02, 0.18));
      copy.current!.style.visibility = out >= 1 ? "hidden" : "visible";
      const el = room.current!;
      el.style.transform = `translate(${gx}px,${gy}px) scale(${S}) translate(${-Number(el.dataset.gx)}px,${-Number(el.dataset.gy)}px)`;
      el.style.opacity = String(span(u, 0.2, 0.42));
      /* the text appears once the dark wall is behind it; below the first screen it stays readable */
      wall.current!.style.opacity = String(u < 0.02 ? 1 : ease(span(u, tall ? 0.5 : 0.76, tall ? 0.86 : 0.9)));
      dim.current!.style.opacity = String(ease(span(u, 1.08, 1.6)));
    };

    let last = 0;
    const tick = (now: number) => {
      const u = scrollY / H;
      const dt = (now - last) / 1000; last = now;
      eased = eased < 0 || still.matches ? u : eased + (u - eased) * (1 - Math.exp(-dt / 0.11));
      if (Math.abs(u - eased) < 0.0004) eased = u;
      if (eased !== shown) { shown = eased; paint(eased); }
      setSolid(u > 1.04);
      setAt(u < 0.55 ? 0 : u < 1.45 ? 1 : 2);
      frame = requestAnimationFrame(tick);
    };

    layout(); paint(0); shown = -1;
    let alive = true;
    document.fonts.ready.then(() => { if (alive) { layout(); setReady(true); } });
    const onFonts = () => layout();
    document.fonts.addEventListener("loadingdone", onFonts);
    addEventListener("resize", layout);
    frame = requestAnimationFrame(tick);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      removeEventListener("resize", layout);
      document.fonts.removeEventListener("loadingdone", onFonts);
    };
  }, [lang]);

  const links: [string, string][] = [["The tower", "#top"], ["The view", "#view"], ["Homes", "#homes"]];

  return (
    <div className={ready ? "vp ready" : "vp"} id="top" onClick={glide}>
      <header className={solid ? "vp-head solid" : "vp-head"}>
        <h1 className="vp-brand"><a href="#top">Vesperine</a></h1>
        <nav className="vp-nav" aria-label={t("Main")}>
          {links.map(([label, href], i) => (
            <a key={href} href={href} className={at === i ? "on" : undefined} aria-current={at === i ? "true" : undefined}>{t(label)}</a>
          ))}
        </nav>
        <div className="vp-tools">
          <div className="vp-lang" role="group" aria-label={t("Language")}>
            <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => pick("en")}>EN</button>
            <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => pick("zh")}>中文</button>
          </div>
          <a className="vp-btn" href={MAIL}>{t("Book a viewing")}</a>
        </div>
      </header>

      <main className="vp-story">
        <picture className="vp-still">
          <source media="(orientation: portrait)" srcSet="./assets/still-tall.webp" />
          <img src="./assets/still-wide.webp" alt="" />
        </picture>

        <div className="vp-stage" ref={stage}>
          <div className="vp-layer" ref={city}>
            <div className="vp-settle"><div className="vp-plate">
              <img className="vp-city" src={CITY} alt={t("City at dusk with one slim lit tower")} />
              <div className="vp-hush" />
              <div className="vp-dusk" />
            </div></div>
          </div>
          <div className="vp-layer" ref={head} role="heading" aria-level={2} aria-label={t("Live at altitude")}>
            <div className="vp-in" style={delay(150, 90)} aria-hidden="true">
              <span className="vp-word" ref={left}>{t("ALT")}</span>
              <span className="vp-word" ref={right}>{t("TUDE")}</span>
            </div>
          </div>
          <div className="vp-layer" ref={tower} aria-hidden="true">
            <div className="vp-settle"><div className="vp-plate"><img className="vp-tower" src={CITY} alt="" /></div></div>
          </div>
          <div className="vp-layer" ref={copy}>
            <div className="vp-shade" />
            <div className="vp-in" style={delay(420, 60)} aria-hidden="true"><span className="vp-script" ref={script}>{t("Live at")}</span></div>
            <div className="vp-in" style={delay(650, 24)}>
              <a className="vp-lead" href="#homes">
                <span className="vp-thumb"><img src={pexels(19399818, 480)} alt="" /></span>
                <b>{t("Homes from the")}<br />{t("41st floor up")}</b>
              </a>
            </div>
            <div className="vp-in" style={delay(780, 24)}>
              <p className="vp-para"><Keep lang={lang} text={t("One slim tower on the east side of the park. Four homes are left, from $1.9m to $7.6m, and every living room looks west at sunset.")} /></p>
            </div>
          </div>
          <div className="vp-room" ref={room}>
            <picture>
              <source media="(orientation: portrait)" srcSet="./assets/room-tall.webp" />
              <img src="./assets/room-wide.webp" alt={t("Dark living room with an armchair facing a wide window")} />
            </picture>
          </div>
          <div className="vp-dim" ref={dim} />
        </div>

        <section className="vp-chapters">
          <div className="vp-view" id="view" ref={wall}>
            <h2><Keep lang={lang} text={t("You buy the window. The flat comes with it.")} /></h2>
            <p><Keep lang={lang} text={t("From the 41st floor nothing stands level with you. The sun goes down behind the park, the lamps come on below, and the chair is already facing the right way.")} /></p>
            <dl className="vp-facts">
              {FACTS.map(([label, value]) => <div key={label}><dt>{t(label)}</dt><dd>{t(value)}</dd></div>)}
            </dl>
          </div>

          <div>
          <div className="vp-homes" id="homes">
            <header>
              <h2>{t("Four homes left")}</h2>
              <p><Keep lang={lang} text={t("Prices include a parking space, a storage room and the lamp by the window.")} /></p>
            </header>
            <div className="vp-cards">
              {HOMES.map((h) => (
                <article className="vp-card" key={h.floor}>
                  <div className="vp-ph"><img src={pexels(h.photo, 900)} alt={t(h.name)} style={{ objectPosition: h.crop }} /></div>
                  <div className="vp-row"><h3>{t(h.name)}</h3><strong>{h.price}</strong></div>
                  <p className="vp-spec">{lang === "zh" ? `${h.floor} 层 · ${h.beds} 间卧室 · ${h.area} 平方米` : `Floor ${h.floor} · ${h.beds} bedrooms · ${h.area} m²`}</p>
                  <div className="vp-line"><a className="vp-ask" href={`${MAIL}?subject=Floor%20${h.floor}`}>{lang === "zh" ? `咨询 ${h.floor} 层` : `Ask about floor ${h.floor}`}<ArrowRight size={18} strokeWidth={1.6} aria-hidden="true" /></a></div>
                </article>
              ))}
            </div>
          </div>

          <div className="vp-close">
            <div className="vp-close-row">
              <div>
                <h2>{t("Come at dusk")}</h2>
                <p><Keep lang={lang} text={t("Viewings run Tuesday to Saturday and start forty minutes before sunset, one household at a time.")} /></p>
              </div>
              <a className="vp-btn" href={MAIL}>{t("Book a viewing")}</a>
            </div>
            <footer className="vp-foot">
              <span>{t("© 2026 Vesperine Residences")}</span>
              <span>{t("18 Ferrier Street, sales suite on floor 41")}</span>
              <span>{t("Room and view are illustrations")}</span>
            </footer>
          </div>
          </div>
        </section>
      </main>
    </div>
  );
}
