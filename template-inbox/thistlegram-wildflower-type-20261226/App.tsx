// Thistlegram: type a name and real wildflower photographs grow out of every letter. Needs React 18+. The stylesheet and fonts are included.
// Change words, prices and the email address in CONTENT (English and Chinese sit side by side).
// The flower photographs live in ./assets, one per letter (a.webp to z.webp). Orders open the visitor's mail app; connect your own checkout before going live.

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, RefObject } from "react";

const CONTENT = {
  brand: "Thistlegram",
  defaultLang: "en",
  email: "hello@thistlegram.example",
  pageTitle: { en: "Thistlegram · Type a name, grow a garden, hang it up", zh: "Thistlegram · 打一个名字，长一片花，挂在墙上" },
  intro: { en: "Type a name. Every letter grows its own wildflower, and we print it for your wall.", zh: "打一个名字，每个字都会长出自己的野花，\n我们把它印成画，寄给你挂起来。" },
  sample: { en: "for Jacob", zh: "六月花开" },
  modes: { label: { en: "View", zh: "视图" }, type: { en: "Type", zh: "打字" }, print: { en: "Print", zh: "印画" } },
  langLabel: { en: "Language", zh: "语言" },
  field: { en: "Type to grow a garden", zh: "在这里打字，长出花来" },
  canvas: { en: "The words “{words}” with wildflowers growing out of every letter", zh: "“{words}”，每个字都长出了野花" },
  hints: {
    type: { en: "type to grow", zh: "打字开花" },
    tap: { en: "tap to type", zh: "点一下打字" },
    space: { en: "space adds blooms", zh: "空格多开几朵" },
    back: { en: "backspace withers", zh: "退格枯萎" },
    enter: { en: "enter clears", zh: "回车清空" },
  },
  grows: { en: "{letter} grows {flower}", zh: "{letter}：长出{flower}" },
  empty: { en: "Start with a name", zh: "先打一个名字" },
  colours: { en: "Colours", zh: "配色" },
  save: { en: "Save PNG", zh: "存成图片" },
  order: { en: "Print it", zh: "印成画" },
  saved: { en: "Saved to your downloads.", zh: "已经存到下载文件夹。" },
  blocked: { en: "Saving works once this page runs on your own site.", zh: "把页面放到自己的网站上，就可以保存图片了。" },
  print: {
    title: { en: "Print", zh: "印画" },
    note: { en: "Square, on heavy cotton paper", zh: "方形，印在厚棉纸上" },
    words: { en: "Words", zh: "文字" },
    regrow: { en: "Regrow the garden", zh: "重新长一次" },
    size: { en: "Size", zh: "尺寸" },
    growing: { en: "Growing in it", zh: "画里有这些花" },
    order: { en: "Order by email · {price}", zh: "发邮件订购 · {price}" },
    honest: { en: "Opens your mail app with the order filled in. Nothing is charged here.", zh: "会打开邮件应用，订单已填好，这里不扣款。" },
    subject: { en: "Print order: {words}", zh: "订购印画：{words}" },
    body: { en: "Words: {words}\nSize: {size}\nColour: {colour}\nGarden no. {seed}\n\nPlease send me a proof and the shipping cost.", zh: "文字：{words}\n尺寸：{size}\n配色：{colour}\n花园编号：{seed}\n\n请先发打样给我看，并告诉我运费。" },
  },
  sizes: [
    { name: { en: "Card", zh: "卡片" }, note: { en: "15 cm, with envelope", zh: "15 厘米，配信封" }, price: "€9" },
    { name: { en: "Shelf", zh: "摆台" }, note: { en: "30 cm, unframed", zh: "30 厘米，不带框" }, price: "€38" },
    { name: { en: "Wall", zh: "挂墙" }, note: { en: "50 cm, unframed", zh: "50 厘米，不带框" }, price: "€64" },
    { name: { en: "Framed", zh: "带框" }, note: { en: "50 cm, oak frame", zh: "50 厘米，橡木框" }, price: "€118" },
  ],
  palettes: [
    { name: { en: "Ember", zh: "余烬" }, bg: "#1c1c1b", type: "#f4efe6", stem: "#a8a08a", bud: "#d9603a" },
    { name: { en: "Night", zh: "夜色" }, bg: "#0a1520", type: "#ffffff", stem: "#6f8e9e", bud: "#f2502e" },
    { name: { en: "Slate", zh: "青灰" }, bg: "#181f2c", type: "#ffffff", stem: "#8aa6a3", bud: "#eb6f70" },
    { name: { en: "Field", zh: "田野" }, bg: "#22301f", type: "#f6f1e6", stem: "#b9c79a", bud: "#e8643c" },
    { name: { en: "Dusk", zh: "黄昏" }, bg: "#2a1e2e", type: "#fff4ee", stem: "#b49ab8", bud: "#f07a5a" },
    { name: { en: "Clay", zh: "陶土" }, bg: "#3a2a22", type: "#fff6ec", stem: "#c9b79c", bud: "#f28c5b" },
    { name: { en: "Linen", zh: "亚麻" }, bg: "#f1ebe0", type: "#1e1b18", stem: "#5e6b4e", bud: "#d9472b" },
    { name: { en: "Butter", zh: "黄油" }, bg: "#f6e7b8", type: "#241d14", stem: "#4f6b3a", bud: "#d8432c" },
    { name: { en: "Blush", zh: "淡粉" }, bg: "#f4d6d0", type: "#2a1a18", stem: "#6e7f5c", bud: "#c83a30" },
    { name: { en: "Ink", zh: "墨色" }, bg: "#0b0b0c", type: "#ffffff", stem: "#7a7a7a", bud: "#e9e4da" },
  ],
  flowers: {
    a: { en: "anise hyssop", zh: "茴藿香" }, b: { en: "butterfly weed", zh: "柳叶马利筋" }, c: { en: "cardinal flower", zh: "红花半边莲" },
    d: { en: "dittany", zh: "美洲岩薄荷" }, e: { en: "elephant’s foot", zh: "地胆草" }, f: { en: "fleabane", zh: "一年蓬" },
    g: { en: "wild geranium", zh: "斑点老鹳草" }, h: { en: "hepatica", zh: "獐耳细辛" }, i: { en: "blue flag iris", zh: "变色鸢尾" },
    j: { en: "jewelweed", zh: "橙花凤仙" }, k: { en: "mountain laurel", zh: "山月桂" }, l: { en: "spicebush", zh: "北美山胡椒" },
    m: { en: "monkey-flower", zh: "沟酸浆" }, n: { en: "ninebark", zh: "无毛风箱果" }, o: { en: "pennywort", zh: "弗州钱币草" },
    p: { en: "pinkroot", zh: "翅子草" }, q: { en: "buttonbush", zh: "风箱树" }, r: { en: "golden ragwort", zh: "金千里光" },
    s: { en: "sneezeweed", zh: "堆心菊" }, t: { en: "turtlehead", zh: "白鳌头花" }, u: { en: "skullcap", zh: "黄芩" },
    v: { en: "common violet", zh: "堇菜" }, w: { en: "wild indigo", zh: "黄花赝靛" }, x: { en: "yellowroot", zh: "黄根木" },
    y: { en: "yarrow", zh: "蓍草" }, z: { en: "golden alexanders", zh: "金色亚历山大草" },
  },
};

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Elsie:wght@900&family=Noto+Serif+SC:wght@900&display=swap");
@import url("https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/lxgwwenkai-regular.css");
* { box-sizing: border-box; }
html, body { margin: 0; height: 100%; overflow-x: clip; }
.tg {
  --bg: #1c1c1b; --type: #f4efe6; --line: rgba(255, 255, 255, .22);
  --display: "Elsie", "Noto Serif SC", serif; --mono: "Courier Prime", "LXGW WenKai", monospace;
  position: fixed; inset: 0; overflow: hidden; background: var(--bg); color: var(--type);
  font: 400 15px/1.3 var(--mono); -webkit-font-smoothing: antialiased; -webkit-tap-highlight-color: transparent;
}
.tg.is-light { --line: rgba(0, 0, 0, .28); }
.tg.is-print { --bg: #111110; --type: #ededed; --line: #3a3a38; }
.tg button, .tg input { font: inherit; color: inherit; }
.tg button { cursor: pointer; white-space: nowrap; }
.tg :focus-visible { outline: 2px solid var(--type); outline-offset: 3px; }
.tg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: text; touch-action: manipulation; }
.tg-field { position: absolute; top: 0; left: 0; width: 1px; height: 1px; padding: 0; border: 0; opacity: 0; font-size: 16px !important; pointer-events: none; }
.tg-mark { position: absolute; z-index: 3; top: 25px; left: 26px; margin: 0; font-size: 17px; line-height: 1; letter-spacing: .02em; text-transform: lowercase; }
.is-print .tg-mark { top: 0; left: 0; width: 359px; padding: 25px 26px 18px; background: #161615; }
.tg-top { position: absolute; z-index: 3; top: 16px; right: 26px; display: flex; gap: 10px; }
.tg-pill { display: flex; gap: 4px; padding: 4px; border: 1px solid var(--line); border-radius: 999px; background: var(--bg); }
.tg-pill button { min-height: 32px; padding: 0 16px; border: 0; border-radius: 999px; background: transparent; line-height: 1; }
.tg-pill.is-lang button { padding: 0 11px; }
.tg-pill button[aria-pressed="true"] { background: var(--type); color: var(--bg); }
.tg-intro { position: absolute; z-index: 2; top: 24px; left: 50%; width: 430px; margin: 0; transform: translateX(-50%); font-size: 15px; font-weight: 400; line-height: 1.4; text-align: center; text-wrap: balance; white-space: pre-line; pointer-events: none; }
.tg-bar { position: absolute; z-index: 2; left: 26px; right: 26px; bottom: 30px; display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; pointer-events: none; }
.tg-bar button { pointer-events: auto; }
.tg-now { margin: 0 0 12px; font: 900 26px/1.25 var(--display); letter-spacing: .015em; }
.tg-hints { display: flex; flex-wrap: wrap; gap: 6px 28px; margin: 0; padding: 0; list-style: none; min-height: 34px; align-items: center; }
.tg-tools { position: relative; display: flex; align-items: center; gap: 10px; }
.tg-swatches { display: flex; gap: 6px; padding: 5px 7px; border: 1px solid var(--line); border-radius: 999px; }
.tg-swatches button { display: grid; place-items: center; width: 24px; height: 24px; padding: 0; border: 0; border-radius: 50%; box-shadow: 0 0 0 1px var(--line); transition: transform .15s; }
.tg-swatches button::after { content: ""; width: 11px; height: 11px; border-radius: 50%; background: var(--dot); }
.tg-swatches button:hover { transform: scale(1.15); }
.tg-swatches button[aria-pressed="true"] { transform: scale(1.1); box-shadow: 0 0 0 1.5px var(--type); }
.tg-btn { min-height: 38px; padding: 0 16px; border: 1px solid var(--line); border-radius: 999px; background: transparent; line-height: 1; transition: border-color .15s, background-color .15s, color .15s; }
.tg-btn:hover { border-color: var(--type); }
.tg-btn.is-solid { border-color: var(--type); background: var(--type); color: var(--bg); }
.tg-btn.is-solid:hover { background: transparent; color: var(--type); }
.tg-status { position: absolute; right: 0; bottom: calc(100% + 10px); margin: 0; padding: 7px 12px; border-radius: 8px; background: var(--type); color: var(--bg); white-space: nowrap; }
.tg-print { position: absolute; inset: 0; display: grid; grid-template-columns: 360px 1fr; background: #111110; }
.tg-panel { order: -1; display: grid; align-content: start; gap: 26px; min-width: 0; padding: 72px 24px 32px 26px; overflow-y: auto; border-right: 1px solid #262624; background: #161615; scrollbar-width: thin; scrollbar-color: #3a3a38 transparent; }
.tg-panel h2 { margin: 0; font: 900 38px/1.15 var(--display); color: #fff; }
.tg-panel h3 { margin: 0 0 10px; font-size: 14px; font-weight: 400; color: #a3a39e; }
.tg-panel p { margin: 6px 0 0; line-height: 1.45; color: #a3a39e; text-wrap: pretty; }
.tg-words { display: block; width: 100%; height: 56px; margin-bottom: 10px; padding: 0 14px; border: 1px solid #3a3a38; border-radius: 10px; background: #0e0e0d; font: 900 24px/1 var(--display) !important; color: #fff; }
.tg-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.tg-card { display: grid; align-content: start; gap: 4px; padding: 11px 12px; border: 1px solid #2e2e2c; border-radius: 10px; background: transparent; text-align: left; white-space: normal !important; transition: border-color .15s; }
.tg-card:hover { border-color: #6a6a66; }
.tg-card[aria-pressed="true"] { border-color: #fff; background: #1e1e1c; }
.tg-card b { display: flex; justify-content: space-between; font-weight: 700; color: #fff; }
.tg-card small { font-size: 13px; line-height: 1.35; color: #a3a39e; }
.tg-colours { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
.tg-colours button { display: grid; gap: 6px; padding: 0; border: 0; background: transparent; font-size: 13px; text-align: center; }
.tg-colours span { display: grid; place-items: center; height: 46px; border: 1px solid #3a3a38; border-radius: 10px; font: 900 21px/1 var(--display); }
.tg-colours button[aria-pressed="true"] span { box-shadow: 0 0 0 2px #161615, 0 0 0 3px #fff; }
.tg-grows { display: grid; gap: 2px; margin: 0; padding: 0; list-style: none; }
.tg-grows li { display: grid; grid-template-columns: 26px 46px 1fr; align-items: center; gap: 10px; height: 50px; }
.tg-grows b { font: 900 24px/1.2 var(--display); color: #fff; }
.tg-grows img { width: 46px; height: 44px; object-fit: contain; }
.tg-buy { display: grid; gap: 10px; padding-top: 22px; border-top: 1px solid #262624; }
.tg-buy .tg-btn { width: 100%; min-height: 46px; }
.tg-buy a.tg-btn { display: grid; place-items: center; text-decoration: none; }
.tg-buy p { margin: 0; font-size: 14px; }
.tg-stage { display: grid; place-items: center; min-width: 0; padding: 72px 32px 32px; }
.tg-stage canvas { width: min(100%, calc(100vh - 104px)); width: min(100%, calc(100svh - 104px)); aspect-ratio: 1; height: auto; border: 1px solid #262624; }
html[lang="zh-CN"] .tg { font-size: 16px; }
html[lang="zh-CN"] .tg-intro { width: 360px; }
html[lang="zh-CN"] .tg-now { font-family: "Noto Serif SC", serif; line-height: 1.4; }
@media (max-width: 1100px) {
  .tg-intro { top: 78px; }
}
@media (max-width: 820px) {
  .tg-mark { top: 28px; left: 16px; font-size: 16px; }
  .is-print .tg-mark { top: 28px; left: 16px; width: auto; padding: 0; background: none; }
  .tg-top { right: 16px; gap: 6px; }
  .tg-pill button { padding: 0 9px; }
  .tg-pill.is-lang button { padding: 0 7px; }
  .tg-intro, html[lang="zh-CN"] .tg-intro { left: 16px; right: 16px; width: auto; max-width: 440px; transform: none; text-align: left; }
  .tg-bar { left: 16px; right: 16px; bottom: 16px; flex-direction: column; align-items: stretch; gap: 12px; }
  .tg-now { margin-bottom: 6px; font-size: 24px; }
  .tg-hints { gap: 2px 18px; min-height: 0; }
  .tg-tools { flex-wrap: wrap; }
  .tg-swatches { flex: 1 0 100%; justify-content: space-between; }
  .tg-tools .tg-btn { flex: 1; min-height: 44px; }
  .tg-status { right: auto; left: 0; white-space: normal; }
  .tg-print { display: block; overflow-y: auto; }
  .tg-stage { padding: 72px 16px 0; }
  .tg-stage canvas { width: 100%; max-width: 560px; }
  .tg-panel { max-width: 592px; margin: 0 auto; padding: 24px 16px 28px; overflow: visible; border: 0; background: transparent; }
  .is-print .tg-head { position: absolute; z-index: 3; inset: 0 0 auto; height: 64px; background: #111110; }
}
@media (max-height: 520px) and (min-width: 560px) {
  .tg-hints, .tg-now, .tg-intro { display: none; }
  .tg-bar { bottom: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .tg * { transition: none !important; }
}
/* The font shorthand resets this, so it needs the weight. */
.tg, .tg * { font-variant-ligatures: none !important; }
`;

// Cut-out photographs in ./assets/<key>.webp: [width, height, stem x, stem y, stem direction in radians, size]
const PHOTOS: Record<string, [number, number, number, number, number, number]> = {
  a: [223, 440, 0.449, 0.99, -1.57, 1.25], b: [405, 440, 0.446, 0.989, -1.61, 1.05], c: [355, 440, 0.37, 0.989, -1.54, 1.2],
  d: [385, 440, 0.461, 0.989, -1.44, 1.2], e: [440, 347, 0.461, 0.99, -1.38, 1.25], f: [440, 401, 0.45, 0.578, -1.57, 0.85],
  g: [440, 440, 0.515, 0.878, -1.57, 0.95], h: [363, 440, 0.117, 0.989, -1.08, 1.05], i: [440, 371, 0.339, 0.989, -1.44, 1.2],
  j: [359, 440, 0.582, 0.487, -1.57, 0.95], k: [440, 321, 0.426, 0.916, -1.57, 1], l: [440, 204, 0.01, 0.601, -0.14, 1.15],
  m: [440, 358, 0.449, 0.989, -1.55, 1], n: [440, 344, 0.532, 0.663, -1.57, 1.1], o: [440, 334, 0.546, 0.99, -1.71, 1.05],
  p: [440, 418, 0.519, 0.989, -1.67, 1.2], q: [372, 440, 0.559, 0.522, -1.57, 0.9], r: [260, 440, 0.141, 0.99, -1.34, 1.15],
  s: [440, 354, 0.332, 0.989, -1.29, 1], t: [336, 440, 0.45, 0.93, -1.59, 1], u: [440, 350, 0.713, 0.989, -2.04, 1.1],
  v: [440, 423, 0.599, 0.989, -1.73, 0.95], w: [440, 297, 0.012, 0.238, 0.18, 1], x: [440, 273, 0.011, 0.19, 0.33, 1.35],
  y: [440, 302, 0.404, 0.969, -1.36, 1.1], z: [440, 336, 0.982, 0.655, -2.77, 1], moth: [440, 368, 0.486, 0.503, -1.57, 1],
};
const ASSETS = "./assets/";
const FONT = '900 100px "Elsie", "Noto Serif SC", serif';
const MAX_LETTERS = 24;
const TAU = Math.PI * 2;

type Point = [number, number];
type Palette = { bg: string; type: string; stem: string; bud: string };
// Stem geometry is measured in type sizes from the middle of its letter's baseline; negative y is up.
type Stem = {
  path: Point[]; heading: number; delay: number; time: number; born: number; width: number;
  tip: { flower: string; size: number; turn: number; front: boolean } | null;
  nudge: Point;
};
type Letter = { char: string; key: string | null; born: number; died: number; stems: Stem[]; x: number; y: number; tx: number; ty: number; width: number; lean: Point };
type Moth = { x: number; y: number; vx: number; vy: number; born: number; target: Letter | null; stem: Stem | null; left: boolean };
type Box = { width: number; height: number; top: number; bottom: number; print: boolean };

const isLight = (hex: string) => parseInt(hex.slice(1, 3), 16) > 140;
const easeOut = (t: number) => 1 - (1 - Math.min(1, Math.max(0, t))) ** 3;
const wobble = (a: number, b: number) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return (v - Math.floor(v)) * 2 - 1; };

function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function flowerFor(char: string): string | null {
  const plain = char.normalize("NFD").toLowerCase()[0];
  if (plain >= "a" && plain <= "z") return plain;
  return /[\p{L}\p{N}]/u.test(char) ? String.fromCharCode(97 + ((char.codePointAt(0) ?? 0) * 7) % 26) : null;
}

function makeStem(r: () => number, base: Point, heading: number, length: number, flower: string | null, size: number, delay: number, width: number): Stem {
  const path: Point[] = [base];
  // Heads held from their middle need a longer stem to clear the letter.
  if (flower && heading < 0) length += size * PHOTOS[flower][5] * (1 - PHOTOS[flower][3]) * 0.8;
  const bend = (r() - 0.5) * 0.9, wave = 0.3 + r() * 0.45, waves = 1 + r() * 1.4, phase = r() * TAU, steps = 34;
  let [x, y] = base, angle = heading;
  for (let i = 1; i <= steps; i++) {
    const u = i / steps;
    angle = heading + bend * u + wave * Math.sin(u * Math.PI * waves + phase) * Math.min(1, 3 * u) * (flower ? 1 - 0.6 * u : 1);
    x += (Math.cos(angle) * length) / steps; y += (Math.sin(angle) * length) / steps;
    path.push([x, y]);
  }
  if (!flower) {
    const side = r() < 0.5 ? -1 : 1, radius = 0.075 + r() * 0.045;
    for (let i = 1; i <= 44; i++) {
      const u = i / 44;
      angle += (side * 1.55 * TAU) / 44;
      const step = ((radius * (1 - 0.66 * u) * 1.55 * TAU) / 44);
      x += Math.cos(angle) * step; y += Math.sin(angle) * step;
      path.push([x, y]);
    }
  }
  // Heads that would cover their own letter go behind it.
  const foot = flower ? y + size * PHOTOS[flower][5] * (1 - PHOTOS[flower][3]) : y, before = (foot < -0.72 || y > 0.05) && r() > 0.25;
  return {
    path, heading: angle, delay, time: Math.max(320, length * 620), born: 0, width, nudge: [0, 0],
    tip: flower ? { flower, size, turn: (r() - 0.5) * 0.35, front: before } : null,
  };
}

function growLetter(char: string, index: number, seed: number, widthInType: number): Stem[] {
  const key = flowerFor(char);
  if (!key) return [];
  const r = random(seed * 977 + index * 7919 + 13), up = -Math.PI / 2, w = widthInType, stems: Stem[] = [];
  const tall = index % 2 ? 1 + r() * 0.3 : 0.7 + r() * 0.2;
  stems.push(makeStem(r, [(r() - 0.5) * 0.4 * w, -0.015], up + (r() - 0.5) * 0.55, tall + 0.16, key, 0.62 + r() * 0.12, 40, 0.017));
  if (r() < 0.5) stems.push(makeStem(r, [(r() - 0.5) * 0.7 * w, -0.015], up + (r() - 0.5) * 1.3, 0.8 + r() * 0.35, null, 0, 150, 0.014));
  if (r() < 0.55) {
    const blooms = r() < 0.42;
    stems.push(makeStem(r, [(r() - 0.5) * 0.6 * w, -0.03], -up + (r() - 0.5) * 1.1, blooms ? 0.28 + r() * 0.1 : 0.2 + r() * 0.16, blooms ? key : null, 0.3 + r() * 0.08, 160, 0.014));
  }
  if (index === 0) stems.push(makeStem(r, [-0.25 * w, -0.1], Math.PI - 0.35 + r() * 0.5, 0.42, null, 0, 120, 0.014));
  return stems;
}

// A line may break after a space and between Chinese characters.
const breaks = (char: string) => char === " " || /\p{Script=Han}/u.test(char);
const along = (s: Stem, i: number): Point => {
  const k = Math.min(1, i / (s.tip ? s.path.length - 1 : 34)) ** 1.6;
  return [s.path[i][0] + s.nudge[0] * k, s.path[i][1] + s.nudge[1] * k];
};

class Garden {
  letters: Letter[] = [];
  moths: Moth[] = [];
  palette: Palette;
  still = false;
  caret = false;
  pointer: Point | null = null;
  size = 0;
  private photos: Record<string, HTMLImageElement> = {};
  private shadows: Record<string, HTMLCanvasElement> = {};
  private targetSize = 0;
  private lines = 1;
  private lastTick = 0;
  private typedAt = 0;
  private widths = new Map<string, number>();
  constructor(palette: Palette, private box: Box, public seed: number, photos?: Garden) {
    this.palette = palette;
    if (photos) { this.photos = photos.photos; this.shadows = photos.shadows; }
  }

  async load() {
    await Promise.all(Object.keys(PHOTOS).map(async (key) => {
      const img = new Image();
      img.src = `${ASSETS}${key}.webp`;
      await img.decode().catch(() => undefined);
      if (!img.naturalWidth) return;
      const soft = document.createElement("canvas"), [w, h] = PHOTOS[key], k = 0.25, pad = 14;
      soft.width = w * k + pad * 2; soft.height = h * k + pad * 2;
      const c = soft.getContext("2d")!;
      c.shadowColor = "rgba(0,0,0,.75)"; c.shadowBlur = 10; c.shadowOffsetX = 4000;
      c.drawImage(img, pad - 4000, pad, w * k, h * k);
      this.photos[key] = img; this.shadows[key] = soft;
    }));
  }

  setBox(box: Box) { this.box = box; this.layout(true); }
  forgetWidths() { this.widths.clear(); this.layout(true); }
  get text() { return this.live.map((l) => l.char).join(""); }
  private get live() { return this.letters.filter((l) => !l.died); }

  // Replace everything; a time in the past gives a finished garden.
  setText(text: string, now: number, step = 0) {
    this.letters = [];
    this.moths = [];
    [...text].slice(0, MAX_LETTERS).forEach((char, i) => this.add(char, now + i * step));
    const last = this.live.at(-1);
    if (last && last.char !== " ") this.bloom(last, last.born + 200);
    this.layout(true);
  }
  add(char: string, now: number) {
    if (this.live.length >= MAX_LETTERS) return;
    const live = this.live, before = live.at(-1);
    if (char === " " && before && before.char !== " ") this.bloom(before, now);
    const stems = growLetter(char, live.length, this.seed, this.measure(char));
    stems.forEach((s) => (s.born = now));
    this.letters.push({ char, key: flowerFor(char), born: now, died: 0, stems, x: 0, y: 0, tx: 0, ty: 0, width: 0, lean: [0, 0] });
    this.typedAt = now;
    this.layout(false);
    const added = this.letters[this.letters.length - 1];
    added.x = added.tx; added.y = added.ty;
  }
  remove(now: number) {
    const last = this.live.at(-1);
    if (last) last.died = now;
    this.typedAt = now;
    this.layout(false);
  }
  clear(now: number) { this.live.forEach((l) => (l.died = now)); this.layout(false); }
  private bloom(letter: Letter, now: number) {
    if (!letter.key) return;
    const r = random(this.seed * 31 + this.letters.indexOf(letter) * 577);
    const extra = makeStem(r, [0.1, -0.015], -0.95 - r() * 0.25, 0.95 + r() * 0.15, letter.key, 0.4 + r() * 0.08, 0, 0.014);
    extra.born = now;
    letter.stems.push(extra);
  }
  private measure(char: string) {
    let w = this.widths.get(char);
    if (w === undefined) {
      const c = document.createElement("canvas").getContext("2d")!;
      c.font = FONT;
      w = (c.measureText(char).width / 100) * (char === " " ? 1.1 : 1);
      this.widths.set(char, w);
    }
    return w;
  }

  private layout(snap: boolean) {
    const { width, height, top, bottom, print } = this.box, live = this.live, room = height - top - bottom;
    const max = width * (print ? 0.82 : width < 600 ? 0.86 : 0.8), gap = print ? 1.72 : 1.85;
    const wrap = (size: number, limit = max) => {
      const rows: Letter[][] = [[]];
      let used = 0;
      const words: Letter[][] = [[]];
      live.forEach((l) => { words[words.length - 1].push(l); if (breaks(l.char)) words.push([]); });
      for (const word of words) {
        const solid = word.filter((l) => l.char !== " ").reduce((s, l) => s + this.measure(l.char), 0) * size;
        if (used && used + solid > limit) { rows.push([]); used = 0; }
        rows[rows.length - 1].push(...word);
        used += word.reduce((s, l) => s + this.measure(l.char), 0) * size;
      }
      const wide = Math.max(0, ...rows.map((row) => row.reduce((s, l, i) => s + (l.char === " " && i === row.length - 1 ? 0 : this.measure(l.char)), 0) * size));
      return { rows, fits: wide <= max && (rows.length - 1) * gap * size + (print ? 2.2 : 2.6) * size <= room };
    };
    const total = live.reduce((s, l) => s + this.measure(l.char), 0) || 1;
    let size = Math.min(height * (print ? 0.3 : 0.28), room / (print ? 2.2 : 2.6), max / total), rows = [live];
    if (live.slice(0, -1).some((l) => breaks(l.char)) && (print || size < height * 0.13)) {
      let low = 8, high = height * (print ? 0.3 : 0.17);
      for (let i = 0; i < 20; i++) { const mid = (low + high) / 2; if (wrap(mid).fits) low = mid; else high = mid; }
      if (low > size * 1.05) {
        size = low;
        rows = wrap(size).rows;
        // Even out the lines: the narrowest measure that keeps the same number of lines.
        let narrow = 0, wide = max;
        for (let i = 0; i < 16; i++) { const mid = (narrow + wide) / 2, tried = wrap(size, mid); if (tried.rows.length <= rows.length && tried.fits) wide = mid; else narrow = mid; }
        rows = wrap(size, wide).rows;
      }
    }
    this.targetSize = size;
    this.lines = rows.length;
    rows.forEach((row, i) => {
      const trimmed = row.at(-1)?.char === " " && rows.length > 1 ? row.slice(0, -1) : row;
      const wide = trimmed.reduce((s, l) => s + this.measure(l.char), 0) * size;
      let x = width / 2 - wide / 2;
      const y = top + room / 2 + (i - (rows.length - 1) / 2) * gap * size + (rows.length > 1 ? 0.52 : 0.58) * size;
      row.forEach((l) => { l.width = this.measure(l.char); l.tx = x + (l.width * size) / 2; l.ty = y; x += l.width * size; if (snap) { l.x = l.tx; l.y = l.ty; } });
    });
    // Keep flowers near the first and last letters inside the window.
    live.forEach((l) => l.stems.forEach((s) => {
      if (!s.tip) {
        // The whole curl stays inside, not only its end.
        const xs = s.path.slice(20).map((p) => l.tx + p[0] * size), low = Math.max(...s.path.map((p) => l.ty + p[1] * size));
        s.nudge = [(Math.max(0, 16 - Math.min(...xs)) - Math.max(0, Math.max(...xs) - (width - 16))) / size, -Math.max(0, low + 8 - (height - bottom)) / size];
        return;
      }
      const reach = (s.tip.size * PHOTOS[s.tip.flower][5] * size) / 2, x = l.tx + s.path[s.path.length - 1][0] * size + Math.cos(s.heading) * reach * 0.8;
      const y = l.ty + (s.path[s.path.length - 1][1] - s.tip.size * PHOTOS[s.tip.flower][5]) * size;
      s.nudge = [(Math.max(0, 10 + reach - x) - Math.max(0, x - (width - 10 - reach))) / size, s.heading < 0 ? Math.max(0, top - y) / size : -Math.max(0, l.ty + s.path[s.path.length - 1][1] * size + reach * 2 - (height - bottom)) / size];
    }));
    if (snap || !this.size) this.size = size;
  }

  callMoth(x: number, y: number, now: number) {
    const blooms = this.live.flatMap((l) => l.stems.filter((s) => s.tip && now > s.born + s.delay + s.time).map((stem) => ({ target: l, stem })));
    const free = blooms.filter((b) => !this.moths.some((m) => m.stem === b.stem));
    const near = (b: (typeof blooms)[number]) => { const p = b.stem.path[b.stem.path.length - 1]; return Math.hypot(b.target.x + p[0] * this.size - x, b.target.y + p[1] * this.size - y); };
    const goal = free.sort((a, b) => near(a) - near(b))[0];
    if (!goal) return;
    if (this.moths.length > 3) this.moths.shift();
    const left = x < this.box.width / 2;
    this.moths.push({ x: left ? -40 : this.box.width + 40, y: y * 0.6, vx: 0, vy: 0, born: now, left, ...goal });
  }

  // True while something moves smoothly; otherwise the stop-motion tick every 120 ms is enough.
  busy(now: number) {
    return !!this.pointer || this.moths.length > 0 || Math.abs(this.size - this.targetSize) > 0.3
      || this.letters.some((l) => l.died || now - l.born < 2600 || Math.abs(l.x - l.tx) > 0.3 || l.stems.some((s) => now - s.born < 2000) || Math.abs(l.lean[0]) + Math.abs(l.lean[1]) > 0.004);
  }

  draw(ctx: CanvasRenderingContext2D, now: number, scale: number) {
    const { width, height, print } = this.box, dt = Math.min(64, now - (this.lastTick || now));
    this.lastTick = now;
    const ease = this.still ? 1 : 1 - Math.exp(-dt / 80);
    this.letters = this.letters.filter((l) => !l.died || (now - l.died < 280 && !this.still));
    this.size += (this.targetSize - this.size) * ease;
    const S = this.size, frame = this.still ? 0 : Math.floor(now / 120), jitter = this.still ? 0 : Math.max(0.5, S * 0.0045), { bg, type, stem: green, bud } = this.palette;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);
    ctx.lineCap = ctx.lineJoin = "round";
    const squash = this.lines > 1 ? 0.8 : 1;
    const lowest = Math.max(...this.letters.map((l) => l.ty));
    const breathe = this.still ? 0 : 0.012;

    const place = (l: Letter, [px, py]: Point): Point => {
      const age = this.still ? 9 : Math.max(0, (now - l.born) / 1000), h = Math.min(2.5, Math.max(0, -py)), k = h * 0.5 + h * h * 0.5;
      const birth = age < 2.5 ? 0.07 * h * Math.exp(-3.2 * age) * Math.sin(11 * age) : 0;
      const sway = breathe * h * Math.sin(now / 900 + l.tx * 0.006 + h * 1.1);
      const shrink = l.died ? 1 - easeOut((now - l.died) / 260) : 1;
      return [l.x + (px * shrink + birth + sway + l.lean[0] * 0.1 * k) * S, l.y + (py * squash * shrink + l.lean[1] * 0.05 * k) * S];
    };

    for (const l of this.letters) {
      l.x += (l.tx - l.x) * ease; l.y += (l.ty - l.y) * ease;
      let goal: Point = [0, 0];
      if (this.pointer && !this.still) {
        const dx = this.pointer[0] - l.x, dy = this.pointer[1] - (l.y - 0.6 * S), d = Math.hypot(dx, dy) || 1, u = Math.max(0, 1 - d / Math.max(260, 3.2 * S)), f = u * u * (3 - 2 * u);
        goal = [(dx / d) * f, (dy / d) * f];
      }
      l.lean = [l.lean[0] + (goal[0] - l.lean[0]) * 0.07, l.lean[1] + (goal[1] - l.lean[1]) * 0.07];
    }

    // Layers: every stem, then heads behind the type, the type, heads in front. Small extra blooms go under the main ones.
    const first = Math.min(...this.letters.map((l) => l.ty));
    const paint = (layer: "stems" | "back" | "front") => {
      for (const small of layer === "stems" ? [true] : [true, false]) this.letters.forEach((l, li) => l.stems.forEach((s, si) => {
        if (layer !== "stems" && (!s.tip || s.tip.size < 0.5 !== small)) return;
        const age = this.still ? 1e6 : now - s.born - s.delay;
        // Between two lines there is room for heads growing up only.
        if (age <= 0 || (s.tip && s.heading > 0.4 && s.heading < 2.8 && l.ty < lowest - 1)) return;
        const grown = easeOut(age / s.time), id = li * 11 + si, dx = wobble(id, frame) * jitter, dy = wobble(id + 0.5, frame) * jitter, n = s.path.length - 1;
        if (layer === "stems") {
          const thick = Math.max(1.2, s.width * S), points = s.path.slice(0, Math.ceil(grown * n) + 1).map((_, i) => place(l, along(s, i)));
          ctx.strokeStyle = green;
          // The foot tapers to a point.
          const taper = Math.min(8, points.length - 1);
          for (let i = 1; i <= taper; i++) { ctx.lineWidth = (thick * i) / 8; ctx.beginPath(); ctx.moveTo(points[i - 1][0] + dx, points[i - 1][1] + dy); ctx.lineTo(points[i][0] + dx, points[i][1] + dy); ctx.stroke(); }
          ctx.lineWidth = thick;
          ctx.beginPath();
          points.slice(taper).forEach((p, i) => (i ? ctx.lineTo(p[0] + dx, p[1] + dy) : ctx.moveTo(p[0] + dx, p[1] + dy)));
          ctx.stroke();
          if (!s.tip && grown > 0.97) { const p = place(l, along(s, n)); ctx.fillStyle = bud; ctx.beginPath(); ctx.arc(p[0] + dx, p[1] + dy, Math.max(2, 0.034 * S * (l.died ? 1 - easeOut((now - l.died) / 260) : 1)), 0, TAU); ctx.fill(); }
          return;
        }
        if (!s.tip) return;
        // On later lines the heads reach the line above, so they stay behind it.
        const front = s.tip.front && s.tip.size >= 0.5 && l.ty < first + 1;
        if (front !== (layer === "front")) return;
        const t = this.still ? 9 : (age - s.time * 0.8) / 1000;
        if (t <= 0) return;
        const photo = this.photos[s.tip.flower];
        if (!photo) return;
        const [w, h, ax, ay, dir, rel] = PHOTOS[s.tip.flower];
        const spring = (1 - Math.exp(-7 * t) * Math.cos(12 * t)) * (l.died ? 1 - easeOut((now - l.died) / 260) : 1);
        const k = (s.tip.size * rel * S * spring * (squash === 1 ? 1 : 0.92)) / Math.max(w, h), p = place(l, along(s, n));
        ctx.save();
        ctx.translate(p[0] + dx, p[1] + dy);
        const lift = Math.max(-0.75, Math.min(0.75, s.heading + Math.PI / 2 - (s.heading > 0.4 && s.heading < 2.8 ? Math.PI : 0)));
        ctx.rotate(-Math.PI / 2 - dir + lift + s.tip.turn + l.lean[0] * 0.18 + (this.still ? 0 : Math.sin(now / 1100 + id) * 0.018) + (s.heading > 0.4 && s.heading < 2.8 ? Math.PI : 0));
        ctx.scale(k, k);
        ctx.globalAlpha = front ? 0.5 : 0.28;
        ctx.drawImage(this.shadows[s.tip.flower], -ax * w - 56 + 6, -ay * h - 56 + 10, w + 112, h + 112);
        ctx.globalAlpha = 1;
        ctx.drawImage(photo, -ax * w, -ay * h, w, h);
        ctx.restore();
      }));
    };

    paint("stems");
    paint("back");
    ctx.font = FONT.replace("100px", `${S}px`);
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = type;
    for (const l of this.letters) {
      const age = this.still ? 1 : easeOut((now - l.born) / 220);
      ctx.globalAlpha = l.died ? 1 - easeOut((now - l.died) / 260) : age;
      if (now >= l.born || this.still) ctx.fillText(l.char, l.x, l.y);
    }
    ctx.globalAlpha = 1;
    paint("front");
    this.moths = this.moths.filter((m) => m.target && !m.target.died && this.letters.includes(m.target));
    for (const m of this.moths) this.fly(ctx, m, now, dt, place);
    if (this.caret && !print) {
      const last = this.live.at(-1), on = now - this.typedAt < 500 || this.still || Math.floor(now / 530) % 2 === 0;
      if (on) {
        ctx.fillStyle = type;
        const x = last ? last.x + (last.width * S) / 2 + 0.05 * S : width / 2, y = last ? last.y : this.box.top + (height - this.box.top - this.box.bottom) / 2 + 0.3 * S;
        ctx.fillRect(x, y - 0.74 * S, Math.max(2, 0.022 * S), 0.8 * S);
      }
    }
  }

  private fly(ctx: CanvasRenderingContext2D, m: Moth, now: number, dt: number, place: (l: Letter, p: Point) => Point) {
    const photo = this.photos.moth;
    if (!photo || !m.stem || !m.target) return;
    const tip = place(m.target, along(m.stem, m.stem.path.length - 1)), goal: Point = [tip[0], tip[1] - 0.14 * this.size], t = (now - m.born) / 1000;
    const dx = goal[0] - m.x, dy = goal[1] - m.y, d = Math.hypot(dx, dy), landed = d < 6 || this.still;
    if (landed) { m.x = goal[0]; m.y = goal[1]; }
    else {
      const speed = Math.min(0.5, 0.05 + 0.002 * d), pull = 1 - Math.exp(-dt / 180);
      m.vx += ((dx / d) * speed + Math.sin(7 * t) * 0.1 - m.vx) * pull; m.vy += ((dy / d) * speed + Math.cos(5 * t) * 0.12 - m.vy) * pull;
      if (d < 60) { m.x += dx * Math.min(1, dt / 130); m.y += dy * Math.min(1, dt / 130); }
      else { m.x += m.vx * dt; m.y += m.vy * dt; }
    }
    const [w, h] = PHOTOS.moth, k = Math.max(34, 0.24 * this.size) / w;
    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.rotate(landed ? (m.left ? 0.35 : -0.35) : Math.max(-0.8, Math.min(0.8, m.vx * 2)));
    ctx.scale(k * (landed ? 1 : 0.35 + 0.65 * Math.abs(Math.cos(17 * t))), k);
    ctx.drawImage(photo, -w / 2, -h / 2, w, h);
    ctx.restore();
  }
}

type Lang = "en" | "zh";
type Text = string | { en: string; zh: string };
const LangContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = () => {
  const { lang } = useContext(LangContext);
  return (text: Text, values: Record<string, string> = {}) =>
    (typeof text === "string" ? text : text[lang] || text.en || text.zh).replace(/\{(\w+)\}/g, (all, key) => values[key] ?? all);
};
const SAMPLE_SEED = 12;
const palettes: (Palette & { name: Text })[] = CONTENT.palettes;
const flowers = CONTENT.flowers as Record<string, Text>;
const clean = (text: string) => [...text.replace(/\s+/g, " ").trimStart()].slice(0, MAX_LETTERS).join("");

function firstLang(): Lang {
  const asked = new URLSearchParams(location.search).get("lang");
  let kept: string | null = null;
  try { kept = localStorage.getItem("lang"); } catch {}
  return [asked, kept, CONTENT.defaultLang].find((l): l is Lang => l === "en" || l === "zh") ?? "en";
}

function saveCanvas(garden: Garden, box: Box, name: string): Promise<boolean> {
  if (window.origin === "null") return Promise.resolve(false);
  const canvas = document.createElement("canvas"), k = 2160 / Math.max(box.width, box.height);
  canvas.width = Math.round(box.width * k);
  canvas.height = Math.round(box.height * k);
  const copy = new Garden(garden.palette, box, garden.seed, garden);
  copy.still = true;
  copy.setText(garden.text, 0);
  copy.draw(canvas.getContext("2d")!, 1, k);
  return new Promise((done) => canvas.toBlob((blob) => {
    if (!blob) return done(false);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${name.trim().replace(/\s+/g, "-") || "garden"}.png`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
    done(true);
  }, "image/png"));
}

// Draws a garden on a canvas until the component goes away.
function useStage(canvas: RefObject<HTMLCanvasElement | null>, garden: Garden | null, box: () => Box) {
  const boxRef = useRef(box);
  boxRef.current = box;
  useEffect(() => {
    const el = canvas.current;
    if (!el || !garden) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let scale = 1, frame = 0, tick = -1;
    const fit = () => {
      const b = boxRef.current();
      scale = b.print ? 1 : Math.min(2, devicePixelRatio || 1);
      el.width = Math.round(b.width * scale);
      el.height = Math.round(b.height * scale);
      garden.setBox(b);
      tick = -1;
    };
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      garden.still = still.matches;
      const beat = Math.floor(now / 120);
      if (!el.width || (beat === tick && !garden.busy(now))) return;
      tick = beat;
      garden.draw(el.getContext("2d")!, now, scale);
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    frame = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(frame); watch.disconnect(); };
  }, [canvas, garden]);
}

function Swatches({ value, onPick }: { value: number; onPick: (i: number) => void }) {
  const t = useT();
  return (
    <div className="tg-swatches" role="group" aria-label={t(CONTENT.colours)}>
      {palettes.map((p, i) => (
        <button key={i} type="button" aria-label={t(p.name)} aria-pressed={i === value} onClick={() => onPick(i)} style={{ background: p.bg, "--dot": p.bud } as CSSProperties} />
      ))}
    </div>
  );
}

function PrintRoom({ words, setWords, palette, setPalette, seed, setSeed, photos }: {
  words: string; setWords: (words: string) => void; palette: number; setPalette: (i: number) => void; seed: number; setSeed: (seed: number) => void; photos: Garden;
}) {
  const t = useT(), { lang } = useContext(LangContext), copy = CONTENT.print;
  const [size, setSize] = useState(1), [status, setStatus] = useState("");
  const canvas = useRef<HTMLCanvasElement>(null);
  const box: Box = { width: 1080, height: 1080, top: 60, bottom: 40, print: true };
  const [garden] = useState(() => new Garden(palettes[palette], box, seed, photos));
  useStage(canvas, garden, () => box);
  useEffect(() => { garden.palette = palettes[palette]; }, [garden, palette]);
  useEffect(() => {
    garden.seed = seed;
    garden.setText(words, performance.now(), 45);
    document.fonts.load(FONT, words || "a").then(() => garden.forgetWidths()).catch(() => undefined);
  }, [garden, words, seed]);
  const letters = [...new Set([...words].filter((c) => flowerFor(c)).map((c) => c.toLowerCase()))];
  const chosen = CONTENT.sizes[size];
  const mail = `mailto:${CONTENT.email}?subject=${encodeURIComponent(t(copy.subject, { words }))}&body=${encodeURIComponent(t(copy.body, { words, size: `${t(chosen.name)}, ${t(chosen.note)}, ${chosen.price}`, colour: t(palettes[palette].name), seed: String(seed) }))}`;
  return (
    <div className="tg-print">
      <div className="tg-stage"><canvas ref={canvas} role="img" aria-label={t(CONTENT.canvas, { words })} /></div>
      <div className="tg-panel" lang={lang === "zh" ? "zh-CN" : "en"}>
        <div><h2>{t(copy.title)}</h2><p>{t(copy.note)}</p></div>
        <div>
          <h3 id="tg-words">{t(copy.words)}</h3>
          <input className="tg-words" aria-labelledby="tg-words" value={words} maxLength={MAX_LETTERS} onChange={(e) => setWords(clean(e.target.value))} spellCheck={false} autoComplete="off" />
          <button type="button" className="tg-btn" onClick={() => setSeed(seed + 1)}>{t(copy.regrow)}</button>
        </div>
        <div>
          <h3>{t(copy.size)}</h3>
          <div className="tg-cards">
            {CONTENT.sizes.map((s, i) => (
              <button key={i} type="button" className="tg-card" aria-pressed={i === size} onClick={() => setSize(i)}><b><span>{t(s.name)}</span><span>{s.price}</span></b><small>{t(s.note)}</small></button>
            ))}
          </div>
        </div>
        <div>
          <h3>{t(CONTENT.colours)}</h3>
          <div className="tg-colours">
            {palettes.map((p, i) => (
              <button key={i} type="button" aria-pressed={i === palette} onClick={() => setPalette(i)}><span style={{ background: p.bg, color: p.type }} aria-hidden="true">Aa</span>{t(p.name)}</button>
            ))}
          </div>
        </div>
        {letters.length > 0 && (
          <div>
            <h3>{t(copy.growing)}</h3>
            <ul className="tg-grows">
              {letters.map((c) => <li key={c}><b>{c}</b><img src={`${ASSETS}${flowerFor(c)}.webp`} alt="" width={46} height={44} /><span>{t(flowers[flowerFor(c)!])}</span></li>)}
            </ul>
          </div>
        )}
        <div className="tg-buy">
          <a className="tg-btn is-solid" href={mail}>{t(copy.order, { price: chosen.price })}</a>
          <button type="button" className="tg-btn" onClick={async () => setStatus(t((await saveCanvas(garden, box, words)) ? CONTENT.saved : CONTENT.blocked))}>{t(CONTENT.save)}</button>
          <p role="status">{status || t(copy.honest)}</p>
        </div>
      </div>
    </div>
  );
}

function Page() {
  const t = useT(), { lang, setLang } = useContext(LangContext);
  const [mode, setMode] = useState<"type" | "print">("type");
  const [typed, setTyped] = useState<string | null>(null);
  const [palette, setPalette] = useState(0), [seed, setSeed] = useState(SAMPLE_SEED), [status, setStatus] = useState(""), [touch, setTouch] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null), field = useRef<HTMLInputElement>(null), bar = useRef<HTMLDivElement>(null), intro = useRef<HTMLHeadingElement>(null);
  const [garden, setGarden] = useState<Garden | null>(null);
  const words = typed ?? t(CONTENT.sample), colours = palettes[palette];
  const wordsRef = useRef(words);
  wordsRef.current = words;
  const measure = (): Box => {
    const el = canvas.current!;
    return { width: el.clientWidth, height: el.clientHeight, top: Math.max(62, (intro.current?.offsetTop ?? 0) + (intro.current?.offsetHeight ?? 0) + 4), bottom: (bar.current?.offsetHeight ?? 0) + 34, print: false };
  };
  useStage(canvas, garden, measure);

  useEffect(() => {
    let gone = false;
    setTouch(matchMedia("(pointer: coarse)").matches);
    const g = new Garden(palettes[0], { width: 1, height: 1, top: 0, bottom: 0, print: false }, SAMPLE_SEED);
    const fonts = document.fonts.load(FONT, wordsRef.current).catch(() => undefined);
    const late = new Promise((done) => setTimeout(done, 3000));
    Promise.race([Promise.all([g.load(), fonts]), late]).then(() => {
      if (gone) return;
      setGarden(g);
      g.caret = document.activeElement === field.current;
      g.setText(wordsRef.current, performance.now(), 45);
      document.fonts.ready.then(() => g.forgetWidths());
    });
    return () => { gone = true; };
  }, []);
  useEffect(() => { if (garden) { garden.palette = palettes[palette]; } }, [garden, palette]);
  useEffect(() => {
    if (!garden || garden.text === words) return;
    garden.seed = seed;
    garden.setText(words, performance.now() - 1e5);
    document.fonts.load(FONT, words || "a").then(() => garden.forgetWidths()).catch(() => undefined);
  }, [garden, words, seed]);
  useEffect(() => { if (!status) return; const id = setTimeout(() => setStatus(""), 4000); return () => clearTimeout(id); }, [status]);

  // Any key typed on the page goes to the hidden field, so there is nothing to click first.
  useEffect(() => {
    if (mode !== "type") return;
    if (matchMedia("(pointer: fine)").matches) field.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || document.activeElement === field.current) return;
      const onButton = (document.activeElement as HTMLElement | null)?.closest("button, a");
      if (e.key.length === 1 && !(onButton && e.key === " ") || e.key === "Backspace") field.current?.focus({ preventScroll: true });
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [mode]);

  const apply = (next: string) => {
    if (!garden) return;
    const now = performance.now(), text = clean(next), old = [...garden.text], fresh = [...text];
    let same = 0;
    while (same < old.length && same < fresh.length && old[same] === fresh[same]) same++;
    for (let i = old.length; i > same; i--) garden.remove(now);
    fresh.slice(same).forEach((c, i) => garden.add(c, now + i * 45));
    if (/[^\x00-\x7f]/.test(text)) document.fonts.load(FONT, text).then(() => garden.forgetWidths()).catch(() => undefined);
    if (field.current && field.current.value !== text) field.current.value = text;
    setTyped(text);
  };
  const last = [...words].filter((c) => flowerFor(c)).at(-1);
  const isType = mode === "type";
  return (
    <div className={`tg${isType ? "" : " is-print"}${isType && isLight(colours.bg) ? " is-light" : ""}`} style={isType ? ({ "--bg": colours.bg, "--type": colours.type } as CSSProperties) : undefined}>
      <header className="tg-head">
        <p className="tg-mark">{t(CONTENT.brand)}</p>
        <div className="tg-top">
          <div className="tg-pill" role="group" aria-label={t(CONTENT.modes.label)}>
            <button type="button" aria-pressed={isType} onClick={() => setMode("type")}>{t(CONTENT.modes.type)}</button>
            <button type="button" aria-pressed={!isType} onClick={() => setMode("print")}>{t(CONTENT.modes.print)}</button>
          </div>
          <div className="tg-pill is-lang" role="group" aria-label={t(CONTENT.langLabel)}>
            <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
            <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
          </div>
        </div>
      </header>
      <main style={{ display: "contents" }}>
        <div hidden={!isType}>
          <canvas ref={canvas} className="tg-canvas" role="img" aria-label={t(CONTENT.canvas, { words })}
            onPointerDown={(e) => { e.preventDefault(); field.current?.focus({ preventScroll: true }); garden?.callMoth(e.clientX, e.clientY, performance.now()); }}
            onPointerMove={(e) => { if (garden) garden.pointer = [e.clientX, e.clientY]; }}
            onPointerLeave={() => { if (garden) garden.pointer = null; }}
            onPointerUp={(e) => { if (garden && e.pointerType !== "mouse") garden.pointer = null; }} />
          <input ref={field} className="tg-field" aria-label={t(CONTENT.field)} maxLength={MAX_LETTERS} autoCapitalize="off" autoComplete="off" autoCorrect="off" spellCheck={false}
            onFocus={() => { if (garden) garden.caret = true; }} onBlur={() => { if (garden) garden.caret = false; }}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === "Enter") { e.preventDefault(); apply(""); }
              if (e.key === "Backspace" && typed === null) e.currentTarget.value = words;
            }}
            onChange={(e) => { if (!(e.nativeEvent as InputEvent).isComposing) apply(e.currentTarget.value); }}
            onCompositionEnd={(e) => apply(e.currentTarget.value)} />
          <h1 ref={intro} className="tg-intro">{t(CONTENT.intro)}</h1>
          <div ref={bar} className="tg-bar">
            <div>
              <p className="tg-now" aria-live="polite">{last ? t(CONTENT.grows, { letter: last, flower: t(flowers[flowerFor(last)!]) }) : t(CONTENT.empty)}</p>
              <ul className="tg-hints"><li>{t(touch ? CONTENT.hints.tap : CONTENT.hints.type)}</li><li>{t(CONTENT.hints.space)}</li><li>{t(CONTENT.hints.back)}</li><li>{t(CONTENT.hints.enter)}</li></ul>
            </div>
            <div className="tg-tools">
              {status && <p className="tg-status" role="status">{status}</p>}
              <Swatches value={palette} onPick={setPalette} />
              <button type="button" className="tg-btn" onClick={async () => garden && setStatus(t((await saveCanvas(garden, measure(), words)) ? CONTENT.saved : CONTENT.blocked))}>{t(CONTENT.save)}</button>
              <button type="button" className="tg-btn is-solid" onClick={() => setMode("print")}>{t(CONTENT.order)}</button>
            </div>
          </div>
        </div>
        {!isType && garden && <PrintRoom words={words} setWords={setTyped} palette={palette} setPalette={setPalette} seed={seed} setSeed={setSeed} photos={garden} />}
      </main>
    </div>
  );
}

export default function App() {
  const [lang, pick] = useState<Lang>("en");
  useEffect(() => pick(firstLang()), []);
  useEffect(() => { document.documentElement.lang = lang === "zh" ? "zh-CN" : "en"; document.title = CONTENT.pageTitle[lang]; }, [lang]);
  const setLang = useCallback((next: Lang) => { pick(next); try { localStorage.setItem("lang", next); } catch {} }, []);
  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);
  return <LangContext.Provider value={value}><style>{CSS}</style><Page /></LangContext.Provider>;
}
