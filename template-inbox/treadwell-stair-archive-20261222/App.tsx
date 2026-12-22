import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, MotionConfig } from "motion/react";
import { ArrowRight, Phone, Search, Ticket } from "lucide-react";

/* index.css: `@import "tailwindcss";` is optional. The component carries its own stylesheet and font link. */
const FONTS = "https://fonts.googleapis.com/css2?family=Archivo:wght@900&family=Inter:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700;900&display=swap";
const css = `
:root {
  --paper: #f5f4ef; --ink: #0f0f0e; --muted: #62615d; --photo: #a9a8a5;
  --red: #ef5d44; --yellow: #fcdd71; --blue: #9fd5f7; --cream: #f9f6f1; --dark: #151515;
  --u: min(calc(100vw / 1280), calc(100vh / 800));
  --u: min(calc(100vw / 1280), calc(100svh / 800));
  --display: "Archivo", "Noto Sans SC", sans-serif;
  --sans: "Inter", "Noto Sans SC", system-ui, sans-serif;
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: var(--paper); overflow-x: clip; }
body { color: var(--ink); font-family: var(--sans); -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; }
img, svg { display: block; }
:focus-visible { outline: 3px solid var(--red); outline-offset: 3px; }

.stage { position: relative; height: 100vh; height: 100svh; min-height: 480px; overflow: hidden; background: var(--paper); }

/* header sheet, hangs from the top edge */
.hdr { position: absolute; z-index: 10; top: 0; left: calc(40 * var(--u)); right: calc(40 * var(--u)); height: calc(142 * var(--u)); background: #fff; border-radius: 0 0 22px 22px; box-shadow: 0 0 0 1px rgba(15,15,14,.08), 0 16px 36px -24px rgba(15,15,14,.3); }
.util { height: calc(40 * var(--u)); display: flex; align-items: center; padding-left: calc(29 * var(--u)); border-bottom: 1px solid rgba(15,15,14,.08); font-size: max(12px, calc(12.44 * var(--u))); font-weight: 500; line-height: 1.2; }
.util .tel { display: flex; align-items: center; gap: calc(10 * var(--u)); white-space: nowrap; }
.util .tel svg { width: calc(13 * var(--u)); height: calc(13 * var(--u)); }
.vr { width: 1px; height: calc(19 * var(--u)); margin: 0 calc(24 * var(--u)); background: rgba(15,15,14,.16); }
.unav { margin-left: auto; width: calc(530 * var(--u)); display: flex; justify-content: space-between; padding-right: calc(34 * var(--u)); white-space: nowrap; }
.search { width: calc(39 * var(--u)); height: calc(39 * var(--u)); display: grid; place-items: center; background: #e8e7e2; border-radius: 5px 0 0 5px; font-size: max(12px, calc(12.44 * var(--u))); font-weight: 500; transition: background-color .25s; }
.search:hover { background: var(--yellow); }
.search svg { width: calc(16 * var(--u)); height: calc(16 * var(--u)); }
.mainrow { height: calc(102 * var(--u)); display: flex; align-items: center; padding: 0 calc(35 * var(--u)) 0 calc(29 * var(--u)); font-size: max(13px, calc(14.67 * var(--u))); font-weight: 500; }
.logo { display: block; white-space: nowrap; }
.logo b { display: block; font: 900 calc(31 * var(--u))/1 var(--display); letter-spacing: -.045em; }
.logo small { display: block; margin-top: calc(5 * var(--u)); font-size: calc(8.5 * var(--u)); line-height: 1.1; letter-spacing: .03em; color: var(--muted); }
.mainnav { display: flex; align-items: center; margin-left: calc(38 * var(--u)); gap: calc(34 * var(--u)); white-space: nowrap; }
.mainnav .go { display: flex; align-items: center; gap: calc(16 * var(--u)); }
.mainnav .sep { width: 1px; height: calc(28 * var(--u)); background: rgba(15,15,14,.16); }
.circ { flex: none; display: grid; place-items: center; width: calc(24 * var(--u)); height: calc(24 * var(--u)); border-radius: 50%; background: var(--ink); color: #fff; }
.circ svg { width: 58%; height: 58%; transition: transform .35s cubic-bezier(.16,1,.3,1); }
.go:hover .circ svg { transform: translateX(3px); }
.line { background: linear-gradient(currentColor, currentColor) 0 100% / 0 1.5px no-repeat; transition: background-size .35s cubic-bezier(.16,1,.3,1); padding-bottom: 2px; }
a:hover > .line, a.line:hover { background-size: 100% 1.5px; }
.lang { display: flex; margin-left: auto; margin-right: calc(24 * var(--u)); padding: 3px; border-radius: 99px; background: #eceae4; font-size: max(12px, calc(12.44 * var(--u))); }
.lang button { min-width: calc(34 * var(--u)); height: calc(26 * var(--u)); padding: 0 calc(8 * var(--u)); border-radius: 99px; line-height: 1; white-space: nowrap; }
.lang button[aria-pressed="true"] { background: #fff; }
.menu-btn { display: flex; align-items: center; gap: calc(18 * var(--u)); height: calc(44 * var(--u)); }
.bars { position: relative; display: block; width: calc(24 * var(--u)); height: calc(16 * var(--u)); }
.bars i { position: absolute; left: 0; right: 0; height: 2px; background: currentColor; transition: transform .3s cubic-bezier(.16,1,.3,1), opacity .2s; }
.bars i:nth-child(1) { top: 0; } .bars i:nth-child(2) { top: calc(50% - 1px); } .bars i:nth-child(3) { bottom: 0; }
.menu-btn[aria-expanded="true"] .bars i:nth-child(1) { transform: translateY(calc(8 * var(--u) - 1px)) rotate(45deg); }
.menu-btn[aria-expanded="true"] .bars i:nth-child(2) { opacity: 0; }
.menu-btn[aria-expanded="true"] .bars i:nth-child(3) { transform: translateY(calc(-8 * var(--u) + 1px)) rotate(-45deg); }
.cta { display: flex; gap: 2px; margin-left: calc(38 * var(--u)); }

/* the button pair: rounded slab + ticket disc */
.pill { display: grid; place-items: center; height: calc(63 * var(--u)); padding: 0 calc(26 * var(--u)); border-radius: 22px; background: var(--ink); color: #fff; font-size: calc(16 * var(--u)); font-weight: 600; white-space: nowrap; transition: background-color .25s, color .25s; }
.tick { flex: none; display: grid; place-items: center; width: calc(63 * var(--u)); height: calc(63 * var(--u)); border-radius: 50%; background: var(--ink); color: #fff; transition: background-color .25s, color .25s; }
.tick svg { width: 44%; height: 44%; rotate: -45deg; transition: transform .45s cubic-bezier(.16,1,.3,1); }
.pill:hover, .tick:hover { background: var(--red); color: var(--ink); }
.tick:hover svg { transform: rotate(45deg); }

/* menu sheet */
.panel { position: absolute; z-index: 9; top: calc(100% + 10px); right: 0; width: min(100%, 420px); padding: 14px 26px 22px; border-radius: 22px; background: #fff; box-shadow: 0 0 0 1px rgba(15,15,14,.08), 0 16px 36px -24px rgba(15,15,14,.3); opacity: 0; visibility: hidden; transform: translateY(-14px); transition: opacity .25s, transform .4s cubic-bezier(.16,1,.3,1), visibility 0s .25s; }
.panel.open { opacity: 1; visibility: visible; transform: none; transition: opacity .25s, transform .4s cubic-bezier(.16,1,.3,1); }
.panel a { display: flex; justify-content: space-between; align-items: baseline; padding: 13px 0; border-bottom: 1px solid rgba(15,15,14,.12); font: 900 26px/1.1 var(--display); letter-spacing: -.03em; }
.panel a span:last-child { font: 500 14px/1 var(--sans); letter-spacing: 0; color: var(--muted); }
.panel a:hover { color: #c0351d; }
.panel label { display: block; margin-top: 18px; font-size: 14px; font-weight: 500; }
.panel input { width: 100%; height: 48px; margin-top: 8px; padding: 0 16px; border: 1px solid rgba(15,15,14,.3); border-radius: 14px; background: var(--paper); font: 400 16px var(--sans); color: var(--ink); }
.panel input::placeholder { color: var(--muted); }

/* copy column */
.hero { position: absolute; z-index: 2; left: calc(86 * var(--u)); top: calc(203 * var(--u)); width: calc(480 * var(--u)); }
h1 { font: 900 calc(71.1 * var(--u))/.96 var(--display); letter-spacing: -.06em; word-spacing: .1em; text-transform: uppercase; white-space: nowrap; }
h1 .ln { display: block; overflow: hidden; padding: .04em .06em .04em 0; margin-right: -.2em; margin-bottom: -.02em; }
h1 .ln > span { display: block; }
.hero p { margin-top: calc(38 * var(--u)); max-width: calc(452 * var(--u)); font-size: max(14px, calc(16 * var(--u))); line-height: 1.5; text-wrap: pretty; }
.hero p strong { font-weight: 700; }
.acts { display: flex; align-items: center; margin-top: calc(36 * var(--u)); gap: 2px; }
.acts .go { display: flex; align-items: center; gap: calc(18 * var(--u)); margin-left: calc(32 * var(--u)); font-size: calc(16 * var(--u)); font-weight: 600; white-space: nowrap; }
.acts .circ { width: calc(32 * var(--u)); height: calc(32 * var(--u)); }

/* three looping columns; each holds its tiles twice and travels exactly half its height */
.wall { position: absolute; top: 0; bottom: 0; left: calc(576 * var(--u)); right: calc(62 * var(--u)); overflow: hidden; }
.shaft { position: absolute; top: 0; bottom: 0; width: 32%; }
.shaft:nth-child(1) { left: 0; } .shaft:nth-child(2) { left: 34%; } .shaft:nth-child(3) { left: 68%; }
.shaft:nth-child(4) { display: none; }
.col { position: absolute; left: 0; right: 0; top: 0; }
.down { animation: down 48s linear infinite; }
.up { animation: up 48s linear infinite; }
.shaft:nth-child(2) .col { animation-delay: -14s; }
.shaft:nth-child(3) .col { animation-delay: -27s; }
.shaft:nth-child(4) .col { animation-delay: -8s; }
.wall:hover .col { animation-play-state: paused; }
@keyframes down { from { transform: translate3d(0,-50%,0); } to { transform: none; } }
@keyframes up { from { transform: none; } to { transform: translate3d(0,-50%,0); } }
.cell { position: relative; overflow: hidden; width: 100%; aspect-ratio: 205 / 278; margin-bottom: 4px; border-radius: 22px; container-type: inline-size; }
.cell img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(1) contrast(1.06); transition: transform .9s cubic-bezier(.16,1,.3,1); }
.cell:hover img { transform: scale(1.05); }
.ph { background: var(--photo); }
.red { background: var(--red); } .yellow { background: var(--yellow); } .blue { background: var(--blue); }
.cream { background: var(--cream); box-shadow: inset 0 0 0 1px #dcd8ce; }
.dark { background: var(--dark); color: #fff; }
.card { display: flex; flex-direction: column; justify-content: space-between; height: 100%; padding: 8cqw; font-size: 7cqw; font-weight: 500; line-height: 1.3; }
.card .big { font: 900 34cqw/.86 var(--display); letter-spacing: -.06em; }
.card .say { text-wrap: balance; word-spacing: .1em; font: 900 15.5cqw/1 var(--display); letter-spacing: -.045em; }
.card svg { position: absolute; left: 0; bottom: 0; width: 100%; height: auto; }

/* entrance */
@keyframes sheet { from { transform: translateY(-130%); } to { transform: none; } }
@keyframes line { from { transform: translateY(115%); } to { transform: none; } }
@keyframes rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes shaft-down { from { opacity: 0; transform: translateY(-160px); } to { opacity: 1; transform: none; } }
@keyframes shaft-up { from { opacity: 0; transform: translateY(160px); } to { opacity: 1; transform: none; } }
.hdr { animation: sheet .95s cubic-bezier(.16,1,.3,1) both; }
h1 .ln > span { animation: line 1s cubic-bezier(.16,1,.3,1) both; }
h1 .ln:nth-child(1) > span { animation-delay: .3s; } h1 .ln:nth-child(2) > span { animation-delay: .385s; }
h1 .ln:nth-child(3) > span { animation-delay: .47s; } h1 .ln:nth-child(4) > span { animation-delay: .555s; }
.hero p { animation: rise .9s cubic-bezier(.25,1,.5,1) .72s both; }
.acts { animation: rise .8s cubic-bezier(.25,1,.5,1) .84s both; }
.shaft { animation: shaft-down 1.6s cubic-bezier(.22,1,.36,1) .1s both; }
.shaft:nth-child(even) { animation-name: shaft-up; }

/* Chinese */
html[lang="zh-CN"] h1 { letter-spacing: -.02em; line-height: 1.08; font-size: calc(68 * var(--u)); }
html[lang="zh-CN"] .logo small { letter-spacing: .3em; }
html[lang="zh-CN"] .card .say, html[lang="zh-CN"] .panel a { letter-spacing: 0; line-height: 1.2; word-break: keep-all; }

/* very wide windows get a fourth column */
@media (min-aspect-ratio: 2/1) {
  .shaft { width: 23.5%; }
  .shaft:nth-child(2) { left: 25.5%; } .shaft:nth-child(3) { left: 51%; } .shaft:nth-child(4) { display: block; left: 76.5%; }
}

/* phones on their side */
@media (min-aspect-ratio: 1/1) and (max-height: 559px) {
  :root { --u: calc(100svh / 600); }
  .util, .mainnav, .hdr .cta { display: none; }
  .hdr { height: 60px; } .mainrow { height: 60px; }
  .hero { left: 40px; top: 84px; width: 46vw; } .wall { left: 52vw; right: 24px; }
  .stage { min-height: 340px; } .hero { top: 74px; } h1, html[lang="zh-CN"] h1 { font-size: min(10.5svh, 6vw); } .hero p { margin-top: 10px; line-height: 1.4; } .acts { margin-top: 10px; }
}

/* portrait: copy on top, columns fill the rest of the screen */
@media (max-aspect-ratio: 1/1) {
  :root { --u: min(calc(100vw / 390), 1.5px); }
  .stage { display: flex; flex-direction: column; height: auto; min-height: 100vh; min-height: 100svh; }
  .util, .mainnav, .hdr .cta { display: none; }
  .hdr { left: 12px; right: 12px; height: calc(60 * var(--u)); }
  .mainrow { height: 100%; padding: 0 16px; font-size: calc(15 * var(--u)); }
  .logo b { font-size: calc(24 * var(--u)); } .logo small { font-size: calc(7.6 * var(--u)); margin-top: calc(3 * var(--u)); }
  .lang { margin-right: calc(12 * var(--u)); font-size: calc(12 * var(--u)); }
  .lang button { min-width: 0; padding: 0 calc(8 * var(--u)); }
  .menu-btn { gap: calc(9 * var(--u)); } .bars { width: calc(20 * var(--u)); height: calc(14 * var(--u)); }
  .menu-btn[aria-expanded="true"] .bars i:nth-child(1) { transform: translateY(calc(7 * var(--u) - 1px)) rotate(45deg); }
  .menu-btn[aria-expanded="true"] .bars i:nth-child(3) { transform: translateY(calc(-7 * var(--u) + 1px)) rotate(-45deg); }
  .hero { position: relative; left: 0; top: 0; width: 100%; padding: calc(84 * var(--u)) 18px 18px; }
  h1 { font-size: min(14.8vw, 9svh); }
  html[lang="zh-CN"] h1 { font-size: min(15.7vw, 9svh); }
  .hero p { margin-top: calc(18 * var(--u)); max-width: 560px; font-size: calc(15.5 * var(--u)); line-height: 1.42; }
  .acts { margin-top: calc(18 * var(--u)); }
  .pill { height: calc(50 * var(--u)); padding: 0 calc(20 * var(--u)); border-radius: 18px; font-size: calc(15 * var(--u)); }
  .tick { width: calc(50 * var(--u)); height: calc(50 * var(--u)); }
  .acts .go { margin-left: calc(17 * var(--u)); gap: calc(12 * var(--u)); font-size: calc(15 * var(--u)); }
  .acts .circ { width: calc(28 * var(--u)); height: calc(28 * var(--u)); }
  .wall { position: relative; left: 0; right: 0; flex: 1 0 34svh; margin: 0 12px; }
  .cell { border-radius: 16px; margin-bottom: 3px; }
  .card { font-size: 9.6cqw; line-height: 1.2; } .card .big { font-size: 38cqw; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
/* motion/react runs the entrances here, so the CSS versions are off */
.hdr, h1 .ln > span, .hero p, .acts, .shaft { animation: none; }
`;

const ZH: Record<string, string> = {
  "Treadwell · A photographic archive of staircases": "Treadwell · 楼梯摄影档案馆",
  "Reading room: 0417 555 0142": "阅览室：0417 555 0142",
  "Print desk: 0417 555 0143": "照片柜台：0417 555 0143",
  "Walks": "踏访",
  "Talks": "讲座",
  "Prints": "照片",
  "Visit": "到访",
  "Lend a stair": "提供线索",
  "Search the archive": "搜索档案",
  "EVERY STAIRCASE, ONE STEP AT A TIME": "一级一级看楼梯",
  "Stairwells": "楼梯间",
  "Climbers": "登楼人",
  "Plans": "图纸",
  "Menu": "菜单",
  "Tickets": "购票",
  "Buy a ticket": "买一张票",
  "Every step": "每级台阶",
  "tells a": "都通往",
  "second": "另一层",
  "storey": "故事",
  "Treadwell keeps black-and-white photographs of stairs from towers, mills and back doors. See them at": "Treadwell 收藏高塔、磨坊和后门里的楼梯黑白照片。欢迎来看",
  "The Long Way Up": "「慢慢上楼」",
  ", open until 28 March.": "展览，展期至 3 月 28 日。",
  "Water tower": "水塔",
  "steps, and no lift": "级台阶，没有电梯",
  "Pitch": "坡度",
  "Steep enough to need the rail": "陡到得扶着栏杆",
  "Going up": "往上走",
  "Plate 031": "图版 031",
  "Mind the last step.": "小心 最后一级",
  "Plate 077": "图版 077",
  "a.m.": "点钟",
  "The quietest hour in any stairwell": "凌晨，楼梯间最安静的时候",
  "Riser": "踏步高",
  "cm, the height a knee expects": "厘米，膝盖最习惯的高度",
  "On show": "正在展出",
  "The long way is the good way.": "绕远路，更好看",
  "Looking down a six-sided stairwell": "俯瞰六边形楼梯间",
  "Stone spiral stair with an iron rail": "带铁扶手的石砌旋梯",
  "A climber pausing beside a concrete column": "在混凝土柱旁停下的登楼人",
  "White stair curling around a round floor": "绕着圆形地面盘旋的白色楼梯",
  "Railing shadows folding over dark steps": "栏杆的影子折过深色台阶",
  "Round stairwell seen from below": "从下往上看的圆形楼梯间",
  "Concrete steps beside a sloping wall": "斜墙旁的混凝土台阶",
  "Main": "主导航",
  "More": "更多",
  "Language": "语言",
  "Try “spiral”": "试试「旋梯」"
};

type Lang = "en" | "zh";
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = () => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

const EXPO = [0.16, 1, 0.3, 1] as const;
const QUART = [0.25, 1, 0.5, 1] as const;

type Tile =
  | { kind: "photo"; id: number; alt: string }
  | { kind: "figure"; tone: string; top: string; value: string; unit?: string; note: string }
  | { kind: "line"; tone: string; top?: string; say: string }
  | { kind: "steps"; tone: string };

const photo = (id: number, alt: string): Tile => ({ kind: "photo", id, alt });
const TOWER: Tile = { kind: "figure", tone: "red", top: "Water tower", value: "214", note: "steps, and no lift" };
const HEXAGON = photo(27976847, "Looking down a six-sided stairwell");
const PITCH: Tile = { kind: "figure", tone: "blue", top: "Pitch", value: "38°", note: "Steep enough to need the rail" };
const SPIRAL = photo(2637851, "Stone spiral stair with an iron rail");
const CLIMBER = photo(13516950, "A climber pausing beside a concrete column");
const CURL = photo(929280, "White stair curling around a round floor");
const RAILS = photo(36873625, "Railing shadows folding over dark steps");
const HOUR: Tile = { kind: "figure", tone: "red", top: "Plate 077", value: "3", unit: "a.m.", note: "The quietest hour in any stairwell" };
const ROUND = photo(7209396, "Round stairwell seen from below");
const RISER: Tile = { kind: "figure", tone: "cream", top: "Riser", value: "17", note: "cm, the height a knee expects" };
const STEPS = photo(2453602, "Concrete steps beside a sloping wall");

// The fourth column only appears in windows at least twice as wide as they are tall.
const COLUMNS: { dir: "down" | "up"; tiles: Tile[] }[] = [
  { dir: "down", tiles: [TOWER, HEXAGON, PITCH, SPIRAL, CLIMBER] },
  { dir: "up", tiles: [{ kind: "steps", tone: "yellow" }, CURL, { kind: "line", tone: "dark", top: "Plate 031", say: "Mind the last step." }, RAILS, HOUR] },
  { dir: "down", tiles: [ROUND, RISER, { kind: "line", tone: "yellow", top: "On show", say: "The long way is the good way." }, STEPS, { kind: "steps", tone: "blue" }] },
  { dir: "up", tiles: [SPIRAL, HOUR, CURL, RISER, ROUND] },
];
const MENU = [["Stairwells", "1,204"], ["Climbers", "86"], ["Plans", "312"], ["Visit", "10–18"]] as const;
const HEADLINE = ["Every step", "tells a", "second", "storey"];

function TileView({ tile, copy }: { tile: Tile; copy: boolean }) {
  const t = useT();
  const hidden = copy || undefined;
  if (tile.kind === "photo") {
    const src = `https://images.pexels.com/photos/${tile.id}/pexels-photo-${tile.id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=560&h=760`;
    return <div className="cell ph" aria-hidden={hidden}><img src={src} alt={copy ? "" : t(tile.alt)} width={560} height={760} /></div>;
  }
  return (
    <div className={`cell ${tile.tone}`} aria-hidden={hidden}>
      {tile.kind === "figure" && (
        <div className="card">
          <span>{t(tile.top)}</span>
          <span className="big">{tile.value}{tile.unit && <> <span style={{ fontSize: ".4em", letterSpacing: "-.03em" }}>{t(tile.unit)}</span></>}</span>
          <span>{t(tile.note)}</span>
        </div>
      )}
      {tile.kind === "line" && <div className="card"><span>{tile.top && t(tile.top)}</span><span className="say">{t(tile.say)}</span></div>}
      {tile.kind === "steps" && (
        <>
          <div className="card"><span className="say">{t("Going up")}</span></div>
          <svg viewBox="0 0 205 150" aria-hidden="true"><path d="M0 150V126H34V101H68V76H102V51H136V26H170V1H205V150Z" fill="#0f0f0e" /></svg>
        </>
      )}
    </div>
  );
}

function Wall() {
  return (
    <div className="wall">
      {COLUMNS.map(({ dir, tiles }, i) => (
        <motion.div key={i} className="shaft" initial={{ opacity: 0, y: i % 2 ? 160 : -160 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
          <div className={`col ${dir}`}>
            {[...tiles, ...tiles].map((tile, j) => <TileView key={j} tile={tile} copy={j >= tiles.length} />)}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function TicketPair() {
  const t = useT();
  return (
    <>
      <a className="pill" href="#tickets">{t("Tickets")}</a>
      <a className="tick" href="#tickets" aria-label={t("Buy a ticket")}><Ticket strokeWidth={2.2} aria-hidden /></a>
    </>
  );
}

function StairwellsLink() {
  const t = useT();
  return <a className="go" href="#stairwells"><span className="line">{t("Stairwells")}</span><span className="circ"><ArrowRight strokeWidth={3} aria-hidden /></span></a>;
}

function Hero() {
  const t = useT();
  return (
    <main className="hero">
      <h1>
        {HEADLINE.map((line, i) => (
          <span className="ln" key={line}>
            <motion.span initial={{ y: "115%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.3 + i * 0.085, ease: EXPO }}>{t(line)}</motion.span>
          </span>
        ))}
      </h1>
      <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.72, ease: QUART }}>
        {t("Treadwell keeps black-and-white photographs of stairs from towers, mills and back doors. See them at")}{" "}
        <strong>{t("The Long Way Up")}</strong>{t(", open until 28 March.")}
      </motion.p>
      <motion.div className="acts" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.84, ease: QUART }}>
        <TicketPair />
        <StairwellsLink />
      </motion.div>
    </main>
  );
}

function Header() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); menu.current?.focus(); } };
    const onClick = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, [open]);

  const link = (label: string, href: string): ReactNode => <a className="line" href={href}>{t(label)}</a>;
  return (
    <motion.header ref={root} className="hdr" initial={{ y: "-130%" }} animate={{ y: 0 }} transition={{ duration: 0.95, ease: EXPO }}>
      <div className="util">
        <a className="tel" href="tel:04175550142"><Phone fill="currentColor" aria-hidden /><span>{t("Reading room: 0417 555 0142")}</span></a>
        <span className="vr" />
        <a className="tel" href="tel:04175550143"><Phone fill="currentColor" aria-hidden /><span>{t("Print desk: 0417 555 0143")}</span></a>
        <nav className="unav" aria-label={t("More")}>
          {link("Walks", "#walks")}{link("Talks", "#talks")}{link("Prints", "#prints")}{link("Visit", "#visit")}{link("Lend a stair", "#lend")}
        </nav>
        <button className="search" type="button" aria-label={t("Search the archive")} onClick={() => { setOpen(true); requestAnimationFrame(() => field.current?.focus({ preventScroll: true })); }}>
          <Search strokeWidth={3} aria-hidden />
        </button>
      </div>
      <div className="mainrow">
        <a className="logo" href="#top"><b>TREADWELL</b><small>{t("EVERY STAIRCASE, ONE STEP AT A TIME")}</small></a>
        <nav className="mainnav" aria-label={t("Main")}><StairwellsLink /><span className="sep" />{link("Climbers", "#climbers")}{link("Plans", "#plans")}</nav>
        <div className="lang" role="group" aria-label={t("Language")}>
          <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
          <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
        </div>
        <button ref={menu} className="menu-btn" type="button" aria-expanded={open} aria-controls="panel" onClick={() => setOpen(!open)}>
          <span className="bars" aria-hidden="true"><i /><i /><i /></span><span>{t("Menu")}</span>
        </button>
        <div className="cta"><TicketPair /></div>
      </div>
      <div className={`panel${open ? " open" : ""}`} id="panel">
        {MENU.map(([label, count]) => <a key={label} href={`#${label.toLowerCase()}`} onClick={() => setOpen(false)}><span>{t(label)}</span><span>{count}</span></a>)}
        <label htmlFor="q">{t("Search the archive")}</label>
        <input ref={field} id="q" type="search" placeholder={t("Try “spiral”")} />
      </div>
    </motion.header>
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
        <div className="stage"><Hero /><Wall /><Header /></div>
      </MotionConfig>
    </LangContext.Provider>
  );
}
