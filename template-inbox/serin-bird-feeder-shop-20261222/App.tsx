/* index.css (React 19 + Tailwind CSS v4 + lucide-react)
@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@800&family=Inter:wght@400;600;700&family=Noto+Sans+SC:wght@400;600;700;900&display=swap");
@import "tailwindcss";

:root {
  --paper: #f6f1ec;
  --ink: #21170f;
  --cream: #efe6da;
  --x: calc(100vw / 1440);
  --y: calc(100svh / 810);
  --s: min(100vw / 1440, 100svh / 810);
  --head: "Inter Tight", "Noto Sans SC", sans-serif;
}
html, body { margin: 0; height: 100%; overflow: hidden; background: var(--paper); color: var(--ink); }
body { font-family: "Inter", "Noto Sans SC", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
#stage { height: 100vh; height: 100svh; overflow: hidden auto; scroll-snap-type: y mandatory; scrollbar-width: none; overscroll-behavior: contain; }
#stage::-webkit-scrollbar { display: none; }
.screen { position: relative; height: 100vh; height: 100svh; overflow: hidden; scroll-snap-align: start; scroll-snap-stop: always; }
:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
#stage:focus-visible { outline: none; }

.at { position: absolute; left: calc(var(--l) * var(--x)); top: calc(var(--t) * var(--y)); }
.copy { width: calc(var(--w) * var(--s)); font-size: max(13px, 17 * var(--s)); line-height: 1.53; }
.copy p + p { margin-top: calc(22 * var(--s)); }
.btn { display: inline-flex; align-items: center; justify-content: space-between; box-sizing: border-box;
  min-width: calc(178 * var(--s)); height: max(44px, 48 * var(--s)); padding: 0 max(16px, 18 * var(--s)); gap: max(20px, 28 * var(--s));
  border: 1.5px solid var(--ink); font-size: max(15px, 18 * var(--s)); font-weight: 700; letter-spacing: -.01em; white-space: nowrap;
  cursor: pointer; transition: background .25s, color .25s; }
.btn svg, .cue svg { width: max(16px, 18 * var(--s)); height: auto; }
.btn:hover, .btn[data-done="true"] { background: var(--ink); color: var(--paper); }
.tap { font-size: max(13px, 17 * var(--s)); }

.word { position: absolute; left: calc(var(--l) * var(--x)); top: calc(var(--b) * var(--y) - var(--fs) * 1.05); font-family: var(--head);
  font-size: var(--fs); font-weight: 800; line-height: 1.16; letter-spacing: -.032em; white-space: nowrap; clip-path: inset(0 -3% 0 -3%); }
.word.brand, #reserve .word { letter-spacing: -.016em; }
.word .ghost { visibility: hidden; }
.on .word .ghost { visibility: visible; transition: visibility 0s 1.1s; }
.slice { position: absolute; inset: 0; clip-path: inset(0 calc(100% - (var(--i) + 1) * 3.8462% - .5%) 0 calc(var(--i) * 3.8462%));
  transform: translateY(105%); transition: transform .33s cubic-bezier(.6, 0, .8, .4); transition-delay: calc(var(--r) * .2s); }
.slice:first-of-type { clip-path: inset(0 calc(100% - 3.97%) 0 -4%); }
.slice:last-of-type { clip-path: inset(0 -4% 0 96.15%); }
.past .slice { transform: translateY(-105%); }
.on .slice { transform: none; visibility: hidden; transition: transform .45s cubic-bezier(.22, .8, .3, 1) calc(var(--r) * .26s + .35s), visibility 0s 1.1s; }
#serin.on .slice { transition-delay: calc(var(--r) * .26s), 1.1s; }

.exit { position: absolute; inset: 0; pointer-events: none; }
.hang { position: absolute; top: 0; left: calc(var(--l) * var(--x) - var(--w) * var(--s) / 2); width: calc(var(--w) * var(--s)); height: calc(var(--b) * var(--y));
  transform: rotate(var(--a, 0deg)); transform-origin: 50% 0; filter: blur(calc(var(--blur, 0) * var(--s))); }
.hang img, .hang svg { position: absolute; left: 0; bottom: 0; width: 100%; height: auto; display: block; max-width: none; }
.cord { position: absolute; left: 50%; top: -40px; width: calc(var(--w) * var(--s) * .024); bottom: calc(var(--w) * var(--s) * var(--ratio) * var(--cap)); transform: translateX(-50%);
  background: linear-gradient(90deg, rgba(33, 23, 15, .3), rgba(255, 255, 255, .22) 38%, rgba(33, 23, 15, .36)), repeating-linear-gradient(-32deg, rgba(33, 23, 15, .16) 0 1.5px, transparent 1.5px 4px), var(--c); }
.line { fill: none; stroke: var(--ink); stroke-linejoin: round; stroke-linecap: round; }
.line path { vector-effect: non-scaling-stroke; stroke-width: max(1.1px, 1.3 * var(--s)); }
.line .fill { fill: var(--paper); }
.hang .wire { position: absolute; left: 50%; top: -40px; width: max(5px, var(--w) * var(--s) * .022); bottom: calc(var(--w) * var(--s) * 1.1 * .985); transform: translateX(-50%); border: solid var(--ink); border-width: 0 max(1px, 1.2 * var(--s)); box-sizing: border-box; }
.glaze { opacity: 0; transition: opacity .45s; }
.glaze[data-on="true"] { opacity: 1; }

.spec { width: calc(var(--w) * var(--s)); font-size: max(12px, 16 * var(--s)); line-height: 1.5; }
.copy p { text-wrap: pretty; } .spec { text-wrap: balance; }
.spec::before { content: ""; position: absolute; left: calc(-13 * var(--s)); top: .62em; width: max(3px, 4 * var(--s)); height: max(3px, 4 * var(--s)); border-radius: 50%; background: var(--ink); }
.part { --k: var(--s); position: absolute; left: calc(980 * var(--x) + var(--dx) * var(--k)); top: calc(786 * var(--y) - var(--up) * var(--k)); display: flex; align-items: center; gap: calc(12 * var(--s)); font-size: max(12px, 15 * var(--s)); line-height: 1.3; white-space: nowrap; transform: translateY(-50%); }
.part::before { content: ""; width: calc(var(--w) * var(--k)); height: 1px; background: var(--ink); }
.swatch { width: max(44px, 40 * var(--s)); height: max(44px, 40 * var(--s)); padding: 0; border: 0; background: none; cursor: pointer; }
.swatch::before { content: ""; display: block; box-sizing: border-box; width: 78%; height: 78%; margin: 11%; border-radius: 50%; background: var(--c); border: 1px solid rgba(33, 23, 15, .35); outline: 1.5px solid transparent; outline-offset: 0; }
.swatch[aria-pressed="true"]::before { outline-color: var(--ink); outline-offset: 3px; }
[data-lang] { opacity: 1; text-decoration: none; text-underline-offset: .35em; text-decoration-thickness: 1.5px; }
[data-lang][aria-pressed="true"] { text-decoration-line: underline; }

@keyframes grow { from { transform: translateX(calc(50vw - var(--l) * var(--x) - 17.25%)) scale(.345); } to { transform: none; } }
@keyframes drop { from { translate: 0 -108%; } to { translate: 0 0; } }
@keyframes show { from { opacity: 0; } to { opacity: 1; } }
#serin .word { transform-origin: 0 calc(var(--fs) * 1.05); animation: grow .75s cubic-bezier(.65, 0, .35, 1) .45s both; }
#serin .hang { animation: drop .75s cubic-bezier(.33, 1, .68, 1) calc(.55s + var(--n) * .09s) both; }
.late { animation: show .35s linear .8s both; }

.lang { right: calc(60 * var(--x)); top: calc(33 * var(--y)); } .title { font-size: max(24px, 46 * var(--s)); }
.logo { --l: 60; --t: 38; } .links { --l: 144; --t: 33; }
#serin .word { --l: 48; --b: 424; --fs: calc(301 * var(--x)); }
#serin .h-sand { --l: 1068; --b: 322; --w: 262; } #serin .h-coral { --l: 1262; --b: 648; --w: 300; }
#serin .h-umber { --l: 884; --b: 512; --w: 296; } #serin .h-clay { --l: 700; --b: 792; --w: 344; }
#serin .price { --l: 58; --t: 505; } #serin .copy { --l: 190; --t: 508; --w: 308; } #serin .btn { --l: 190; --t: 664; } #serin .cue { --t: 738; left: auto; right: calc(60 * var(--x)); }
#shelter .word { --l: 36; --b: 756; --fs: calc(330 * var(--x)); }
#shelter .h-main { --l: 452; --b: 562; --w: 446; } #shelter .h-near { --l: 1010; --b: 128; --w: 280; --blur: 9; } #shelter .h-low { --l: 1420; --b: 892; --w: 430; --blur: 12; }
#shelter .copy { --l: 822; --t: 214; --w: 372; }
#parts .copy { --l: 133; --t: 168; --w: 430; } #parts .btn { --l: 133; --t: 332; } #parts .specs { --l: 133; --t: 492; }
#parts .s1 { --l: 147; --t: 540; --w: 160; } #parts .s2 { --l: 333; --t: 540; --w: 160; } #parts .s3 { --l: 538; --t: 540; --w: 160; }
#parts .s4 { --l: 147; --t: 640; --w: 160; } #parts .s5 { --l: 333; --t: 640; --w: 160; } #parts .s6 { --l: 538; --t: 640; --w: 160; }
#parts .h-parts { --l: 980; --b: 786; --w: 350; }
#reserve .head { --l: 108; --t: 122; } #reserve .btn { --l: 109; --t: 212; } #reserve .pick { --l: 109; --t: 312; } #reserve .swatches { --l: 104; --t: 336; gap: 4px; }
#reserve .h-line { --l: 846; --b: 452; --w: 262; } #reserve .h-photo { --l: 1236; --b: 684; --w: 344; }
#reserve .word { --l: 44; --b: 704; --fs: calc(294 * var(--x)); } #reserve .foot { --l: 60; --t: 764; }

@media (max-aspect-ratio: 21/20), (max-width: 819px) {
  :root { --x: calc(100vw / 390); --y: calc(100svh / 844); --s: min(100vw / 390, 100svh / 844); }
  .copy { font-size: max(13px, 15 * var(--s)); line-height: 1.47; }
  .copy p + p { margin-top: calc(12 * var(--s)); }
  .btn { min-width: calc(156 * var(--s)); height: 44px; font-size: max(14px, 16 * var(--s)); }
  .tap { font-size: max(13px, 14 * var(--s)); }
  .spec { font-size: max(12px, 13 * var(--s)); line-height: 1.4; } .copy p { text-wrap: pretty; } .spec { text-wrap: balance; }
.spec::before { left: -9px; }
  .part { --k: calc(.503 * var(--s)); left: calc(168 * var(--x) + var(--dx) * var(--k)); top: calc(446 * var(--y) - var(--up) * var(--k)); gap: 8px; font-size: max(12px, 13 * var(--s)); }
  #shelter .h-near, #shelter .h-low { display: none; }
  .hang { -webkit-mask-image: linear-gradient(transparent 52px, #000 84px); mask-image: linear-gradient(transparent 52px, #000 84px); }
  .lang { right: 20px; top: calc(18 * var(--y)); } .title { font-size: calc(27 * var(--s)); }
  .logo { --l: 20; --t: 22; } .links { --l: 58; --t: 18; }
  #serin .word { --l: 14; --b: 552; --fs: calc(156 * min(var(--x), 1.3 * var(--s))); }
  #serin .h-sand { --l: 280; --b: 172; --w: 88; } #serin .h-umber { --l: 206; --b: 300; --w: 126; }
  #serin .h-coral { --l: 332; --b: 408; --w: 106; } #serin .h-clay { --l: 100; --b: 424; --w: 160; }
  #serin .price { --l: 20; --t: 572; } #serin .copy { --l: 20; --t: 622; --w: 350; } #serin .btn { --l: 20; --t: 734; } #serin .cue { --t: 734; right: 20px; }
  #shelter .h-main { --l: 195; --b: 424; --w: 300; }
  #shelter .copy { --l: 20; --t: 450; --w: 350; } #shelter .word { --l: 12; --b: 794; --fs: calc(116.5 * min(var(--x), 1.3 * var(--s))); }
  #parts .h-parts { --l: 168; --b: 446; --w: 176; }
  #parts .copy { --l: 20; --t: 474; --w: 350; } #parts .btn { --l: 20; --t: 570; } #parts .specs { --l: 20; --t: 640; }
  #parts .s1 { --l: 30; --t: 682; --w: 104; } #parts .s2 { --l: 154; --t: 682; --w: 104; } #parts .s3 { --l: 274; --t: 682; --w: 104; }
  #parts .s4 { --l: 30; --t: 734; --w: 104; } #parts .s5 { --l: 154; --t: 734; --w: 104; } #parts .s6 { --l: 274; --t: 734; --w: 104; }
  #reserve .h-line { --l: 72; --b: 226; --w: 104; } #reserve .h-photo { --l: 240; --b: 412; --w: 248; }
  #reserve .head { --l: 20; --t: 440; } #reserve .btn { --l: 20; --t: 536; } #reserve .pick { --l: 20; --t: 486; }
  #reserve .swatches { --l: 16; --t: 252; flex-direction: column; gap: 0; } .swatch { width: max(32px, 42 * var(--s)); height: max(32px, 42 * var(--s)); }
  #reserve .word { --l: 12; --b: 756; --fs: calc(105 * min(var(--x), 1.3 * var(--s))); } #reserve .foot { --l: 20; --t: 796; }
}

html[lang="zh-CN"] .copy, html[lang="zh-CN"] .spec { line-height: 1.7; }
html[lang="zh-CN"] p, html[lang="zh-CN"] .spec { word-break: keep-all; line-break: strict; overflow-wrap: anywhere; text-wrap: pretty; }
html[lang="zh-CN"] .btn, html[lang="zh-CN"] .title { letter-spacing: 0; }
html[lang="zh-CN"] :is(#shelter, #reserve) .word { font-weight: 900; letter-spacing: -.03em; --fs: calc(258 * var(--x)); }
@media (max-aspect-ratio: 21/20), (max-width: 819px) { html[lang="zh-CN"] :is(#shelter, #reserve) .word { --fs: calc(93 * min(var(--x), 1.3 * var(--s))); } }

@media (prefers-reduced-motion: reduce) {
  .word .ghost { visibility: visible; }
  .slice, .on .slice, .past .slice { visibility: hidden; transition: none; }
  #serin .word, #serin .hang, .late { animation: none; }
  .glaze, .btn { transition: none; }
}
*/

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";

type Lang = "en" | "zh";
type Vars = CSSProperties & Record<`--${string}`, string | number>;

const ZH: Record<string, string> = {
  "Serin · Hanging stoneware bird feeder": "Serin · 悬挂式陶制喂鸟器",
  "Specs": "规格",
  "Story": "故事",
  "Reserve": "预订",
  "Main": "主导航",
  "Language": "语言",
  "Serin home": "Serin 首页",
  "Serin is a hanging bird feeder thrown in stoneware, with one wide round door, a lid that lifts off, and a beech perch sized for small birds.": "Serin 是一款手工拉坯的悬挂式喂鸟器，开一扇宽大的圆门，盖子可以取下，山毛榉栖木的粗细正适合小鸟站立。",
  "Reserve yours": "立即预订",
  "Scroll": "向下",
  "shelter": "遮风避雨",
  "We began with a hollow in an old tree: one round opening, a dry floor, and a roof that sheds the rain.": "灵感来自老树上的一个树洞：一个圆洞口，一块干燥的地面，一片挡雨的屋顶。",
  "Each body is thrown on the wheel in one piece, dipped in matte glaze down to the foot, then fired at 1,240 °C so that frost cannot crack it.": "每只器身都在转盘上一次拉成，浸哑光釉至足部，再经 1,240 °C 烧制，寒冬也不会冻裂。",
  "Serin comes apart by hand. Unscrew the brass hanger, lift the lid, and rinse the tray under the tap. Any piece can be replaced on its own.": "Serin 徒手就能拆开：拧下黄铜挂件，取下盖子，把食盘放在水下冲洗。零件都能单独更换。",
  "Holds 900 g of mixed seed": "容量 900 克",
  "Frost-proof stoneware": "抗冻炻器陶土",
  "24 cm wide, 26 cm tall": "宽 24 厘米，高 26 厘米",
  "Round door, 12 cm across": "圆门直径 12 厘米",
  "Perch in solid beech": "实心山毛榉栖木",
  "3 m of waxed cotton cord": "3 米长打蜡棉绳",
  "Brass hanger": "黄铜挂件",
  "Lid": "顶盖",
  "Body": "器身",
  "Seed tray": "食盘",
  "Beech perch": "山毛榉栖木",
  "Reserve yours for $": "预订价 $",
  "Glaze": "釉色",
  "Clay": "陶土",
  "Chalk": "白垩",
  "Umber": "深褐",
  "Coral": "珊瑚",
  "Reserve now": "现在预订",
  "Reserved": "已预订",
  "reserve": "现在预订",
  "© 2026 Serin Stoneware. Fired in small batches.": "© 2026 Serin 陶器，小批量烧制。",
  "Back to top": "回到顶部",
  "Clay-coloured stoneware bird feeder filled with seed": "装满谷物的陶土色喂鸟器",
  "Chalk-white stoneware bird feeder": "白垩色喂鸟器",
  "Dark brown stoneware bird feeder": "深褐色喂鸟器",
  "Coral stoneware bird feeder": "珊瑚色喂鸟器",
  "Chalk-white feeder seen close, with seed behind its round door": "白垩色喂鸟器近景，圆门里装着谷物",
  "The feeder taken apart: brass hanger, lid, body, seed tray and perch": "拆开的喂鸟器：黄铜挂件、顶盖、器身、食盘和栖木",
  "The feeder in the chosen glaze": "所选釉色的喂鸟器",
  "Bird feeder shop": "喂鸟器商店",
};

const LangContext = createContext<Lang>("en");
const useT = () => {
  const lang = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

const GLAZES = {
  clay: { name: "Clay", color: "#ecb48c", image: "./assets/feeder-clay.webp" },
  chalk: { name: "Chalk", color: "#eae1cd", image: "./assets/feeder-chalk.webp" },
  umber: { name: "Umber", color: "#8f7465", image: "./assets/feeder-umber.webp" },
  coral: { name: "Coral", color: "#ee9a76", image: "./assets/feeder-coral.webp" },
} as const;
type Glaze = keyof typeof GLAZES;
const GLAZE_KEYS = Object.keys(GLAZES) as Glaze[];

const SPECS = ["Holds 900 g of mixed seed", "Frost-proof stoneware", "24 cm wide, 26 cm tall", "Round door, 12 cm across", "Perch in solid beech", "3 m of waxed cotton cord"];
const PARTS: [label: string, right: number, up: number, line: number][] = [
  ["Brass hanger", 46, 683, 148],
  ["Lid", 146, 562, 48],
  ["Body", 172, 329, 22],
  ["Seed tray", 112, 110, 82],
  ["Beech perch", 94, 46, 100],
];

const SLICES = Array.from({ length: 26 }, (_, i) => ({ "--i": i, "--r": (((i * 37 + 11) % 26) / 26).toFixed(2) }) as Vars);

function Word({ text, level, brand = false }: { text: string; level: 1 | 2; brand?: boolean }) {
  const t = useT();
  return (
    <div role="heading" aria-level={level} aria-label={t(text)} className={brand ? "word brand" : "word"}>
      <span className="ghost" aria-hidden="true">{t(text)}</span>
      {SLICES.map((style, i) => (
        <i key={i} className="slice not-italic" style={style} aria-hidden="true">{t(text)}</i>
      ))}
    </div>
  );
}

function Hang({ className, glaze, src, alt = "", order = 0, ratio = 1.1, cap = 0.972 }: { className: string; glaze: Glaze; src?: string; alt?: string; order?: number; ratio?: number; cap?: number }) {
  const t = useT();
  return (
    <div className={`hang ${className}`} style={{ "--c": GLAZES[glaze].color, "--n": order, "--ratio": ratio, "--cap": cap } as Vars}>
      <span className="cord" />
      <img src={src ?? GLAZES[glaze].image} alt={alt && t(alt)} width={1000} height={Math.round(1000 * ratio)} />
    </div>
  );
}

function ReserveLink({ className = "" }: { className?: string }) {
  const t = useT();
  return (
    <a href="#reserve" className={`at btn ${className}`}>
      <span>{t("Reserve yours")}</span>
      <ArrowRight size={18} aria-hidden="true" />
    </a>
  );
}

function Header({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const t = useT();
  return (
    <div className="late absolute inset-x-0 top-0 z-20 h-0">
      <a href="#serin" className="at logo" aria-label={t("Serin home")}>
        <svg viewBox="0 0 24 26" className="block h-auto w-[max(20px,calc(24*var(--s)))]" aria-hidden="true">
          <path d="M12 0c1.6 3 10.6 6.6 10.6 15.2A10.6 10.6 0 0 1 12 26 10.6 10.6 0 0 1 1.4 15.2C1.4 6.6 10.4 3 12 0Z" fill="#21170f" />
          <circle cx="12" cy="15.4" r="4.7" fill="#f6f1ec" />
        </svg>
      </a>
      <nav aria-label={t("Main")} className="at links tap flex gap-[calc(28*var(--s))]">
        <a href="#parts" className="py-1 underline-offset-4 hover:underline">{t("Specs")}</a>
        <a href="#shelter" className="py-1 underline-offset-4 hover:underline">{t("Story")}</a>
        <a href="#reserve" className="py-1 underline-offset-4 hover:underline">{t("Reserve")}</a>
      </nav>
      <div role="group" aria-label={t("Language")} className="lang tap absolute flex gap-[calc(14*var(--s))] font-bold">
        <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className="py-1">EN</button>
        <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className="py-1">中文</button>
      </div>
    </div>
  );
}

function Hero() {
  const t = useT();
  return (
    <section id="serin" className="screen">
      <div className="exit">
        <Hang className="h-sand" glaze="chalk" alt="Chalk-white stoneware bird feeder" order={0} />
        <Hang className="h-coral" glaze="coral" alt="Coral stoneware bird feeder" order={2} />
      </div>
      <Word text="serin" level={1} brand />
      <div className="exit">
        <Hang className="h-umber" glaze="umber" alt="Dark brown stoneware bird feeder" order={1} />
        <Hang className="h-clay" glaze="clay" alt="Clay-coloured stoneware bird feeder filled with seed" order={3} />
      </div>
      <div className="at price late text-[calc(30*var(--s))] font-bold leading-none tracking-[-.02em]">
        <sup className="relative top-[-.5em] mr-[.08em] align-baseline text-[.5em]">$</sup>148
      </div>
      <div className="at copy late">
        <p>{t("Serin is a hanging bird feeder thrown in stoneware, with one wide round door, a lid that lifts off, and a beech perch sized for small birds.")}</p>
      </div>
      <ReserveLink className="late" />
      <a href="#shelter" className="at cue tap late flex h-[44px] items-center gap-2 font-bold">
        {t("Scroll")}
        <ArrowDown size={16} aria-hidden="true" />
      </a>
    </section>
  );
}

function Shelter() {
  const t = useT();
  return (
    <section id="shelter" className="screen">
      <Word text="shelter" level={2} />
      <Hang className="h-main" glaze="chalk" src="./assets/feeder-close.webp" alt="Chalk-white feeder seen close, with seed behind its round door" />
      <Hang className="h-near" glaze="umber" />
      <Hang className="h-low" glaze="coral" />
      <div className="at copy">
        <p>{t("We began with a hollow in an old tree: one round opening, a dry floor, and a roof that sheds the rain.")}</p>
        <p>{t("Each body is thrown on the wheel in one piece, dipped in matte glaze down to the foot, then fired at 1,240 °C so that frost cannot crack it.")}</p>
      </div>
    </section>
  );
}

function Parts() {
  const t = useT();
  return (
    <section id="parts" className="screen">
      <Hang className="h-parts" glaze="clay" src="./assets/feeder-parts.webp" alt="The feeder taken apart: brass hanger, lid, body, seed tray and perch" ratio={2.081} cap={0.988} />
      {PARTS.map(([label, right, up, line]) => (
        <div key={label} className="part" style={{ "--dx": right, "--up": up, "--w": line } as Vars}>{t(label)}</div>
      ))}
      <div className="at copy">
        <p>{t("Serin comes apart by hand. Unscrew the brass hanger, lift the lid, and rinse the tray under the tap. Any piece can be replaced on its own.")}</p>
      </div>
      <ReserveLink />
      <div role="heading" aria-level={2} className="at specs text-[max(14px,calc(18*var(--s)))] font-bold">{t("Specs")}</div>
      {SPECS.map((spec, i) => (
        <div key={spec} className={`at spec s${i + 1}`}>{t(spec)}</div>
      ))}
    </section>
  );
}

function LineFeeder() {
  return (
    <div className="hang h-line">
      <span className="wire" />
      <svg viewBox="0 0 220 242" className="line" aria-hidden="true">
        <path d="M98.9 5.5v13.5M121.1 5.5v13.5M98.9 5.5c0 2.6 22.2 2.6 22.2 0s-22.2-2.6-22.2 0M94 18.5c0 3.4 32 3.4 32 0" />
        <path d="M9.6 130.3Q9.6 126 10.0 121.2Q10.4 116.3 11.4 111.3Q12.3 106.4 13.8 101.5Q15.2 96.6 17.5 90.7Q19.8 84.7 22.1 79.8Q24.5 74.9 26.9 70.7Q29.3 66.4 32.0 62.1Q34.8 57.7 38.0 53.4Q41.2 49.1 45.0 44.8Q48.7 40.5 52.5 36.8Q56.4 33 60.3 29.9Q64.2 26.8 69.2 23.7Q74.1 20.6 79.7 20.2Q85.2 19.8 90.2 19.7Q95.3 19.6 105.7 19.6Q116 19.5 123.0 19.6Q130.1 19.7 136.8 19.9Q143.4 20.2 147.7 22.2Q151.9 24.2 157.8 28.6Q163.6 33 167.4 36.8Q171.3 40.5 174.6 44.2Q177.8 47.9 181.5 52.8Q185.2 57.7 187.9 62.1Q190.7 66.4 193.1 70.7Q195.5 74.9 197.8 79.8Q200.2 84.7 202.5 90.7Q204.8 96.6 206.2 101.5Q207.7 106.4 208.6 111.3Q209.6 116.3 210.0 121.2Q210.4 126 210.2 132.1Q210 138.2 209.2 143.1Q208.5 148 207.2 152.8Q206 157.7 204.2 162.6Q202.5 167.4 200.4 171.6Q198.4 175.8 195.4 180.6Q192.4 185.3 189.6 188.9Q186.8 192.5 183.6 195.9Q180.3 199.4 176.3 202.9Q172.3 206.3 167.4 209.5Q162.6 212.7 158.2 214.5Q153.8 216.3 146.8 218.1Q139.8 219.8 134.8 220.5Q129.7 221.2 123.9 221.6Q118.1 222 112.0 222.1Q105.9 222.1 100.0 221.8Q94 221.5 88.7 220.9Q83.3 220.3 78.8 219.4Q74.3 218.6 69.1 217.1Q63.9 215.5 58.8 213.1Q53.8 210.6 48.6 206.8Q43.5 202.9 39.9 199.4Q36.3 196 33.3 192.4Q30.3 188.9 27.4 184.8Q24.4 180.6 22.0 176.4Q19.7 172.2 17.6 167.4Q15.6 162.6 14.2 158.3Q12.9 154 11.9 149.2Q10.8 144.3 10.2 139.4Q9.7 134.6 9.6 130.3Z" />
        <path d="M27.7 69.1L28.1 70.3L31.8 71.5L38.6 72.7L48.6 73.7L61.3 74.6L76.2 75.3L92.7 75.7L110 75.8L127.3 75.7L143.8 75.3L158.7 74.6L171.4 73.7L181.4 72.7L188.2 71.5L191.9 70.3L192.3 69.1" />
        <path d="M25.7 180.2L26.1 183.2L29.8 186.1L36.8 188.8L47 191.3L60 193.4L75.3 195L92.2 195.9L110 196.3L127.8 195.9L144.7 195L160 193.4L173 191.3L183.2 188.8L190.2 186.1L193.9 183.2L194.3 180.2" />
        <path className="fill" d="M132.6 159.6Q133 153.7 132.2 147.7Q131.3 141.7 129.2 135.9Q127 130.2 123.8 125.0Q120.5 119.8 116.2 115.3Q111.9 110.9 106.8 107.5Q101.8 104.1 96.2 101.9Q90.7 99.8 84.9 98.9Q79.1 98 73.4 98.5Q67.8 99 62.5 100.8Q57.3 102.6 52.6 105.6Q48 108.6 44.2 112.6Q40.4 116.6 37.7 121.4Q35 126.3 33.5 131.8Q31.9 137.2 31.6 142.9Q31.3 148.7 32.2 154.4Q33.2 160.2 35.3 165.7Q37.4 171.2 40.6 176.2Q43.9 181.2 48.0 185.4Q52.2 189.7 57.1 193.0Q62 196.3 67.4 198.5Q72.8 200.7 78.4 201.7Q84 202.7 89.5 202.4Q95.1 202.2 100.4 200.6Q105.7 199.1 110.4 196.3Q115.1 193.5 118.9 189.7Q122.8 185.8 125.7 181.1Q128.6 176.3 130.3 170.9Q132.1 165.4 132.6 159.6Z" />
        <path className="fill" d="M82.8 211L55.1 227.2L64.4 227.8L91.6 211.6" />
        <path className="fill" d="M64.1 229.0Q64.4 227.8 64.1 226.6Q63.7 225.4 62.9 224.4Q62 223.5 60.9 223.1Q59.7 222.6 58.5 222.8Q57.4 223.1 56.5 223.9Q55.7 224.8 55.4 226.0Q55.1 227.2 55.4 228.4Q55.7 229.7 56.5 230.6Q57.4 231.6 58.5 232.0Q59.7 232.4 60.9 232.2Q62.1 231.9 63.0 231.1Q63.8 230.2 64.1 229.0Z" />
      </svg>
    </div>
  );
}

function Reserve() {
  const t = useT();
  const [glaze, setGlaze] = useState<Glaze>("clay");
  const [done, setDone] = useState(false);
  return (
    <section id="reserve" className="screen">
      <LineFeeder />
      <Word text="reserve" level={2} />
      <div className="hang h-photo" role="img" aria-label={t("The feeder in the chosen glaze")}>
        {GLAZE_KEYS.map((key) => (
          <div key={key} className="glaze absolute inset-0" data-glaze={key} data-on={key === glaze} style={{ "--c": GLAZES[key].color, "--ratio": 1.1, "--cap": 0.972 } as Vars}>
            <span className="cord" />
            <img src={GLAZES[key].image} alt="" width={1000} height={1100} />
          </div>
        ))}
      </div>
      <div role="heading" aria-level={2} className="at head title whitespace-nowrap font-semibold leading-[1.2] tracking-[-.025em]">
        <span>{t("Reserve yours for $")}</span><span>148</span>
      </div>
      <button type="button" className="at btn" data-done={done} onClick={() => setDone(true)}>
        <span>{t(done ? "Reserved" : "Reserve now")}</span>
        <ArrowRight size={18} aria-hidden="true" />
      </button>
      <div className="at pick tap font-bold">{t("Glaze")}<span className="font-normal" aria-live="polite">{"\u2002"}<span data-name>{t(GLAZES[glaze].name)}</span></span></div>
      <div role="group" aria-label={t("Glaze")} className="at swatches flex">
          {GLAZE_KEYS.map((key) => (
            <button key={key} type="button" className="swatch" data-pick={key} aria-label={t(GLAZES[key].name)} aria-pressed={key === glaze} style={{ "--c": GLAZES[key].color } as Vars} onClick={() => { setGlaze(key); setDone(false); }} />
        ))}
      </div>
      <div className="at foot text-[max(12px,calc(14*var(--s)))]">{t("© 2026 Serin Stoneware. Fired in small batches.")}</div>
    </section>
  );
}

function mountStage(stage: HTMLElement): () => void {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const screens = [...stage.querySelectorAll<HTMLElement>(".screen")];
  const abort = new AbortController();
  const on = { signal: abort.signal };
  let current = -1;
  let moving = false;
  let frame = 0;
  let lastWheel = 0;
  let lastDelta = 0;

  const activate = (index: number) => {
    if (index === current) return;
    current = index;
    screens.forEach((el, i) => {
      el.classList.toggle("on", i === index);
      el.classList.toggle("past", i < index);
    });
  };

  const go = (index: number) => {
    const to = Math.max(0, Math.min(screens.length - 1, index));
    if (moving || to === current) return;
    activate(to);
    if (still) return void (stage.scrollTop = screens[to].offsetTop);
    const from = stage.scrollTop;
    const start = performance.now();
    moving = true;
    stage.style.scrollSnapType = "none";
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 1200);
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      stage.scrollTop = from + (screens[to].offsetTop - from) * eased;
      if (t < 1) return void (frame = requestAnimationFrame(step));
      stage.style.scrollSnapType = "";
      moving = false;
    };
    frame = requestAnimationFrame(step);
  };

  const exits = [...stage.querySelectorAll<HTMLElement>(".exit")];
  stage.addEventListener("scroll", () => {
    const height = stage.clientHeight;
    if (!moving) activate(Math.round(stage.scrollTop / height));
    if (!still) exits.forEach((el) => (el.style.transform = `translateY(${-0.82 * Math.min(height, stage.scrollTop)}px)`));
  }, { ...on, passive: true });

  stage.addEventListener("wheel", (e) => {
    if (e.ctrlKey) return;
    const dir = Math.sign(e.deltaY);
    if (!dir || current + dir < 0 || current + dir >= screens.length) return;
    e.preventDefault();
    const now = performance.now();
    const size = Math.abs(e.deltaY);
    const inertia = now - lastWheel < 140 && size < lastDelta;
    lastWheel = now;
    lastDelta = size;
    if (!inertia && size >= 4) go(current + dir);
  }, { ...on, passive: false });

  const keys: Record<string, number> = { ArrowDown: 1, PageDown: 1, " ": 1, ArrowUp: -1, PageUp: -1, Home: -9, End: 9 };
  window.addEventListener("keydown", (e) => {
    const target = e.target as HTMLElement;
    if (!(e.key in keys) || (e.key === " " && target.closest("button, a"))) return;
    e.preventDefault();
    go(current + (e.key === " " && e.shiftKey ? -1 : keys[e.key]));
  }, on);

  document.addEventListener("click", (e) => {
    const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    const index = link ? screens.findIndex((el) => `#${el.id}` === link.getAttribute("href")) : -1;
    if (index < 0) return;
    e.preventDefault();
    go(index);
  }, on);

  // Each hanging feeder is a damped pendulum; a passing pointer pushes it.
  const bobs = [...stage.querySelectorAll<HTMLElement>(".hang")].map((el, i) => ({ el, screen: el.closest(".screen"), angle: 0, speed: 0, phase: i * 1.7 }));
  let swing = 0;
  if (!still) {
    window.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      for (const bob of bobs) {
        const box = bob.el.getBoundingClientRect();
        if (e.clientX > box.left && e.clientX < box.right && e.clientY > box.bottom - box.width * 1.1 && e.clientY < box.bottom) {
          bob.speed = Math.max(-9, Math.min(9, bob.speed - e.movementX * 0.12));
        }
      }
    }, on);
    let before = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.033, (now - before) / 1000);
      before = now;
      for (const bob of bobs) {
        if (bob.screen !== screens[current]) continue;
        const rest = Math.sin(now / 1500 + bob.phase) * 0.45;
        bob.speed += ((rest - bob.angle) * 9 - bob.speed * 0.9) * dt;
        bob.angle += bob.speed * dt;
        bob.el.style.setProperty("--a", `${bob.angle.toFixed(3)}deg`);
      }
      swing = requestAnimationFrame(tick);
    };
    swing = requestAnimationFrame(tick);
  }

  activate(Math.round(stage.scrollTop / stage.clientHeight));
  return () => {
    abort.abort();
    cancelAnimationFrame(frame);
    cancelAnimationFrame(swing);
  };
}

export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try { if (localStorage.getItem("lang") === "zh") setLang("zh"); } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    try { localStorage.setItem("lang", lang); } catch {}
  }, [lang]);
  useEffect(() => (stage.current ? mountStage(stage.current) : undefined), []);
  return (
    <LangContext.Provider value={lang}>
      <Header lang={lang} setLang={setLang} />
      <div id="stage" ref={stage} tabIndex={0} role="region" aria-label={lang === "zh" ? ZH["Bird feeder shop"] : "Bird feeder shop"}>
        <main>
          <Hero />
          <Shelter />
          <Parts />
          <Reserve />
        </main>
      </div>
    </LangContext.Provider>
  );
}
