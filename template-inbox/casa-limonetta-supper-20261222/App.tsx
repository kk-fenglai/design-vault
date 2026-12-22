import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from "motion/react";

/* index.css: `@import "tailwindcss";` is optional. The component carries its own stylesheet and font link. */
const FONTS = "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Figtree:wght@500;600;700&family=Noto+Sans+SC:wght@500;800;900&display=swap";
const css = `
:root {
  --cream: #FBF4E2; --butter: #F1D58A; --sky: #CFE0F4; --cocoa: #5A3418; --ink: #2A1C12; --deep: #451E0F; --card: #F6EEDF; --sand: #C9B9A3;
  --ease: cubic-bezier(.2,.7,.2,1);
  --v: min(calc(100vw / 1440), calc(100svh / 760));
  --u: calc(min(100vw, 1920px) / 1440);
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: var(--ink); overflow-x: clip; }
body { font-family: "Figtree", "Noto Sans SC", system-ui, sans-serif; font-weight: 500; color: var(--cocoa); -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
img { display: block; }
button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; }
:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
.d { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 900; font-stretch: 65%; line-height: .9; letter-spacing: -.005em; text-transform: uppercase; }
.ln { display: block; }

/* four photos, one screen each; every photo is sticky, so the next one slides over it */
.film { position: relative; background: var(--ink); }
.scene { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; background: var(--sand); color: #fff; }
.scene .pic { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transform-origin: 50% 60%; }
.scene .shade { position: absolute; inset: 0; pointer-events: none; }
.scene .dim { position: absolute; inset: 0; background: var(--ink); opacity: 0; pointer-events: none; }
.s1 .pic { object-position: 50% 54%; }
.s1 .shade { background: linear-gradient(180deg, rgba(42,28,18,0) 52%, rgba(42,28,18,.62) 100%), radial-gradient(90% 74% at 0 0, rgba(255,222,196,.94) 0%, rgba(255,214,190,.78) 40%, rgba(255,206,184,0) 82%); }
.s2 .shade { background: linear-gradient(90deg, rgba(30,18,10,.78) 0%, rgba(30,18,10,.5) 34%, rgba(30,18,10,0) 66%); }
.s3 .shade { background: linear-gradient(0deg, rgba(30,18,10,.86) 0%, rgba(30,18,10,.55) 30%, rgba(30,18,10,0) 62%); }
.s4 .shade { background: linear-gradient(90deg, rgba(20,14,6,.5) 0%, rgba(20,14,6,0) 60%); }

/* hero copy */
.nav { position: absolute; z-index: 1; left: calc(44 * var(--v)); right: calc(36 * var(--v)); top: calc(26 * var(--v)); height: calc(34 * var(--v)); display: flex; align-items: center; color: var(--cocoa); }
.logo { font-size: calc(32 * var(--v)); font-stretch: 72%; white-space: nowrap; }
.tools { flex: 1; display: flex; align-items: center; margin-left: calc(76 * var(--v)); }
.links { display: flex; gap: calc(50 * var(--v)); }
.links a { padding: calc(6 * var(--v)) 0; font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 96%; font-size: max(12px, calc(14.5 * var(--v))); letter-spacing: .01em; text-transform: uppercase; white-space: nowrap; background: linear-gradient(currentColor, currentColor) 0 100% / 0 2px no-repeat; transition: background-size .35s var(--ease); }
.links a:hover { background-size: 100% 2px; }
.lang { display: flex; margin-left: auto; padding: 3px; background: var(--card); font-size: max(12px, calc(13.5 * var(--v))); font-weight: 700; line-height: 1; }
.lang button { padding: max(6px, calc(7 * var(--v))) max(9px, calc(12 * var(--v))); color: var(--cocoa); transition: background .3s, color .3s; }
.lang button[aria-pressed="true"] { background: var(--cocoa); color: var(--cream); }
.intro { position: absolute; left: calc(45 * var(--v)); top: calc(112 * var(--v)); width: calc(430 * var(--v)); font-size: calc(25 * var(--v)); line-height: 1.28; letter-spacing: -.005em; color: var(--ink); text-wrap: pretty; }
.plate { position: absolute; right: calc(36 * var(--v)); top: calc(94 * var(--v)); width: calc(372 * var(--v)); padding: calc(22 * var(--v)) calc(24 * var(--v)) calc(22 * var(--v)); background: var(--card); color: var(--ink); }
.plate h3 { font-size: calc(44 * var(--v)); line-height: .98; color: var(--cocoa); }
.plate p { margin-top: calc(14 * var(--v)); font-size: calc(20.4 * var(--v)); line-height: 1.24; letter-spacing: -.005em; text-wrap: pretty; }
.plate .meta { margin-top: calc(16 * var(--v)); padding-top: calc(14 * var(--v)); border-top: 1px solid rgba(90,52,24,.35); font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 92%; font-size: max(12px, calc(13.5 * var(--v))); letter-spacing: .02em; text-transform: uppercase; }
.hello { position: absolute; left: calc(45 * var(--v)); bottom: calc(206 * var(--v)); font-size: calc(46 * var(--v)); letter-spacing: -.01em; line-height: 1.1; color: var(--cream); }
.word { position: absolute; left: calc(40 * var(--v)); bottom: calc(14 * var(--v)); font-size: calc(205 * var(--v)); font-stretch: 63%; line-height: .9; white-space: nowrap; color: var(--cream); }

/* words over the other three photos */
.beat { position: absolute; left: calc(44 * var(--v)); }
.b2 { top: 50%; translate: 0 -50%; font-size: calc(112 * var(--v)); }
.b3 { right: calc(44 * var(--v)); bottom: calc(44 * var(--v)); display: flex; align-items: flex-end; justify-content: space-between; font-size: calc(132 * var(--v)); }
.b4 { top: 50%; translate: 0 -50%; font-size: calc(124 * var(--v)); }
.facts { display: flex; gap: calc(44 * var(--v)); padding-bottom: calc(8 * var(--v)); }
.facts small { display: block; font-family: "Figtree", "Noto Sans SC", sans-serif; font-weight: 600; font-stretch: 100%; font-size: calc(13 * var(--v)); line-height: 1.2; letter-spacing: .08em; }
.facts b { display: block; margin-top: calc(6 * var(--v)); font-weight: 900; font-stretch: 70%; font-size: calc(44 * var(--v)); line-height: 1; }


.pill { display: inline-flex; align-items: center; justify-content: center; height: calc(46 * var(--u)); padding: 0 calc(36 * var(--u)); border-radius: 999px; background: var(--cocoa); color: var(--cream); font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 88%; font-size: calc(17 * var(--u)); letter-spacing: .02em; text-transform: uppercase; white-space: nowrap; }
.pill { transition: background .3s; }
.pill:hover { background: var(--ink); }

/* menu */
.menu { position: relative; background: var(--butter); padding: calc(52 * var(--u)) calc(58 * var(--u)) calc(52 * var(--u)); }
.menu .top { display: flex; justify-content: space-between; align-items: flex-end; }
.menu h2 { font-size: calc(94 * var(--u)); font-stretch: 71%; }
.menu .top p { width: calc((100% - 85 * var(--u)) / 2); font-size: calc(18.2 * var(--u)); line-height: 1.4; color: var(--ink); text-wrap: balance; }
.menu .top p span { display: block; max-width: calc(470 * var(--u)); }
.cols { display: grid; grid-template-columns: 1fr 1fr; column-gap: calc(85 * var(--u)); margin-top: calc(34 * var(--u)); }
.item { display: grid; grid-template-columns: 1fr auto; align-items: baseline; min-height: calc(98 * var(--u)); padding: calc(16 * var(--u)) 0; border-top: 1.5px solid rgba(90,52,24,.4); }
.item h3 { font-size: calc(31 * var(--u)); font-stretch: 69%; line-height: 1; transition: translate .35s var(--ease); }
.item:hover h3 { translate: calc(10 * var(--u)) 0; }
.item b { font-family: "Archivo", sans-serif; font-weight: 800; font-stretch: 85%; font-size: calc(25 * var(--u)); line-height: 1; }
.item p { grid-column: 1 / -1; margin-top: calc(6 * var(--u)); padding-right: calc(70 * var(--u)); font-size: calc(18.2 * var(--u)); line-height: 1.3; color: var(--ink); text-wrap: balance; }
.menu .pill { margin-top: calc(18 * var(--u)); }

/* dough */
.dough { position: relative; background: var(--deep); padding: calc(34 * var(--u)); }
.dough img { position: absolute; top: 0; right: 0; width: 60%; height: 100%; object-fit: cover; object-position: 50% 58%; }
.sheet { position: relative; width: calc(640 * var(--u)); padding: calc(34 * var(--u)) calc(46 * var(--u)) calc(36 * var(--u)); background: var(--card); }
.eyebrow { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 90%; font-size: calc(15 * var(--u)); letter-spacing: .02em; text-transform: uppercase; }
.sheet h2 { margin-top: calc(14 * var(--u)); font-size: calc(72 * var(--u)); font-stretch: 74%; }
.sheet > p { margin-top: calc(20 * var(--u)); font-size: calc(18.2 * var(--u)); line-height: 1.4; color: var(--ink); text-wrap: pretty; }
.nums { display: grid; grid-template-columns: 1fr 1.15fr 1fr; margin-top: calc(22 * var(--u)); padding-top: calc(20 * var(--u)); border-top: 1.5px solid rgba(90,52,24,.3); }
.nums div + div { padding-left: calc(28 * var(--u)); border-left: 1.5px solid rgba(90,52,24,.3); }
.nums b { display: block; font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 900; font-stretch: 70%; font-size: calc(38 * var(--u)); line-height: 1; white-space: nowrap; }
.nums span { display: block; margin-top: calc(10 * var(--u)); font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 90%; font-size: max(12px, calc(13.5 * var(--u))); letter-spacing: .02em; text-transform: uppercase; }

/* visit */
.visit { background: var(--sky); padding: calc(40 * var(--u)) calc(58 * var(--u)); display: grid; grid-template-columns: 1fr 1fr; column-gap: calc(85 * var(--u)); align-items: stretch; }
.visit .side { display: flex; flex-direction: column; align-items: flex-start; }
.visit h2 { font-size: calc(77 * var(--u)); font-stretch: 76%; }
.where { display: grid; grid-template-columns: 1fr 1fr; width: 100%; margin-top: calc(28 * var(--u)); padding-top: calc(20 * var(--u)); border-top: 1.5px solid rgba(90,52,24,.35); }
.where div + div { padding-left: calc(36 * var(--u)); border-left: 1.5px solid rgba(90,52,24,.35); }
.where h3 { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 88%; font-size: calc(17 * var(--u)); letter-spacing: .01em; text-transform: uppercase; }
.where p { margin-top: calc(8 * var(--u)); font-size: calc(19.6 * var(--u)); line-height: 1.33; color: var(--ink); }
.visit .pill { margin-top: auto; }
.visit img { width: 100%; height: calc(375 * var(--u)); object-fit: cover; object-position: 50% 74%; }

/* footer */
.foot { background: var(--ink); color: var(--cream); padding: calc(40 * var(--u)) calc(58 * var(--u)) calc(30 * var(--u)); }
.foot .row { display: flex; justify-content: space-between; align-items: flex-start; }
.foot .line { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 78%; font-size: calc(38 * var(--u)); line-height: 1.1; letter-spacing: -.01em; }
.foot .lists { display: grid; grid-template-columns: repeat(3, calc(170 * var(--u))); }
.foot h3 { margin-bottom: calc(8 * var(--u)); font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 90%; font-size: calc(15 * var(--u)); letter-spacing: .03em; text-transform: uppercase; }
.foot .lists a { display: block; width: fit-content; font-size: calc(17 * var(--u)); line-height: 1.5; transition: color .3s; }
.foot .lists a:hover { color: var(--butter); }
.foot .big { margin: calc(26 * var(--u)) 0 0 calc(-6 * var(--u)); font-size: calc(199 * var(--u)); font-stretch: 63%; line-height: .8; white-space: nowrap; color: var(--butter); }

/* Chinese: lines break at punctuation only, heavier leading for the display type */
html[lang="zh-CN"] body { word-break: keep-all; overflow-wrap: anywhere; }
html[lang="zh-CN"] :is(.d, .intro, .plate p, .links a, .pill, .eyebrow, .facts small, .line, .hello) { letter-spacing: 0; }
html[lang="zh-CN"] :is(h2, .beat, .plate h3).d { line-height: 1.12; }
html[lang="zh-CN"] :is(.b2, .b4) { font-size: calc(104 * var(--v)); }
html[lang="zh-CN"] .facts small { font-size: calc(15 * var(--v)); }
html[lang="zh-CN"] .nums span { font-size: max(13px, calc(14 * var(--u))); }
html[lang="zh-CN"] .plate .meta { font-size: max(13px, calc(15 * var(--v))); }
html[lang="zh-CN"] .menu h2 { font-size: calc(80 * var(--u)); }
html[lang="zh-CN"] .sheet h2, html[lang="zh-CN"] .visit h2 { font-size: calc(62 * var(--u)); }
html[lang="zh-CN"] .plate h3 { font-size: calc(38 * var(--v)); }
html[lang="zh-CN"] .intro { font-size: calc(23 * var(--v)); line-height: 1.5; }
html[lang="zh-CN"] .plate p { font-size: calc(18 * var(--v)); line-height: 1.5; }

/* phones and upright tablets */
@media (max-width: 820px), (orientation: portrait) and (max-width: 1100px) {
  :root { --v: calc(100vw / 390); --u: calc(100vw / 390); }
  .s1 .pic { object-position: 58% 50%; }
  .s1 .shade { background: linear-gradient(180deg, rgba(42,28,18,0) 58%, rgba(42,28,18,.66) 100%), linear-gradient(180deg, rgba(255,222,196,.94) 0%, rgba(255,214,190,.8) 17%, rgba(255,206,184,0) 40%); }
  .s2 .pic { object-position: 58% 50%; }
  .s3 .pic { object-position: 24% 50%; }
  .s4 .pic { object-position: 72% 50%; }
  .s2 .shade { background: linear-gradient(0deg, rgba(30,18,10,.88) 0%, rgba(30,18,10,.5) 36%, rgba(30,18,10,0) 64%); }
  .s4 .shade { background: linear-gradient(180deg, rgba(20,14,6,.8) 0%, rgba(20,14,6,.45) 32%, rgba(20,14,6,0) 54%); }
  .nav { left: calc(18 * var(--v)); right: calc(18 * var(--v)); top: calc(16 * var(--v)); height: calc(28 * var(--v)); }
  .logo { font-size: calc(22 * var(--v)); }
  .tools { margin-left: calc(16 * var(--v)); }
  .links { gap: calc(12 * var(--v)); }
  .links a { font-size: calc(12 * var(--v)); }
  .links a:nth-child(2) { display: none; }
  .lang { font-size: calc(12 * var(--v)); }
  .lang button { padding: calc(6 * var(--v)) calc(8 * var(--v)); }
  .intro { left: calc(18 * var(--v)); top: calc(66 * var(--v)); width: calc(330 * var(--v)); font-size: calc(16 * var(--v)); line-height: 1.35; }
  .plate { right: auto; left: calc(18 * var(--v)); top: calc(152 * var(--v)); width: calc(236 * var(--v)); padding: calc(14 * var(--v)) calc(16 * var(--v)); }
  .plate h3 { font-size: calc(28 * var(--v)); }
  .plate p { margin-top: calc(8 * var(--v)); font-size: calc(14 * var(--v)); }
  .plate .meta { margin-top: calc(10 * var(--v)); padding-top: calc(10 * var(--v)); font-size: calc(12 * var(--v)); }
  .hello { left: calc(18 * var(--v)); bottom: calc(76 * var(--v)); font-size: calc(26 * var(--v)); }
  .word { left: calc(17 * var(--v)); bottom: calc(22 * var(--v)); font-size: calc(54 * var(--v)); }
  .beat { left: calc(18 * var(--v)); }
  .b2 { top: auto; bottom: calc(28 * var(--v)); translate: none; font-size: calc(54 * var(--v)); }
  .b3 { right: calc(18 * var(--v)); bottom: calc(28 * var(--v)); flex-direction: column; align-items: flex-start; gap: calc(18 * var(--v)); font-size: calc(66 * var(--v)); }
  .b4 { top: calc(40 * var(--v)); translate: none; font-size: calc(62 * var(--v)); }
  .facts { gap: calc(30 * var(--v)); padding: 0; }
  .facts small { font-size: calc(12 * var(--v)); }
  .facts b { font-size: calc(32 * var(--v)); }

  .menu { padding: calc(40 * var(--u)) calc(18 * var(--u)); }
  .menu .top { display: block; }
  .menu h2 { font-size: calc(56 * var(--u)); }
  .menu .top p { width: auto; margin-top: calc(16 * var(--u)); font-size: calc(15 * var(--u)); }
  .cols { grid-template-columns: 1fr; margin-top: calc(22 * var(--u)); }
  .item { min-height: 0; padding: calc(14 * var(--u)) 0; }
  .item h3 { font-size: calc(24 * var(--u)); }
  .item b { font-size: calc(20 * var(--u)); }
  .item p { padding-right: calc(24 * var(--u)); font-size: calc(14.5 * var(--u)); }
  .pill { height: calc(46 * var(--u)); padding: 0 calc(28 * var(--u)); font-size: calc(14 * var(--u)); }
  .menu .pill { margin-top: calc(12 * var(--u)); }

  .dough { padding: 0 calc(18 * var(--u)) calc(18 * var(--u)); }
  .dough img { position: relative; width: calc(100% + 36 * var(--u)); height: calc(250 * var(--u)); margin: 0 calc(-18 * var(--u)); }
  .sheet { width: auto; margin-top: calc(-36 * var(--u)); padding: calc(24 * var(--u)) calc(20 * var(--u)); }
  .eyebrow { font-size: calc(12 * var(--u)); }
  .sheet h2 { font-size: calc(54 * var(--u)); }
  .sheet > p { font-size: calc(15 * var(--u)); }
  .nums { grid-template-columns: repeat(3, 1fr); }
  .nums div + div { padding-left: calc(12 * var(--u)); }
  .nums b { font-size: calc(28 * var(--u)); }
  .nums span { font-size: calc(12 * var(--u)); }

  .visit { grid-template-columns: 1fr; row-gap: calc(26 * var(--u)); padding: calc(40 * var(--u)) calc(18 * var(--u)) calc(18 * var(--u)); }
  .visit h2 { font-size: calc(48 * var(--u)); }
  .where div + div { padding-left: calc(16 * var(--u)); }
  .where h3 { font-size: calc(14 * var(--u)); }
  .where p { font-size: calc(15 * var(--u)); }
  .visit .pill { margin-top: calc(24 * var(--u)); }
  .visit img { height: calc(240 * var(--u)); }

  .foot { padding: calc(36 * var(--u)) calc(18 * var(--u)) calc(26 * var(--u)); }
  .foot .row { display: block; }
  .foot .line { font-size: calc(30 * var(--u)); }
  .foot .lists { grid-template-columns: repeat(3, 1fr); margin-top: calc(24 * var(--u)); }
  .foot h3 { font-size: calc(12 * var(--u)); }
  .foot .lists a { font-size: calc(14.5 * var(--u)); line-height: 1.7; }
  .foot .big { margin: calc(26 * var(--u)) 0 0 calc(-1 * var(--u)); font-size: calc(54 * var(--u)); }

  html[lang="zh-CN"] :is(.b2, .b4) { font-size: calc(54 * var(--v)); }
  html[lang="zh-CN"] .b3 { font-size: calc(58 * var(--v)); }
  html[lang="zh-CN"] .menu h2 { font-size: calc(50 * var(--u)); }
  html[lang="zh-CN"] .sheet h2 { font-size: calc(44 * var(--u)); }
  html[lang="zh-CN"] .visit h2 { font-size: calc(48 * var(--u)); }
  html[lang="zh-CN"] .plate h3 { font-size: calc(24 * var(--v)); }
  html[lang="zh-CN"] .intro { font-size: calc(15 * var(--v)); }
  html[lang="zh-CN"] .plate p { font-size: calc(13.5 * var(--v)); }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .scene .pic { transform: none !important; }
}
`;

type Lang = "en" | "zh";
const ZH: Record<string, string> = {
  "Casa Limonetta · Supper house above the harbour": "Casa Limonetta · 港口上方的晚餐小馆",
  "Main": "主导航",
  "Language": "语言",
  "Menu": "菜单",
  "Our dough": "手工面",
  "Visit": "到店",
  "A harbour village on a cliff at dusk, lamps coming on above the boats": "黄昏的悬崖港口小镇，船只上方亮起灯火",
  "A supper house above the harbour. Lemons from the wall outside, pasta rolled the same afternoon, one long sitting a night.": "港口上方的晚餐小馆。柠檬摘自门外的院墙，面条当天下午手擀，每晚只开一轮，慢慢吃。",
  "Tonight's": "今晚的",
  "Spaghetti · 17": "番茄意面 · 17",
  "Slow tomato, lemon peel and a spoon of the pasta water.": "慢炖番茄，刨一点柠檬皮，再加一勺煮面水。",
  "With a glass of white": "配一杯白葡萄酒",
  "Good evening,": "晚上好，",
  "Ripe lemons hanging from a wooden pergola": "木棚架上垂下的成熟柠檬",
  "Picked at four,": "四点摘下，",
  "still warm": "还带着",
  "from the wall.": "墙边的余温。",
  "Hands lifting a sheet of pasta dough on a rolling pin over a floured table": "双手用擀面杖提起一张面皮，桌上撒满面粉",
  "Rolled": "五点",
  "at five.": "开擀。",
  "Yolks": "蛋黄",
  "Rest": "醒面",
  "40 min": "40 分钟",
  "Thickness": "厚度",
  "2 mm": "2 毫米",
  "Spaghetti in tomato sauce wound tightly around a fork": "叉子上紧紧卷起的番茄意面",
  "This is": "你来，",
  "the forkful": "就为了",
  "you came for.": "这一口。",
  "Lit at seven.": "七点亮灯。",
  "Empty by ten.": "十点吃光。",
  "A short card that follows the boats and the garden. Six plates, written each afternoon, and gone when the pans are.": "菜单很短，跟着渔船和菜园走。每天下午写好六道菜，锅空了就收。",
  "Spaghetti, slow tomato": "慢炖番茄意面",
  "Four hours on the back burner, finished with lemon peel.": "小火炖足四小时，出锅前刨柠檬皮。",
  "Anchovies on toast": "鳀鱼烤面包",
  "Salted here in spring, laid over cold butter.": "春天自己腌的鳀鱼，铺在冷黄油上。",
  "Ribbons, brown butter": "焦化黄油宽面",
  "Wide pasta, sage leaves and a hard sheep's cheese.": "宽面配鼠尾草叶，再刨上硬质羊奶酪。",
  "Whole fish, salt crust": "盐焗整鱼",
  "Whatever came in today, cracked open at the table.": "当天到什么鱼就做什么，上桌再敲开。",
  "Bitter leaves": "苦叶沙拉",
  "Chicory, toasted almonds and yesterday's bread.": "菊苣、烤杏仁，加上隔夜面包丁。",
  "Lemon ice": "柠檬冰",
  "Served in the lemon, with a pinch of sea salt.": "盛在柠檬壳里，撒一小撮海盐。",
  "Book a table": "预订座位",
  "Fingers pulling apart fresh ribbons of pasta on a dark table": "手指在深色桌面上拨开新鲜的宽面条",
  "Our afternoon dough": "每天下午的面团",
  "Short rest.": "面醒一会儿。",
  "Long table.": "人坐一整晚。",
  "Flour, yolks and a little patience. We roll it by hand at five, cut it at six and never keep it for tomorrow.": "面粉、蛋黄，加一点耐心。五点手擀，六点切面，从不留到第二天。",
  "Yolks a kilo": "每公斤蛋黄",
  "At rest": "静置醒面",
  "Knives out": "开始切面",
  "Come hungry.": "空着肚子来。",
  "Linger late.": "坐到很晚。",
  "The house": "地址",
  "11 Lantern Steps": "灯笼台阶 11 号",
  "above the old harbour": "老港口上方",
  "Evenings": "营业时间",
  "19:00 – 23:30": "19:00–23:30",
  "Closed Tuesday": "周二休息",
  "Get directions": "查看路线",
  "The dining room: white tablecloths, cane chairs, a stone wall and tall windows": "餐厅内景：白桌布、藤椅、石墙和高窗",
  "Lamps on at seven.": "七点亮灯。",
  "Explore": "浏览",
  "Evening": "今晚",
  "Find us": "找到我们",
  "Directions": "路线",
  "Hours": "时间",
  "Contact": "联系",
  "Follow": "关注",
  "Photos": "照片",
  "Letters": "来信"
};
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = () => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

const EASE = [0.2, 0.7, 0.2, 1] as const;
const PHOTO = {
  harbour: "https://images.pexels.com/photos/3225528/pexels-photo-3225528.jpeg?auto=compress&cs=tinysrgb&w=1600",
  lemons: "https://images.pexels.com/photos/18523348/pexels-photo-18523348.jpeg?auto=compress&cs=tinysrgb&w=1600",
  dough: "https://images.pexels.com/photos/6287310/pexels-photo-6287310.jpeg?auto=compress&cs=tinysrgb&w=1600",
  fork: "https://images.pexels.com/photos/6287546/pexels-photo-6287546.jpeg?auto=compress&cs=tinysrgb&w=1600",
  ribbons: "https://images.pexels.com/photos/4377233/pexels-photo-4377233.jpeg?auto=compress&cs=tinysrgb&w=1400",
  room: "https://images.pexels.com/photos/19965093/pexels-photo-19965093.jpeg?auto=compress&cs=tinysrgb&w=1400",
};
const NAV = [["Menu", "#menu"], ["Our dough", "#dough"], ["Visit", "#visit"]] as const;
const FACTS = [["Yolks", "30"], ["Rest", "40 min"], ["Thickness", "2 mm"]] as const;
const DISHES = [
  [
    ["Spaghetti, slow tomato", "17", "Four hours on the back burner, finished with lemon peel."],
    ["Anchovies on toast", "9", "Salted here in spring, laid over cold butter."],
    ["Ribbons, brown butter", "16", "Wide pasta, sage leaves and a hard sheep's cheese."],
  ],
  [
    ["Whole fish, salt crust", "28", "Whatever came in today, cracked open at the table."],
    ["Bitter leaves", "8", "Chicory, toasted almonds and yesterday's bread."],
    ["Lemon ice", "6", "Served in the lemon, with a pinch of sea salt."],
  ],
] as const;
const NUMBERS = [["30", "Yolks a kilo"], ["40 min", "At rest"], ["18:00", "Knives out"]] as const;
const FOOTER = [
  { title: "Explore", links: [["Menu", "#menu"], ["Our dough", "#dough"], ["Evening", "#top"]] },
  { title: "Find us", links: [["Directions", "#visit"], ["Hours", "#visit"], ["Contact", "#visit"]] },
  { title: "Follow", links: [["Photos", "#top"], ["Letters", "#top"]] },
] as const;

const TAGS = { div: motion.div, p: motion.p, h1: motion.h1, h2: motion.h2, span: motion.span, aside: motion.aside };

/** Rises into place once. `blur` is for words that sit on a photo. */
function Rise({ as = "div", className, delay = 0, blur = false, children }: { as?: keyof typeof TAGS; className?: string; delay?: number; blur?: boolean; children: ReactNode }) {
  const Tag = TAGS[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: blur ? "0.3em" : 18, filter: blur ? "blur(12px)" : "blur(0px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: blur ? 0.8 : 1, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}

/** One line per phrase, each 70ms after the one before. */
function Lines({ text, reveal = false }: { text: readonly string[]; reveal?: boolean }) {
  const t = useT();
  return <>{text.map((s, i) => (reveal ? <Rise key={s} as="span" className="ln" blur delay={i * 0.07}>{t(s)}</Rise> : <span key={s} className="ln">{t(s)}</span>))}</>;
}

/** A sticky photo: settles from 1.16 to 1 while it slides in, grows to 1.12 and darkens while the next one covers it. */
function Scene({ name, src, alt, last = false, children }: { name: string; src: string; alt: string; last?: boolean; children: ReactNode }) {
  const t = useT();
  const still = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [span, setSpan] = useState({ top: 0, height: 1 });
  useEffect(() => {
    const el = track.current;
    if (!el || !el.parentElement) return;
    const film = el.parentElement;
    const measure = () => {
      const height = el.offsetHeight || 1;
      const order = [...film.children].indexOf(el);
      setSpan({ top: film.offsetTop + order * height, height });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [span.top - span.height, span.top, span.top + span.height], [1.16, 1, last ? 1 : 1.12]);
  const dim = useTransform(scrollY, [span.top, span.top + span.height], [0, last ? 0 : 0.55]);
  return (
    <div ref={track} className={`scene ${name}`}>
      <motion.img className="pic" src={src} alt={t(alt)} decoding="async" style={still ? undefined : { scale }} />
      <div className="shade" />
      {children}
      <motion.div className="dim" style={{ opacity: still ? 0 : dim }} />
    </div>
  );
}

function Nav() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  return (
    <nav className="nav" aria-label={t("Main")}>
      <a className="logo d" href="#top">Casa Limonetta</a>
      <div className="tools">
        <div className="links">{NAV.map(([label, href]) => <a key={label} href={href}>{t(label)}</a>)}</div>
        <div className="lang" role="group" aria-label={t("Language")}>
          <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
          <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
        </div>
      </div>
    </nav>
  );
}

function Film() {
  const t = useT();
  return (
    <section className="film" id="top">
      <Scene name="s1" src={PHOTO.harbour} alt="A harbour village on a cliff at dusk, lamps coming on above the boats">
        <Nav />
        <Rise as="p" className="intro" blur delay={0.1}>{t("A supper house above the harbour. Lemons from the wall outside, pasta rolled the same afternoon, one long sitting a night.")}</Rise>
        <Rise as="aside" className="plate" blur delay={0.2}>
          <h3 className="d"><Lines text={["Tonight's", "Spaghetti · 17"]} /></h3>
          <p>{t("Slow tomato, lemon peel and a spoon of the pasta water.")}</p>
          <div className="meta">{t("With a glass of white")}</div>
        </Rise>
        <Rise className="hello" blur delay={0.32}>{t("Good evening,")}</Rise>
        <Rise as="h1" className="word d" blur delay={0.4}>Casa Limonetta</Rise>
      </Scene>
      <Scene name="s2" src={PHOTO.lemons} alt="Ripe lemons hanging from a wooden pergola">
        <p className="beat b2 d"><Lines reveal text={["Picked at four,", "still warm", "from the wall."]} /></p>
      </Scene>
      <Scene name="s3" src={PHOTO.dough} alt="Hands lifting a sheet of pasta dough on a rolling pin over a floured table">
        <div className="beat b3 d">
          <p><Lines reveal text={["Rolled", "at five."]} /></p>
          <Rise className="facts" blur delay={0.16}>{FACTS.map(([k, v]) => <div key={k}><small>{t(k)}</small><b>{t(v)}</b></div>)}</Rise>
        </div>
      </Scene>
      <Scene name="s4" src={PHOTO.fork} alt="Spaghetti in tomato sauce wound tightly around a fork" last>
        <p className="beat b4 d"><Lines reveal text={["This is", "the forkful", "you came for."]} /></p>
      </Scene>
    </section>
  );
}

function Menu() {
  const t = useT();
  return (
    <section className="menu" id="menu">
      <div className="top">
        <Rise as="h2" className="d"><Lines text={["Lit at seven.", "Empty by ten."]} /></Rise>
        <Rise as="p"><span>{t("A short card that follows the boats and the garden. Six plates, written each afternoon, and gone when the pans are.")}</span></Rise>
      </div>
      <div className="cols">
        {DISHES.map((column) => (
          <div key={column[0][0]}>
            {column.map(([name, price, note]) => <Rise key={name} className="item"><h3 className="d">{t(name)}</h3><b>{price}</b><p>{t(note)}</p></Rise>)}
          </div>
        ))}
      </div>
      <a className="pill" href="#visit">{t("Book a table")}</a>
    </section>
  );
}

function Dough() {
  const t = useT();
  return (
    <section className="dough" id="dough">
      <img src={PHOTO.ribbons} alt={t("Fingers pulling apart fresh ribbons of pasta on a dark table")} fetchPriority="low" decoding="async" />
      <div className="sheet">
        <Rise className="eyebrow">{t("Our afternoon dough")}</Rise>
        <Rise as="h2" className="d"><Lines text={["Short rest.", "Long table."]} /></Rise>
        <Rise as="p">{t("Flour, yolks and a little patience. We roll it by hand at five, cut it at six and never keep it for tomorrow.")}</Rise>
        <Rise className="nums">{NUMBERS.map(([n, label]) => <div key={label}><b>{t(n)}</b><span>{t(label)}</span></div>)}</Rise>
      </div>
    </section>
  );
}

function Visit() {
  const t = useT();
  return (
    <section className="visit" id="visit">
      <div className="side">
        <Rise as="h2" className="d"><Lines text={["Come hungry.", "Linger late."]} /></Rise>
        <Rise className="where">
          <div><h3>{t("The house")}</h3><p><Lines text={["11 Lantern Steps", "above the old harbour"]} /></p></div>
          <div><h3>{t("Evenings")}</h3><p><Lines text={["19:00 – 23:30", "Closed Tuesday"]} /></p></div>
        </Rise>
        <a className="pill" href="#visit">{t("Get directions")}</a>
      </div>
      <img src={PHOTO.room} alt={t("The dining room: white tablecloths, cane chairs, a stone wall and tall windows")} fetchPriority="low" decoding="async" />
    </section>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="foot">
      <div className="row">
        <Rise className="line">{t("Lamps on at seven.")}</Rise>
        <Rise className="lists" delay={0.1}>
          {FOOTER.map(({ title, links }) => <div key={title}><h3>{t(title)}</h3>{links.map(([label, href]) => <a key={label} href={href}>{t(label)}</a>)}</div>)}
        </Rise>
      </div>
      <div className="big d">Casa Limonetta</div>
    </footer>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => { try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; } });
  const still = useReducedMotion();
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const title = "Casa Limonetta · Supper house above the harbour";
    document.title = lang === "zh" ? ZH[title] : title;
    try { localStorage.setItem("lang", lang); } catch { /* storage is blocked in some frames */ }
  }, [lang]);
  const glide = (e: MouseEvent) => {
    const link = (e.target as Element).closest('a[href^="#"]');
    if (!link) return;
    e.preventDefault();
    document.querySelector(link.getAttribute("href") ?? "#top")?.scrollIntoView({ behavior: still ? "auto" : "smooth" });
  };
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <link rel="stylesheet" href={FONTS} />
      <style>{css}</style>
      <MotionConfig reducedMotion="user">
        <div onClick={glide}>
          <main><Film /><Menu /><Dough /><Visit /></main>
          <Footer />
        </div>
      </MotionConfig>
    </LangContext.Provider>
  );
}
