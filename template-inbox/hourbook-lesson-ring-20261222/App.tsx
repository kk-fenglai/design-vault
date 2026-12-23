/* index.css (React 19 + Tailwind CSS v4 + lucide-react)
@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&family=Inter:wght@400;500&family=Noto+Sans+SC:wght@400;500;700&display=swap");
@import "tailwindcss";

:root {
  --paper: #f4f1ea; --ink: #141414; --mute: #67635a; --chip: #fbfaf6; --line: rgba(20, 20, 20, .1);
  --spring: cubic-bezier(.34, 1.56, .64, 1); --out: cubic-bezier(.16, 1, .3, 1);
  --head: "Inter Tight", "Noto Sans SC", sans-serif;
}
html, body { height: 100%; margin: 0; overflow: hidden; background: var(--paper); color: var(--ink); }
body { font-family: "Inter", "Noto Sans SC", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
button, input { font: inherit; color: inherit; }
button { cursor: pointer; }
:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
.hb { position: fixed; inset: 0; overflow: hidden; transition: background-color .7s var(--out); }
.hb::before { content: ""; position: absolute; inset: 0; background: radial-gradient(60% 55% at 50% 50%, rgba(255, 255, 255, .55), rgba(255, 255, 255, 0)); }

.hb-stage { position: absolute; inset: 0; overflow: hidden; user-select: none; -webkit-user-select: none; touch-action: none; }
.hb-shade { position: absolute; left: 0; top: 0; width: var(--w); height: var(--h); border-radius: 6px; background: rgba(58, 44, 28, .34); filter: blur(16px); opacity: 0; visibility: hidden; pointer-events: none; will-change: transform, opacity; }
.hb-book { position: absolute; left: 0; top: 0; width: var(--w); height: var(--h); opacity: 0; visibility: hidden; pointer-events: none; }
.hb-book > * { pointer-events: auto; cursor: grab; }
.hb-book > :active { cursor: grabbing; }
.hb-book:focus-visible { outline: none; }
.hb-book:focus-visible .hb-book > .hb-cover { outline: 3px solid var(--ink); outline-offset: 4px; }
.hb-face { position: absolute; left: 50%; top: 50%; backface-visibility: hidden; }
.hb-book > .hb-cover, .hb-inside { position: absolute; inset: 0; backface-visibility: hidden; border-radius: 2px 5px 5px 2px; }
.hb-book > *, .hb-mini .hb-cover { outline: 1px solid transparent; }
.hb-book > .hb-cover::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent 3%, rgba(0, 0, 0, .2) 3.4%, rgba(255, 255, 255, .28) 4.4%, transparent 5.4%), linear-gradient(115deg, transparent 36%, rgba(255, 255, 255, .16) 47%, rgba(255, 255, 255, .02) 55%, transparent 62%); }
.hb-inside { background: radial-gradient(circle, rgba(255, 255, 255, .42) 1.1px, transparent 1.6px) 0 0 / calc(var(--w) * .07) calc(var(--w) * .07) var(--end); box-shadow: inset -12px 0 22px rgba(0, 0, 0, .12); overflow: hidden; }
.hb-book:not(.ajar) .hb-page, .hb-book:not(.ajar) .hb-inside { opacity: 0; }
.hb-plate { position: absolute; left: 18%; right: 18%; top: 31%; padding: 7% 4%; background: #fbf8f1; color: var(--ink); text-align: center; font-size: calc(var(--w) * .058); line-height: 1.35; }
.hb-plate b { display: block; font-family: var(--head); font-weight: 600; font-size: 1.7em; letter-spacing: -.03em; }
.hb-page { width: calc(var(--w) * .985); height: calc(var(--h) * .98); margin: calc(var(--h) * -.49) 0 0 calc(var(--w) * -.49); transform-origin: calc(var(--w) * .49) calc(var(--h) * .49); display: flex; flex-direction: column; box-sizing: border-box; padding: 9% 9% 8% 11%; overflow: hidden; background: #fbf8f1; border-radius: 1px 3px 3px 1px; box-shadow: inset 14px 0 18px -12px rgba(0, 0, 0, .25); }
.hb-page small { font-size: calc(var(--w) * .045); color: var(--mute); }
.hb-page b { text-wrap: balance; margin: 4% 0 5%; font-family: var(--head); font-weight: 600; font-size: calc(var(--w) * .108); line-height: 1.04; letter-spacing: -.03em; }
.hb-page p { margin: 0; font-size: calc(var(--w) * .052); line-height: 1.5; color: #4a4740; text-wrap: pretty; }
.hb-page ol { margin: auto 0 0; padding: 0; list-style: none; font-size: calc(var(--w) * .052); }
.hb-page li { display: flex; gap: .9em; padding: .5em 0; border-top: 1px solid var(--line); }
.hb-page li span { color: var(--mute); font-variant-numeric: tabular-nums; }
.hb-spine { width: var(--d); height: var(--h); margin: calc(var(--h) / -2) 0 0 calc(var(--d) / -2); background: linear-gradient(90deg, rgba(0, 0, 0, .25), rgba(255, 255, 255, .12) 40%, rgba(0, 0, 0, .2)), var(--sp); }
.hb-edge { width: var(--d); height: calc(var(--h) - 2px); margin: calc(var(--h) / -2 + 1px) 0 0 calc(var(--d) / -2); background: repeating-linear-gradient(90deg, #f6f1e4 0 1px, #e2dbca 1px 2px); }
.hb-head, .hb-tail { width: calc(var(--w) - 5px); height: var(--d); margin: calc(var(--d) / -2) 0 0 calc(var(--w) / -2 + 1px); transform-origin: calc(var(--w) / 2 - 1px) 50%; background: repeating-linear-gradient(0deg, #f6f1e4 0 1px, #e2dbca 1px 2px); }

.hb-cover { position: relative; display: block; overflow: hidden; border-radius: 2px 5px 5px 2px; background: var(--bg); color: var(--fg); font-size: calc(var(--w) * .1); font-family: var(--head); text-align: left; }
.hb-cover svg, .hb-cover img { position: absolute; left: 0; top: 0; width: 100%; height: 100%; max-width: none; display: block; object-fit: cover; pointer-events: none; }
.hb-cover img.print { top: 30%; height: 70%; mix-blend-mode: multiply; filter: contrast(1.3) brightness(var(--lift, 1.25)); -webkit-mask-image: linear-gradient(transparent, #000 34%); mask-image: linear-gradient(transparent, #000 34%); }
.hb-cover strong { position: absolute; left: .9em; right: .5em; top: .75em; font-weight: 700; font-size: 1em; line-height: 1; letter-spacing: -.045em; }
.hb-cover strong span { display: block; font-size: var(--ts); }
html[lang="zh-CN"] .hb-cover strong { white-space: nowrap; line-height: 1.14; letter-spacing: 0; right: .3em; }
html[lang="zh-CN"] .hb-cover strong span { font-size: calc(var(--ts) * .8); }
.hb-thumb { width: var(--w); height: calc(var(--w) * 1.327); flex: none; box-shadow: 0 2px 6px rgba(0, 0, 0, .18); }

.hb-hero { position: absolute; left: 0; top: 50.5%; z-index: 30; box-sizing: border-box; width: 100%; padding: 0 4vw; transform: translateY(-50%); text-align: center; pointer-events: none; transition: opacity .5s, visibility .5s; }
.hb-hero > * { transition: transform .9s var(--out), opacity .4s, visibility .4s; }
.hb-hero button { pointer-events: auto; }
.hb-hero h1 { margin: 0; font-family: var(--head); font-weight: 500; font-size: clamp(40px, 5.6vw, 144px); line-height: 1.02; letter-spacing: -.045em; transform-origin: 50% 0; }
.hb-hero .line { display: block; overflow: hidden; padding-bottom: .06em; white-space: nowrap; }
.hb-hero .line > span { display: inline-block; animation: hb-rise 1.1s var(--out) both; }
.hb-hero .line + .line > span { animation-delay: .12s; }
html[lang="zh-CN"] .hb-hero h1 { letter-spacing: -.01em; }
.hb-mini { position: relative; display: inline-block; width: .62em; height: .823em; margin: 0 .14em 0 .12em; padding: 0; border: 0; background: none; vertical-align: -.1em; perspective: 400px; letter-spacing: 0; }
.hb-mini > span { position: absolute; inset: 0; transform-style: preserve-3d; transition: transform .8s var(--spring); }
.hb-mini .hb-cover { --w: .62em; position: absolute; inset: 0; height: auto; backface-visibility: hidden; border-radius: 3px; }
.hb-mini .hb-cover + .hb-cover { transform: rotateY(180deg); }
.hb-mini strong { display: none; }
.hb-sub { margin: 22px auto 26px; color: var(--mute); font-size: clamp(14px, 1.15vw, 22px); line-height: 1.4; text-wrap: balance; }
.hb-cta { display: inline-flex; align-items: center; gap: 10px; height: 46px; padding: 0 24px; border: 0; border-radius: 99px; background: var(--ink); color: var(--paper); font-weight: 500; font-size: 15px; transition: transform .35s var(--spring), background .3s; }
.hb-cta:hover { transform: scale(1.05); }
.hb-chips { display: flex; justify-content: center; gap: 8px; margin-top: 22px; }
.hb-chip { display: inline-flex; align-items: center; gap: 7px; height: 34px; padding: 0 15px; border: 1px solid var(--line); border-radius: 99px; background: rgba(251, 250, 246, .75); font-size: 13.5px; white-space: nowrap; transition: all .35s var(--out); }
.hb-chip i { font-style: normal; font-size: 11px; color: var(--mute); }
.hb-chip:hover { border-color: rgba(20, 20, 20, .3); transform: translateY(-2px); }
.hb-chip[aria-pressed="true"] { background: var(--ink); color: var(--paper); border-color: var(--ink); }
.hb-chip[aria-pressed="true"] i { color: #cfcbc2; }
.is-table .hb-hero h1 { transform: translateY(var(--h1-y)) scale(var(--h1-s)); }
.is-table .hb-chips { transform: translateY(var(--chips-y)); }
.is-table .hb-sub, .is-table .hb-cta, .is-table .hb-hint, .is-open .hb-hero, .is-open .hb-bar, .is-open .hb-meta, .is-open .hb-layout { opacity: 0; visibility: hidden; }

.hb-bar { position: absolute; left: 50%; top: 26px; z-index: 40; display: flex; flex-direction: column; align-items: center; transform: translateX(-50%); }
.hb-bar, .hb-meta, .hb-layout { transition: opacity .4s, visibility .4s; }
.hb-logo { font-family: var(--head); font-weight: 700; font-size: 25px; line-height: .86; letter-spacing: -.04em; text-align: center; }
.hb-search { position: relative; width: 300px; margin-top: 20px; transform: translateX(-73px); }
.hb-field { display: flex; align-items: center; gap: 10px; box-sizing: border-box; height: 42px; padding: 0 14px 0 16px; border: 1px solid transparent; border-radius: 99px; background: rgba(251, 250, 246, .96); box-shadow: 0 8px 24px -12px rgba(60, 45, 25, .3); transition: border-color .3s, box-shadow .3s; }
.hb-field:focus-within { border-color: rgba(20, 20, 20, .4); box-shadow: 0 12px 34px -14px rgba(60, 45, 25, .4); }
.hb-field input { flex: 1; min-width: 0; padding: 0; border: 0; outline: none; background: none; font-size: 14.5px; }
.hb-field input::placeholder { color: var(--mute); opacity: 1; }
.hb-field kbd { padding: 2px 7px; border: 1px solid var(--line); border-radius: 6px; font: 500 11px "Inter", sans-serif; color: var(--mute); }
.hb-pop { background: #fbfaf6; border-radius: 18px; box-shadow: 0 22px 50px -18px rgba(50, 38, 20, .35); opacity: 0; visibility: hidden; transform: translateY(-6px); transition: all .3s var(--out); }
.hb-pop.on { opacity: 1; visibility: visible; transform: none; }
.hb-results { position: absolute; left: 0; right: 0; top: 50px; padding: 6px; }
.hb-result { display: flex; align-items: center; gap: 12px; width: 100%; padding: 7px 9px; border: 0; border-radius: 12px; background: none; text-align: left; font-size: 12px; line-height: 1.4; color: var(--mute); }
.hb-result b { display: block; font-weight: 500; font-size: 13.5px; color: var(--ink); }
.hb-result:hover, .hb-result.sel { background: rgba(20, 20, 20, .06); }
.hb-note { margin: 0; padding: 12px; font-size: 13px; line-height: 1.5; color: var(--mute); text-wrap: pretty; }
.hb-meta { position: absolute; left: 24px; top: 24px; z-index: 40; display: flex; align-items: center; gap: 14px; height: 38px; padding: 0 16px; border-radius: 99px; background: rgba(251, 250, 246, .96); box-shadow: 0 8px 24px -14px rgba(60, 45, 25, .35); font-size: 12.5px; line-height: 1.5; color: var(--mute); }
.hb-hint { position: absolute; left: 0; right: 0; top: calc(100% + 26px); display: flex; justify-content: center; gap: 18px; font-size: 13px; color: var(--mute); }
.hb-meta b, .hb-hint b { font-weight: 500; color: var(--ink); }
.hb-tools { position: absolute; right: 24px; top: 24px; z-index: 60; display: flex; gap: 8px; }
.hb-seg { display: flex; gap: 2px; padding: 3px; border-radius: 99px; background: rgba(251, 250, 246, .96); box-shadow: 0 8px 24px -14px rgba(60, 45, 25, .35); }
.hb-seg button { height: 32px; padding: 0 12px; border: 0; border-radius: 99px; background: none; font-size: 12.5px; font-weight: 500; color: var(--mute); white-space: nowrap; transition: background .3s, color .3s; }
.hb-seg button[aria-pressed="true"] { background: var(--ink); color: var(--paper); }
.hb-loans { display: flex; align-items: center; gap: 10px; height: 38px; padding: 0 7px 0 16px; border: 0; border-radius: 99px; background: rgba(251, 250, 246, .96); box-shadow: 0 8px 24px -14px rgba(60, 45, 25, .35); font-size: 13.5px; font-weight: 500; white-space: nowrap; transition: transform .4s var(--spring); }
.hb-loans i { display: grid; place-items: center; min-width: 24px; height: 24px; border-radius: 99px; background: var(--ink); color: var(--paper); font-style: normal; font-size: 12px; }
.hb-loans:hover { transform: scale(1.04); }
.hb-drop { position: absolute; right: 0; top: 46px; width: 260px; padding: 12px; }
.hb-drop h4 { margin: 2px 4px 10px; font-size: 12px; font-weight: 500; color: var(--mute); }
.hb-drop div { display: flex; flex-wrap: wrap; gap: 10px; padding: 0 4px 4px; }
.hb-drop div button { padding: 0; border: 0; background: none; transition: transform .3s var(--spring); }
.hb-drop div button:hover { transform: translateY(-3px) rotate(-3deg); }
.hb-drop .hb-note { padding: 0 4px 4px; }
.hb-layout button { min-width: 64px; }
.hb-layout { position: absolute; left: calc(50% + 87px); top: 91px; z-index: 40; }

.hb-panel { position: absolute; left: 57%; top: 50%; z-index: 50; width: min(36vw, max(440px, 24vw)); transform: translateY(-50%); visibility: hidden; pointer-events: none; }
.hb-panel > * { opacity: 0; transform: translateY(16px); transition: opacity .5s var(--out), transform .7s var(--out); transition-delay: calc(var(--i) * 60ms); }
.is-open .hb-panel { visibility: visible; pointer-events: auto; }
.is-open .hb-panel > * { opacity: 1; transform: none; }
.hb-panel .kicker { font-size: 13px; color: #4a4740; }
.hb-panel h2 { margin: 12px 0 10px; font-family: var(--head); font-weight: 600; font-size: clamp(34px, 4vw, 84px); line-height: 1; letter-spacing: -.04em; text-wrap: balance; }
html[lang="zh-CN"] .hb-panel h2 { line-height: 1.16; letter-spacing: 0; }
.hb-panel .facts { display: flex; gap: 28px; margin: 22px 0; padding: 14px 0; border: solid rgba(20, 20, 20, .16); border-width: 1px 0; font-size: 13px; color: #4a4740; }
.hb-panel .facts b { display: block; font-size: 15px; font-weight: 500; color: var(--ink); }
.hb-panel .about { margin: 0; max-width: 40ch; font-size: 15px; line-height: 1.65; color: #3d3a34; text-wrap: pretty; }
.hb-panel .acts { display: flex; gap: 10px; margin-top: 26px; }
.hb-act { height: 44px; padding: 0 20px; border: 1px solid rgba(20, 20, 20, .3); border-radius: 99px; background: none; font-size: 14px; font-weight: 500; white-space: nowrap; transition: transform .35s var(--spring), background .3s; }
.hb-act:hover { transform: scale(1.04); }
.hb-act.dark { background: var(--ink); border-color: var(--ink); color: var(--paper); }
.hb-round { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; background: var(--chip); box-shadow: 0 8px 22px -12px rgba(60, 45, 25, .4); transition: transform .35s var(--spring); }
.hb-round:hover { transform: scale(1.1); }
.hb-close { position: absolute; left: 24px; top: 24px; z-index: 60; background: var(--ink); color: var(--paper); visibility: hidden; transform: scale(0) rotate(-90deg); transition: transform .5s var(--spring), visibility .5s; }
.hb-turn { position: absolute; left: 50%; bottom: 26px; z-index: 60; display: flex; gap: 8px; visibility: hidden; transform: translate(-50%, 90px); transition: transform .6s var(--out), visibility .6s; }
.is-open .hb-close { visibility: visible; transform: none; } .is-open .hb-close:hover { transform: scale(1.1); }
.is-open .hb-turn { visibility: visible; transform: translate(-50%, 0); }
.hb-tip { position: absolute; left: 0; top: 0; z-index: 70; padding: 7px 12px; border-radius: 99px; background: var(--ink); color: var(--paper); font-size: 12.5px; font-weight: 500; white-space: nowrap; pointer-events: none; opacity: 0; transition: opacity .25s; }
.hb-tip.on { opacity: 1; }
.hb-toast { position: absolute; left: 50%; bottom: 30px; z-index: 80; padding: 11px 18px; border-radius: 99px; background: var(--ink); color: var(--paper); font-size: 13.5px; white-space: nowrap; opacity: 0; visibility: hidden; transform: translate(-50%, 30px); transition: all .5s var(--out); pointer-events: none; }
.hb-toast.on { opacity: 1; visibility: visible; transform: translate(-50%, 0); }
.is-open .hb-toast.on { transform: translate(-50%, -58px); }

.hb-in { animation: hb-fade .9s var(--out) var(--at, 0s) both; }
@keyframes hb-rise { from { transform: translateY(110%); } to { transform: none; } }
@keyframes hb-fade { from { opacity: 0; } to { opacity: 1; } }

@media (max-width: 759px) {
  .hb-meta, .hb-hint, .hb-field kbd, .hb-tip { display: none; }
  .hb-bar { top: 18px; } .hb-logo { font-size: 21px; } .hb-search { width: 80vw; margin-top: 16px; transform: none; }
  .hb-tools { left: 14px; right: 14px; top: 16px; justify-content: space-between; }
  .hb-loans { padding-left: 12px; } .hb-seg button { padding: 0 9px; }
  .hb-toast, .is-open .hb-toast.on { top: 118px; bottom: auto; } .is-open .hb-toast.on { top: 84px; transform: translate(-50%, 0); }
  .hb-hero h1 { font-size: 10.2vw; }
  .hb-sub { margin: 14px auto 18px; font-size: 14px; max-width: 32ch; }
  .hb-chips { gap: 6px; } .hb-chip { height: 30px; padding: 0 10px; font-size: 12.5px; gap: 5px; }
  .hb-panel { left: 6vw; right: 6vw; top: auto; bottom: 92px; width: auto; transform: none; }
  .hb-panel h2 { margin: 6px 0; font-size: 9vw; }
  .hb-panel .facts { margin: 12px 0; padding: 10px 0; } .hb-panel .about { font-size: 14px; line-height: 1.55; } .hb-panel .acts { margin-top: 16px; }
  .hb-close { left: calc(50% - 22px); top: auto; bottom: 26px; } .hb-turn { gap: 60px; }
  .hb-layout { left: 50%; top: auto; bottom: 16px; transform: translateX(-50%); }
}
@media (prefers-reduced-motion: reduce) {
  .hb *, .hb *::before { animation: none !important; transition: none !important; }
}
*/

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import { ArrowLeft, ArrowRight, Search, X } from "lucide-react";

type Lang = "en" | "zh";
type Vars = CSSProperties & Record<`--${string}`, string | number>;

const ZH: Record<string, string> = {
  "Learn One Odd": "花一小时，",
  "Thing": "学会",
  "in an Hour.": "一件小事。",
  "A lending library of pocket lessons you finish in sixty minutes.": "一座口袋课本图书馆，每本六十分钟读完。",
  "See All Twelve": "看全部十二本",
  "Search the library": "搜索课本",
  "Search lessons, authors or subjects": "搜索课本、作者或科目",
  "lessons": "本课本",
  "subjects": "个科目",
  "Borrowed": "已借",
  "Borrowed lessons": "借走的课本",
  "Nothing here yet. Open a lesson and borrow it.": "这里还是空的，打开一本借走吧。",
  "Nature": "自然",
  "Numbers": "数字",
  "Sound": "声音",
  "Making": "手工",
  "by": "作者",
  "minutes": "分钟",
  "pages": "页",
  "level": "难度",
  "Easy": "入门",
  "Medium": "进阶",
  "Open the lesson": "翻开课本",
  "Close the cover": "合上封面",
  "Borrow it": "借走",
  "Borrowed ✓": "已借走 ✓",
  "No. {n}": "第 {n} 本",
  "Toss": "抛出",
  "a booklet": "一本小册子",
  "Wheel": "滚动",
  "round the ring": "绕一圈",
  "Press": "点按",
  "for page one": "翻到第一页",
  "Ring": "环形",
  "Table": "平铺",
  "Close": "关闭",
  "Previous lesson": "上一本",
  "Next lesson": "下一本",
  "Shuffle the lessons": "打乱课本",
  "Language": "语言",
  "Layout": "排列方式",
  "Every subject is back": "所有科目都回来了",
  "Back in its place.": "已经归位。",
  "Shuffled": "已打乱",
  "Borrowed for two weeks": "可借两周",
  "Returned": "已归还",
  "No lesson matches. Try “water”, “paper” or “count”.": "没有找到。试试“水”“纸”或“数”。",
  "Reading the Tide": "读懂潮汐",
  "Two tides a day, never at the same time twice. Learn why, then predict the next one.": "每天两次潮水，时间却从不重复。弄懂原因，再坐在窗边推算明天的潮时。",
  "The moon pulls the sea into a long, low hill. You are standing on a planet that turns beneath it.": "月亮把海水拉成一道长长的水丘，你脚下的地球正从下面转过。",
  "Moon and water": "月亮与海水",
  "Read a tide table": "看懂潮汐表",
  "Predict tomorrow": "推算明天的潮水",
  "Why Bells Ring On": "钟声为何不停",
  "A struck bell sings five notes at once. Find them with a glass, a spoon and your own ear.": "敲一下钟，会同时响起五个音。用杯子、勺子和耳朵，把它们一个个找出来。",
  "Tap the rim and listen past the first note. The low hum under it is the last to leave.": "轻敲杯沿，别只听第一个音。藏在底下的低鸣，总是最后才散。",
  "Strike a glass": "敲响一只杯子",
  "Find five notes": "找出五个音",
  "Tune with water": "用水来调音",
  "Counting in Twos": "用二来数数",
  "Ten fingers reach one thousand and twenty-three. The trick is letting each one count double.": "十根手指能数到一千零二十三。诀窍是让每根手指都比前一根多数一倍。",
  "Raise one finger for one. The next finger is worth two, and the next is worth four.": "竖起一根手指代表一，下一根代表二，再下一根代表四。",
  "Fingers as switches": "把手指当开关",
  "Add without carrying": "不进位的加法",
  "Read the cover": "读出封面上的数",
  "How Bridges Hold": "桥为什么不塌",
  "Triangles do the work. Build a span from spaghetti that carries a bag of sugar.": "真正出力的是三角形。用意大利面搭一座桥，让它托起一袋白糖。",
  "Push on a square and it leans. Push on a triangle and it pushes back.": "推一下正方形，它就歪了。推一下三角形，它会顶回来。",
  "Push and pull": "推力与拉力",
  "Glue the triangles": "粘好三角形",
  "Load it slowly": "慢慢加重量",
  "Moss, Up Close": "凑近看苔藓",
  "A forest one centimetre tall. Take a hand lens to the nearest wall and meet its residents.": "一片只有一厘米高的森林。带上放大镜，去最近的墙根认识里面的居民。",
  "Moss has no roots. It drinks through every leaf, which is why one drop wakes it up.": "苔藓没有根，每片叶子都在喝水，所以一滴水就能唤醒它。",
  "Choose a wall": "挑一面墙",
  "Wake it with water": "滴水唤醒它",
  "Draw what you see": "画下你看到的",
  "The Prime Spiral": "质数螺旋",
  "Write the numbers in a square spiral, circle the primes, and diagonal lines appear. Nobody fully knows why.": "把数字写成方形螺旋，圈出质数，斜线就会浮现。至今没人能完全说清原因。",
  "Start with one in the middle of the page and walk outward, turning left at every corner.": "从纸中央的一开始往外走，每到拐角就向左转。",
  "Draw the spiral": "画出螺旋",
  "Circle the primes": "圈出质数",
  "Follow the diagonals": "顺着斜线走",
  "Hum": "嗡鸣",
  "Two notes that almost agree will beat like a slow heart. Hum along and feel it happen.": "两个几乎相同的音，会像心跳一样缓缓起伏。跟着哼，亲自感受。",
  "Hum one long note against the fridge. Slide a little lower and wait for the throb.": "对着冰箱哼一个长音，再稍微低一点，等那阵起伏出现。",
  "Find a drone": "找到持续的低音",
  "Slide off the note": "滑开一点点",
  "Count the beats": "数出拍频",
  "Knots That Stay": "不松的绳结",
  "Three knots cover nearly everything: one that holds, one that slides, one that lets go.": "三种绳结够用一辈子：牢的、滑的、一拉就开的。",
  "Friction does the holding. A good knot only decides where the rope squeezes itself.": "真正拉住绳子的是摩擦力，好绳结只决定绳子在哪里勒紧自己。",
  "Tie the figure eight": "打一个八字结",
  "Slide the hitch": "滑动的套结",
  "Undo it in one pull": "一拉就解开",
  "A Slow Clock": "慢下来的钟",
  "Make a sundial from a pencil and a plate, then learn why it disagrees with your phone.": "用铅笔和盘子做日晷，再看它为何和手机不合。",
  "Noon by the sun and noon by your phone can sit sixteen minutes apart. Both are right.": "太阳的正午和手机的正午最多相差十六分钟，两个都没错。",
  "Set the pencil": "立好铅笔",
  "Mark each hour": "标出每个钟点",
  "Correct for the season": "按季节校正",
  "Rooms That Echo": "会回声的房间",
  "Clap once and a room tells you its size. Learn to hear the walls before you see them.": "拍一下手，房间就会告诉你它有多大。学会在看见墙之前先听见墙。",
  "Stand in a doorway and clap. The late, softer clap is the far wall answering.": "站在门口拍一下手。迟到的那声轻响，是对面的墙在回答。",
  "Clap in three rooms": "在三个房间拍手",
  "Time the answer": "给回声计时",
  "Soften a wall": "让一面墙变安静",
  "Snow, Six Ways": "雪花六个角",
  "Every flake keeps six sides and no two keep the same ones. Cut a fair copy from paper.": "每片雪花都有六个角，却没有两片相同。用纸剪一片像样的出来。",
  "Water molecules hold hands at one angle only. Six of those angles close a ring.": "水分子只肯用一个角度牵手，六个这样的角度正好围成一圈。",
  "Why always six": "为什么总是六",
  "Fold in twelfths": "折成十二份",
  "Cut and open": "剪开再展开",
  "Fold a Crane": "折一只纸鹤",
  "Twenty-two folds, no scissors, one square. The cover is the map: unfold any crane and check.": "二十二道折痕，不用剪刀，只要一张方纸。封面就是地图，拆开任何一只纸鹤都能对上。",
  "Crease every line twice, once each way. Paper remembers, and later it will fold itself.": "每道线正反各折一次。纸有记性，后面它会自己合拢。",
  "Crease the square": "压出折痕",
  "Collapse the base": "收成鹤底",
  "Shape the bird": "整理出鸟形",
};

const LangContext = createContext<Lang>("en");
const useT = () => {
  const lang = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

const SUBJECTS = ["Nature", "Numbers", "Sound", "Making"] as const;
type Subject = (typeof SUBJECTS)[number];
type Lesson = {
  id: keyof typeof ART; title: string; author: string; subject: Subject; pages: number; level: "Easy" | "Medium";
  cover: string; wash: string; ink: string; spine: string; endpaper: string; size: number; note: string; intro: string; parts: [string, string, string];
};

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const at = (cx: number, cy: number, r: number, deg: number) => `${(cx + r * Math.cos((deg * Math.PI) / 180)).toFixed(1)} ${(cy + r * Math.sin((deg * Math.PI) / 180)).toFixed(1)}`;
const Art = ({ children }: { children: ReactNode }) => <svg viewBox="0 0 300 398" aria-hidden="true">{children}</svg>;
const photo = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=600&h=796&fit=crop`;

function isPrime(n: number) {
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return n > 1;
}

// Walks 1, 2, 3 … outward in a square spiral and keeps the primes.
function primeSpiral(size: number) {
  const dots: [x: number, y: number][] = [];
  let x = 0, y = 0, dx = 1, dy = 0, run = 1, walked = 0, turns = 0;
  for (let n = 1; n <= size * size; n++) {
    if (isPrime(n)) dots.push([x, y]);
    x += dx; y += dy;
    if (++walked === run) { walked = 0; [dx, dy] = [dy, -dx]; if (++turns % 2 === 0) run++; }
  }
  return dots;
}

const beat = (row: number) => range(76).map((i) => {
  const x = i * 4, wave = Math.sin(i * 0.62 + row * 0.35) + Math.sin(i * 0.535 + row * 0.35);
  return `${i ? "L" : "M"}${x} ${(158 + row * 17 + wave * (4 + row * 0.55)).toFixed(1)}`;
}).join("");

const ART = {
  tide: <img src={photo(30902862)} alt="" />,
  bell: <Art><g fill="none" stroke="#ffd9c2">{range(11).map((i) => <circle key={i} cx={150} cy={398} r={24 + i * 23} strokeWidth={15 - i * 1.25} />)}</g></Art>,
  twos: <Art><g fill="#141414">{range(11).flatMap((n) => range(5).map((bit) => ((n + 6) >> (4 - bit)) & 1
    ? <rect key={`${n}.${bit}`} x={29 + bit * 49.6} y={152 + n * 18.6} width={43.6} height={13.6} />
    : <rect key={`${n}.${bit}`} x={30} y={153} width={41.6} height={11.6} transform={`translate(${bit * 49.6} ${n * 18.6})`} fill="none" stroke="#141414" strokeWidth={1.6} />))}</g></Art>,
  bridge: <img className="print" src={photo(225675)} alt="" style={{ "--lift": 2.1 } as Vars} />,
  moss: <img src={photo(5993858)} alt="" style={{ clipPath: "circle(35% at 50% 65%)" }} />,
  prime: <Art><g fill="#141414">{primeSpiral(17).map(([x, y]) => <circle key={`${x}.${y}`} cx={150 + x * 14} cy={270 + y * 14} r={5.8} />)}</g></Art>,
  hum: <Art><g fill="none" stroke="#bff0d4" strokeWidth={2.6}>{range(14).map((i) => <path key={i} d={beat(i)} />)}</g></Art>,
  knot: <img className="print" src={photo(9945960)} alt="" />,
  clock: <Art><g stroke="#f3efe4" strokeLinecap="butt">{range(60).map((i) => <path key={i} d={`M${at(150, 270, i % 5 ? 92 : 74, i * 6)}L${at(150, 270, 108, i * 6)}`} strokeWidth={i % 5 ? 2.4 : 7} />)}</g>
    <path d={`M150 270L${at(150, 270, 88, -38)}`} stroke="#ff5a3c" strokeWidth={7} /><path d={`M150 270L${at(150, 270, 55, 200)}`} stroke="#f3efe4" strokeWidth={7} /><circle cx={150} cy={270} r={10} fill="#ff5a3c" /></Art>,
  echo: <Art><g fill="none" stroke="#141414">{range(9).map((i) => { const k = Math.pow(0.76, i); return <rect key={i} x={186 - 158 * k} y={272 - 120 * k} width={244 * k} height={222 * k} strokeWidth={9 * k + 0.6} />; })}</g></Art>,
  snow: <Art><g fill="none" stroke="#e6efff" strokeLinecap="round">{range(6).map((i) => <g key={i} transform={`translate(150 272) rotate(${i * 60}) scale(.84)`} strokeWidth={7}>
    <path d="M0 0V-124M0 -34L22 -56M0 -34L-22 -56M0 -62L29 -91M0 -62L-29 -91M0 -92L17 -109M0 -92L-17 -109" /><path d="M-13 -22.5L0 -30L13 -22.5" /></g>)}</g></Art>,
  crane: <Art><g transform="translate(39 152) scale(.917)" fill="none" stroke="#c23617" strokeWidth={2.4}><rect width={242} height={242} fill="#fff4f1" /><path d="M0 0L242 242M242 0L0 242M121 0V242M0 121H242" />
    <path d="M0 0L121 50L242 0L192 121L242 242L121 192L0 242L50 121Z" fill="#e8432c" fillOpacity={0.9} /><path d="M121 50L192 121L121 192L50 121Z" fill="#ffb199" /><path d="M121 50V192M50 121H192" /></g></Art>,
};

const LESSONS: Lesson[] = [
  { id: "tide", title: "Reading the Tide", author: "Mara Lindqvist", subject: "Nature", pages: 32, level: "Easy", cover: "#0b2a7c", wash: "#0b2a7c", ink: "#ffffff", spine: "#071d58", endpaper: "#f26b3a", size: 1.75, note: "Two tides a day, never at the same time twice. Learn why, then predict the next one.", intro: "The moon pulls the sea into a long, low hill. You are standing on a planet that turns beneath it.", parts: ["Moon and water", "Read a tide table", "Predict tomorrow"] },
  { id: "bell", title: "Why Bells Ring On", author: "Tobias Renn", subject: "Sound", pages: 28, level: "Easy", cover: "#e8432c", wash: "#e8432c", ink: "#ffffff", spine: "#b52f1c", endpaper: "#ffd9c2", size: 1.5, note: "A struck bell sings five notes at once. Find them with a glass, a spoon and your own ear.", intro: "Tap the rim and listen past the first note. The low hum under it is the last to leave.", parts: ["Strike a glass", "Find five notes", "Tune with water"] },
  { id: "twos", title: "Counting in Twos", author: "Ines Okoro", subject: "Numbers", pages: 24, level: "Easy", cover: "#f3efe4", wash: "#f3efe4", ink: "#141414", spine: "#cfc9b8", endpaper: "#141414", size: 1.75, note: "Ten fingers reach one thousand and twenty-three. The trick is letting each one count double.", intro: "Raise one finger for one. The next finger is worth two, and the next is worth four.", parts: ["Fingers as switches", "Add without carrying", "Read the cover"] },
  { id: "bridge", title: "How Bridges Hold", author: "Aldo Ferri", subject: "Making", pages: 36, level: "Medium", cover: "#f47a1f", wash: "#f47a1f", ink: "#141414", spine: "#c65b0c", endpaper: "#141414", size: 1.42, note: "Triangles do the work. Build a span from spaghetti that carries a bag of sugar.", intro: "Push on a square and it leans. Push on a triangle and it pushes back.", parts: ["Push and pull", "Glue the triangles", "Load it slowly"] },
  { id: "moss", title: "Moss, Up Close", author: "Wren Hadley", subject: "Nature", pages: 32, level: "Easy", cover: "#dfe6c4", wash: "#dfe6c4", ink: "#141414", spine: "#aebb85", endpaper: "#2f4a24", size: 1.75, note: "A forest one centimetre tall. Take a hand lens to the nearest wall and meet its residents.", intro: "Moss has no roots. It drinks through every leaf, which is why one drop wakes it up.", parts: ["Choose a wall", "Wake it with water", "Draw what you see"] },
  { id: "prime", title: "The Prime Spiral", author: "Jun Castellan", subject: "Numbers", pages: 28, level: "Medium", cover: "#f6d312", wash: "#f6d312", ink: "#141414", spine: "#c9a900", endpaper: "#141414", size: 1.7, note: "Write the numbers in a square spiral, circle the primes, and diagonal lines appear. Nobody fully knows why.", intro: "Start with one in the middle of the page and walk outward, turning left at every corner.", parts: ["Draw the spiral", "Circle the primes", "Follow the diagonals"] },
  { id: "hum", title: "Hum", author: "Selma Achterberg", subject: "Sound", pages: 24, level: "Easy", cover: "#0f6155", wash: "#0f6155", ink: "#d9f7e5", spine: "#0a443b", endpaper: "#bff0d4", size: 3.6, note: "Two notes that almost agree will beat like a slow heart. Hum along and feel it happen.", intro: "Hum one long note against the fridge. Slide a little lower and wait for the throb.", parts: ["Find a drone", "Slide off the note", "Count the beats"] },
  { id: "knot", title: "Knots That Stay", author: "Petra Holm", subject: "Making", pages: 32, level: "Easy", cover: "#b7d2ec", wash: "#b7d2ec", ink: "#141414", spine: "#86aacb", endpaper: "#e8432c", size: 1.75, note: "Three knots cover nearly everything: one that holds, one that slides, one that lets go.", intro: "Friction does the holding. A good knot only decides where the rope squeezes itself.", parts: ["Tie the figure eight", "Slide the hitch", "Undo it in one pull"] },
  { id: "clock", title: "A Slow Clock", author: "Ravi Menon", subject: "Numbers", pages: 36, level: "Medium", cover: "#171717", wash: "#ef5236", ink: "#f3efe4", spine: "#000000", endpaper: "#ef5236", size: 1.9, note: "Make a sundial from a pencil and a plate, then learn why it disagrees with your phone.", intro: "Noon by the sun and noon by your phone can sit sixteen minutes apart. Both are right.", parts: ["Set the pencil", "Mark each hour", "Correct for the season"] },
  { id: "echo", title: "Rooms That Echo", author: "Lotte Abara", subject: "Sound", pages: 28, level: "Medium", cover: "#c8b3f1", wash: "#c8b3f1", ink: "#141414", spine: "#9f86d2", endpaper: "#f6d312", size: 1.7, note: "Clap once and a room tells you its size. Learn to hear the walls before you see them.", intro: "Stand in a doorway and clap. The late, softer clap is the far wall answering.", parts: ["Clap in three rooms", "Time the answer", "Soften a wall"] },
  { id: "snow", title: "Snow, Six Ways", author: "Ida Varga", subject: "Nature", pages: 24, level: "Easy", cover: "#3a2cab", wash: "#3a2cab", ink: "#ffffff", spine: "#281d7d", endpaper: "#cfe3ff", size: 1.75, note: "Every flake keeps six sides and no two keep the same ones. Cut a fair copy from paper.", intro: "Water molecules hold hands at one angle only. Six of those angles close a ring.", parts: ["Why always six", "Fold in twelfths", "Cut and open"] },
  { id: "crane", title: "Fold a Crane", author: "Emi Sorensen", subject: "Making", pages: 28, level: "Medium", cover: "#f7c3cf", wash: "#f7c3cf", ink: "#141414", spine: "#dc8fa1", endpaper: "#e8432c", size: 1.9, note: "Twenty-two folds, no scissors, one square. The cover is the map: unfold any crane and check.", intro: "Crease every line twice, once each way. Paper remembers, and later it will fold itself.", parts: ["Crease the square", "Collapse the base", "Shape the bird"] },
];
const number = (i: number) => String(i + 1).padStart(2, "0");

type Layout = "ring" | "table";
type View = { layout: Layout; open: number | null; turned: boolean; shown: number[] };
type Handlers = { onOpen(index: number): void; onTurn(): void; onClose(): void; onHover(index: number | null): void; onThrow(): void };
type Pose = { x: number; y: number; z: number; rx: number; ry: number; rz: number; s: number; o: number; open: number };
type Body = { el: HTMLElement; shade: HTMLElement; faces: HTMLElement[]; now: Pose; speed: Pose; goal: Pose; tilt: number; depth: number; hover: boolean; density: number };

const TILTS = [-16, 12, -8, 15, -13, 9, -18, 11, -6, 17, -12, 7];
const SPRINGS: [keyof Pose, stiffness: number, damping: number][] = [
  ["x", 120, 17], ["y", 120, 17], ["z", 140, 20], ["rx", 160, 18], ["ry", 160, 18], ["rz", 120, 15], ["s", 170, 21], ["o", 90, 19], ["open", 110, 20],
];
const RATIO = 1.327, EYE = 1900;
const pose = (p: Partial<Pose> = {}): Pose => ({ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1, o: 1, open: 0, ...p });
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const ease = (v: number) => { const k = clamp(v, 0, 1); return k * k * (3 - 2 * k); };

// Each face gets its full transform and the DOM order paints back to front: spine, fore-edge, head, tail, page, cover, inside of the cover.
// preserve-3d is left out on purpose: Chrome drops parts of a cover when it depth-sorts booklets that cross the window edge.
function faces(w: number, h: number, d: number, open: number) {
  const hinge = `translate3d(${-w / 2}px,0,${d / 2}px) rotateY(${open * -158}deg) translateX(${w / 2}px)`;
  return [
    `rotateY(-90deg) translateZ(${w / 2}px)`, `rotateY(90deg) translateZ(${w / 2 - 1}px)`, `rotateX(90deg) translateZ(${h / 2 - 1}px)`, `rotateX(-90deg) translateZ(${h / 2 - 1}px)`,
    `translateZ(${d / 2 - 1.5}px)`, hinge, `${hinge} rotateY(180deg)`,
  ];
}

// Points at equal arc length on |x/rx|^4 + |y/ry|^4 = 1, so the lessons keep one spacing around the corners.
function track(rx: number, ry: number) {
  const steps = 720, points: { x: number; y: number; at: number }[] = [];
  let at = 0;
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    const x = Math.sign(c) * Math.sqrt(Math.abs(c)) * rx, y = Math.sign(s) * Math.sqrt(Math.abs(s)) * ry;
    const last = points[i - 1];
    if (last) at += Math.hypot(x - last.x, y - last.y);
    points.push({ x, y, at });
  }
  return (turn: number) => {
    const goal = (((turn % 1) + 1) % 1) * at;
    let lo = 0, hi = steps;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (points[mid].at < goal) lo = mid; else hi = mid; }
    const a = points[lo], b = points[hi], k = (goal - a.at) / Math.max(1e-6, b.at - a.at);
    return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
  };
}

function mountShelf(root: HTMLElement, on: Handlers) {
  const stage = root.querySelector<HTMLElement>(".hb-stage")!;
  const find = (q: string) => root.querySelector<HTMLElement>(q)!;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const shades = [...stage.querySelectorAll<HTMLElement>(".hb-shade")];
  const bodies: Body[] = [...stage.querySelectorAll<HTMLElement>(".hb-book")].map((el, i) => ({
    el, shade: shades[i], faces: [...el.children] as HTMLElement[],
    now: pose({ x: innerWidth / 2, y: innerHeight * 0.52, s: 0.15, o: 0, rz: TILTS[i] * 3 }), speed: pose({ s: 0, o: 0 }), goal: pose(),
    tilt: TILTS[i], depth: 0.6 + ((i * 7) % 12) / 15, hover: false, density: 1,
  }));
  let view: View = { layout: "ring", open: null, turned: false, shown: bodies.map((_, i) => i) };
  let W = 0, H = 0, bw = 0, bh = 0, phone = false;
  let ring = { cx: 0, cy: 0, ry: 0, at: track(1, 1) }, table = { top: 0, bottom: 0 }, panelTop = 0;
  let turn = -0.056, spin = 0, pointer = { x: -9999, y: -9999, u: 0, v: 0 };
  let held: { body: Body; dx: number; dy: number; fromX: number; fromY: number; x: number; y: number; vx: number; vy: number; at: number; moved: boolean } | null = null;
  let swipe: { x: number; y: number; moved: boolean } | null = null;
  const start = performance.now();

  function measure() {
    W = root.clientWidth; H = root.clientHeight; phone = W < 760;
    const hero = find(".hb-hero"), top = hero.offsetTop - hero.offsetHeight / 2;
    const head = find(".hb-hero h1"), chips = find(".hb-chips"), bar = find(".hb-bar"), layout = find(".hb-layout");
    const barEnd = bar.offsetTop + bar.offsetHeight, footStart = phone ? layout.offsetTop : H - 38;
    const upper = top - barEnd, lower = footStart - (top + hero.offsetHeight);
    bodies.forEach((b) => sharpen(b, 1));
    bw = phone ? Math.min(W * 0.3, 150, (Math.min(upper, lower) * 0.76) / RATIO) : clamp(Math.min(W * 0.128, H * 0.215), 120, 320);
    bh = bw * RATIO;
    root.style.setProperty("--w", `${bw}px`); root.style.setProperty("--h", `${bh}px`); root.style.setProperty("--d", `${bw * 0.085}px`);
    if (phone) {
      const a = barEnd + upper / 2, b = footStart - lower / 2;
      ring = { cx: W / 2, cy: (a + b) / 2, ry: (b - a) / 2, at: track(W * 0.72, (b - a) / 2) };
    } else {
      const a = 72 + bh * 0.57, b = H * 0.965;
      ring = { cx: W / 2, cy: (a + b) / 2, ry: (b - a) / 2, at: track(W * 0.42, (b - a) / 2) };
    }
    panelTop = find(".hb-panel").offsetTop;
    const scale = phone ? 0.72 : 0.5, headTop = barEnd + (phone ? 20 : 24);
    const chipsTop = headTop + head.offsetHeight * scale + (phone ? 12 : 16);
    root.style.setProperty("--h1-s", `${scale}`);
    root.style.setProperty("--h1-y", `${headTop - top - head.offsetTop}px`);
    root.style.setProperty("--chips-y", `${chipsTop - top - chips.offsetTop}px`);
    table = { top: chipsTop + chips.offsetHeight + (phone ? 16 : 30), bottom: footStart - (phone ? 14 : 24) };
  }

  function aim(t: number) {
    const sway = still ? 0 : 1, { shown } = view;
    bodies.forEach((b, i) => {
      const slot = shown.indexOf(i), bob = Math.sin(t * 0.7 + i * 1.7) * 5 * sway, rock = Math.sin(t * 0.45 + i) * 2.2 * sway;
      if (view.open !== null) {
        if (view.open === i) {
          const s = phone ? Math.min(1.35, (H * 0.3) / bh) : Math.min(1.75, (H * 0.6) / bh);
          const x = phone ? W / 2 + (view.turned ? bw * s * 0.47 : 0) : Math.max(bw * s * 1.5 + 30, W * 0.53 - (bw * s) / 2 - 24);
          b.goal = pose({ x: phone && view.turned ? Math.min(x, W - (bw * s) / 2 - 14) : x, y: phone ? (64 + panelTop) / 2 : H * 0.5, z: 0, s, rx: pointer.v * -6, ry: phone ? 0 : -8 + pointer.u * 10, open: view.turned ? 0.98 : 0 });
        } else {
          const a = Math.atan2(b.now.y - ring.cy, b.now.x - ring.cx);
          b.goal = pose({ x: ring.cx + Math.cos(a) * W * 0.8, y: ring.cy + Math.sin(a) * H * 0.9, z: -200, rz: b.tilt * 1.4, s: 0.8, o: 0 });
        }
      } else if (slot < 0) {
        b.goal = pose({ x: b.now.x, y: H + bh * 1.2, rx: 30, rz: b.tilt * 3, s: 0.9, o: 0 });
      } else if (view.layout === "ring") {
        // A phone shows four booklets at most, so a short filter result is laid out in place instead of going round.
        const n = shown.length, alone = slot === n - 1 && n % 2 === 1;
        const p = phone && n <= 4 ? { x: alone ? 0 : W * (slot % 2 ? 0.22 : -0.22), y: slot < 2 && n > 1 ? -ring.ry : ring.ry } : ring.at(turn + slot / n);
        let x = ring.cx + p.x - pointer.u * 38 * b.depth * sway, y = ring.cy + p.y - pointer.v * 26 * b.depth * sway + bob;
        if (!phone && p.y < 0) {
          y -= (1 - ease((Math.abs(p.x) - W * 0.2) / (W * 0.08))) * (y + bh * 0.7);
        }
        const dx = x - pointer.x, dy = y - pointer.y, near = Math.hypot(dx, dy) / (bw * 1.25);
        if (!b.hover && !held && near < 1 && near > 0) { x += (dx / near / bw / 1.25) * (1 - near) * bw * 0.35; y += (dy / near / bw / 1.25) * (1 - near) * bw * 0.35; }
        b.goal = pose({ x, y, z: b.hover ? 70 : 0, rx: pointer.v * -16 - (b.hover ? 6 : 0), ry: pointer.u * 22 + (b.hover ? 8 : 0), rz: b.tilt * (b.hover ? 0.45 : 1) + rock, s: b.hover ? 1.07 : 1, open: b.hover ? 0.06 : 0 });
      } else {
        const n = shown.length, cols = phone ? 3 : Math.min(6, n), rows = Math.ceil(n / cols), full = phone ? 4 : 2;
        const gapX = phone ? 14 : 30, gapY = phone ? 14 : 26;
        const s = Math.min(1.15, ((table.bottom - table.top + gapY) / full - gapY) / bh, ((W - 28 + gapX) / (phone ? 3 : 6) - gapX) / bw);
        const row = Math.floor(slot / cols), wide = row === rows - 1 ? n - row * cols : cols;
        b.goal = pose({
          x: W / 2 + ((slot % cols) - (wide - 1) / 2) * (bw * s + gapX), y: (table.top + table.bottom) / 2 + (row - (rows - 1) / 2) * (bh * s + gapY),
          z: b.hover ? 50 : 0, rx: pointer.v * -12 - (b.hover ? 8 : 0), ry: pointer.u * 16, rz: b.hover ? 0 : b.tilt * 0.1 + rock * 0.2, s: s * (b.hover ? 1.06 : 1), open: b.hover ? 0.08 : 0,
        });
      }
      if (held?.body === b) Object.assign(b.goal, { z: 110, s: 1.1, rz: b.tilt + held.vx * 2.2, ry: held.vx * 3, rx: -held.vy * 3 });
    });
  }

  // The open booklet is laid out at twice the size and scaled down, so its page text stays sharp.
  function sharpen(b: Body, density: number) {
    if (b.density === density) return;
    b.density = density;
    for (const [name, size] of [["--w", bw], ["--h", bh], ["--d", bw * 0.085]] as const) b.el.style.setProperty(name, `${size * density}px`);
  }

  function draw(b: Body, layer: number) {
    const p = b.now, d = b.density, lift = Math.max(0, p.z) / 120, o = clamp(p.o, 0, 1);
    const rx = p.rx - ((p.y - H / 2) / EYE) * 57.3, ry = p.ry + ((p.x - W / 2) / EYE) * 57.3;
    const body = `translate(${p.x - (bw * d) / 2}px,${p.y - (bh * d) / 2}px) perspective(${EYE}px) translateZ(${p.z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${p.rz}deg) scale(${p.s / d})`;
    b.el.style.opacity = `${o}`; b.el.style.zIndex = `${layer}`;
    b.el.style.visibility = b.shade.style.visibility = o < 0.01 ? "hidden" : "visible";
    b.el.classList.toggle("ajar", p.open > 0.002);
    faces(bw * d, bh * d, bw * d * 0.085, Math.max(0, p.open)).forEach((own, i) => (b.faces[i].style.transform = `${body} ${own}`));
    // A side seen almost edge-on is thinner than a pixel and breaks into dashes, so it fades out below 2px.
    const sin = (deg: number) => Math.sin((deg * Math.PI) / 180), cos = Math.cos((p.rz * Math.PI) / 180), thick = bw * 0.085 * p.s;
    const side = Math.abs(sin(ry) * cos - sin(rx) * sin(p.rz)) * thick, end = Math.abs(sin(rx) * cos + sin(ry) * sin(p.rz)) * thick;
    [side, side, end, end].forEach((width, i) => (b.faces[i].style.opacity = `${clamp(width - 1, 0, 1)}`));
    b.shade.style.transform = `translate(${p.x - bw / 2 + 10 + lift * 26}px,${p.y - bh / 2 + 22 + lift * 46}px) rotate(${p.rz}deg) scale(${p.s * (0.94 - lift * 0.06)})`;
    b.shade.style.opacity = `${o * Math.max(0, 0.8 - lift * 0.35)}`; b.shade.style.zIndex = `${layer - 1}`;
  }

  let last = start, frame = 0;
  function tick(now: number) {
    const dt = Math.min(0.3, (now - last) / 1000), steps = Math.ceil(dt / 0.008), t = (now - start) / 1000;
    last = now;
    if (view.layout === "ring" && view.open === null && !swipe && !still) turn += dt * 0.0056;
    turn += spin; spin *= Math.pow(0.93, dt * 60);
    aim(t);
    bodies.forEach((b, i) => {
      if (still) Object.assign(b.now, b.goal);
      else if (t > 0.1 + i * 0.045) for (let k = 0; k < steps; k++) for (const [key, stiffness, damping] of SPRINGS) {
        if (held?.body === b && (key === "x" || key === "y")) continue;
        b.speed[key] += ((b.goal[key] - b.now[key]) * stiffness - b.speed[key] * damping) * (dt / steps);
        b.now[key] += b.speed[key] * (dt / steps);
      }
      if (view.open === i) sharpen(b, 2); else if (b.now.open < 0.01) sharpen(b, 1);
      draw(b, view.open === i ? 90 : b.hover || held?.body === b ? 60 : 4 + Math.round(clamp(b.now.y / H, 0, 1) * 24));
    });
    frame = requestAnimationFrame(tick);
  }

  const indexOf = (target: EventTarget | null) => bodies.findIndex((b) => target instanceof Node && b.el.contains(target));
  function hover(index: number) {
    bodies.forEach((b, i) => (b.hover = i === index && view.open === null));
    on.onHover(index < 0 || view.open !== null ? null : index);
  }
  const down = (e: PointerEvent) => {
    const i = indexOf(e.target);
    if (view.open !== null) { if (i === view.open) on.onTurn(); else on.onClose(); return; }
    if (i < 0) { swipe = { x: e.clientX, y: e.clientY, moved: false }; return; }
    const b = bodies[i];
    held = { body: b, dx: b.now.x - e.clientX, dy: b.now.y - e.clientY, fromX: e.clientX, fromY: e.clientY, x: e.clientX, y: e.clientY, vx: 0, vy: 0, at: performance.now(), moved: false };
  };
  const move = (e: PointerEvent) => {
    pointer = e.pointerType === "touch" ? pointer : { x: e.clientX, y: e.clientY, u: e.clientX / W - 0.5, v: e.clientY / H - 0.5 };
    if (held) {
      const now = performance.now(), ms = Math.max(1, now - held.at);
      held.vx = held.vx * 0.6 + ((e.clientX - held.x) / ms) * 6.4; held.vy = held.vy * 0.6 + ((e.clientY - held.y) / ms) * 6.4;
      held.x = e.clientX; held.y = e.clientY; held.at = now;
      if (Math.hypot(e.clientX - held.fromX, e.clientY - held.fromY) > 6) held.moved = true;
      if (held.moved) { held.body.now.x = e.clientX + held.dx; held.body.now.y = e.clientY + held.dy; held.body.speed.x = held.body.speed.y = 0; }
    } else if (swipe) {
      const d = (Math.abs(e.clientX - swipe.x) > Math.abs(e.clientY - swipe.y) ? (e.clientX - swipe.x) * (e.clientY < H / 2 ? 1 : -1) : (e.clientY - swipe.y) * (e.clientX > W / 2 ? 1 : -1)) * 0.0006;
      swipe = { x: e.clientX, y: e.clientY, moved: true };
      if (view.layout === "ring") { turn += d; spin = d * 0.4; }
    } else if (e.pointerType !== "touch") hover(indexOf(e.target));
  };
  const up = () => {
    if (held) {
      const { body, moved, vx, vy } = held;
      held = null;
      if (!moved) on.onOpen(bodies.indexOf(body));
      else { body.speed.x = vx * 60; body.speed.y = vy * 60; body.speed.rz = vx * 40; on.onThrow(); }
    }
    swipe = null;
  };
  const wheel = (e: WheelEvent) => { if (view.open === null) { e.preventDefault(); spin += (e.deltaY + e.deltaX) * 0.0000143; } };

  measure();
  const sizes = new ResizeObserver(measure);
  sizes.observe(root); sizes.observe(find(".hb-hero"));
  stage.addEventListener("pointerdown", down); addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up);
  stage.addEventListener("wheel", wheel, { passive: false });
  frame = requestAnimationFrame(tick);

  return {
    show(next: View) {
      if (next.layout !== view.layout && !still) bodies.forEach((b) => { b.speed.rz += b.tilt * 3; b.speed.z += 300; });
      view = next;
      if (view.open !== null) bodies.forEach((b) => (b.hover = false));
    },
    shuffle() { bodies.forEach((b, i) => { b.tilt = TILTS[(i + 5) % 12] * (i % 2 ? -1 : 1); b.speed.x += b.tilt * 55; b.speed.y -= b.tilt * 40; b.speed.rz += b.tilt * 14; }); turn += 0.21; },
    stop() {
      cancelAnimationFrame(frame); sizes.disconnect();
      stage.removeEventListener("pointerdown", down); removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); stage.removeEventListener("wheel", wheel);
    },
  };
}

function Cover({ index, className = "" }: { index: number; className?: string }) {
  const t = useT(), { id, title, cover, ink, size } = LESSONS[index];
  return (
    <span className={`hb-cover ${className}`} style={{ "--bg": cover, "--fg": ink } as Vars}>
      {ART[id]}
      <strong style={{ "--ts": `${size}em` } as Vars}><span>{t(title)}</span></strong>
    </span>
  );
}

function Booklet({ index, onOpen, idle }: { index: number; onOpen(i: number): void; idle: boolean }) {
  const t = useT(), { title, author, subject, spine, endpaper, intro, parts } = LESSONS[index];
  const open = (e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(index); } };
  return (
    <>
      <div className="hb-shade" />
      <div className="hb-book" role="button" tabIndex={idle ? 0 : -1} aria-label={t(title)} onKeyDown={open} style={{ "--sp": spine, "--end": endpaper } as Vars}>
        <div className="hb-face hb-spine" /><div className="hb-face hb-edge" /><div className="hb-face hb-head" /><div className="hb-face hb-tail" />
        <div className="hb-face hb-page">
          <small>{t(subject)}</small>
          <b>{t(title)}</b>
          <p>{t(intro)}</p>
          <ol>{parts.map((part, i) => <li key={part}><span>0:{i * 2}0</span>{t(part)}</li>)}</ol>
        </div>
        <Cover index={index} />
        <div className="hb-inside"><div className="hb-plate"><b>Hourbook</b>{t("No. {n}").replace("{n}", number(index))}<br />{author}</div></div>
      </div>
    </>
  );
}

function LangSwitch({ lang, setLang }: { lang: Lang; setLang(l: Lang): void }) {
  const t = useT();
  return (
    <div className="hb-seg" role="group" aria-label={t("Language")}>
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

function Shelf({ lang, setLang }: { lang: Lang; setLang(l: Lang): void }) {
  const t = useT();
  const root = useRef<HTMLDivElement>(null), shelf = useRef<ReturnType<typeof mountShelf> | null>(null), field = useRef<HTMLInputElement>(null), closer = useRef<HTMLButtonElement>(null), tip = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<Layout>("ring");
  const [open, setOpen] = useState<number | null>(null);
  const [turned, setTurned] = useState(false);
  const [order, setOrder] = useState(range(LESSONS.length));
  const [subject, setSubject] = useState<Subject | null>(null);
  const [query, setQuery] = useState("");
  const [popup, setPopup] = useState<"search" | "loans" | null>(null);
  const [picked, setPicked] = useState(0);
  const [loans, setLoans] = useState<number[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);
  const [toast, setToast] = useState({ text: "", on: false });
  const [flip, setFlip] = useState(0);
  const [shownLesson, setShownLesson] = useState(0);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return order.filter((i) => {
      const { title, author, subject: s, note, intro, parts } = LESSONS[i];
      return (!subject || s === subject) && (!q || [title, author, s, note, intro, ...parts].some((text) => `${text} ${ZH[text] ?? ""}`.toLowerCase().includes(q)));
    });
  }, [order, subject, query]);

  const say = (text: string) => setToast({ text, on: true });
  const openLesson = (i: number) => { setOpen(i); setShownLesson(i); setTurned(false); setPopup(null); setHovered(null); };
  const close = () => { setOpen(null); setTurned(false); setQuery(""); };
  const step = (by: number) => { if (open !== null && shown.length) openLesson(shown[(shown.indexOf(open) + by + shown.length) % shown.length]); };
  const borrow = () => {
    if (open === null) return;
    const has = loans.includes(open);
    setLoans(has ? loans.filter((i) => i !== open) : [...loans, open]);
    say(has ? "Returned" : "Borrowed for two weeks");
  };
  const actions = useRef({ openLesson, close, step });
  actions.current = { openLesson, close, step };

  useEffect(() => {
    const api = mountShelf(root.current!, {
      onOpen: (i) => actions.current.openLesson(i), onTurn: () => setTurned((v) => !v), onClose: () => actions.current.close(), onHover: setHovered, onThrow: () => say("Back in its place."),
    });
    shelf.current = api;
    const follow = (e: PointerEvent) => {
      if (tip.current) tip.current.style.transform = `translate(${Math.min(e.clientX + 18, innerWidth - 200)}px, ${e.clientY + 22}px)`;
      if (e.type === "pointerdown" && !(e.target instanceof Element && e.target.closest(".hb-search, .hb-tools"))) setPopup(null);
    };
    const keys = (e: globalThis.KeyboardEvent) => {
      const typing = document.activeElement === field.current;
      if (e.key === "/" && !typing) { e.preventDefault(); field.current?.focus(); }
      if (e.key === "Escape") { setPopup(null); actions.current.close(); }
      if (!typing && e.key === "ArrowRight") actions.current.step(1);
      if (!typing && e.key === "ArrowLeft") actions.current.step(-1);
    };
    addEventListener("pointermove", follow); addEventListener("pointerdown", follow); addEventListener("keydown", keys);
    const timer = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : setInterval(() => setFlip((n) => n + 1), 2600);
    return () => { api.stop(); removeEventListener("pointermove", follow); removeEventListener("pointerdown", follow); removeEventListener("keydown", keys); clearInterval(timer); };
  }, []);

  useEffect(() => { shelf.current?.show({ layout, open, turned, shown }); }, [layout, open, turned, shown]);
  useEffect(() => {
    if (open === null) return;
    closer.current?.focus({ preventScroll: true });
    const timer = setTimeout(() => setTurned(true), 650);
    return () => clearTimeout(timer);
  }, [open]);
  useEffect(() => {
    if (!toast.on) return;
    const timer = setTimeout(() => setToast((v) => ({ ...v, on: false })), 1900);
    return () => clearTimeout(timer);
  }, [toast]);

  const lesson = LESSONS[shownLesson], results = shown.slice(0, 6);
  const tint = open === null ? undefined : `color-mix(in srgb, ${lesson.wash} 16%, #f4f1ea)`;
  const front = flip % 2 ? flip : flip + 1, back = flip % 2 ? flip + 1 : flip;
  const typed = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setPicked((picked + 1) % Math.max(1, results.length)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setPicked((picked - 1 + results.length) % Math.max(1, results.length)); }
    if (e.key === "Enter" && results[picked] !== undefined) { field.current?.blur(); openLesson(results[picked]); }
    if (e.key === "Escape") { setQuery(""); field.current?.blur(); }
  };

  return (
    <div ref={root} className={`hb ${layout === "table" ? "is-table" : ""} ${open !== null ? "is-open" : ""}`} style={{ backgroundColor: tint }}>
      <div className="hb-stage">{LESSONS.map((l, i) => <Booklet key={l.id} index={i} onOpen={openLesson} idle={open === null && shown.includes(i)} />)}</div>

      <div className="hb-bar hb-in" style={{ "--at": ".1s" } as Vars}>
        <div className="hb-logo">Hour<br />book</div>
        <div className="hb-search">
          <label className="hb-field">
            <Search size={16} strokeWidth={2} aria-hidden="true" />
            <input ref={field} value={query} placeholder={t("Search the library")} aria-label={t("Search lessons, authors or subjects")} autoComplete="off" spellCheck={false}
              onFocus={() => setPopup("search")} onChange={(e) => { setQuery(e.target.value); setPicked(0); setPopup("search"); }} onKeyDown={typed} />
            <kbd>/</kbd>
          </label>
          <div className={`hb-pop hb-results ${popup === "search" ? "on" : ""}`}>
            {results.map((i, k) => (
              <button key={i} type="button" className={`hb-result ${k === picked ? "sel" : ""}`} onClick={() => openLesson(i)}>
                <span className="hb-thumb" style={{ "--w": "28px" } as Vars}><Cover index={i} className="h-full" /></span>
                <span><b>{t(LESSONS[i].title)}</b>{LESSONS[i].author} · {t(LESSONS[i].subject)}</span>
              </button>
            ))}
            {!results.length && <p className="hb-note">{t("No lesson matches. Try “water”, “paper” or “count”.")}</p>}
          </div>
        </div>
      </div>

      <p className="hb-meta hb-in m-0" style={{ "--at": ".3s" } as Vars}><span><b>{LESSONS.length}</b> {t("lessons")}</span><span><b>{SUBJECTS.length}</b> {t("subjects")}</span></p>

      <div className="hb-tools hb-in" style={{ "--at": ".3s" } as Vars}>
        <LangSwitch lang={lang} setLang={setLang} />
        <div className="relative">
          <button type="button" className="hb-loans" aria-expanded={popup === "loans"} onClick={() => setPopup(popup === "loans" ? null : "loans")}>{t("Borrowed")}<i>{loans.length}</i></button>
          <div className={`hb-pop hb-drop ${popup === "loans" ? "on" : ""}`}>
            <h4>{t("Borrowed lessons")}</h4>
            {loans.length
              ? <div>{loans.map((i) => <button key={i} type="button" aria-label={t(LESSONS[i].title)} onClick={() => openLesson(i)}><span className="hb-thumb block" style={{ "--w": "50px" } as Vars}><Cover index={i} className="h-full" /></span></button>)}</div>
              : <p className="hb-note">{t("Nothing here yet. Open a lesson and borrow it.")}</p>}
          </div>
        </div>
      </div>

      <main className="hb-hero">
        <h1>
          <span className="line"><span>{t("Learn One Odd")}</span></span>
          <span className="line"><span>{t("Thing")}
            <button type="button" className="hb-mini" aria-label={t("Shuffle the lessons")} onClick={() => { setOrder(order.map((_, i) => order[(i * 5 + 3) % order.length])); shelf.current?.shuffle(); say("Shuffled"); }}>
              <span aria-hidden="true" style={{ transform: `rotate(-6deg) rotateY(${flip * 180}deg)` }}><Cover index={(back * 7) % 12} /><Cover index={(front * 7) % 12} /></span>
            </button>
            {t("in an Hour.")}</span></span>
        </h1>
        <p className="hb-sub hb-in" style={{ "--at": ".45s" } as Vars}>{t("A lending library of pocket lessons you finish in sixty minutes.")}</p>
        <button type="button" className="hb-cta hb-in" style={{ "--at": ".55s" } as Vars} onClick={() => setLayout("table")}>{t("See All Twelve")}<ArrowRight size={16} strokeWidth={2} aria-hidden="true" /></button>
        <div className="hb-chips hb-in" style={{ "--at": ".65s" } as Vars}>
          {SUBJECTS.map((s) => <button key={s} type="button" className="hb-chip" aria-pressed={subject === s} onClick={() => { setSubject(subject === s ? null : s); if (subject === s) say("Every subject is back"); }}>{t(s)}<i>{LESSONS.filter((l) => l.subject === s).length}</i></button>)}
        </div>
        <p className="hb-hint hb-in m-0" style={{ "--at": "1s" } as Vars}>{[["Toss", "a booklet"], ["Wheel", "round the ring"], ["Press", "for page one"]].map(([a, b]) => <span key={a}><b>{t(a)}</b> {t(b)}</span>)}</p>
      </main>

      <section className="hb-panel" aria-label={t(lesson.title)}>
        <div className="kicker" style={{ "--i": 0 } as Vars}>{t(lesson.subject)} · {t("No. {n}").replace("{n}", number(shownLesson))}</div>
        <h2 style={{ "--i": 1 } as Vars}>{t(lesson.title)}</h2>
        <div className="kicker" style={{ "--i": 2 } as Vars}>{t("by")} {lesson.author}</div>
        <div className="facts" style={{ "--i": 3 } as Vars}><div><b>60</b>{t("minutes")}</div><div><b>{lesson.pages}</b>{t("pages")}</div><div><b>{t(lesson.level)}</b>{t("level")}</div></div>
        <p className="about" style={{ "--i": 4 } as Vars}>{t(lesson.note)}</p>
        <div className="acts" style={{ "--i": 5 } as Vars}>
          <button type="button" className="hb-act dark" onClick={() => setTurned(!turned)}>{t(turned ? "Close the cover" : "Open the lesson")}</button>
          <button type="button" className="hb-act" onClick={borrow}>{t(loans.includes(shownLesson) ? "Borrowed ✓" : "Borrow it")}</button>
        </div>
      </section>
      <button ref={closer} type="button" className="hb-round hb-close" aria-label={t("Close")} onClick={close}><X size={18} strokeWidth={2} /></button>
      <div className="hb-turn">
        <button type="button" className="hb-round" aria-label={t("Previous lesson")} onClick={() => step(-1)}><ArrowLeft size={18} strokeWidth={2} /></button>
        <button type="button" className="hb-round" aria-label={t("Next lesson")} onClick={() => step(1)}><ArrowRight size={18} strokeWidth={2} /></button>
      </div>

      <div className="hb-seg hb-layout hb-in" role="group" aria-label={t("Layout")} style={{ "--at": "1s" } as Vars}>
        <button type="button" aria-pressed={layout === "ring"} onClick={() => setLayout("ring")}>{t("Ring")}</button>
        <button type="button" aria-pressed={layout === "table"} onClick={() => setLayout("table")}>{t("Table")}</button>
      </div>
      <div ref={tip} className={`hb-tip ${hovered !== null ? "on" : ""}`} aria-hidden="true">{hovered !== null && t(LESSONS[hovered].title)}</div>
      <div className={`hb-toast ${toast.on ? "on" : ""}`} role="status">{t(toast.text)}</div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => { try { if (localStorage.getItem("lang") === "zh") setLang("zh"); } catch { /* storage is blocked in sandboxed frames */ } }, []);
  useEffect(() => { document.documentElement.lang = lang === "zh" ? "zh-CN" : "en"; }, [lang]);
  const choose = (next: Lang) => { setLang(next); try { localStorage.setItem("lang", next); } catch { /* storage is blocked in sandboxed frames */ } };
  return <LangContext.Provider value={lang}><Shelf lang={lang} setLang={choose} /></LangContext.Provider>;
}
