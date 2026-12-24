// Hushmill: a text-to-speech studio screen. Needs React 18+ and lucide-react. The stylesheet and fonts are included.
// Change words in CONTENT (English and Chinese sit side by side) and voices in VOICES.
// Generation and sound are simulated. Replace the "generate" timers and hum() with your speech service.

import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useMemo, useReducer, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Bookmark, ChevronDown, FilePlus2, Pause, Play, Plus, Search, Square, Volume2, VolumeX, X } from "lucide-react";

const CONTENT = {
  brand: "Hushmill",
  pageTitle: { en: "{brand} · Voice studio", zh: "{brand} · 配音工作室" },
  defaultLang: "en",
  header: {
    heading: { en: "Voice studio", zh: "配音工作室" },
    fresh: { en: "New script", zh: "新建脚本" },
    soundOn: { en: "Sound on", zh: "声音已开" },
    soundOff: { en: "Sound off", zh: "声音已关" },
    language: { en: "Language", zh: "语言" },
  },
  tabs: {
    label: { en: "Panels", zh: "面板" },
    script: { en: "Script", zh: "脚本" },
    settings: { en: "Settings", zh: "设置" },
    history: { en: "History", zh: "历史" },
  },
  script: {
    titleLabel: { en: "Script title", zh: "脚本标题" },
    title: { en: "Night ferry, scene two", zh: "夜渡 · 第二场" },
    untitled: { en: "Untitled script", zh: "未命名脚本" },
    line: { en: "Line {n}", zh: "第 {n} 句" },
    placeholder: { en: "Write what the voice should say", zh: "写下要念的话" },
    add: { en: "Add a line", zh: "加一句" },
    remove: { en: "Remove line {n}", zh: "删除第 {n} 句" },
    swap: { en: "Line {n} is read by {voice}. Switch speaker", zh: "第 {n} 句由{voice}念，点击换人" },
    tooLong: { en: "{n} of 280 characters. Split this line in two.", zh: "{n} 字，上限 280 字，请拆成两句。" },
    lines: [
      { en: "The last ferry leaves at ten past eleven. (beat) You did bring the lantern?", zh: "末班渡船十一点十分开。（停顿）灯笼你带了吧？" },
      { en: "I brought the lantern. (sigh) I forgot the matches.", zh: "灯笼我带了。（叹气）火柴忘在家里了。" },
      { en: "(whisper) Then keep your voice down. The harbour master sleeps above the rope store.", zh: "（低语）那就小点声。港务长就睡在缆绳仓库楼上。" },
      { en: "He has slept through forty winters of foghorns. (laugh) He will sleep through us.", zh: "他听着雾笛睡了四十个冬天。（轻笑）我们可吵不醒他。" },
    ],
  },
  cast: {
    label: { en: "Voices in this script", zh: "本脚本的声音" },
    speaker: { en: "Speaker {n}", zh: "角色 {n}" },
    change: { en: "Change voice", zh: "更换声音" },
    add: { en: "Add speaker", zh: "添加角色" },
    remove: { en: "Remove speaker 2", zh: "移除角色 2" },
    assigned: { en: "{voice} now reads lines {lines}.", zh: "第 {lines} 句改由{voice}念。" },
    undo: { en: "Undo", zh: "撤销" },
  },
  directions: {
    label: { en: "Insert a direction", zh: "插入提示" },
    beat: { en: "beat", zh: "停顿" },
    long: { en: "long pause", zh: "长停顿" },
    whisper: { en: "whisper", zh: "低语" },
    sigh: { en: "sigh", zh: "叹气" },
    laugh: { en: "laugh", zh: "轻笑" },
    slower: { en: "slower", zh: "放慢" },
  },
  settings: {
    presets: { en: "Reading style", zh: "朗读风格" },
    plain: { en: "Plain", zh: "平实" },
    bedtime: { en: "Bedtime", zh: "睡前" },
    newsroom: { en: "Newsroom", zh: "播报" },
    stage: { en: "Stage", zh: "舞台" },
    versions: { en: "Versions per run", zh: "每次生成几版" },
    pace: { en: "Pace", zh: "语速" },
    paceLow: { en: "Slow", zh: "慢" },
    paceHigh: { en: "Fast", zh: "快" },
    steady: { en: "Steadiness", zh: "稳定度" },
    steadyLow: { en: "Loose", zh: "多变" },
    steadyHigh: { en: "Even", zh: "平稳" },
    close: { en: "Microphone", zh: "麦克风" },
    closeLow: { en: "Far", zh: "远" },
    closeHigh: { en: "Close", zh: "近" },
    follow: { en: "Mark words during playback", zh: "播放时标出正在念的词" },
    note: { en: "Playback is a hum made in your browser, not speech. Connect a speech service to hear the words.", zh: "这里播放的是浏览器合成的哼声，不是真人语音。接入语音服务后才能听到念词。" },
  },
  history: {
    emptyTitle: { en: "No takes yet", zh: "还没有成品" },
    emptyText: { en: "Generate the script and each finished version lands here, ready to play and compare.", zh: "生成脚本后，每一版成品都会出现在这里，可以播放和对比。" },
    run: { en: "Run {n}", zh: "第 {n} 次" },
    lines: { en: "Lines: {n}", zh: "共 {n} 句" },
    restore: { en: "Restore script", zh: "恢复脚本" },
    show: { en: "Compare below", zh: "在下方对比" },
    showing: { en: "Shown below", zh: "下方正在显示" },
  },
  deck: {
    label: { en: "Player", zh: "播放器" },
    draft: { en: "Draft shape", zh: "预估波形" },
    about: { en: "About {time}", zh: "约 {time}" },
    version: { en: "Version {n}", zh: "版本 {n}" },
    voicing: { en: "Voicing line {n} of {all}", zh: "正在念第 {n} / {all} 句" },
    play: { en: "Play version {n} of run {run}", zh: "播放第 {run} 次的版本 {n}" },
    pause: { en: "Pause version {n} of run {run}", zh: "暂停第 {run} 次的版本 {n}" },
    seek: { en: "Position in version {n}", zh: "版本 {n} 的播放位置" },
    keep: { en: "Keep", zh: "选用" },
    kept: { en: "Kept", zh: "已选用" },
    keepLabel: { en: "Keep version {n} of run {run}", zh: "选用第 {run} 次的版本 {n}" },
    keptLabel: { en: "Kept version {n} of run {run}", zh: "已选用第 {run} 次的版本 {n}" },
    generateOne: { en: "Generate 1 version", zh: "生成 1 个版本" },
    generate: { en: "Generate {n} versions", zh: "生成 {n} 个版本" },
    again: { en: "Generate again", zh: "再生成一次" },
    stop: { en: "Stop", zh: "停止" },
    facts: { en: "{n} characters, about {time}", zh: "{n} 字，约 {time}" },
    working: { en: "Finished versions land in History.", zh: "完成的版本会进入历史。" },
    edited: { en: "The script has changed since this run.", zh: "脚本在这次生成后改过。" },
    nothing: { en: "Write a line first.", zh: "先写一句话。" },
    long: { en: "Line {n} is too long to generate.", zh: "第 {n} 句太长，无法生成。" },
    stopped: { en: "Stopped. Unfinished versions were dropped.", zh: "已停止，未完成的版本已丢弃。" },
  },
  picker: {
    title: { en: "Choose a voice", zh: "选择声音" },
    forSpeaker: { en: "For speaker {n}", zh: "用于角色 {n}" },
    close: { en: "Close voice list", zh: "关闭声音列表" },
    search: { en: "Search voices", zh: "搜索声音" },
    any: { en: "Any", zh: "不限" },
    pitch: { en: "Pitch", zh: "音高" },
    feel: { en: "Feel", zh: "质感" },
    use: { en: "Use", zh: "使用" },
    useLabel: { en: "Use {voice} for speaker {n}", zh: "角色 {n} 使用{voice}" },
    inUse: { en: "In use", zh: "使用中" },
    hear: { en: "Hear {voice}", zh: "试听{voice}" },
    hush: { en: "Stop {voice}", zh: "停止试听{voice}" },
    none: { en: "No voice matches", zh: "没有符合的声音" },
    noneText: { en: "Try another word or clear the filters.", zh: "换个词，或清除筛选条件。" },
    clear: { en: "Clear filters", zh: "清除筛选" },
    sample: { en: "The kettle is on. (beat) Come and sit down.", zh: "水烧上了。（停顿）过来坐吧。" },
  },
  pitch: { low: { en: "Low", zh: "低" }, middle: { en: "Middle", zh: "中" }, high: { en: "High", zh: "高" } },
  feel: { warm: { en: "Warm", zh: "温暖" }, dry: { en: "Dry", zh: "干爽" }, airy: { en: "Airy", zh: "轻柔" } },
  voices: {
    walnut: { name: { en: "Walnut", zh: "胡桃木" }, about: { en: "Slow and deep, for long chapters", zh: "低沉缓慢，适合长篇" } },
    slate: { name: { en: "Slate", zh: "板岩" }, about: { en: "Flat and level, good with bad news", zh: "平直冷静，适合坏消息" } },
    linen: { name: { en: "Linen", zh: "亚麻" }, about: { en: "Plain and patient, for guides", zh: "朴素耐心，适合讲解" } },
    moss: { name: { en: "Moss", zh: "苔藓" }, about: { en: "Soft edges, half a whisper", zh: "边缘柔软，近似耳语" } },
    copper: { name: { en: "Copper", zh: "红铜" }, about: { en: "Bright, carries across a room", zh: "明亮，隔着房间也听得清" } },
    rain: { name: { en: "Rain", zh: "雨" }, about: { en: "Light and even, for quiet scenes", zh: "轻而均匀，适合安静场景" } },
    salt: { name: { en: "Salt", zh: "海盐" }, about: { en: "Quick and crisp, never sweet", zh: "利落干脆，从不甜腻" } },
    wool: { name: { en: "Wool", zh: "羊毛" }, about: { en: "Round and sleepy, for bedtime", zh: "圆润困倦，适合睡前" } },
  },
};

const CSS = `
@import "https://fonts.googleapis.com/css2?family=Brygada+1918:wght@500;600&family=Instrument+Sans:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600&family=Noto+Serif+SC:wght@500;600&display=swap";
:root {
  --paper: #fbfcfa; --lichen: #e3e8e1; --ink: #10241d; --muted: #50625a; --line: #cbd4cc; --deck: #113a2d; --deck-2: #1c4b3c; --mint: #b4cdc0;
  --one: #ffc24d; --one-soft: #ffe3a8; --two: #b9c6ff; --two-soft: #dbe1ff; --alarm: #a3271c;
  --read: "Brygada 1918", "Noto Serif SC", Georgia, serif; --ui: "Instrument Sans", "Noto Sans SC", system-ui, sans-serif;
  --side: clamp(328px, 25vw, 420px); --ease: cubic-bezier(.2,.8,.2,1);
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: var(--paper); overflow-x: clip; }
body { color: var(--ink); font: 400 15px/1.45 var(--ui); -webkit-font-smoothing: antialiased; }
button, input, textarea { font: inherit; color: inherit; background: none; border: 0; border-radius: 6px; }
button { cursor: pointer; white-space: nowrap; }
button:disabled { cursor: not-allowed; }
svg, img, canvas { display: block; flex: none; }
ol, ul { list-style: none; }
h2 { font: 600 15px/1.3 var(--ui); }
:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
.deck :focus-visible { outline-color: #fff; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.studio { display: grid; grid-template: 68px minmax(0, 1fr) auto / minmax(0, 1fr) var(--side); height: 100vh; height: 100svh; min-height: 600px; background: linear-gradient(to left, var(--lichen) var(--side), var(--paper) 0); }

.top { grid-area: 1 / 1; position: relative; display: flex; align-items: center; justify-content: space-between; padding: 0 16px 0 28px; }
.brand { display: flex; align-items: center; gap: 10px; font: 600 21px/1 var(--ui); letter-spacing: -.02em; }
.tools { display: flex; align-items: center; gap: 6px; }
.tool { display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 12px; font-weight: 500; transition: background-color .15s; }
.tool:hover:not(:disabled) { background: rgba(16,36,29,.08); }
.tool:disabled { opacity: .45; }
.lang { position: absolute; z-index: 2; top: 15px; right: calc(28px - var(--side)); display: flex; padding: 3px; background: rgba(16,36,29,.08); border-radius: 8px; }
.lang button { height: 32px; padding: 0 9px; font-size: 14px; font-weight: 500; }
.lang button[aria-pressed="true"] { background: var(--paper); }
.phone-tabs { display: none; }

.script { grid-area: 2 / 1; display: flex; flex-direction: column; min-height: 0; }
.scroll, .body { -webkit-mask-image: linear-gradient(to top, transparent, #000 22px); mask-image: linear-gradient(to top, transparent, #000 22px); }
.scroll { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin; scrollbar-color: var(--line) transparent; }
.col { width: 100%; max-width: max(900px, 48vw); margin: 0 auto; padding: 0 56px; }
.title { display: block; width: 100%; padding: 14px 0 2px; font: 600 clamp(32px, 4.6vh, 60px)/1.2 var(--read); letter-spacing: -.025em; border-radius: 2px; }
.title::placeholder, .field textarea::placeholder { color: #6d7d75; opacity: 1; }
.cast { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: clamp(10px, 1.8vh, 18px); }
.swatch { object-fit: cover; border-radius: 5px; filter: brightness(1.25); }
.chip { display: flex; align-items: center; border-radius: 9px; background: var(--one-soft); }
.chip.slot1 { background: var(--two-soft); }
.pick { display: flex; align-items: center; gap: 10px; height: 48px; padding: 0 12px 0 6px; border-radius: 9px; text-align: left; }
.pick b, .pick small { display: block; line-height: 1.25; }
.pick b { font-weight: 600; }
.pick small { font-size: 13px; }
.chip.slot0 .pick:hover { background: var(--one); }
.chip.slot1 .pick:hover { background: var(--two); }
.icon { display: grid; place-items: center; width: 36px; height: 36px; flex: none; }
.icon:hover:not(:disabled) { background: rgba(16,36,29,.1); }
.chip .icon { margin-right: 6px; }
.add-speaker { display: flex; align-items: center; gap: 8px; height: 48px; padding: 0 16px 0 12px; border: 1.5px dashed #8fa297; border-radius: 9px; font-weight: 500; transition: background-color .15s; }
.add-speaker:hover { background: var(--two-soft); border-color: transparent; }
.notice { display: flex; gap: 10px; font-size: 14px; }
.notice:empty { position: absolute; }
.link { font-weight: 600; font-size: 14px; text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
.link:hover { text-decoration-thickness: 2px; }

.lines { margin-top: clamp(14px, 2.6vh, 28px); }
.line { display: grid; grid-template-columns: 40px minmax(0, 1fr) 36px; column-gap: 8px; padding: clamp(5px, .9vh, 10px) 0; }
.duo .line { grid-template-columns: 124px minmax(0, 1fr) 36px; column-gap: 18px; }
.line .num { font: 500 20px/1 var(--read); color: var(--muted); padding-top: calc((var(--row) - 20px) / 2); }
.line { --size: clamp(21px, 2.8vh, 36px); --row: calc(var(--size) * 1.5); }
.name { display: flex; align-items: center; gap: 8px; height: 34px; margin-top: calc((var(--row) - 34px) / 2); padding: 0 10px 0 5px; justify-self: start; max-width: 100%; font-weight: 600; font-size: 14px; background: var(--one); transition: background-color .15s; }
.slot1 .name { background: var(--two); }
.name:hover { background: var(--one-soft); }
.slot1 .name:hover { background: var(--two-soft); }
.field { position: relative; min-width: 0; }
.paint, .field textarea { font: 500 var(--size)/1.5 var(--read); letter-spacing: -.005em; white-space: pre-wrap; overflow-wrap: break-word; padding: 0; }
.paint { min-height: var(--row); color: transparent; user-select: none; }
.field textarea { position: absolute; inset: 0; width: 100%; height: 100%; resize: none; overflow: hidden; outline-offset: 6px; border-radius: 2px; }
.field:has(.over) textarea { height: calc(100% - 28px); }
.field textarea:focus { outline: none; }
.line:focus-within .field { box-shadow: 0 0 0 6px var(--paper), 0 0 0 8px var(--ink); border-radius: 1px; }
.paint mark { color: transparent; background: none; border-radius: 3px; }
.paint .dir { background: #dfe6df; box-shadow: 0 0 0 2px #dfe6df; }
.paint .word, .paint .now { background: var(--one); box-shadow: 0 0 0 1px var(--one); }
.slot1 .paint .word, .slot1 .paint .now { background: var(--two); box-shadow: 0 0 0 1px var(--two); }
.over { height: 28px; padding-top: 6px; font-size: 14px; font-weight: 500; color: var(--alarm); }
.drop { opacity: 0; color: var(--muted); transition: opacity .15s; }
.line:hover .drop:not(:disabled), .line:focus-within .drop:not(:disabled) { opacity: 1; }
.add-line { display: flex; align-items: center; gap: 8px; height: 40px; margin: 6px 0 12px 38px; padding: 0 12px 0 10px; font-weight: 500; color: var(--muted); }
.duo + .add-line { margin-left: 132px; }
.add-line:hover { background: var(--lichen); color: var(--ink); }
.directions { padding: 12px 0 16px; background: var(--paper); }
.directions .col { display: flex; align-items: center; gap: 16px; }
.directions span { font-size: 14px; color: var(--muted); white-space: nowrap; }
.directions .col > div { display: flex; flex-wrap: wrap; gap: 6px; }
.directions button { height: 34px; padding: 0 12px; font: 500 16px/1 var(--read); background: #dfe6df; transition: background-color .15s; }
.directions button::before { content: "("; } .directions button::after { content: ")"; }
.directions button:hover { background: var(--one); }

.panel { grid-area: 1 / 2 / 3; display: flex; flex-direction: column; min-height: 0; }
.tabs { display: flex; align-items: center; gap: 16px; height: 68px; flex: none; padding: 0 28px; }
.tabs button, .phone-tabs button { display: flex; align-items: center; justify-content: center; gap: 7px; height: 40px; font-weight: 600; font-size: 16px; color: var(--muted); border-radius: 2px; }
.tabs button[aria-pressed="true"] { color: var(--ink); box-shadow: 0 2px 0 var(--ink); }
.tabs button:hover { color: var(--ink); }
.count { min-width: 22px; padding: 0 6px; border-radius: 6px; background: var(--one); color: var(--ink); font-size: 13px; line-height: 22px; text-align: center; }
.body { flex: 1; min-height: 0; overflow-y: auto; padding: clamp(16px, 2.6vh, 26px) 28px; scrollbar-width: thin; scrollbar-color: #b6c2b8 transparent; }
.settings { display: flex; flex-direction: column; gap: clamp(16px, 2.7vh, 28px); }
.presets { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 10px; }
.presets button { height: 42px; background: var(--paper); font-weight: 500; transition: background-color .15s; }
.presets button:hover { background: #fff; }
.presets button[aria-pressed="true"] { background: var(--ink); color: #fff; }
.sliders { display: grid; gap: clamp(12px, 2.2vh, 22px); }
.row { display: flex; justify-content: space-between; }
.row label { font-weight: 600; }
.row output { font-variant-numeric: tabular-nums; }
.ends { font-size: 13px; color: var(--muted); }
input[type="range"] { appearance: none; display: block; width: 100%; height: 28px; cursor: pointer; }
input[type="range"]::-webkit-slider-runnable-track { height: 6px; border-radius: 3px; background: linear-gradient(to right, var(--ink) var(--v), #b9c5bb var(--v)); }
input[type="range"]::-moz-range-track { height: 6px; border-radius: 3px; background: linear-gradient(to right, var(--ink) var(--v), #b9c5bb var(--v)); }
input[type="range"]::-webkit-slider-thumb { appearance: none; width: 14px; height: 24px; margin-top: -9px; border-radius: 5px; background: var(--ink); border: 2px solid var(--lichen); }
input[type="range"]::-moz-range-thumb { width: 14px; height: 24px; border-radius: 5px; background: var(--ink); border: 2px solid var(--lichen); }
.inline, .switch { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.seg { display: flex; padding: 3px; border-radius: 8px; background: rgba(16,36,29,.09); }
.seg button { min-width: 38px; height: 32px; padding: 0 11px; font-size: 14px; font-weight: 500; }
.seg button[aria-pressed="true"] { background: var(--ink); color: #fff; }
.switch { font-weight: 600; cursor: pointer; }
.switch input { appearance: none; position: relative; width: 44px; height: 26px; flex: none; border-radius: 8px; background: #7e9186; cursor: pointer; transition: background-color .2s; }
.switch input::after { content: ""; position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 5px; background: #fff; transition: transform .2s var(--ease); }
.switch input:checked { background: var(--ink); }
.switch input:checked::after { transform: translateX(18px); }
.note { margin-top: auto; font-size: 14px; color: var(--muted); text-wrap: pretty; }
.empty { display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 8px; }
.empty h2 { margin-top: 12px; font-size: 20px; }
.empty p { color: var(--muted); text-wrap: pretty; }

.history section { padding-bottom: 20px; }
.history section + section { padding-top: 20px; border-top: 1px solid #c3cdc4; }
.run { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 10px; }
.voices-in { display: flex; align-items: center; gap: 6px; font-size: 14px; }
.run-foot { display: flex; flex-wrap: wrap; gap: 4px 16px; margin-top: 10px; font-size: 14px; color: var(--muted); }
.run-foot .link { color: var(--ink); }
.run-foot > :last-child { margin-left: auto; }

.take { display: grid; align-items: center; }
.play { display: grid; place-items: center; width: 44px; height: 44px; flex: none; border-radius: 9px; background: var(--one); color: var(--ink); transition: background-color .15s; }
.play:hover:not(:disabled) { background: #fff; }
.play:disabled { background: var(--deck-2); color: var(--mint); }
.who b { display: block; font-weight: 600; white-space: nowrap; }
.time { font-size: 14px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.wave { position: absolute; inset: 0; width: 100%; height: 100%; }
.seek { position: relative; height: 100%; cursor: pointer; border-radius: 3px; touch-action: none; }
.seek.idle { cursor: default; }
.keep { display: flex; align-items: center; gap: 6px; height: 36px; padding: 0 12px 0 9px; font-weight: 500; font-size: 14px; }
.keep:disabled { visibility: hidden; }

.take.history { grid-template-columns: 40px minmax(0, 1fr) auto; gap: 0 12px; padding: 10px 12px 10px 10px; border-radius: 9px; background: var(--paper); }
.take.history + .take.history { margin-top: 6px; }
.history .play { grid-row: 1 / 3; width: 40px; height: 40px; background: var(--ink); color: #fff; }
.history .play:hover:not(:disabled) { background: var(--deck-2); }
.history .play:disabled { background: #c9d2ca; color: var(--muted); }
.history .who { grid-column: 2 / 4; display: flex; justify-content: space-between; font-size: 14px; }
.history .track { height: 32px; margin-top: 4px; }
.history .keep { height: 28px; margin-top: 6px; padding: 0 8px 0 6px; }
.history .keep[aria-pressed="false"] { color: var(--muted); }
.history .keep[aria-pressed="false"]:hover { background: var(--lichen); color: var(--ink); }
.keep[aria-pressed="true"], .keep[aria-pressed="true"]:hover { background: var(--one); color: var(--ink); }
.keep[aria-pressed="true"] svg { fill: currentColor; }

.deck { color: #fff; }
.studio > .deck { grid-column: 1 / -1; display: grid; grid-template-columns: minmax(0, 1fr) var(--side); align-items: center; height: clamp(168px, 22vh, 220px); background: var(--deck); }
.lanes { display: grid; gap: 8px; height: 100%; padding: 18px 12px 14px 28px; grid-auto-rows: minmax(0, 1fr); }
.take.deck { grid-template-columns: 44px 104px minmax(0, 1fr) auto; column-gap: 14px; min-height: 0; }
.take.deck.draft { grid-template-columns: 104px minmax(0, 1fr); }
.deck .time { color: var(--mint); }
.deck .track { display: flex; flex-direction: column; height: 100%; min-height: 0; }
.deck .seek { flex: 1; min-height: 0; }
.marks { position: relative; height: 20px; flex: none; font-size: 13px; line-height: 20px; color: var(--mint); white-space: nowrap; }
.marks .num, .marks .dir { position: absolute; top: 0; }
.marks .num { color: #fff; font-weight: 600; }
.marks .dir { font-family: var(--read); font-weight: 500; font-size: 14px; }
.n3 .marks { display: none; }
.deck .keep[aria-pressed="false"]:hover { background: var(--deck-2); }
.go { padding: 0 28px; }
.main { word-spacing: .08em; display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; height: 58px; border-radius: 10px; font-weight: 600; font-size: 18px; letter-spacing: -.01em; background: var(--one); color: var(--ink); transition: background-color .15s; }
.main:hover:not(:disabled) { background: #ffd684; }
.main:disabled { background: var(--deck-2); color: var(--mint); }
.main.stop, .main.stop:hover:not(:disabled) { background: #fff; }
.go p { margin-top: 10px; font-size: 14px; color: var(--mint); text-align: center; text-wrap: balance; }

.picker { width: min(1120px, calc(100vw - 64px)); height: min(780px, calc(100vh - 48px)); margin: auto; border: 0; border-radius: 14px; background: var(--lichen); color: var(--ink); overflow: hidden; }
.picker::backdrop { background: rgba(9,28,21,.62); }
.picker[open] { animation: rise .28s var(--ease); }
@keyframes rise { from { opacity: 0; transform: translateY(14px); } }
.inside { display: flex; flex-direction: column; height: 100%; }
.picker header { display: flex; justify-content: space-between; align-items: flex-start; padding: 24px 24px 0 28px; }
.picker h2 { font: 600 32px/1.15 var(--read); letter-spacing: -.025em; }
.picker header p { display: flex; align-items: center; gap: 8px; margin-top: 4px; }
.dot { width: 12px; height: 12px; border-radius: 4px; background: var(--one); }
.dot.slot1 { background: #8d9ff5; }
.filters { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; padding: 18px 28px; }
.search { display: flex; align-items: center; gap: 10px; flex: 1 1 220px; height: 42px; padding: 0 12px; border-radius: 8px; background: var(--paper); }
.search:focus-within { outline: 2px solid var(--ink); outline-offset: 2px; }
.search input { width: 100%; height: 100%; outline: none; }
.search input::placeholder { color: var(--muted); opacity: 1; }
.filter { display: flex; align-items: center; gap: 10px; font-size: 14px; }
.voices { flex: 1; min-height: 0; overflow-y: auto; display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 1fr; gap: 14px; padding: 4px 28px 28px; }
.voices li { display: flex; flex-direction: column; min-height: 268px; border-radius: 10px; overflow: hidden; background: var(--paper); }
.material { position: relative; flex: 1; min-height: 132px; background: #cfd8d0; }
.material img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: saturate(.8); }
.over-wave { position: absolute; inset: 0; border: solid transparent; border-width: 26px 16px 64px; background: rgba(9,28,21,.55); }
.material .play { position: absolute; left: 10px; bottom: 10px; background: var(--paper); }
.material .play:hover { background: var(--one); }
.info { padding: 12px 14px 14px; }
.info h3 { font: 600 21px/1.2 var(--read); letter-spacing: -.01em; }
.info p { margin-top: 2px; font-size: 14px; color: var(--muted); text-wrap: pretty; }
.foot { display: flex; align-items: center; justify-content: space-between; margin-top: 10px; font-size: 14px; }
.use { height: 34px; padding: 0 16px; font-weight: 600; background: var(--ink); color: #fff; transition: background-color .15s; }
.use:hover:not(:disabled) { background: #2a5a48; }
.use:disabled { background: none; color: var(--ink); padding: 0; }
.none { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; padding: 0 28px 60px; text-align: center; }
.none h3 { font: 600 24px/1.2 var(--read); }
.quiet { height: 42px; margin-top: 10px; padding: 0 18px; font-weight: 600; background: var(--paper); }
.quiet:hover { background: #fff; }

html[lang="zh-CN"] :is(.brand, .title, .main, .paint, .field textarea, .picker h2, .info h3) { letter-spacing: 0; }
html[lang="zh-CN"] .title, html[lang="zh-CN"] .picker h2 { line-height: 1.3; }
html[lang="zh-CN"] .line { --size: clamp(20px, 2.5vh, 30px); --row: calc(var(--size) * 1.6); }
html[lang="zh-CN"] :is(.paint, .field textarea) { line-height: 1.6; word-break: keep-all; text-spacing-trim: space-all; }
/* full-width brackets carry blank space inside: trim the block to the ink so both sides match */
html[lang="zh-CN"] .paint .dir { box-shadow: none; clip-path: inset(0 .36em round 3px); }
html[lang="zh-CN"] .directions button::before { content: "（"; } html[lang="zh-CN"] .directions button::after { content: "）"; }
html[lang="zh-CN"] .directions button { padding: 0 2px; }

@media (max-width: 1180px) {
  .tool span { display: none; }
  .tool { width: 40px; padding: 0; justify-content: center; }
  .col { padding: 0 32px; }
  .info p { min-height: 2.9em; }
  .voices { grid-template-columns: repeat(3, 1fr); }
}
@media (min-width: 900px) and (max-width: 1180px) { .directions span { display: none; } }
@media (max-width: 899px) {
  .studio { display: flex; flex-direction: column; min-height: 0; background: var(--paper); }
  .studio.on-panel { background: var(--lichen); }
  .top { height: 60px; flex: none; padding: 0 24px; }
  .lang { position: static; margin-left: 10px; }
  .phone-tabs { display: flex; flex: none; gap: 24px; padding: 0 24px; }
  .phone-tabs button { font-size: 16px; }
  .phone-tabs button[aria-pressed="true"] { color: var(--ink); box-shadow: 0 2px 0 var(--ink); }
  .on-script .panel, .on-panel .script, .tabs { display: none; }
  .script, .panel { flex: 1; }
  .script { overflow-y: auto; }
  .scroll { flex: none; overflow: visible; -webkit-mask-image: none; mask-image: none; }
  .script { -webkit-mask-image: linear-gradient(to top, transparent, #000 22px); mask-image: linear-gradient(to top, transparent, #000 22px); }
  .col { padding: 0 24px; }
  .body { padding: 24px; }
  .title { margin-top: 16px; }
  .drop { opacity: 1; }
  .studio > .deck { display: block; flex: none; height: auto; }
  .lanes { height: auto; padding: 14px 24px 0; gap: 6px; }
  .take.deck { height: 72px; }
  .go { padding: 10px 24px 14px; }
  .main { height: 48px; font-size: 17px; }
  .go p { margin-top: 6px; }
}
@media (max-width: 599px) {
  .top { padding: 0 16px; }
  .phone-tabs, .lanes, .go { padding-left: 16px; padding-right: 16px; }
  .col, .body { padding-left: 16px; padding-right: 16px; }
  .title { margin-top: 12px; font-size: 31px; }
  .line, .duo .line { grid-template-columns: minmax(0, 1fr) 36px; column-gap: 8px; padding: 9px 0; }
  .line { --size: 20px; }
  .line .num { display: none; }
  .name { grid-column: 1 / 3; margin: 0 0 4px; height: 32px; }
  .add-line, .duo + .add-line { margin-left: -10px; }
  .add-speaker { flex: 1; justify-content: center; }
  .notice { width: 100%; justify-content: space-between; }
  .directions .col { flex-direction: column; align-items: flex-start; gap: 8px; }
  .take.deck { grid-template-columns: 44px 78px minmax(0, 1fr) 36px; column-gap: 10px; height: 48px; }
  .deck .play { height: 40px; }
  .take.deck.draft { grid-template-columns: minmax(0, 1fr); height: 76px; }
  .draft .who { display: flex; justify-content: space-between; }
  .draft .track { height: 52px; }
  .deck .who { font-size: 14px; } .deck .time { font-size: 13px; }
  .marks { display: none; }
  .deck .keep { width: 36px; height: 40px; padding: 0; justify-content: center; } .deck .keep span { display: none; }
  .picker { width: 100vw; max-width: none; height: 100vh; height: 100dvh; max-height: none; border-radius: 0; }
  .picker header { padding: 18px 10px 0 16px; }
  .picker h2 { font-size: 28px; }
  .filters { padding: 14px 16px; gap: 10px; }
  .search { flex-basis: 100%; }
  .filter { width: 100%; justify-content: space-between; }
  .filter .seg { flex: 0 1 290px; } .filter .seg button { flex: 1; min-width: 0; padding: 0 6px; }
  .voices { display: block; padding: 0 16px 20px; }
  .voices li { flex-direction: row; min-height: 0; margin-bottom: 10px; }
  .material { flex: 0 0 104px; min-height: 112px; }
  .material .play { left: 8px; bottom: 8px; width: 40px; height: 40px; }
  .over-wave { border-width: 14px 10px 54px; }
  .info { flex: 1; min-width: 0; padding: 10px 12px; }
  .foot { margin-top: 6px; } .info p { min-height: 0; }
}
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
`;

type Lang = "en" | "zh";
type Text = { en: string; zh: string };
type Words = Text | string;
type Slot = 0 | 1;
type VoiceId = keyof typeof CONTENT.voices;
type DirectionId = "beat" | "long" | "whisper" | "sigh" | "laugh" | "slower";
type Pitch = keyof typeof CONTENT.pitch;
type Feel = keyof typeof CONTENT.feel;

type Line = { id: number; slot: Slot; text: Words };
type Settings = { pace: number; steady: number; close: number; versions: number; follow: boolean };
type Cast = [VoiceId, VoiceId | null];
type Take = {
  id: string; run: number; n: number; seed: number; lines: Line[]; cast: Cast; settings: Settings; kept: boolean;
  status: { kind: "voicing"; startedAt: number; ms: number } | { kind: "ready" };
};
type Notice = { kind: "assigned"; voice: VoiceId; lines: number[]; undo: { lines: Line[]; cast: Cast } } | { kind: "stopped" } | null;
type State = { title: Words; lines: Line[]; nextId: number; cast: Cast; settings: Settings; takes: Take[]; run: number; shown: number; notice: Notice };

const VOICES: Record<VoiceId, { pitch: Pitch; feel: Feel; hz: number; throat: number; photo: number }> = {
  walnut: { pitch: "low", feel: "warm", hz: 92, throat: 0.86, photo: 28101611 },
  slate: { pitch: "low", feel: "dry", hz: 108, throat: 0.92, photo: 3707669 },
  linen: { pitch: "middle", feel: "warm", hz: 150, throat: 1, photo: 30618181 },
  moss: { pitch: "middle", feel: "airy", hz: 164, throat: 1.04, photo: 30823914 },
  copper: { pitch: "high", feel: "warm", hz: 214, throat: 1.14, photo: 19226249 },
  rain: { pitch: "middle", feel: "airy", hz: 182, throat: 1.08, photo: 5909500 },
  salt: { pitch: "high", feel: "dry", hz: 228, throat: 1.2, photo: 3693293 },
  wool: { pitch: "low", feel: "warm", hz: 118, throat: 0.94, photo: 6843263 },
};
const VOICE_IDS = Object.keys(VOICES) as VoiceId[];
const DIRECTIONS: DirectionId[] = ["beat", "long", "whisper", "sigh", "laugh", "slower"];
const PRESETS = {
  plain: { pace: 1, steady: 60, close: 50 },
  bedtime: { pace: 0.85, steady: 80, close: 85 },
  newsroom: { pace: 1.15, steady: 90, close: 60 },
  stage: { pace: 0.95, steady: 25, close: 20 },
};
const PRESET_IDS = Object.keys(PRESETS) as (keyof typeof PRESETS)[];
const MAX_LINE = 280;
const ON_DARK = ["#ffc24d", "#b9c6ff"];
const ON_LIGHT = ["#a86f00", "#4a5fc9"];
const ON_PHOTO = ["#ffffff", "#ffffff"];
const photo = (id: VoiceId, w: number, h: number) =>
  `https://images.pexels.com/photos/${VOICES[id].photo}/pexels-photo-${VOICES[id].photo}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;

/* ---- language ---- */
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const say = (words: Words, lang: Lang, values: Record<string, string | number> = {}) =>
  (typeof words === "string" ? words : words[lang] || words.en).replace(/\{(\w+)\}/g, (whole, key) => String(key === "brand" ? CONTENT.brand : values[key] ?? whole));
function useT() {
  const { lang } = useContext(LangContext);
  return useCallback((words: Words, values?: Record<string, string | number>) => say(words, lang, values), [lang]);
}
function firstLang(): Lang {
  const known = (l: string | null) => (l === "en" || l === "zh" ? l : null);
  let saved: string | null = null;
  try { saved = localStorage.getItem("lang"); } catch { /* storage is blocked in some frames */ }
  return known(new URLSearchParams(location.search).get("lang")) ?? known(saved) ?? (CONTENT.defaultLang as Lang);
}

/* ---- script to plan: one timed list drives the waveform, the word marker and the sound ---- */
type Piece = { kind: "word"; s: number; e: number } | { kind: "direction"; id: DirectionId; s: number; e: number };
type Beat = { line: number; slot: Slot; s: number; e: number; t0: number; t1: number; kind: "word" | "sigh" | "laugh"; syllables: number; loud: number; bend: number; breath: boolean };
type Mark = { at: number; line?: number; id?: DirectionId };
type Plan = { beats: Beat[]; marks: Mark[]; length: number; seed: number };

const DIRECTION_BY_NAME = new Map(DIRECTIONS.flatMap((id) => [[CONTENT.directions[id].en, id], [CONTENT.directions[id].zh, id]] as [string, DirectionId][]));
const segmenter = new Intl.Segmenter("zh", { granularity: "word" });
function readPieces(text: string): Piece[] {
  const out: Piece[] = [];
  let at = 0;
  const words = (from: number, to: number) => {
    for (const p of segmenter.segment(text.slice(from, to))) if (p.isWordLike) out.push({ kind: "word", s: from + p.index, e: from + p.index + p.segment.length });
  };
  for (const m of text.matchAll(/[(（]\s*([^()（）]{1,24}?)\s*[)）]/g)) {
    const id = DIRECTION_BY_NAME.get(m[1].toLowerCase());
    if (!id) continue;
    words(at, m.index);
    out.push({ kind: "direction", id, s: m.index, e: m.index + m[0].length });
    at = m.index + m[0].length;
  }
  words(at, text.length);
  return out;
}
function rand(seed: number, i: number) {
  let x = Math.imul(seed ^ (i * 374761393), 668265263);
  x = Math.imul(x ^ (x >>> 13), 1274126177);
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
}
function makePlan(lines: { slot: Slot; text: string }[], s: Settings, seed: number): Plan {
  const beats: Beat[] = [], marks: Mark[] = [];
  const spread = (100 - s.steady) / 100;
  let t = 0.12;
  lines.forEach((l, line) => {
    const pieces = readPieces(l.text);
    if (!pieces.length) return;
    let loud = 0.7 + s.close / 330, slow = 1, breath = false;
    marks.push({ at: t, line });
    pieces.forEach((p, i) => {
      const r = rand(seed, beats.length * 3 + line);
      if (p.kind === "direction") {
        marks.push({ at: t, id: p.id });
        if (p.id === "beat") t += 0.55;
        else if (p.id === "long") t += 1.3;
        else if (p.id === "whisper") { loud *= 0.45; breath = true; }
        else if (p.id === "slower") slow = 1.4;
        else {
          beats.push({ line, slot: l.slot, s: p.s, e: p.e, t0: t, t1: t + 0.75, kind: p.id, syllables: 4, loud: loud * 0.7, bend: 1, breath: p.id === "sigh" });
          t += 0.9;
        }
        return;
      }
      const word = l.text.slice(p.s, p.e);
      const han = /\p{Script=Han}/u.test(word);
      const syllables = han ? word.length : Math.max(1, Math.round(word.length / 3));
      const d = (syllables * (han ? 0.19 : 0.15) * slow * (1 + (r - 0.5) * spread * 0.8)) / s.pace;
      beats.push({ line, slot: l.slot, s: p.s, e: p.e, t0: t, t1: t + d, kind: "word", syllables, loud: loud * (1 + (r - 0.6) * spread), bend: 1 + (rand(seed, i + 77) - 0.5) * (0.12 + spread * 0.5), breath });
      const after = l.text.slice(p.e, pieces[i + 1]?.s ?? l.text.length);
      t += d + (/[.?!。？！…]/.test(after) ? 0.34 : /[,;:，；：、]/.test(after) ? 0.17 : 0.03);
    });
    t += 0.3;
  });
  return { beats, marks, length: Math.max(t, 0.5), seed };
}
const planCache = new WeakMap<Take, Partial<Record<Lang, Plan>>>();
function planOf(take: Take, lang: Lang): Plan {
  const cached = planCache.get(take) ?? {};
  planCache.set(take, cached);
  return (cached[lang] ??= makePlan(take.lines.map((l) => ({ slot: l.slot, text: say(l.text, lang) })), take.settings, take.seed));
}
function beatAt(plan: Plan, t: number) {
  return plan.beats.find((b) => t >= b.t0 && t < b.t1);
}
function barsOf(plan: Plan, count: number) {
  let k = 0;
  return Array.from({ length: count }, (_, i) => {
    const t = ((i + 0.5) / count) * plan.length;
    while (k < plan.beats.length - 1 && plan.beats[k].t1 + 0.02 < t) k++;
    const b = plan.beats[k];
    if (!b || t < b.t0 - 0.04 || t > b.t1 + 0.04) return { h: 0, slot: b?.slot ?? 0 };
    const u = Math.min(1, Math.max(0, (t - b.t0) / (b.t1 - b.t0)));
    const wave = b.kind === "sigh" ? (1 - u) * 0.5 : b.kind === "laugh" ? Math.abs(Math.sin(u * Math.PI * 4)) * (1 - u * 0.5) : 0.42 + 0.58 * Math.abs(Math.sin(u * Math.PI * b.syllables));
    return { h: Math.min(1, wave * b.loud * (0.5 + 0.62 * rand(plan.seed, i + 9))), slot: b.slot };
  });
}
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/* ---- sound: a hum shaped by the plan; swap this function for your speech service ---- */
function hum(ctx: AudioContext, out: GainNode, plan: Plan, from: number, cast: Cast, close: number) {
  const nodes: AudioScheduledSourceNode[] = [];
  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  noise.getChannelData(0).forEach((_, i, d) => { d[i] = Math.random() * 2 - 1; });
  const tone = ctx.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = 900 + close * 38;
  tone.connect(out);
  const zero = ctx.currentTime + 0.04 - from;
  plan.beats.forEach((b, bi) => {
    const voice = VOICES[cast[b.slot] ?? cast[0]];
    const step = (b.t1 - b.t0) / b.syllables;
    for (let k = 0; k < b.syllables; k++) {
      const at = zero + b.t0 + k * step;
      if (at < ctx.currentTime) continue;
      const src = b.breath ? ctx.createBufferSource() : ctx.createOscillator();
      if (src instanceof AudioBufferSourceNode) { src.buffer = noise; src.loop = true; }
      else {
        const hz = voice.hz * b.bend * (b.kind === "laugh" ? 1.5 - k * 0.1 : 1.05 - (0.1 * k) / b.syllables);
        src.type = "sawtooth";
        src.frequency.setValueAtTime(hz * 1.04, at);
        src.frequency.linearRampToValueAtTime(hz * 0.95, at + step);
      }
      const level = ctx.createGain();
      level.gain.setValueAtTime(0, at);
      level.gain.linearRampToValueAtTime(b.loud * (b.breath ? 0.5 : 0.34), at + step * 0.25);
      level.gain.linearRampToValueAtTime(0, at + step * 0.96);
      const vowel = rand(plan.seed, bi * 7 + k);
      for (const [hz, q] of [[320 + vowel * 420, 5], [900 + vowel * 1300, 8]]) {
        const formant = ctx.createBiquadFilter();
        formant.type = "bandpass";
        formant.frequency.value = hz * voice.throat;
        formant.Q.value = q;
        src.connect(formant).connect(level);
      }
      level.connect(tone);
      src.start(at);
      src.stop(at + step);
      nodes.push(src);
    }
  });
  return () => { nodes.forEach((n) => { try { n.stop(); } catch { /* already ended */ } }); tone.disconnect(); };
}
type Playing = { id: string; from: number; startedAt: number; length: number };
type Player = { playing: Playing | null; at: (id: string) => number; play: (id: string, plan: Plan, cast: Cast, close: number, from?: number) => void; pause: () => void; seek: (id: string, plan: Plan, cast: Cast, close: number, to: number) => void };
function usePlayer(sound: boolean): Player {
  const [playing, setPlaying] = useState<Playing | null>(null);
  const [, redraw] = useState(0);
  const now = useRef<Playing | null>(null);
  const places = useRef(new Map<string, number>());
  const audio = useRef<{ ctx: AudioContext; out: GainNode; hush: () => void } | null>(null);
  const timer = useRef(0);
  const at = useCallback((id: string) => {
    const p = now.current;
    return p?.id === id ? Math.min(p.length, p.from + (performance.now() - p.startedAt) / 1000) : places.current.get(id) ?? 0;
  }, []);
  const halt = useCallback((place: number) => {
    clearTimeout(timer.current);
    audio.current?.hush();
    if (now.current) places.current.set(now.current.id, place);
    now.current = null;
    setPlaying(null);
  }, []);
  const pause = useCallback(() => { if (now.current) halt(at(now.current.id)); }, [at, halt]);
  const play = useCallback((id: string, plan: Plan, cast: Cast, close: number, from?: number) => {
    pause();
    const start = from ?? at(id);
    try {
      if (!audio.current) {
        const ctx = new AudioContext();
        const out = ctx.createGain();
        out.connect(ctx.destination);
        audio.current = { ctx, out, hush: () => {} };
      }
      void audio.current.ctx.resume();
      audio.current.hush = hum(audio.current.ctx, audio.current.out, plan, start, cast, close);
    } catch { /* no audio device: the playhead still runs */ }
    now.current = { id, from: start, startedAt: performance.now(), length: plan.length };
    setPlaying(now.current);
    timer.current = window.setTimeout(() => halt(0), (plan.length - start) * 1000);
  }, [at, halt, pause]);
  const seek = useCallback((id: string, plan: Plan, cast: Cast, close: number, to: number) => {
    const place = Math.min(plan.length - 0.05, Math.max(0, to));
    if (now.current?.id === id) play(id, plan, cast, close, place);
    else { places.current.set(id, place); redraw((n) => n + 1); }
  }, [play]);
  useEffect(() => { if (audio.current) audio.current.out.gain.value = sound ? 0.8 : 0; }, [sound, playing]);
  useEffect(() => () => { clearTimeout(timer.current); audio.current?.hush(); void audio.current?.ctx.close(); }, []);
  return { playing, at, play, pause, seek };
}

/* ---- waveform ---- */
function Wave({ plan, colors, live, head, mode }: { plan: Plan; colors: string[]; live: boolean; head: () => number; mode: "draft" | "voicing" | "ready" }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const headRef = useRef(head);
  headRef.current = head;
  useEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, bars: { h: number; slot: Slot }[] = [], w = 0, h = 0;
    const draw = () => {
      const p = headRef.current(), x = p * w;
      ctx.clearRect(0, 0, w, h);
      bars.forEach((b, i) => {
        const bx = i * 5, passed = bx < x;
        const swell = live && mode === "ready" && !still ? 1 + 0.45 * Math.exp(-(((bx - x) / 22) ** 2)) * (0.6 + 0.4 * Math.sin(performance.now() / 70 + i)) : 1;
        const bh = mode === "voicing" && !passed ? 3 : Math.min(h, Math.max(3, b.h * h * 0.94 * swell));
        ctx.globalAlpha = mode === "draft" ? 0.5 : mode === "voicing" ? (passed ? 1 : 0.35) : p === 0 || passed ? 1 : 0.42;
        ctx.fillStyle = colors[b.slot];
        ctx.beginPath();
        ctx.roundRect(bx, (h - bh) / 2, 3, bh, 1.5);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      if (mode === "ready" && p > 0) { ctx.fillStyle = colors === ON_LIGHT ? "#10241d" : "#ffffff"; ctx.fillRect(Math.min(w - 2, x), 0, 2, h); }
    };
    const size = () => {
      const r = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bars = barsOf(plan, Math.max(1, Math.floor((w + 2) / 5)));
      draw();
    };
    const watch = new ResizeObserver(size);
    watch.observe(canvas);
    size();
    if (live) { const tick = () => { draw(); frame = requestAnimationFrame(tick); }; frame = requestAnimationFrame(tick); }
    return () => { watch.disconnect(); cancelAnimationFrame(frame); };
  });
  return <canvas ref={ref} className="wave" aria-hidden="true" />;
}

/* ---- state ---- */
type Action =
  | { type: "title"; text: string } | { type: "write"; id: number; text: string } | { type: "split"; id: number; head: string; tail: string }
  | { type: "merge"; id: number; text: string } | { type: "remove"; id: number } | { type: "add" } | { type: "swap"; id: number } | { type: "fresh" }
  | { type: "cast"; slot: Slot; voice: VoiceId } | { type: "uncast" } | { type: "undo" } | { type: "set"; patch: Partial<Settings> }
  | { type: "generate"; at: number } | { type: "ready"; id: string } | { type: "stop" } | { type: "keep"; id: string } | { type: "show"; run: number } | { type: "restore"; run: number };

const initial: State = {
  title: CONTENT.script.title, lines: CONTENT.script.lines.map((text, id) => ({ id, slot: 0 as Slot, text })), nextId: CONTENT.script.lines.length,
  cast: ["walnut", null], settings: { ...PRESETS.plain, versions: 2, follow: true }, takes: [], run: 0, shown: 0, notice: null,
};
function reduce(s: State, a: Action): State {
  const other = (slot: Slot): Slot => (s.cast[1] ? ((1 - slot) as Slot) : 0);
  switch (a.type) {
    case "title": return { ...s, title: a.text };
    case "write": return { ...s, notice: null, lines: s.lines.map((l) => (l.id === a.id ? { ...l, text: a.text } : l)) };
    case "split": return { ...s, nextId: s.nextId + 1, notice: null, lines: s.lines.flatMap((l) => (l.id === a.id ? [{ ...l, text: a.head }, { id: s.nextId, slot: other(l.slot), text: a.tail }] : [l])) };
    case "merge": {
      const i = s.lines.findIndex((l) => l.id === a.id);
      return i < 1 ? s : { ...s, notice: null, lines: s.lines.filter((l) => l.id !== a.id).map((l) => (l.id === s.lines[i - 1].id ? { ...l, text: a.text } : l)) };
    }
    case "remove": return s.lines.length > 1 ? { ...s, notice: null, lines: s.lines.filter((l) => l.id !== a.id) } : { ...s, notice: null, lines: [{ ...s.lines[0], text: "" }] };
    case "add": return { ...s, nextId: s.nextId + 1, notice: null, lines: [...s.lines, { id: s.nextId, slot: other(s.lines[s.lines.length - 1].slot), text: "" }] };
    case "swap": return { ...s, notice: null, lines: s.lines.map((l) => (l.id === a.id ? { ...l, slot: other(l.slot) } : l)) };
    case "fresh": return { ...s, title: "", nextId: s.nextId + 1, notice: null, shown: 0, lines: [{ id: s.nextId, slot: 0, text: "" }] };
    case "cast": {
      if (a.slot === 0) return { ...s, notice: null, cast: [a.voice, s.cast[1]] };
      if (s.cast[1]) return { ...s, notice: null, cast: [s.cast[0], a.voice] };
      const lines = s.lines.map((l, i) => ({ ...l, slot: (i % 2) as Slot }));
      const moved = lines.flatMap((l, i) => (l.slot ? [i + 1] : []));
      return { ...s, cast: [s.cast[0], a.voice], lines, notice: moved.length ? { kind: "assigned", voice: a.voice, lines: moved, undo: { lines: s.lines, cast: s.cast } } : null };
    }
    case "uncast": return { ...s, notice: null, cast: [s.cast[0], null], lines: s.lines.map((l) => ({ ...l, slot: 0 })) };
    case "undo": return s.notice?.kind === "assigned" ? { ...s, ...s.notice.undo, notice: null } : s;
    case "set": return { ...s, settings: { ...s.settings, ...a.patch } };
    case "generate": {
      const run = s.run + 1;
      const fresh = Array.from({ length: s.settings.versions }, (_, i): Take => ({
        id: `${run}-${i + 1}`, run, n: i + 1, seed: run * 1013 + i * 389, lines: s.lines, cast: s.cast, settings: s.settings, kept: false,
        status: { kind: "voicing", startedAt: a.at, ms: 2600 + i * 900 },
      }));
      return { ...s, run, shown: run, notice: null, takes: [...fresh, ...s.takes] };
    }
    case "ready": return { ...s, takes: s.takes.map((t) => (t.id === a.id ? { ...t, status: { kind: "ready" } } : t)) };
    case "stop": {
      const takes = s.takes.filter((t) => t.status.kind === "ready");
      return { ...s, takes, shown: takes.some((t) => t.run === s.shown) ? s.shown : takes[0]?.run ?? 0, notice: { kind: "stopped" } };
    }
    case "keep": return { ...s, takes: s.takes.map((t) => (t.id === a.id ? { ...t, kept: !t.kept } : t)) };
    case "show": return { ...s, shown: a.run };
    case "restore": {
      const take = s.takes.find((t) => t.run === a.run);
      return take ? { ...s, lines: take.lines, cast: take.cast, settings: take.settings, shown: a.run, notice: null } : s;
    }
  }
}
const sameScript = (take: Take, s: State) => take.cast.join() === s.cast.join() && take.lines.length === s.lines.length && take.lines.every((l, i) => l.text === s.lines[i].text && l.slot === s.lines[i].slot);

/* ---- small parts ---- */
function Swatch({ voice, size }: { voice: VoiceId; size: number }) {
  return <img className="swatch" src={photo(voice, 160, 160)} alt="" width={size} height={size} style={{ width: size, height: size }} />;
}
function Segmented<T extends string | number>({ label, value, options, onPick }: { label: string; value: T | null; options: { id: T; name: string }[]; onPick: (id: T) => void }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map((o) => <button key={o.id} type="button" aria-pressed={o.id === value} onClick={() => onPick(o.id)}>{o.name}</button>)}
    </div>
  );
}
function Slider({ name, low, high, value, min, max, step, shown, onChange }: { name: string; low: string; high: string; value: number; min: number; max: number; step: number; shown: string; onChange: (v: number) => void }) {
  const id = useId();
  return (
    <div className="slider">
      <div className="row"><label htmlFor={id}>{name}</label><output htmlFor={id}>{shown}</output></div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} style={{ "--v": `${((value - min) / (max - min)) * 100}%` } as CSSProperties} />
      <div className="row ends" aria-hidden="true"><span>{low}</span><span>{high}</span></div>
    </div>
  );
}
function useTicker(on: boolean) {
  const [, set] = useState(0);
  useEffect(() => { if (!on) return; const t = setInterval(() => set((n) => n + 1), 120); return () => clearInterval(t); }, [on]);
}
const voiced = (take: Take) => (take.status.kind === "ready" ? 1 : Math.min(1, (performance.now() - take.status.startedAt) / take.status.ms));

/* ---- one version: play, waveform, time, keep. Used in the player and in History ---- */
function TakeRow({ take, player, place, onKeep }: { take: Take; player: Player; place: "deck" | "history"; onKeep: () => void }) {
  const t = useT();
  const { lang } = useContext(LangContext);
  const plan = planOf(take, lang);
  const ready = take.status.kind === "ready", on = player.playing?.id === take.id;
  useTicker(on || !ready);
  const at = player.at(take.id), progress = voiced(take), close = take.settings.close;
  const names = { n: take.n, run: take.run };
  const lineNow = Math.min(take.lines.length, Math.floor(progress * take.lines.length) + 1);
  const seek = (to: number) => player.seek(take.id, plan, take.cast, close, to);
  const wave = <Wave plan={plan} colors={place === "deck" ? ON_DARK : ON_LIGHT} live={on || !ready} mode={ready ? "ready" : "voicing"} head={() => (ready ? player.at(take.id) / plan.length : voiced(take))} />;
  return (
    <div className={`take ${place}`} data-take={take.id}>
      <button type="button" className="play" disabled={!ready} aria-label={t(on ? CONTENT.deck.pause : CONTENT.deck.play, names)} onClick={() => (on ? player.pause() : player.play(take.id, plan, take.cast, close))}>
        {on ? <Pause size={18} fill="currentColor" strokeWidth={0} /> : <Play size={18} fill="currentColor" strokeWidth={0} />}
      </button>
      <div className="who">
        <b>{t(CONTENT.deck.version, names)}</b>
        <span className="time">{ready ? (at > 0 ? `${clock(at)} / ${clock(plan.length)}` : clock(plan.length)) : `${Math.round(progress * 100)}%`}</span>
      </div>
      <div className="track">
        {ready ? (
          <div className="seek" role="slider" tabIndex={0} aria-label={t(CONTENT.deck.seek, names)} aria-valuemin={0} aria-valuemax={Math.round(plan.length)} aria-valuenow={Math.round(at)} aria-valuetext={clock(at)}
            onPointerDown={(e) => { const r = e.currentTarget.getBoundingClientRect(); seek(((e.clientX - r.left) / r.width) * plan.length); }}
            onKeyDown={(e) => { const by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (by) { e.preventDefault(); seek(at + by); } }}>{wave}</div>
        ) : <div className="seek idle">{wave}</div>}
        {place === "deck" && (ready ? <Marks plan={plan} /> : <p className="marks"><span>{t(CONTENT.deck.voicing, { n: lineNow, all: take.lines.length })}</span></p>)}
      </div>
      <button type="button" className="keep" disabled={!ready} aria-pressed={take.kept} aria-label={t(take.kept ? CONTENT.deck.keptLabel : CONTENT.deck.keepLabel, names)} onClick={onKeep}>
        <Bookmark size={16} /><span>{t(take.kept ? CONTENT.deck.kept : CONTENT.deck.keep)}</span>
      </button>
    </div>
  );
}
function Marks({ plan }: { plan: Plan }) {
  const t = useT();
  const ref = useRef<HTMLParagraphElement>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const watch = new ResizeObserver(() => setWidth(el.clientWidth));
    watch.observe(el);
    setWidth(el.clientWidth);
    return () => watch.disconnect();
  }, []);
  let free = 0;
  return (
    <p className="marks" ref={ref} aria-hidden="true">
      {plan.marks.map((m, i) => {
        const text = m.id ? t(CONTENT.directions[m.id]) : String((m.line ?? 0) + 1);
        const x = (m.at / plan.length) * width, wide = text.length * (/\p{Script=Han}/u.test(text) ? 13 : 7.4) + 12;
        if (x < free || x + wide > width) return null;
        free = x + wide;
        return <span key={i} className={m.id ? "dir" : "num"} style={{ left: x }}>{text}</span>;
      })}
    </p>
  );
}

/* ---- script editor ---- */
function ScriptLine({ line, n, cast, active, onDo, canRemove }: { line: Line; n: number; cast: Cast; active: { s: number; e: number } | null; onDo: (a: Action) => void; canRemove: boolean }) {
  const t = useT();
  const text = t(line.text), voice = cast[line.slot] ?? cast[0], name = t(CONTENT.voices[voice].name);
  const over = text.length > MAX_LINE;
  const paint: ReactNode[] = [];
  let at = 0;
  for (const p of readPieces(text)) {
    const now = active && p.s === active.s;
    if (p.kind === "word" && !now) continue;
    paint.push(text.slice(at, p.s), <mark key={p.s} className={p.kind === "word" ? "word" : now ? "dir now" : "dir"}>{text.slice(p.s, p.e)}</mark>);
    at = p.e;
  }
  paint.push(text.slice(at), "\u200b");
  return (
    <li className={`line slot${line.slot}`}>
      {cast[1] ? (
        <button type="button" className="name" onClick={() => onDo({ type: "swap", id: line.id })} aria-label={t(CONTENT.script.swap, { n, voice: name })}><Swatch voice={voice} size={24} /><span>{name}</span></button>
      ) : <span className="num" aria-hidden="true">{n}</span>}
      <div className="field">
        <div className="paint" aria-hidden="true">{paint}</div>
        <textarea data-line={line.id} rows={1} value={text} spellCheck={false} placeholder={t(CONTENT.script.placeholder)} aria-label={t(CONTENT.script.line, { n })} aria-invalid={over}
          onChange={(e) => onDo({ type: "write", id: line.id, text: e.target.value.replace(/\n/g, " ") })}
          onKeyDown={(e) => {
            const el = e.currentTarget;
            if (e.nativeEvent.isComposing || e.ctrlKey || e.metaKey) return;
            if (e.key === "Enter") { e.preventDefault(); onDo({ type: "split", id: line.id, head: text.slice(0, el.selectionStart).trimEnd(), tail: text.slice(el.selectionEnd).trimStart() }); }
            if (e.key === "Backspace" && n > 1 && el.selectionStart === 0 && el.selectionEnd === 0) { e.preventDefault(); onDo({ type: "merge", id: line.id, text }); }
          }} />
        {over && <p className="over" role="alert">{t(CONTENT.script.tooLong, { n: text.length })}</p>}
      </div>
      <button type="button" className="icon drop" disabled={!canRemove} aria-label={t(CONTENT.script.remove, { n })} onClick={() => onDo({ type: "remove", id: line.id })}><X size={16} /></button>
    </li>
  );
}

/* ---- voice picker ---- */
function Picker({ slot, cast, player, onUse, onClose }: { slot: Slot; cast: Cast; player: Player; onUse: (v: VoiceId) => void; onClose: () => void }) {
  const t = useT();
  const { lang } = useContext(LangContext);
  const ref = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [pitch, setPitch] = useState<Pitch | "any">("any");
  const [feel, setFeel] = useState<Feel | "any">("any");
  useEffect(() => { const d = ref.current; if (d && !d.open) d.showModal(); }, []);
  const any = { id: "any" as const, name: t(CONTENT.picker.any) };
  const found = VOICE_IDS.filter((id) => {
    const v = VOICES[id], c = CONTENT.voices[id];
    const words = [c.name, c.about, CONTENT.pitch[v.pitch], CONTENT.feel[v.feel]].map((w) => `${w.en} ${w.zh}`).join(" ").toLowerCase();
    return (pitch === "any" || v.pitch === pitch) && (feel === "any" || v.feel === feel) && words.includes(query.trim().toLowerCase());
  });
  const sample = (id: VoiceId) => {
    const key = `voice-${id}`;
    if (player.playing?.id === key) player.pause();
    else player.play(key, samplePlan(id, lang), [id, null], 60, 0);
  };
  return (
    <dialog ref={ref} className="picker" aria-labelledby="picker-title" onClose={onClose} onClick={(e) => e.target === ref.current && ref.current?.close()}>
      <div className="inside">
        <header>
          <div><h2 id="picker-title">{t(CONTENT.picker.title)}</h2><p><i className={`dot slot${slot}`} />{t(CONTENT.picker.forSpeaker, { n: slot + 1 })}</p></div>
          <button type="button" className="icon" aria-label={t(CONTENT.picker.close)} onClick={() => ref.current?.close()}><X size={20} /></button>
        </header>
        <div className="filters">
          <label className="search"><Search size={18} aria-hidden="true" /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t(CONTENT.picker.search)} aria-label={t(CONTENT.picker.search)} /></label>
          <div className="filter"><span>{t(CONTENT.picker.pitch)}</span><Segmented label={t(CONTENT.picker.pitch)} value={pitch} onPick={setPitch} options={[any, ...(["low", "middle", "high"] as const).map((id) => ({ id, name: t(CONTENT.pitch[id]) }))]} /></div>
          <div className="filter"><span>{t(CONTENT.picker.feel)}</span><Segmented label={t(CONTENT.picker.feel)} value={feel} onPick={setFeel} options={[any, ...(["warm", "dry", "airy"] as const).map((id) => ({ id, name: t(CONTENT.feel[id]) }))]} /></div>
        </div>
        {found.length ? (
          <ul className="voices">
            {found.map((id) => {
              const key = `voice-${id}`, on = player.playing?.id === key, name = t(CONTENT.voices[id].name), used = cast[slot] === id;
              const plan = samplePlan(id, lang);
              return (
                <li key={id}>
                  <div className="material">
                    <img src={photo(id, 560, 340)} alt="" />
                    {on && <div className="over-wave"><Wave plan={plan} colors={ON_PHOTO} live mode="ready" head={() => player.at(key) / plan.length} /></div>}
                    <button type="button" className="play" aria-label={t(on ? CONTENT.picker.hush : CONTENT.picker.hear, { voice: name })} onClick={() => sample(id)}>{on ? <Pause size={18} fill="currentColor" strokeWidth={0} /> : <Play size={18} fill="currentColor" strokeWidth={0} />}</button>
                  </div>
                  <div className="info">
                    <h3>{name}</h3>
                    <p>{t(CONTENT.voices[id].about)}</p>
                    <div className="foot">
                      <span>{t(CONTENT.pitch[VOICES[id].pitch])} · {t(CONTENT.feel[VOICES[id].feel])}</span>
                      <button type="button" className="use" disabled={used} aria-label={used ? undefined : t(CONTENT.picker.useLabel, { voice: name, n: slot + 1 })} onClick={() => { onUse(id); ref.current?.close(); }}>{t(used ? CONTENT.picker.inUse : CONTENT.picker.use)}</button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="none"><h3>{t(CONTENT.picker.none)}</h3><p>{t(CONTENT.picker.noneText)}</p><button type="button" className="quiet" onClick={() => { setQuery(""); setPitch("any"); setFeel("any"); }}>{t(CONTENT.picker.clear)}</button></div>
        )}
      </div>
    </dialog>
  );
}
const samples = new Map<string, Plan>();
function samplePlan(id: VoiceId, lang: Lang): Plan {
  const key = `${id}-${lang}`;
  const made = samples.get(key) ?? makePlan([{ slot: 0, text: say(CONTENT.picker.sample, lang) }], { ...initial.settings }, VOICES[id].photo);
  samples.set(key, made);
  return made;
}

/* ---- the screen ---- */
export default function App() {
  const [lang, setLangState] = useState<Lang>(firstLang);
  const setLang = useCallback((l: Lang) => { try { localStorage.setItem("lang", l); } catch { /* storage is blocked in some frames */ } setLangState(l); }, []);
  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);
  useEffect(() => { document.documentElement.lang = lang === "zh" ? "zh-CN" : "en"; document.title = say(CONTENT.pageTitle, lang); }, [lang]);
  return <LangContext.Provider value={value}><style>{CSS}</style><Studio /></LangContext.Provider>;
}

function Studio() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const [s, act] = useReducer(reduce, initial);
  const [sound, setSound] = useState(true);
  const [panel, setPanel] = useState<"settings" | "history">("settings");
  const [phone, setPhone] = useState<"script" | "panel">("script");
  const [picker, setPicker] = useState<Slot | null>(null);
  const player = usePlayer(sound);
  const caret = useRef<{ id: number; s: number; e: number } | null>(null);
  const focusNext = useRef<{ id: number; at: number } | null>(null);

  const texts = s.lines.map((l) => ({ slot: l.slot, text: t(l.text) }));
  const draftKey = JSON.stringify([texts, s.settings]);
  const draft = useMemo(() => makePlan(texts, s.settings, 7), [draftKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const characters = texts.reduce((n, l) => n + l.text.length, 0);
  const tooLong = texts.findIndex((l) => l.text.length > MAX_LINE);
  const problem = !draft.beats.length ? t(CONTENT.deck.nothing) : tooLong >= 0 ? t(CONTENT.deck.long, { n: tooLong + 1 }) : null;
  const working = s.takes.filter((k) => k.status.kind === "voicing");
  const shown = s.takes.filter((k) => k.run === s.shown);

  const workingIds = working.map((k) => k.id).join();
  useEffect(() => {
    const timers = working.map((k) => k.status.kind === "voicing" ? window.setTimeout(() => act({ type: "ready", id: k.id }), k.status.startedAt + k.status.ms - performance.now()) : 0);
    return () => timers.forEach(clearTimeout);
  }, [workingIds]); // eslint-disable-line react-hooks/exhaustive-deps

  const generate = useCallback(() => {
    if (problem || working.length) return;
    player.pause();
    act({ type: "generate", at: performance.now() });
    setPanel("history");
  }, [problem, working.length, player]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (picker !== null) return;
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); generate(); }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [generate, picker]);

  const edit = (a: Action) => {
    const i = "id" in a ? s.lines.findIndex((l) => l.id === a.id) : -1;
    if (a.type === "split") focusNext.current = { id: s.nextId, at: 0 };
    if (a.type === "add" || a.type === "fresh") focusNext.current = { id: s.nextId, at: 0 };
    if (a.type === "merge" && i > 0) {
      const before = t(s.lines[i - 1].text);
      const gap = before && a.text && lang === "en" ? " " : "";
      focusNext.current = { id: s.lines[i - 1].id, at: before.length };
      return act({ ...a, text: before + gap + a.text });
    }
    act(a);
  };
  const lineEl = (id: number) => document.querySelector<HTMLTextAreaElement>(`textarea[data-line="${id}"]`);
  useLayoutEffect(() => {
    const next = focusNext.current;
    if (!next) return;
    focusNext.current = null;
    const el = lineEl(next.id);
    el?.focus();
    el?.setSelectionRange(next.at, next.at);
  });
  const insert = (id: DirectionId) => {
    const last = s.lines[s.lines.length - 1];
    const target = s.lines.find((l) => l.id === caret.current?.id) ?? last;
    const text = t(target.text), at = caret.current?.id === target.id ? caret.current : { s: text.length, e: text.length };
    const el = lineEl(target.id);
    if (!el) return;
    const name = t(CONTENT.directions[id]);
    const tag = lang === "zh" ? `（${name}）` : `${at.s > 0 && text[at.s - 1] !== " " ? " " : ""}(${name})${text[at.e] === " " ? "" : " "}`;
    el.focus();
    el.setSelectionRange(at.s, at.e);
    // execCommand keeps the browser's own undo history
    if (!document.execCommand("insertText", false, tag)) act({ type: "write", id: target.id, text: text.slice(0, at.s) + tag + text.slice(at.e) });
  };

  const playingTake = s.takes.find((k) => k.id === player.playing?.id);
  useTicker(!!playingTake);
  const beat = playingTake && s.settings.follow && sameScript(playingTake, s) ? beatAt(planOf(playingTake, lang), player.at(playingTake.id)) : undefined;
  const preset = PRESET_IDS.find((id) => (["pace", "steady", "close"] as const).every((k) => PRESETS[id][k] === s.settings[k])) ?? null;
  const readyCount = s.takes.length - working.length;
  const runs = [...new Set(s.takes.map((k) => k.run))];
  const openPanel = (id: "settings" | "history") => { setPanel(id); setPhone("panel"); };
  const count = readyCount > 0 && <span className="count">{readyCount}</span>;
  const stale = shown.length > 0 && !working.length && !sameScript(shown[0], s);

  return (
    <div className={`studio on-${phone}`}>
      <header className="top">
        <p className="brand"><svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><rect width="28" height="28" rx="6" fill="#113a2d" /><path d="M7 9.5v9M11.7 12v4M16.3 7v14M21 11v6" stroke="#ffc24d" strokeWidth="2.6" strokeLinecap="round" /></svg>{CONTENT.brand}</p>
        <h1 className="sr">{t(CONTENT.header.heading)}</h1>
        <div className="tools">
          <button type="button" className="tool" aria-label={t(CONTENT.header.fresh)} onClick={() => { player.pause(); setPhone("script"); edit({ type: "fresh" }); }} disabled={working.length > 0}><FilePlus2 size={18} /><span>{t(CONTENT.header.fresh)}</span></button>
          <button type="button" className="tool" aria-label={t(sound ? CONTENT.header.soundOn : CONTENT.header.soundOff)} onClick={() => setSound(!sound)}>{sound ? <Volume2 size={18} /> : <VolumeX size={18} />}<span>{t(sound ? CONTENT.header.soundOn : CONTENT.header.soundOff)}</span></button>
          <div className="lang" role="group" aria-label={t(CONTENT.header.language)}>
            <button type="button" data-lang="en" lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
            <button type="button" data-lang="zh" lang="zh-CN" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
          </div>
        </div>
      </header>

      <nav className="phone-tabs" aria-label={t(CONTENT.tabs.label)}>
        <button type="button" aria-pressed={phone === "script"} onClick={() => setPhone("script")}>{t(CONTENT.tabs.script)}</button>
        <button type="button" aria-pressed={phone === "panel" && panel === "settings"} onClick={() => openPanel("settings")}>{t(CONTENT.tabs.settings)}</button>
        <button type="button" aria-pressed={phone === "panel" && panel === "history"} onClick={() => openPanel("history")}>{t(CONTENT.tabs.history)}{count}</button>
      </nav>

      <main className="script" onSelect={(e) => { const el = e.target as HTMLTextAreaElement; if (el.dataset?.line) caret.current = { id: Number(el.dataset.line), s: el.selectionStart, e: el.selectionEnd }; }}>
        <div className="scroll">
          <div className="col">
            <input className="title" value={t(s.title)} placeholder={t(CONTENT.script.untitled)} aria-label={t(CONTENT.script.titleLabel)} onChange={(e) => act({ type: "title", text: e.target.value })} />
            <div className="cast" role="group" aria-label={t(CONTENT.cast.label)}>
              {([0, 1] as Slot[]).map((slot) => {
                const id = s.cast[slot];
                if (!id) return <button key={slot} type="button" className="add-speaker" onClick={() => setPicker(slot)}><Plus size={18} />{t(CONTENT.cast.add)}</button>;
                const name = t(CONTENT.voices[id].name);
                return (
                  <div key={slot} className={`chip slot${slot}`}>
                    <button type="button" className="pick" onClick={() => setPicker(slot)}><Swatch voice={id} size={36} /><span className="sr">{t(CONTENT.cast.change)}</span><span><b>{name}</b><small>{t(CONTENT.cast.speaker, { n: slot + 1 })}</small></span><ChevronDown size={16} /></button>
                    {slot === 1 && <button type="button" className="icon" aria-label={t(CONTENT.cast.remove)} onClick={() => act({ type: "uncast" })}><X size={16} /></button>}
                  </div>
                );
              })}
              <div className="notice" role="status">{s.notice?.kind === "assigned" && <><span>{t(CONTENT.cast.assigned, { voice: t(CONTENT.voices[s.notice.voice].name), lines: lang === "zh" ? s.notice.lines.join("、") : new Intl.ListFormat("en").format(s.notice.lines.map(String)) })}</span><button type="button" className="link" onClick={() => act({ type: "undo" })}>{t(CONTENT.cast.undo)}</button></>}</div>
            </div>
            <ol className={s.cast[1] ? "lines duo" : "lines"}>
              {s.lines.map((l, i) => <ScriptLine key={l.id} line={l} n={i + 1} cast={s.cast} active={beat?.line === i ? beat : null} onDo={edit} canRemove={s.lines.length > 1 || t(l.text) !== ""} />)}
            </ol>
            <button type="button" className="add-line" onClick={() => edit({ type: "add" })}><Plus size={18} />{t(CONTENT.script.add)}</button>
          </div>
        </div>
        <div className="directions" role="group" aria-label={t(CONTENT.directions.label)}>
          <div className="col"><span>{t(CONTENT.directions.label)}</span><div>{DIRECTIONS.map((id) => <button key={id} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => insert(id)}>{t(CONTENT.directions[id])}</button>)}</div></div>
        </div>
      </main>

      <aside className="panel" aria-label={t(CONTENT.tabs.label)}>
        <div className="tabs">
          <button type="button" aria-pressed={panel === "settings"} onClick={() => setPanel("settings")}>{t(CONTENT.tabs.settings)}</button>
          <button type="button" aria-pressed={panel === "history"} onClick={() => setPanel("history")}>{t(CONTENT.tabs.history)}{count}</button>
        </div>
        {panel === "settings" ? (
          <div className="body settings">
            <section><h2>{t(CONTENT.settings.presets)}</h2><div className="presets">{PRESET_IDS.map((id) => <button key={id} type="button" aria-pressed={preset === id} onClick={() => act({ type: "set", patch: PRESETS[id] })}>{t(CONTENT.settings[id])}</button>)}</div></section>
            <section className="sliders">
              <Slider name={t(CONTENT.settings.pace)} low={t(CONTENT.settings.paceLow)} high={t(CONTENT.settings.paceHigh)} min={0.7} max={1.3} step={0.05} value={s.settings.pace} shown={`${s.settings.pace.toFixed(2)}×`} onChange={(pace) => act({ type: "set", patch: { pace } })} />
              <Slider name={t(CONTENT.settings.steady)} low={t(CONTENT.settings.steadyLow)} high={t(CONTENT.settings.steadyHigh)} min={0} max={100} step={5} value={s.settings.steady} shown={String(s.settings.steady)} onChange={(steady) => act({ type: "set", patch: { steady } })} />
              <Slider name={t(CONTENT.settings.close)} low={t(CONTENT.settings.closeLow)} high={t(CONTENT.settings.closeHigh)} min={0} max={100} step={5} value={s.settings.close} shown={String(s.settings.close)} onChange={(close) => act({ type: "set", patch: { close } })} />
            </section>
            <section className="inline"><h2>{t(CONTENT.settings.versions)}</h2><Segmented label={t(CONTENT.settings.versions)} value={s.settings.versions} onPick={(versions) => act({ type: "set", patch: { versions } })} options={[1, 2, 3].map((id) => ({ id, name: String(id) }))} /></section>
            <label className="switch"><span>{t(CONTENT.settings.follow)}</span><input type="checkbox" role="switch" checked={s.settings.follow} onChange={(e) => act({ type: "set", patch: { follow: e.target.checked } })} /></label>
            <p className="note">{t(CONTENT.settings.note)}</p>
          </div>
        ) : runs.length ? (
          <div className="body history">
            {runs.map((run) => {
              const takes = s.takes.filter((k) => k.run === run), first = takes[0];
              return (
                <section key={run} data-run={run}>
                  <div className="run">
                    <h2>{t(CONTENT.history.run, { n: run })}</h2>
                    <span className="voices-in">{first.cast.map((v, i) => v && <Swatch key={i} voice={v} size={20} />)}{first.cast.flatMap((v) => (v ? [t(CONTENT.voices[v].name)] : [])).join(lang === "zh" ? "、" : ", ")}</span>
                  </div>
                  {[...takes].sort((a, b) => a.n - b.n).map((k) => <TakeRow key={k.id} take={k} player={player} place="history" onKeep={() => act({ type: "keep", id: k.id })} />)}
                  <div className="run-foot">
                    <span>{t(CONTENT.history.lines, { n: first.lines.length })}</span>
                    {!sameScript(first, s) && <button type="button" className="link" onClick={() => { act({ type: "restore", run }); setPhone("script"); }}>{t(CONTENT.history.restore)}</button>}
                    {run === s.shown ? <span className="here">{t(CONTENT.history.showing)}</span> : <button type="button" className="link" onClick={() => act({ type: "show", run })}>{t(CONTENT.history.show)}</button>}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="body empty"><svg viewBox="0 0 120 48" width="120" height="48" aria-hidden="true"><path d="M4 20v8M14 14v20M24 21v6M34 8v32M44 17v14M54 22v4M64 12v24M74 19v10M84 5v38M94 16v16M104 21v6M114 13v22" stroke="#a9b7af" strokeWidth="4" strokeLinecap="round" /></svg><h2>{t(CONTENT.history.emptyTitle)}</h2><p>{t(CONTENT.history.emptyText)}</p></div>
        )}
      </aside>

      <section className="deck" aria-label={t(CONTENT.deck.label)}>
        <div className={`lanes n${shown.length}`}>
          {shown.length ? [...shown].sort((a, b) => a.n - b.n).map((k) => <TakeRow key={k.id} take={k} player={player} place="deck" onKeep={() => act({ type: "keep", id: k.id })} />) : (
            <div className="take deck draft"><div className="who"><b>{t(CONTENT.deck.draft)}</b><span className="time">{draft.beats.length ? t(CONTENT.deck.about, { time: clock(draft.length) }) : clock(0)}</span></div><div className="track"><div className="seek idle"><Wave plan={draft} colors={ON_DARK} live={false} mode="draft" head={() => 0} /></div><Marks plan={draft} /></div></div>
          )}
        </div>
        <div className="go">
          {working.length ? <button type="button" className="main stop" onClick={() => act({ type: "stop" })}><Square size={16} fill="currentColor" strokeWidth={0} />{t(CONTENT.deck.stop)}</button>
            : <button type="button" className="main" disabled={!!problem} aria-keyshortcuts="Control+Enter" onClick={generate}>{shown.length && !stale ? t(CONTENT.deck.again) : t(s.settings.versions === 1 ? CONTENT.deck.generateOne : CONTENT.deck.generate, { n: s.settings.versions })}</button>}
          <p role="status">{working.length ? t(CONTENT.deck.working) : problem ?? (s.notice?.kind === "stopped" ? t(CONTENT.deck.stopped) : stale ? t(CONTENT.deck.edited) : t(CONTENT.deck.facts, { n: characters, time: clock(draft.length) }))}</p>
        </div>
      </section>

      {picker !== null && <Picker slot={picker} cast={s.cast} player={player} onUse={(voice) => act({ type: "cast", slot: picker, voice })} onClose={() => { if (player.playing?.id.startsWith("voice-")) player.pause(); setPicker(null); }} />}
    </div>
  );
}
