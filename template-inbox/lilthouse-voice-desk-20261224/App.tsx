// Lilthouse: a text-to-speech desk with a sidebar, script editor, settings and player. Needs React 18+ and lucide-react. The stylesheet and fonts are included.
// Change words in CONTENT (English and Chinese sit side by side) and voices in VOICES.
// Generation and sound are simulated. Replace the "generate" timers and hum() with your speech service.

import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useMemo, useReducer, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowBigRight, ArrowLeftRight, ArrowUpRight, AudioLines, Bell, Blocks, BookAudio, Captions, Check, ChevronDown, ChevronLeft, ChevronRight, Clapperboard, Command, Download, Drama, Drum, Ellipsis, Folder, FolderOpen, House, ImagePlay, Info, Languages, LayoutGrid, Menu, MessageSquarePlus, Mic, Music, Navigation, PanelLeft, Pause, Play, Plus, Redo, RefreshCw, Search, ShieldCheck, Sparkles, Square, ThumbsDown, ThumbsUp, Undo, UserRound, UsersRound, Waypoints, X } from "lucide-react";

const CONTENT = {
  brand: "Lilthouse",
  pageTitle: { en: "{brand} · Script to voice", zh: "{brand} · 脚本配音" },
  defaultLang: "en",
  nav: {
    label: { en: "Main", zh: "主导航" },
    home: { en: "Home", zh: "首页" },
    voices: { en: "Voices", zh: "声音" },
    projects: { en: "Projects", zh: "项目" },
    chains: { en: "Chains", zh: "流程" },
    director: { en: "Director", zh: "导演" },
    addons: { en: "Add-ons", zh: "插件" },
    library: { en: "Library", zh: "资料库" },
    pinned: { en: "Pinned", zh: "常用" },
    script: { en: "Script to Voice", zh: "脚本配音" },
    builder: { en: "Voice Builder", zh: "捏声音" },
    foley: { en: "Foley", zh: "拟音" },
    pictures: { en: "Pictures & Clips", zh: "图片与短片" },
    filter: { en: "Noise Filter", zh: "降噪" },
    swap: { en: "Voice Swap", zh: "换声" },
    scores: { en: "Scores", zh: "配乐" },
    transcripts: { en: "Transcripts", zh: "听写" },
    retell: { en: "Retell Abroad", zh: "译制" },
    longreads: { en: "Long Reads", zh: "有声长文" },
    all: { en: "All tools", zh: "全部工具" },
    open: { en: "Open navigation", zh: "打开导航" },
    close: { en: "Close navigation", zh: "关闭导航" },
    toggle: { en: "Collapse or expand the sidebar", zh: "收起或展开侧栏" },
    inviteTitle: { en: "Add a second pair of ears", zh: "请同事一起听" },
    inviteText: { en: "Four seats are still open. Invite someone to listen first.", zh: "还有四个空席位。发布之前，先请人听一遍。" },
    product: { en: "Lilthouse Desk", zh: "Lilthouse 工作台" },
  },
  top: {
    search: { en: "Find a voice or tag...", zh: "查找声音或标签…" },
    results: { en: "Search results", zh: "搜索结果" },
    voice: { en: "Voice", zh: "声音" },
    tag: { en: "Tag", zh: "标签" },
    none: { en: "Nothing matches. Try a voice name.", zh: "没有结果，换个声音名试试。" },
    note: { en: "Comment", zh: "留言" },
    guide: { en: "Help", zh: "帮助" },
    helper: { en: "Aide", zh: "助手" },
    files: { en: "Earlier runs", zh: "以前的配音" },
    bell: { en: "Notices", zh: "通知" },
    bellOne: { en: "Your last run is ready: two versions.", zh: "上一次配音已完成，共两版。" },
    bellTwo: { en: "Credits refill on the first of the month.", zh: "点数每月一日重置。" },
    account: { en: "Account", zh: "账号" },
    soundOn: { en: "Sound is on", zh: "声音：开" },
    soundOff: { en: "Sound is off", zh: "声音：关" },
    fresh: { en: "Start an empty script", zh: "新建空白脚本" },
    sample: { en: "Bring back the sample", zh: "恢复示例" },
    language: { en: "Language", zh: "界面语言" },
    unwired: { en: "{name} is a placeholder here. Link it to your own page.", zh: "“{name}”在模板里没有接功能，请连到你自己的页面。" },
  },
  tabs: { label: { en: "Panels", zh: "面板" }, script: { en: "Script", zh: "脚本" }, settings: { en: "Settings", zh: "设置" }, history: { en: "History", zh: "历史" } },
  script: {
    heading: { en: "Script to Voice", zh: "脚本配音" },
    first: {
      en: "\u00a0[softly]\u00a0\u00a0Good evening from Pell Street Library. \u00a0[short pause]\u00a0\u00a0The reading room closes in fifteen minutes. \u00a0[brightly]\u00a0\u00a0To take a book home, bring it to the front desk and we'll stamp it for you.",
      zh: "\u00a0[轻声]\u00a0\u00a0晚上好，这里是佩尔街图书馆。 \u00a0[停顿]\u00a0\u00a0阅览室十五分钟后关门。 \u00a0[明快]\u00a0\u00a0想把书带回家，请拿到前台，我们为您盖章借出。",
    },
    placeholder: { en: "Type or paste what {voice} should say", zh: "写下要{voice}念的话" },
    block: { en: "Text for {voice}, part {n}", zh: "{voice}的台词，第 {n} 段" },
    change: { en: "Change the voice of speaker {n}: {voice}", zh: "更换角色 {n} 的声音：{voice}" },
    swap: { en: "Give part {n} to {voice}", zh: "第 {n} 段改由{voice}念" },
    remove: { en: "Remove part {n}", zh: "删除第 {n} 段" },
    addSpeaker: { en: "Add speaker", zh: "添加角色" },
    addPart: { en: "Add a part", zh: "添加一段" },
    more: { en: "More script below", zh: "下面还有脚本" },
  },
  tags: {
    softly: { en: "softly", zh: "轻声" }, pause: { en: "short pause", zh: "停顿" }, brightly: { en: "brightly", zh: "明快" },
    whisper: { en: "whispers", zh: "耳语" }, laugh: { en: "laughs", zh: "轻笑" }, slower: { en: "slower", zh: "放慢" }, curious: { en: "curious", zh: "好奇" },
  },
  run: {
    version: { en: "Version {n}", zh: "版本 {n}" },
    play: { en: "Play version {n}", zh: "播放版本 {n}" },
    pause: { en: "Pause version {n}", zh: "暂停版本 {n}" },
    like: { en: "Like version {n}", zh: "喜欢版本 {n}" },
    dislike: { en: "Dislike version {n}", zh: "不喜欢版本 {n}" },
    download: { en: "Download version {n} as WAV", zh: "下载版本 {n}（WAV）" },
    saved: { en: "Saved a WAV of the synthetic hum.", zh: "已保存合成哼声的 WAV 文件。" },
    unsaved: { en: "This browser could not make the file.", zh: "当前浏览器无法生成文件。" },
    voicing: { en: "Voicing {n}%", zh: "生成中 {n}%" },
    emptyTitle: { en: "No versions yet", zh: "还没有版本" },
    emptyText: { en: "Write something above, then generate.", zh: "在上方写好脚本，再点生成。" },
    notice: { en: "You get two takes each run and pay for a single one. Keep whichever reads better.", zh: "每次生成两版，只扣一次点数。留下更顺耳的那版。" },
    edited: { en: "The script changed after this run. Generate again to hear the new words.", zh: "脚本在这次生成之后改过。重新生成才能听到新的内容。" },
    stopped: { en: "Stopped. Nothing was charged for the unfinished versions.", zh: "已停止，未完成的版本不扣点数。" },
    tooLong: { en: "The script is over 5,000 characters. Shorten it to generate.", zh: "脚本超过 5,000 字，请删短后再生成。" },
    noCredits: { en: "Not enough credits for this script. They refill on the first.", zh: "点数不够这段脚本使用，每月一日重置。" },
    dismiss: { en: "Close this message", zh: "关闭提示" },
    credits: { en: "{n} credits", zh: "剩余 {n} 点" },
    characters: { en: "{n} / 5,000 characters", zh: "{n} / 5,000 字" },
    autoTag: { en: "Auto-tag", zh: "自动加标签" },
    tagMenu: { en: "Choose a tag to insert", zh: "选择要插入的标签" },
    clearTags: { en: "Remove all tags", zh: "清除全部标签" },
    tagged: { en: "Tags added: {n}", zh: "已加标签：{n}" },
    noneTagged: { en: "Every sentence that needs a tag has one.", zh: "需要标签的句子都已经有了。" },
    generate: { en: "Generate speech", zh: "生成语音" },
    again: { en: "Regenerate speech", zh: "重新生成" },
    stop: { en: "Stop generating", zh: "停止生成" },
  },
  settings: {
    voice: { en: "Voice", zh: "声音" },
    speaker: { en: "Speaker {n}", zh: "角色 {n}" },
    dismiss: { en: "Hide tips", zh: "隐藏推荐" },
    suggest: { en: "Suggest", zh: "推荐声音" },
    matched: { en: "Matched to your script", zh: "适合这段脚本" },
    others: { en: "Show other voices", zh: "换一批声音" },
    hide: { en: "Hide matched voices", zh: "隐藏推荐声音" },
    pick: { en: "Use {voice}", zh: "使用{voice}" },
    model: { en: "Model", zh: "模型" },
    tips: { en: "Writing tips", zh: "写作建议" },
    tipsText: { en: "Put one tag before a sentence, not inside it. Write numbers the way they are spoken.", zh: "标签放在句子前面，不要插在句中。数字按读法写出来。" },
    steady: { en: "Steadiness", zh: "稳定度" }, steadyLow: { en: "Loose", zh: "松弛" }, steadyHigh: { en: "Even", zh: "平稳" },
    steadyText: { en: "Low values let the two versions differ more in rhythm and loudness.", zh: "数值越低，两个版本的节奏和音量差别越大。" },
    like: { en: "Likeness", zh: "贴合度" }, likeLow: { en: "Free", zh: "自由" }, likeHigh: { en: "Close", zh: "贴近" },
    likeText: { en: "High values keep the tone close to the voice you picked.", zh: "数值越高，音色越接近所选的声音。" },
    explain: { en: "Explain {name}", zh: "说明：{name}" },
    language: { en: "Language", zh: "语言" },
    effects: { en: "Audio effects", zh: "音效" },
  },
  models: {
    full: { mark: "C2", name: "Contralto 2", about: { en: "Follows every tag", zh: "完整执行标签" } },
    quick: { mark: "C2", name: "Contralto 2 Quick", about: { en: "Half the wait, plainer reading", zh: "等待减半，读法更平" } },
  },
  speech: { auto: { en: "Auto", zh: "自动" }, english: { en: "English", zh: "英语" }, mandarin: { en: "Mandarin", zh: "普通话" }, spanish: { en: "Spanish", zh: "西班牙语" } },
  effects: { none: { en: "None", zh: "无" }, phone: { en: "Telephone line", zh: "电话音" }, blanket: { en: "Under a blanket", zh: "闷声" } },
  picker: {
    title: { en: "Voice for speaker {n}", zh: "角色 {n} 的声音" },
    back: { en: "Back to settings", zh: "返回设置" },
    search: { en: "Search by name or tone", zh: "按名字或特点查找" },
    all: { en: "All", zh: "全部" }, low: { en: "Low", zh: "低" }, middle: { en: "Middle", zh: "中" }, high: { en: "High", zh: "高" },
    pitch: { en: "Pitch", zh: "音高" },
    hear: { en: "Hear {voice}", zh: "试听{voice}" },
    hush: { en: "Stop {voice}", zh: "停止试听{voice}" },
    use: { en: "Use", zh: "使用" },
    current: { en: "Selected", zh: "已选" },
    taken: { en: "Speaker {n} uses this", zh: "角色 {n} 正在用" },
    none: { en: "No voice fits that search", zh: "没有符合的声音" },
    clear: { en: "Clear search", zh: "清除条件" },
    note: { en: "Samples and results are a hum made in your browser, not recorded speech.", zh: "试听和结果都是浏览器合成的哼声，不是真人录音。" },
    sample: { en: "The kettle is on. Come in and sit down.", zh: "水烧上了，进来坐吧。" },
  },
  history: {
    emptyTitle: { en: "Nothing generated yet", zh: "还没有生成记录" },
    emptyText: { en: "Each run is kept here with the script and settings it used.", zh: "每次生成都会连同脚本和设置保存在这里。" },
    run: { en: "Run {n}", zh: "第 {n} 次" },
    open: { en: "Show in editor", zh: "在编辑区查看" },
    shown: { en: "Shown in editor", zh: "正在查看" },
    restore: { en: "Restore script", zh: "恢复脚本" },
  },
  player: {
    label: { en: "Player", zh: "播放器" },
    empty: { en: "Nothing to play yet", zh: "暂无可播放内容" },
    back: { en: "Back 10 seconds", zh: "后退 10 秒" },
    forward: { en: "Forward 10 seconds", zh: "前进 10 秒" },
    seek: { en: "Position", zh: "播放位置" },
    share: { en: "Share", zh: "分享" },
    collapse: { en: "Collapse player", zh: "收起播放器" },
    expand: { en: "Expand player", zh: "展开播放器" },
  },
  voices: {
    osric: { name: "Osric", about: { en: "Unhurried, Gravelly, Candid", zh: "从容，沙哑，坦率" } },
    maren: { name: "Maren", about: { en: "Audio Drama, Promos & Ads", zh: "广播剧，宣传，广告" } },
    tobiah: { name: "Tobiah", about: { en: "Quick, Sunny, Clear", zh: "轻快，开朗，清楚" } },
    ysolde: { name: "Ysolde", about: { en: "Patient, Warm and Round", zh: "耐心，圆润，柔和" } },
    corvin: { name: "Corvin", about: { en: "Dry, Level, Late Night", zh: "平淡，沉稳，深夜感" } },
    philippa: { name: "Philippa", about: { en: "Lessons, Guides & Tours", zh: "课程，讲解，导览" } },
    anselm: { name: "Anselm", about: { en: "Old, Kind, Storytelling", zh: "年长，和善，讲故事" } },
    wrenna: { name: "Wrenna", about: { en: "Light, Close, Half a Whisper", zh: "轻盈，贴近，近似耳语" } },
  },
};

const CSS = `
@import "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700&display=swap";
:root {
  --ink: #171717; --text: #1c1c1c; --grey: #6b6b6b; --hair: #eeeeee; --edge: #e6e6e6; --wash: #fafafa; --pill: #efefef; --tag: #a244b6; --alarm: #b3261e;
  --font: "Inter", "Noto Sans SC", system-ui, sans-serif;
  font-size: clamp(16px, min(100vw / 90, 100vh / 56.25), 30px);
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { overflow-x: clip; background: #e9ebee; }
body { color: var(--ink); font: 400 .8125rem/1.4 var(--font); -webkit-font-smoothing: antialiased; }
button, input, textarea { font: inherit; color: inherit; background: none; border: 0; border-radius: .5rem; }
button { cursor: pointer; white-space: nowrap; }
button:disabled { cursor: not-allowed; }
svg, img, canvas { display: block; flex: none; }
ul, ol { list-style: none; }
fieldset { min-width: 0; border: 0; }
h1, h2, h3, b { font-size: inherit; font-weight: 500; }
small { font-size: .75rem; }
i { font-style: normal; }
em { font-style: normal; }
:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
.icon { display: grid; place-items: center; width: 1.75rem; height: 1.75rem; flex: none; color: #4d4d4d; transition: background-color .15s; }
.icon:hover:not(:disabled) { background: var(--pill); color: var(--ink); }
.icon[aria-pressed="true"] svg { fill: currentColor; color: var(--ink); }
.icon:disabled, .skip:disabled { opacity: .4; }
.outline { display: inline-flex; align-items: center; justify-content: center; gap: .4375rem; height: 1.9375rem; padding: 0 .6875rem; border: 1px solid var(--edge); border-radius: .5625rem; background: #fff; font-weight: 500; transition: background-color .15s; }
.outline:hover { background: #f5f5f5; }
.orb { border-radius: 50%; }
.line { display: flex; align-items: center; }
.dotted { text-decoration: underline dashed #8f8f8f 1px; text-underline-offset: 2px; }
.play { display: grid; place-items: center; flex: none; border-radius: 50%; background: #0f0f0f; color: #fff; transition: background-color .15s, transform .15s; }
.play:hover:not(:disabled) { background: #3a3a3a; }
.play:active:not(:disabled) { transform: scale(.95); }
.play:disabled { background: #c9c9c9; }

.desk { height: 100vh; height: 100svh; min-height: 35rem; padding: 1.125rem 2rem; background: radial-gradient(circle, #d9dce0 1px, transparent 1.5px) 0 0 / 1.3125rem 1.3125rem, linear-gradient(#f0f2f4, #e4e6e9); }
.window { position: relative; isolation: isolate; display: grid; grid-template: 5.4375rem minmax(0, 1fr) auto / 15.25rem minmax(0, 1fr) minmax(20.625rem, 34.7%); height: 100%; border-radius: .875rem; background: #fff; box-shadow: 0 0 0 1px rgba(20,24,30,.05), 0 .375rem 1.375rem rgba(20,24,30,.08); overflow: hidden; }

.side { grid-area: 1 / 1 / 4 / 2; display: flex; flex-direction: column; min-height: 0; padding: .875rem .75rem .5rem; border-right: 1px solid var(--hair); background: var(--wash); color: var(--grey); font-size: .8438rem; }
.brand { display: flex; align-items: center; gap: .375rem; height: 1.375rem; margin-bottom: .6875rem; padding-left: .5rem; color: #0f0f0f; font: 700 1.0938rem/1.375rem var(--font); letter-spacing: -.035em; }
.brand svg { width: 1.0625rem; height: .8125rem; }
.side nav { flex: 0 1 auto; min-height: 0; overflow-y: auto; scrollbar-width: none; }
.side li { display: grid; align-items: center; height: clamp(1.8125rem, 6vh - 1.2rem, 2.15rem); }
.side li button, .product > button { display: flex; align-items: center; gap: .4375rem; width: 100%; height: 1.9375rem; max-height: 100%; padding-left: .4375rem; border-radius: .5625rem; font-weight: 500; text-align: left; transition: background-color .15s, color .15s; }
.side li button:hover, .product > button:hover { background: #f3f3f3; color: var(--ink); }
.side li button:focus-visible { outline-offset: -2px; }
.side li button[aria-current] { background: var(--pill); color: var(--ink); }
.side h2 { height: 2.5625rem; padding: 1.125rem 0 0 .3125rem; font-weight: 400; line-height: 1.3; }
.invite { display: block; flex: none; width: 13.75rem; margin-top: .5rem; padding: .625rem .625rem 0; border: 1px solid var(--hair); border-bottom: 0; border-radius: .875rem .875rem 0 0; background: linear-gradient(#fff 60%, var(--wash)); text-align: left; white-space: normal; }
.invite i { display: grid; place-items: center; width: 2rem; height: 2rem; border-radius: 50%; background: #f1f1f1; color: #7a7a7a; }
.invite b { display: block; margin-top: .4375rem; color: var(--ink); }
.invite small { display: block; height: 2rem; overflow: hidden; font-size: .75rem; line-height: 1rem; -webkit-mask-image: linear-gradient(rgba(0,0,0,.9), rgba(0,0,0,.08)); mask-image: linear-gradient(rgba(0,0,0,.9), rgba(0,0,0,.08)); }
.product { display: flex; align-items: center; flex: none; height: 2.125rem; margin-top: 2px; }
.product > button { width: auto; flex: 1; min-width: 0; }
.product > button i { width: .875rem; height: .875rem; flex: none; border-radius: .25rem; background: radial-gradient(circle at 25% 85%, #e2503a, transparent 55%), linear-gradient(135deg, #f0893b, #f6a94c); }
.lang { display: flex; flex: none; gap: 1px; }
.lang button { height: 1.625rem; padding: 0 .375rem; border-radius: .4375rem; color: var(--grey); font-size: .75rem; font-weight: 500; }
.lang button:hover { color: var(--ink); }
.lang button[aria-pressed="true"] { background: #ececec; color: var(--ink); }

.top { grid-area: 1 / 2 / 2 / 4; display: grid; grid-template-columns: minmax(0, 1fr) 15.25rem minmax(0, 1fr); align-items: center; padding: 2.9375rem .75rem 0 .6875rem; align-content: start; border-bottom: 1px solid var(--hair); }
.top > .fold { grid-area: 1 / 1; }
.top .burger { display: none; }
.top h1 { grid-area: 1 / 1; margin-left: 2.625rem; font-size: .875rem; white-space: nowrap; }
.search { grid-area: 1 / 2; position: relative; display: flex; align-items: center; gap: .25rem; height: 1.9375rem; padding: 0 .4375rem 0 .5625rem; border: 1px solid var(--edge); border-radius: .625rem; }
.search:focus-within { border-color: #8a8a8a; }
.search > svg { color: #767676; }
.search input { flex: 1; min-width: 0; height: 100%; padding-left: .1875rem; outline: none; }
input::placeholder, textarea::placeholder { color: #707070; opacity: 1; }
kbd { display: grid; place-items: center; width: 1.1875rem; height: 1.0625rem; border: 1px solid #d8d8d8; border-radius: .3125rem; background: #fcfcfc; color: #4d4d4d; font: 500 .625rem/1 var(--font); }
.defs { position: absolute; width: 0; height: 0; }
.tools { grid-area: 1 / 3; display: flex; justify-content: flex-end; gap: .4375rem; }
.top .lang { display: none; }
.ask svg { color: transparent; }
.square { width: 1.9375rem; padding: 0; }

.pop { position: relative; }
.bell > button, .account > button { display: grid; place-items: center; width: 1.9375rem; height: 1.9375rem; border: 1px solid var(--edge); border-radius: .5625rem; transition: background-color .15s; }
.bell > button:hover { background: #f5f5f5; }
.bell > button span { position: relative; }
.bell > button i { position: absolute; top: -1px; right: -1px; width: .375rem; height: .375rem; border-radius: 50%; background: #1d7bff; box-shadow: 0 0 0 1px #fff; }
.account { margin-left: 2px; }
.account > button { position: relative; border-radius: 50%; border: 2px solid #cfcfcf; background: #e9e9e9; background-clip: content-box; padding: 2px; color: #4d4d4d; }
.account > button::after { content: ""; position: absolute; top: -.1563rem; left: calc(50% + .1875rem); width: .25rem; height: .25rem; border-radius: 50%; background: #2b2b2b; }
.sheet { position: absolute; z-index: 9; top: calc(100% + .375rem); right: 0; min-width: 13.75rem; padding: .3125rem; border: 1px solid var(--edge); border-radius: .75rem; background: #fff; box-shadow: 0 .625rem 1.875rem rgba(0,0,0,.12); animation: sheet .16s ease-out; }
.up > .sheet { top: auto; bottom: calc(100% + .375rem); }
@keyframes sheet { from { opacity: 0; transform: translateY(.25rem); } }
.sheet p { max-width: 17.5rem; padding: .5rem .5625rem; text-wrap: pretty; }
.search .sheet { left: 0; right: auto; width: 20rem; }
.option { display: flex; align-items: center; gap: .5625rem; width: 100%; min-height: 2rem; padding: .3125rem .5625rem; font-weight: 500; text-align: left; }
.option:hover { background: #f3f3f3; }
.option > span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.option small { color: var(--grey); font-weight: 400; }
.option span small { display: block; }
.tagword { color: var(--tag); }
.phone-tabs { display: none; }

.editor { grid-area: 2 / 2; display: flex; flex-direction: column; min-width: 0; min-height: 0; padding: 2.8125rem 2.875rem 2.75rem; }
.script { position: relative; display: flex; flex: 0 1 auto; flex-direction: column; min-height: 3.75rem; }
.scroll { flex: 0 1 auto; min-height: 0; margin: -.25rem -.5rem; padding: .25rem .5rem; overflow-y: auto; scrollbar-width: thin; scrollbar-color: #c4c4c4 transparent; }
.more .scroll { -webkit-mask-image: linear-gradient(to top, transparent, #000 2.5rem); mask-image: linear-gradient(to top, transparent, #000 2.5rem); }
.down { position: absolute; left: 50%; bottom: 0; display: flex; align-items: center; gap: .25rem; height: 1.625rem; padding: 0 .5625rem 0 .6875rem; border: 1px solid var(--edge); border-radius: .8125rem; background: #fff; box-shadow: 0 .1875rem .625rem rgba(0,0,0,.1); font-size: .75rem; font-weight: 500; transform: translateX(-50%); }
.block + .block { margin-top: 1.125rem; }
.who { display: flex; align-items: center; gap: .25rem; }
.chip { display: flex; align-items: center; gap: .375rem; min-width: 0; height: 1.9375rem; margin-right: auto; padding: 0 .5625rem; border: 1px solid var(--edge); border-radius: .625rem; font-weight: 500; transition: background-color .15s; }
.chip:hover { background: #f7f7f7; }
.chip span { overflow: hidden; text-overflow: ellipsis; }
.field { position: relative; margin-top: .75rem; font-size: .9375rem; line-height: 1.425rem; color: var(--text); }
.paint, .field textarea { display: block; width: 100%; font: 400 .9375rem/1.425rem var(--font); letter-spacing: 0; white-space: pre-wrap; overflow-wrap: break-word; }
.field textarea { position: absolute; inset: 0; height: 100%; resize: none; overflow: hidden; outline: none; border-radius: 0; -webkit-text-fill-color: transparent; caret-color: var(--ink); }
.field textarea::placeholder { -webkit-text-fill-color: #707070; }
.field textarea::selection { background: rgba(166,61,187,.2); }
.field mark { background: none; color: inherit; }
.field .tag { padding: 2px 0; border-radius: .4375rem; box-shadow: inset 0 0 0 1px #e7e2e9; color: var(--tag); -webkit-text-stroke: .2px currentColor; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
.field .now { background: #f8effa; }
.field .word { border-radius: .1875rem; background: #e9e9e9; box-shadow: 0 0 0 1.5px #e9e9e9; }

.divider { display: flex; align-items: center; gap: .5625rem; flex: none; margin-top: .6875rem; }
.divider::before, .divider::after { content: ""; flex: 1; height: 1px; background: var(--hair); }
.divider button { display: flex; align-items: center; gap: .4375rem; height: 2rem; padding: 0 .625rem; font-weight: 500; transition: background-color .15s; }
.divider button:hover { background: #f3f3f3; }
.bottom { flex: none; margin-top: auto; padding-top: 1rem; }

.versions { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.version { position: relative; display: flex; align-items: center; height: 3.9375rem; padding: 0 .9375rem; border: 1px solid var(--edge); border-radius: .875rem; }
.version legend { position: absolute; top: -.5625rem; left: .625rem; padding: 0 .3125rem; background: #fff; color: var(--grey); font-size: .75rem; line-height: 1.0625rem; }
.version .play { width: 1.9375rem; height: 1.9375rem; }
.bars { position: relative; flex: 1 1 6.0625rem; min-width: 2.5rem; max-width: 6.0625rem; height: 2rem; margin-left: .75rem; }
.wave { position: absolute; inset: 0; width: 100%; height: 100%; }
.version .acts { display: flex; align-items: center; margin-left: auto; }
.save { position: relative; margin-left: .3125rem; color: var(--ink); }
.save::before { content: ""; position: absolute; left: -.1875rem; top: .375rem; bottom: .375rem; width: 1px; background: var(--edge); }
.voicing { margin-left: auto; color: var(--grey); font-size: .75rem; font-variant-numeric: tabular-nums; white-space: nowrap; }
.versions.none { display: block; height: 3.9375rem; padding: .6875rem 1rem; border: 1px dashed #cfcfcf; border-radius: .875rem; }
.none p { color: var(--grey); font-size: .75rem; }
.notice { display: flex; align-items: center; gap: .4375rem; min-height: 2.3125rem; margin-top: .8125rem; padding: .3125rem .3125rem .3125rem .5625rem; border-radius: .6875rem; background: #ececec; font-size: .75rem; font-weight: 500; }
.notice p { flex: 1; line-height: 1rem; text-wrap: pretty; }
.notice .icon { width: 1.625rem; height: 1.625rem; }
.notice .icon:hover { background: #dedede; }
.alarm { background: #fbeae8; color: var(--alarm); }
.foot { display: flex; align-items: center; justify-content: space-between; gap: .5rem; margin-top: 1.0625rem; }
.counts { display: flex; align-items: center; gap: .75rem; color: var(--grey); font-size: .75rem; white-space: nowrap; }
.counts svg { width: 1rem; height: 1rem; margin-right: -.25rem; transform: rotate(-90deg); }
.counts circle { fill: none; stroke: #dcdcdc; stroke-width: 1.6; }
.counts circle + circle { stroke: #4d4d4d; }
.over { color: var(--alarm); }
.split { display: flex; align-items: center; flex: none; height: 2.125rem; margin-left: auto; border: 1px solid var(--edge); border-radius: .6875rem; font-size: .8438rem; }
.split > button, .split .pop > button { display: flex; align-items: center; gap: .4375rem; height: 2rem; padding: 0 .625rem; font-weight: 500; }
.split > button { padding-right: .625rem; }
.split > button svg { color: var(--tag); }
.split .pop > button { padding: 0 .5625rem; }
.split .pop::before { content: ""; position: absolute; left: 0; top: .5rem; bottom: .5rem; width: 1px; background: var(--edge); }
.split button:hover:not(:disabled) { background: #f5f5f5; }
.split button:disabled { color: #8a8a8a; }
.split .sheet { font-size: .8125rem; min-width: 10.625rem; }
.main { display: flex; align-items: center; justify-content: center; gap: .5rem; flex: none; height: 2.125rem; min-width: 9.1875rem; padding: 0 .6875rem; border-radius: .6875rem; background: #444; color: #fff; font-size: .8438rem; font-weight: 500; transition: background-color .15s; }
.main:hover:not(:disabled) { background: #171717; }
.main:disabled { background: #e3e3e3; color: #6b6b6b; }

.panel { grid-area: 2 / 3; display: flex; flex-direction: column; min-width: 0; min-height: 0; border-left: 1px solid var(--hair); }
.tabs { display: flex; gap: .875rem; flex: none; margin: 0 1.1875rem; border-bottom: 1px solid var(--hair); }
.tabs button { height: 3.125rem; padding-top: .625rem; margin-bottom: -1px; border-bottom: 2px solid transparent; border-radius: 0; color: var(--grey); font-weight: 500; }
.tabs button:hover { color: var(--ink); }
.tabs button[aria-pressed="true"] { border-color: #3a3a3a; color: var(--ink); }
.tabs button:focus-visible { outline-offset: -.1875rem; }
.body { flex: 1; min-height: 0; padding: 1.25rem 1.1875rem .1875rem; overflow-y: auto; scrollbar-width: thin; scrollbar-color: #d0d0d0 transparent; }
.body h2, .slider label { font-size: .8125rem; font-weight: 500; line-height: 1.5rem; }
.voice-head h2, .model-head h2 { flex: 1; }
.suggest { display: flex; align-items: center; gap: .3125rem; height: 1.5rem; font-size: .75rem; font-weight: 500; }
.suggest svg { color: #2f86d6; }
.suggest span, .tips > button span { border-bottom: 1px solid #555; line-height: .875rem; }
.suggest:hover span, .tips > button:hover span { border-color: transparent; }
.voicebox { margin-top: .375rem; padding: .3125rem; border: 1px solid var(--hair); border-radius: .75rem; background: #f9f9f9; }
.chosen { display: flex; align-items: center; gap: .5rem; width: 100%; height: 2.375rem; padding: 0 .8125rem 0 .6875rem; border: 1px solid var(--edge); border-radius: .5625rem; background: #fff; font-weight: 500; text-align: left; }
.chosen + .chosen { margin-top: .3125rem; }
.chosen:hover, .model > button:hover { background: #fcfcfc; }
.chosen span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.chosen small { color: var(--grey); font-weight: 400; }
.chosen svg, .choice > button svg, .model > button svg, .slider .icon { color: #808080; }
.matched { height: 2.875rem; padding: .375rem .375rem 0 .4375rem; color: var(--grey); }
.matched p { display: flex; align-items: center; gap: .5rem; flex: 1; }
.matched .icon { width: 1.625rem; height: 1.625rem; }
.voicebox li button { display: flex; align-items: center; gap: .6875rem; width: 100%; height: 2.8563rem; padding: 0 .5rem 0 .4375rem; font-weight: 500; text-align: left; }
.voicebox li button:hover { background: #f0f0f0; }
.voicebox li span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.voicebox li small { display: flex; align-items: center; gap: .3125rem; font-size: .8125rem; font-weight: 400; }
.model-head { margin-top: 1.25rem; }
.tips > button { display: flex; align-items: center; gap: .1875rem; height: 1.5rem; font-weight: 500; }
.tips .sheet { font-weight: 400; }
.model { margin: .3125rem -2px 0; }
.model > button { display: flex; align-items: center; gap: .5rem; width: 100%; height: 2.6875rem; padding: 0 .9375rem 0 .75rem; border: .1875rem solid transparent; border-radius: .75rem; background: linear-gradient(#fff, #fff) padding-box, linear-gradient(90deg, #ececec 44%, rgba(236,236,236,0) 74%) border-box, radial-gradient(6.875rem 1.75rem at 94% 0, #e8a072, transparent) border-box, radial-gradient(8.125rem 1.625rem at 94% 100%, #713224, transparent) border-box, linear-gradient(#c4583f, #b9523b) border-box; font-weight: 500; text-align: left; }
.model > button b { padding: 0 .375rem; border: 1.5px solid currentColor; border-radius: .5625rem; font-size: .625rem; font-weight: 700; line-height: .8125rem; }
.model > button span { flex: 1; }
.model .sheet { left: 0; }
.slider { padding-top: 1.375rem; }
.model + .slider { padding-top: 1.25rem; }
.slider .icon { margin-left: auto; margin-right: -.25rem; width: 1.625rem; height: 1.5rem; }
.slider .icon svg, .choice svg { transition: transform .15s; }
.slider .icon[aria-expanded="true"] svg { transform: rotate(180deg); }
.ends { display: flex; justify-content: space-between; margin-bottom: 1px; color: var(--grey); font-size: .75rem; line-height: 1.1875rem; }
input[type="range"] { appearance: none; display: block; width: 100%; height: .875rem; border-radius: .4375rem; cursor: pointer; background: linear-gradient(90deg, #2b2b2b var(--v), #e4e4e4 0) center / 100% .2188rem no-repeat; }
input[type="range"]::-webkit-slider-thumb { appearance: none; width: .75rem; height: .75rem; border-radius: 50%; background: #2b2b2b; }
input[type="range"]::-moz-range-thumb { width: .75rem; height: .75rem; border: 0; border-radius: 50%; background: #2b2b2b; }
.hint { padding-top: .375rem; color: var(--grey); font-size: .75rem; text-wrap: pretty; }
.choice { margin-top: .625rem; }
.slider + .choice { margin-top: 1rem; }
.choice > button { display: flex; align-items: center; gap: .5625rem; width: 100%; height: 2.4375rem; font-weight: 500; text-align: left; }
.choice > button > span { flex: 1; }
.choice em { padding: 0 .6875rem; border-radius: .8125rem; background: #f2f2f2; line-height: 1.5625rem; }
.choice .sheet { bottom: calc(100% - 2px); }

.picker .head { gap: .25rem; margin-left: -.375rem; }
.find { display: flex; align-items: center; gap: .4375rem; height: 2.25rem; margin-top: .75rem; padding: 0 .6875rem; border: 1px solid var(--edge); border-radius: .6875rem; color: #707070; }
.find:focus-within { border-color: #8a8a8a; }
.find input { flex: 1; min-width: 0; height: 100%; outline: none; color: var(--ink); }
.pitches { display: flex; gap: .375rem; margin: .625rem 0 .5rem; }
.pitches button { height: 1.75rem; padding: 0 .75rem; border-radius: .875rem; background: #f2f2f2; font-weight: 500; }
.pitches button:hover { background: #e8e8e8; }
.pitches button[aria-pressed="true"] { background: #2b2b2b; color: #fff; }
.voices li { display: flex; align-items: center; gap: .6875rem; height: 3.375rem; border-bottom: 1px solid #f1f1f1; }
.voices p { flex: 1; min-width: 0; }
.voices b, .voices small { display: block; overflow: hidden; line-height: 1.0625rem; text-overflow: ellipsis; white-space: nowrap; }
.voices small { color: var(--grey); }
.voices .taken { color: var(--tag); }
.hear { position: relative; border-radius: 50%; color: #fff; }
.hear svg { position: absolute; inset: 0; margin: auto; filter: drop-shadow(0 0 2px rgba(0,0,0,.7)); }
.voices .outline { height: 1.8125rem; }
.mine { display: flex; align-items: center; gap: .3125rem; color: var(--grey); font-size: .75rem; }
.empty { display: grid; justify-items: start; gap: .375rem; padding: 1.625rem 0; }
.empty p { color: var(--grey); text-wrap: pretty; }
.run + .run { margin-top: 1.125rem; padding-top: 1rem; border-top: 1px solid var(--hair); }
.run h2 { flex: 1; }
.cast { display: flex; align-items: center; gap: .375rem; color: var(--grey); font-size: .75rem; }
.run > p { margin: 2px 0 1rem; overflow: hidden; color: var(--grey); text-overflow: ellipsis; white-space: nowrap; }
.run .version { height: 3.375rem; }
.run .version + .version { margin-top: .875rem; }
.run .bars { max-width: none; margin-right: .625rem; }
.after { gap: .5rem; min-height: 1.8125rem; margin-top: .625rem; color: var(--grey); font-size: .75rem; }
.after .outline { height: 1.8125rem; color: var(--ink); }

.player { grid-area: 3 / 2 / 4 / 4; position: relative; display: grid; grid-template-columns: minmax(0, 1fr) 28.0625rem minmax(0, 1fr); grid-template-rows: 3.375rem 1.25rem; height: 4.75rem; border-top: 1px solid var(--hair); }
.clip { grid-area: 1 / 1; padding: 1.3125rem 0 0 1rem; }
.clip b, .clip small { display: block; line-height: 1.25rem; }
.clip b { max-width: 17rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.clip small { margin-top: 1px; color: var(--grey); }
.moves { grid-area: 1 / 2; display: flex; align-items: center; justify-content: center; gap: .625rem; padding-top: .4375rem; }
.moves .play { width: 2.375rem; height: 2.375rem; }
.skip { position: relative; width: 1.875rem; height: 2rem; }
.skip:hover:not(:disabled) { background: var(--pill); }
.skip svg { margin: -.5rem auto 0; }
.skip i { position: absolute; left: 0; right: 0; bottom: .4375rem; font-size: .5625rem; font-weight: 700; line-height: .5625rem; text-align: center; }
.timeline { grid-area: 2 / 2; position: relative; display: flex; align-items: center; }
.timeline span { position: absolute; right: calc(100% + .875rem); color: var(--grey); font-size: .75rem; font-variant-numeric: tabular-nums; }
.timeline span:last-child { right: auto; left: calc(100% + .875rem); }
.timeline input { background: linear-gradient(90deg, #2b2b2b var(--v), #cfcfcf 0) center / 100% .25rem no-repeat; }
.timeline input::-webkit-slider-thumb { opacity: 0; }
.timeline input:hover::-webkit-slider-thumb, .timeline input:focus-visible::-webkit-slider-thumb { opacity: 1; }
.player > .acts .icon { color: var(--ink); }
.player > .acts { grid-area: 1 / 3 / 3 / 4; display: flex; align-items: center; justify-content: flex-end; gap: .875rem; padding-right: 1.1875rem; }
.player > .acts .icon:last-child svg { transition: transform .2s; }
.small .player { grid-template-rows: 3.375rem 0; height: 3.375rem; }
.small .timeline { visibility: hidden; }
.small .clip { padding-top: .4375rem; }
.small .moves { padding-top: 0; }
.small .player > .acts .icon:last-child svg { transform: rotate(180deg); }

.drawer { display: none; }
html[lang="zh-CN"] .paint, html[lang="zh-CN"] .field textarea { word-break: keep-all; text-spacing-trim: space-all; }
html[lang="zh-CN"] .brand { letter-spacing: -.035em; }

@media (min-width: 1181px) {
  .rail { grid-template-columns: 3.875rem minmax(0, 1fr) minmax(20.625rem, 34.7%); }
}
@media (min-width: 1000px) {
  .rail .side li button, .rail .product > button { width: 2.3125rem; }
  .rail .side li button span, .rail .product span, .rail .brand span, .rail .invite, .rail .side .lang { display: none; }
  .rail .side h2 { overflow: hidden; color: transparent; }
  .rail .top .lang { display: flex; align-items: center; }
}
@media (max-height: 850px) and (min-width: 1000px) {
  .editor { padding-block: 2.125rem 1.625rem; }
  .body { padding-top: .75rem; }
  .top { padding-top: 1.8125rem; }
  .window { grid-template-rows: 4.375rem minmax(0, 1fr) auto; }
  .model-head { margin-top: .75rem; }
  .slider, .model + .slider { padding-top: .75rem; }
  .slider + .choice { margin-top: .5rem; }
  .choice { margin-top: 0; }
}
@media (max-height: 790px) and (min-width: 1000px) { .invite { display: none; } .product { margin-top: auto; } }
@media (max-width: 1360px) {
  .desk { padding-inline: 1.5rem; }
  .editor { padding-inline: 1.75rem; }
  .counts { gap: .625rem; }
}
@media (max-width: 1400px) and (min-width: 1000px) {
  .top { grid-template-columns: minmax(0, 1fr) 13.875rem minmax(0, 1fr); }
  .counts { display: grid; grid-template-columns: 1rem auto; gap: 0 .5625rem; line-height: 1.0625rem; }
  .counts svg { grid-row: 1 / 3; margin: 0; align-self: center; }
}
@media (max-width: 1180px) {
  .desk { padding-inline: 1rem; }
  .window { grid-template-columns: 3.875rem minmax(0, 1fr) 23.5rem; }
  .voicebox li small svg { display: none; }
  .side li button, .product > button { width: 2.3125rem; flex: none; }
  .side:not(.drawer) li button span, .side:not(.drawer) .product span, .side:not(.drawer) .brand span, .side:not(.drawer) .invite, .side:not(.drawer) .lang { display: none; }
  .side:not(.drawer) h2 { overflow: hidden; color: transparent; }
  .product { margin-top: auto; }
  .top .lang { display: flex; align-items: center; }
  .top .fold { display: none; }
  .top h1 { margin-left: .875rem; }
  .top { grid-template-columns: auto minmax(8.75rem, 13.75rem) 1fr; column-gap: 1.25rem; }
  .player { grid-template-columns: minmax(0, 1fr) 23.75rem minmax(0, 1fr); }
}
@media (max-width: 999px) {
  .desk { padding: .875rem 1.25rem; }
  .window, .window.rail { grid-template: 3.5rem auto minmax(0, 1fr) auto / minmax(0, 1fr); }
  .side:not(.drawer), .top .text, .top .square, .top .fold { display: none; }
  .top { grid-area: 1 / 1; display: flex; gap: .5rem; padding: 0 .75rem 0 .5rem; border: 0; }
  .top .burger { display: grid; width: 2.5rem; height: 2.5rem; }
  .top h1 { flex: 1; margin: 0; font-size: .9375rem; }
  .search { flex: 0 1 15rem; }
  .top .lang button { height: 2.125rem; padding: 0 .5625rem; font-size: .8125rem; }
  .bell > button, .account > button { width: 2.125rem; height: 2.125rem; }
  .phone-tabs { grid-area: 2 / 1; display: flex; gap: 1.25rem; padding: 0 1.25rem; border-bottom: 1px solid var(--hair); }
  .phone-tabs button { height: 2.625rem; margin-bottom: -1px; border-bottom: 2px solid transparent; border-radius: 0; color: var(--grey); font-size: .875rem; font-weight: 500; }
  .phone-tabs button[aria-pressed="true"] { border-color: #3a3a3a; color: var(--ink); }
  .editor, .panel { grid-area: 3 / 1; }
  .editor { padding: 1.5rem 2rem; }
  .panel { border: 0; }
  .voicebox li small svg { display: block; }
  .panel .tabs, .on-script .panel, .on-panel .editor { display: none; }
  .body { padding: 1.25rem 2rem; }
  .player { grid-area: 4 / 1; }
  .drawer[open] { display: flex; }
  .drawer { position: fixed; inset: 0 auto 0 0; width: 17.5rem; height: 100%; max-width: none; max-height: none; padding: 1rem .875rem; border: 0; border-radius: 0 1.125rem 1.125rem 0; animation: drawer .22s cubic-bezier(.2,.8,.2,1); }
  .drawer::backdrop { background: rgba(20,22,26,.4); }
  .drawer .shut { position: absolute; top: .5625rem; right: .625rem; width: 2.25rem; height: 2.25rem; }
  .drawer .product > button { flex: 1; width: auto; }
  .drawer li button { width: 100%; }
  .drawer .invite { width: 100%; margin-top: auto; }
  .drawer .invite small { height: auto; padding-bottom: .5rem; -webkit-mask-image: none; mask-image: none; }
  .drawer .product { margin-top: 2px; }
  @keyframes drawer { from { transform: translateX(-100%); } }
}
@media (max-width: 640px) {
  .desk { padding: 0; min-height: 37.5rem; background: #fff; }
  .window { border-radius: 0; box-shadow: none; }
  .search, .bell { display: none; }
  .top { padding-right: 1rem; }
  .phone-tabs { padding: 0 1rem; }
  .editor { padding: 1rem 1rem .75rem; }
  .body { padding: .875rem 1rem; }
  .chip { height: 2.125rem; }
  .who .icon { width: 2.125rem; height: 2.125rem; }
  .paint, .field textarea { font-size: 1rem; line-height: 1.5625rem; }
  .divider { margin-top: .375rem; }
  .divider button { height: 2.5rem; }
  .versions { grid-template-columns: 1fr; gap: .875rem; }
  .version { height: 3.5rem; padding: 0 .5rem 0 .75rem; }
  .version .play { width: 2.25rem; height: 2.25rem; }
  .bars { max-width: none; margin-right: .625rem; }
  .version .icon { width: 2.125rem; height: 2.25rem; }
  .bottom { padding-top: .625rem; }
  .notice { margin-top: .625rem; }
  .notice .icon { width: 2.125rem; height: 1.875rem; }
  .foot { flex-wrap: wrap; gap: .5625rem; margin-top: .625rem; }
  .counts { flex: 1 0 100%; }
  .foot .split { height: 2.75rem; margin: 0; }
  .split > button, .split .pop > button { height: 2.625rem; }
  .split .sheet { left: auto; right: 0; }
  .foot .main { flex: 1; height: 2.75rem; }
  .chosen, .model > button { height: 2.75rem; }
  .voicebox li button { gap: .5rem; }
  .body .icon { width: 2.125rem; height: 2.125rem; }
  .voices .outline, .after .outline, .pitches button { height: 2.125rem; }
  .pitches button { border-radius: 1.0625rem; }
  .player, .small .player { grid-template: 3.25rem 1.625rem / minmax(0, 1fr) auto auto; height: auto; padding: 0 .625rem .375rem 0; }
  .clip, .small .clip { grid-area: 1 / 1; padding-top: .5rem; }
  .moves { grid-area: 1 / 2; gap: 2px; padding: .25rem 0 0; }
  .moves .play { width: 2.625rem; height: 2.625rem; }
  .skip { width: 2.125rem; height: 2.375rem; }
  .player > .acts .icon { color: var(--ink); }
.player > .acts { grid-area: 1 / 3; gap: 0; padding: .25rem 0 0; }
  .player > .acts .icon { width: 2.25rem; height: 2.375rem; }
  .player > .acts .icon:first-child, .player > .acts .icon:last-child { display: none; }
  .timeline, .small .timeline { grid-area: 2 / 1 / 3 / 4; visibility: visible; gap: .625rem; padding: 0 .375rem 0 1rem; }
  .timeline span, .timeline span:last-child { position: static; }
}
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0s !important; transition-duration: 0s !important; scroll-behavior: auto !important; } }
`;

type Lang = "en" | "zh";
type Text = { en: string; zh: string };
type Words = Text | string;
type Slot = 0 | 1;
type VoiceId = keyof typeof CONTENT.voices;
type TagId = keyof typeof CONTENT.tags;
type NavId = "home" | "voices" | "projects" | "chains" | "director" | "addons" | "library" | "script" | "builder" | "foley" | "pictures" | "filter" | "swap" | "scores" | "transcripts" | "retell" | "longreads" | "all";
type Pitch = "low" | "middle" | "high";

type Block = { id: number; slot: Slot; text: Words };
type Settings = { model: keyof typeof CONTENT.models; steady: number; like: number; speech: keyof typeof CONTENT.speech; effect: keyof typeof CONTENT.effects };
type Cast = [VoiceId, VoiceId | null];
type Take = {
  id: string; run: number; cost: number; n: number; seed: number; blocks: Block[]; cast: Cast; settings: Settings; rating: "like" | "dislike" | null;
  status: { kind: "voicing"; startedAt: number; ms: number } | { kind: "ready" };
};
type Message = { words: Words; values?: Record<string, string | number> };
type State = { blocks: Block[]; nextId: number; cast: Cast; settings: Settings; takes: Take[]; run: number; shown: number; selected: string; credits: number; message: Message | null };

const VOICES: Record<VoiceId, { pitch: Pitch; hz: number; throat: number; uses: string; seed: number; colors: [string, string, string] }> = {
  osric: { pitch: "low", hz: 92, throat: 0.86, uses: "1.2M", seed: 2.2, colors: ["#2b1a17", "#c98a6a", "#4a2c24"] },
  maren: { pitch: "middle", hz: 176, throat: 1.06, uses: "84.3K", seed: 0.6, colors: ["#8fb4e8", "#9aa585", "#dfe7f1"] },
  tobiah: { pitch: "middle", hz: 138, throat: 1, uses: "2.7M", seed: 3.1, colors: ["#5d7f52", "#c5b48c", "#8fb39a"] },
  ysolde: { pitch: "middle", hz: 190, throat: 1.1, uses: "640.8K", seed: 5.4, colors: ["#2f7a70", "#9ec4b4", "#4c6f63"] },
  corvin: { pitch: "low", hz: 104, throat: 0.9, uses: "318.5K", seed: 7.7, colors: ["#3b4463", "#a9a3c4", "#6b7899"] },
  philippa: { pitch: "high", hz: 212, throat: 1.15, uses: "95.1K", seed: 1.4, colors: ["#d98f73", "#f0d9b8", "#b96a78"] },
  anselm: { pitch: "low", hz: 116, throat: 0.94, uses: "1.9M", seed: 4.3, colors: ["#8a6a3c", "#e0c48a", "#5c6b4a"] },
  wrenna: { pitch: "high", hz: 226, throat: 1.2, uses: "402.6K", seed: 6.2, colors: ["#b58bc4", "#f0dfe8", "#7f8fc9"] },
};
const VOICE_IDS = Object.keys(VOICES) as VoiceId[];
const TAG_IDS = Object.keys(CONTENT.tags) as TagId[];
const MAX_CHARACTERS = 5000;
const START_CREDITS = 9400;

/* ---- language ---- */
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const say = (words: Words, lang: Lang, values: Record<string, string | number> = {}) =>
  (typeof words === "string" ? words : words[lang] ?? words.en).replace(/\{(\w+)\}/g, (whole, key) => String(key === "brand" ? CONTENT.brand : values[key] ?? whole));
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
// The no-break spaces inside a tag make room for its outline; a second one after it keeps the tag on the line of the words it directs.
const TAG = /\u00a0?\[([^[\]\n]{1,28})\]\u00a0?/g;
const plain = (text: string) => text.replace(/\u00a0(?=\[)|(?<=\])\u00a0/g, "");
type Piece = { kind: "word" | "tag"; id?: TagId; s: number; e: number };
type Beat = { block: number; slot: Slot; s: number; e: number; t0: number; t1: number; kind: "word" | "laugh"; syllables: number; loud: number; bend: number; breath: boolean };
type Plan = { beats: Beat[]; length: number; seed: number };

const TAG_BY_NAME = new Map(TAG_IDS.flatMap((id) => [[CONTENT.tags[id].en, id], [CONTENT.tags[id].zh, id]] as [string, TagId][]));
const segmenter = new Intl.Segmenter("zh", { granularity: "word" });
function readPieces(text: string): Piece[] {
  const out: Piece[] = [];
  let at = 0;
  const words = (from: number, to: number) => {
    for (const p of segmenter.segment(text.slice(from, to))) if (p.isWordLike) out.push({ kind: "word", s: from + p.index, e: from + p.index + p.segment.length });
  };
  for (const m of text.matchAll(TAG)) {
    words(at, m.index);
    at = m.index + m[0].length;
    out.push({ kind: "tag", id: TAG_BY_NAME.get(m[1].trim().toLowerCase()), s: m.index, e: at });
  }
  words(at, text.length);
  return out;
}
function rand(seed: number, i: number) {
  let x = Math.imul(seed ^ (i * 374761393), 668265263);
  x = Math.imul(x ^ (x >>> 13), 1274126177);
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
}
function makePlan(blocks: { slot: Slot; text: string }[], s: Settings, seed: number): Plan {
  const beats: Beat[] = [];
  const spread = (100 - s.steady) / 100;
  let t = 0.12;
  blocks.forEach((b, block) => {
    const pieces = readPieces(b.text);
    let loud = 0.85, slow = 1, breath = false, lift = 1;
    pieces.forEach((p, i) => {
      if (p.kind === "tag") {
        if (p.id === "pause") { t += 0.55; return; }
        loud = p.id === "softly" ? 0.6 : p.id === "whisper" ? 0.4 : p.id === "brightly" ? 1 : loud;
        breath = p.id === "whisper";
        lift = p.id === "brightly" ? 1.12 : p.id === "curious" ? 1.07 : 1;
        slow = p.id === "slower" ? 1.4 : 1;
        if (p.id === "laugh") { beats.push({ block, slot: b.slot, s: p.s, e: p.e, t0: t, t1: t + 0.7, kind: "laugh", syllables: 4, loud: loud * 0.7, bend: 1, breath: false }); t += 0.85; }
        return;
      }
      const word = b.text.slice(p.s, p.e), han = /\p{Script=Han}/u.test(word), r = rand(seed, beats.length * 3 + block);
      const syllables = han ? word.length : Math.max(1, Math.round(word.length / 3));
      const d = syllables * (han ? 0.19 : 0.15) * slow * (1 + (r - 0.5) * spread * 0.8);
      beats.push({ block, slot: b.slot, s: p.s, e: p.e, t0: t, t1: t + d, kind: "word", syllables, loud: loud * (1 + (r - 0.6) * spread), bend: lift * (1 + (rand(seed, i + 77) - 0.5) * (0.12 + spread * 0.5)), breath });
      const after = b.text.slice(p.e, pieces[i + 1]?.s ?? b.text.length);
      t += d + (/[.?!。？！…\n]/.test(after) ? 0.3 : /[,;:，；：、]/.test(after) ? 0.16 : 0.03);
    });
    if (pieces.length) t -= 0.2;
  });
  return { beats, length: Math.max(t, 0.5), seed };
}
const planCache = new WeakMap<Take, Partial<Record<Lang, Plan>>>();
function planOf(take: Take, lang: Lang): Plan {
  const cached = planCache.get(take) ?? {};
  planCache.set(take, cached);
  return (cached[lang] ??= makePlan(take.blocks.map((b) => ({ slot: b.slot, text: say(b.text, lang) })), take.settings, take.seed));
}
// Each bar covers one slice of time. Its height is how loud and how full of speech that slice is.
function barsOf(plan: Plan, count: number) {
  const slice = plan.length / count;
  return Array.from({ length: count }, (_, i) => {
    const from = i * slice, to = from + slice;
    let heard = 0, loud = 0;
    for (const b of plan.beats) {
      const part = Math.min(to, b.t1) - Math.max(from, b.t0);
      if (part > 0) { heard += part; loud = Math.max(loud, b.loud); }
    }
    return Math.min(1, (0.25 + 0.75 * Math.min(1, (heard / slice) * 1.25)) * (0.5 + loud * 0.5) * (0.6 + 0.5 * rand(plan.seed, i + 9)) * Math.min(1, 0.45 + 0.18 * (count - 1 - i))) * (heard / slice < 0.3 ? 0.35 : 1);
  });
}
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/* ---- sound: a hum shaped by the plan; swap this function for your speech service ---- */
function hum(ctx: BaseAudioContext, out: AudioNode, plan: Plan, from: number, cast: Cast, tuning: Settings) {
  const nodes: AudioScheduledSourceNode[] = [];
  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  noise.getChannelData(0).forEach((_, i, d) => { d[i] = Math.random() * 2 - 1; });
  const tone = ctx.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = tuning.effect === "blanket" ? 620 : tuning.effect === "phone" ? 1700 : 1400 + tuning.like * 24;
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
        const hz = voice.hz * (tuning.effect === "phone" ? 1.6 : 1) * b.bend * (b.kind === "laugh" ? 1.5 - k * 0.1 : 1.05 - (0.1 * k) / b.syllables);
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
        formant.Q.value = q * (0.6 + tuning.like / 150);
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
type Player = { playing: Playing | null; at: (id: string) => number; play: (id: string, plan: Plan, cast: Cast, tuning: Settings, from?: number) => void; pause: () => void; seek: (id: string, plan: Plan, cast: Cast, tuning: Settings, to: number) => void };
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
  const play = useCallback((id: string, plan: Plan, cast: Cast, tuning: Settings, from?: number) => {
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
      audio.current.hush = hum(audio.current.ctx, audio.current.out, plan, start, cast, tuning);
    } catch { /* no audio device: the playhead still runs */ }
    now.current = { id, from: start, startedAt: performance.now(), length: plan.length };
    setPlaying(now.current);
    timer.current = window.setTimeout(() => halt(0), (plan.length - start) * 1000);
  }, [at, halt, pause]);
  const seek = useCallback((id: string, plan: Plan, cast: Cast, tuning: Settings, to: number) => {
    const place = Math.min(plan.length - 0.05, Math.max(0, to));
    if (now.current?.id === id) play(id, plan, cast, tuning, place);
    else { places.current.set(id, place); redraw((n) => n + 1); }
  }, [play]);
  useEffect(() => { if (audio.current) audio.current.out.gain.value = sound ? 0.8 : 0; }, [sound, playing]);
  useEffect(() => () => { clearTimeout(timer.current); audio.current?.hush(); void audio.current?.ctx.close(); }, []);
  return { playing, at, play, pause, seek };
}

async function saveWav(plan: Plan, cast: Cast, tuning: Settings, name: string) {
  const rate = 22050, ctx = new OfflineAudioContext(1, Math.ceil(plan.length * rate), rate);
  hum(ctx, ctx.destination, plan, 0, cast, tuning);
  const wave = (await ctx.startRendering()).getChannelData(0);
  const view = new DataView(new ArrayBuffer(44 + wave.length * 2));
  const word = (at: number, text: string) => [...text].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  word(0, "RIFF"); view.setUint32(4, 36 + wave.length * 2, true); word(8, "WAVEfmt "); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, rate, true); view.setUint32(28, rate * 2, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true); word(36, "data"); view.setUint32(40, wave.length * 2, true);
  wave.forEach((v, i) => view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, v)) * 32767, true));
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([view], { type: "audio/wav" }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

/* ---- waveform ---- */
function Wave({ plan, live, mode, picked, head }: { plan: Plan; live: boolean; mode: "voicing" | "ready"; picked: boolean; head: () => number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const headRef = useRef(head);
  headRef.current = head;
  useLayoutEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, bars: number[] = [], w = 0, h = 0, unit = 1;
    const draw = () => {
      const x = headRef.current() * w;
      ctx.clearRect(0, 0, w, h);
      bars.forEach((b, i) => {
        const bx = i * 5.5 * unit, passed = bx < x;
        const swell = live && mode === "ready" && !still ? 1 + 0.4 * Math.exp(-(((bx - x) / (14 * unit)) ** 2)) * (0.5 + 0.5 * Math.sin(performance.now() / 80 + i)) : 1;
        const bh = mode === "voicing" && !passed ? 3 * unit : Math.min(h, Math.max(5 * unit, b * h * swell));
        ctx.fillStyle = mode === "voicing" ? (passed ? "#141414" : "#c6c6c6") : picked && (x === 0 || passed) ? "#141414" : "#c6c6c6";
        ctx.beginPath();
        ctx.roundRect(bx, (h - bh) / 2, 2.75 * unit, bh, 1.4 * unit);
        ctx.fill();
      });
    };
    const size = () => {
      const r = canvas.getBoundingClientRect(), dpr = Math.min(3, devicePixelRatio || 1);
      unit = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bars = barsOf(plan, Math.max(1, Math.floor((w / unit + 2.75) / 5.5)));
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

/* ---- voice marks: folded colour drawn from three hues and a seed ---- */
const orbs = new Map<VoiceId, string>();
function orbOf(id: VoiceId) {
  const made = orbs.get(id);
  if (made) return made;
  const { seed, colors } = VOICES[id], size = 96, canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const rgb = colors.map((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)));
  const image = ctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    let u = ((i % size) / size) * 2 - 1, v = (Math.floor(i / size) / size) * 2 - 1;
    const rim = Math.min(1, u * u + v * v);
    for (let k = 0; k < 4; k++) { u += Math.sin(v * 2.1 + seed + k) * 0.42; v += Math.cos(u * 1.9 + seed * 1.7 + k) * 0.42; }
    const a = 0.5 + 0.5 * Math.sin(u * 1.7 + v), b = (0.5 + 0.5 * Math.cos(v * 1.9 - u)) * 0.85;
    for (let c = 0; c < 3; c++) image.data[i * 4 + c] = (rgb[0][c] * (1 - a) + rgb[1][c] * a) * (1 - b) + rgb[2][c] * b + 26 * (0.5 - rim);
    image.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  orbs.set(id, canvas.toDataURL());
  return orbs.get(id)!;
}
const Orb = ({ voice, size }: { voice: VoiceId; size: number }) => <img className="orb" src={orbOf(voice)} alt="" style={{ width: `${size / 16}rem`, height: `${size / 16}rem` }} />;
const Icon = ({ of: Shape, size = 16, stroke = 1.75, fill = "none" }: { of: LucideIcon; size?: number; stroke?: number; fill?: string }) =>
  <Shape style={{ width: `${size / 16}rem`, height: `${size / 16}rem` }} strokeWidth={stroke} fill={fill} aria-hidden="true" />;

/* ---- state ---- */
type Action =
  | { type: "write"; id: number; text: string } | { type: "add"; voice?: VoiceId } | { type: "swap"; id: number } | { type: "remove"; id: number }
  | { type: "fresh" } | { type: "sample" } | { type: "cast"; slot: Slot; voice: VoiceId } | { type: "set"; patch: Partial<Settings> }
  | { type: "generate"; at: number; cost: number } | { type: "ready"; id: string } | { type: "stop" } | { type: "rate"; id: string; rating: "like" | "dislike" }
  | { type: "select"; id: string } | { type: "show"; run: number } | { type: "restore"; run: number } | { type: "tell"; message: Message | null };

const firstBlocks: Block[] = [{ id: 0, slot: 0, text: CONTENT.script.first }];
const firstSettings: Settings = { model: "full", steady: 50, like: 75, speech: "auto", effect: "none" };
const takesOf = (run: number, cost: number, s: Pick<State, "blocks" | "cast" | "settings">, status: (i: number) => Take["status"]): Take[] =>
  [0, 1].map((i) => ({ id: `${run}-${i + 1}`, run, cost, n: i + 1, seed: run * 1013 + i * 389, blocks: s.blocks, cast: s.cast, settings: s.settings, rating: null, status: status(i) }));
const opening = { blocks: firstBlocks, cast: ["osric", null] as Cast, settings: firstSettings };
const initial: State = { ...opening, nextId: 1, takes: takesOf(1, 0, opening, () => ({ kind: "ready" })), run: 1, shown: 1, selected: "1-1", credits: START_CREDITS, message: null };

function reduce(s: State, a: Action): State {
  const other = (slot: Slot): Slot => (s.cast[1] ? ((1 - slot) as Slot) : 0);
  switch (a.type) {
    case "write": return { ...s, message: null, blocks: s.blocks.map((b) => (b.id === a.id ? { ...b, text: a.text } : b)) };
    case "add": return { ...s, message: null, nextId: s.nextId + 1, cast: a.voice ? [s.cast[0], a.voice] : s.cast, blocks: [...s.blocks, { id: s.nextId, slot: a.voice ? 1 : other(s.blocks[s.blocks.length - 1].slot), text: "" }] };
    case "swap": return { ...s, message: null, blocks: s.blocks.map((b) => (b.id === a.id ? { ...b, slot: other(b.slot) } : b)) };
    case "remove": {
      const blocks = s.blocks.filter((b) => b.id !== a.id);
      const left = [0, 1].filter((slot) => blocks.some((b) => b.slot === slot));
      if (left.length === 2) return { ...s, message: null, blocks };
      return { ...s, message: null, cast: [s.cast[left[0]] ?? s.cast[0], null], blocks: blocks.map((b) => ({ ...b, slot: 0 })) };
    }
    case "fresh": return { ...s, message: null, nextId: s.nextId + 1, cast: [s.cast[0], null], blocks: [{ id: s.nextId, slot: 0, text: "" }], shown: 0, selected: "" };
    case "sample": return { ...s, message: null, nextId: s.nextId + 1, cast: opening.cast, blocks: [{ ...firstBlocks[0], id: s.nextId }] };
    case "cast": return { ...s, message: null, cast: a.slot === 0 ? [a.voice, s.cast[1]] : [s.cast[0], a.voice] };
    case "set": return { ...s, settings: { ...s.settings, ...a.patch } };
    case "generate": {
      const run = s.run + 1, wait = s.settings.model === "quick" ? 0.5 : 1;
      return { ...s, run, shown: run, credits: s.credits - a.cost, message: null, takes: [...takesOf(run, a.cost, s, (i) => ({ kind: "voicing", startedAt: a.at, ms: (2600 + i * 900) * wait })), ...s.takes] };
    }
    case "ready": return { ...s, selected: s.takes.some((t) => t.id === s.selected && t.run === s.shown) ? s.selected : a.id, takes: s.takes.map((t) => (t.id === a.id ? { ...t, status: { kind: "ready" } } : t)) };
    case "stop": {
      const takes = s.takes.filter((t) => t.status.kind === "ready");
      const kept = takes.some((t) => t.run === s.run);
      const cost = kept ? 0 : s.takes[0].cost;
      const shown = kept ? s.run : takes[0]?.run ?? 0;
      return { ...s, takes, shown, credits: s.credits + cost, selected: takes.find((t) => t.id === s.selected)?.id ?? takes[0]?.id ?? "", message: { words: CONTENT.run.stopped } };
    }
    case "rate": return { ...s, takes: s.takes.map((t) => (t.id === a.id ? { ...t, rating: t.rating === a.rating ? null : a.rating } : t)) };
    case "select": return { ...s, selected: a.id };
    case "show": return { ...s, shown: a.run, selected: `${a.run}-1`, message: null };
    case "restore": {
      const take = s.takes.find((t) => t.run === a.run);
      return take ? { ...s, blocks: take.blocks, cast: take.cast, settings: take.settings, shown: a.run, selected: take.id, message: null } : s;
    }
    case "tell": return { ...s, message: a.message };
  }
}
const countOf = (blocks: Block[], lang: Lang) => blocks.reduce((n, b) => n + plain(say(b.text, lang)).length, 0);
const sameScript = (take: Take, s: State) => take.cast.join() === s.cast.join() && take.blocks.length === s.blocks.length && take.blocks.every((b, i) => b.text === s.blocks[i].text && b.slot === s.blocks[i].slot);
const voiced = (take: Take) => (take.status.kind === "ready" ? 1 : Math.min(1, (performance.now() - take.status.startedAt) / take.status.ms));

/* ---- small parts ---- */
function useTicker(on: boolean) {
  const [, set] = useState(0);
  useEffect(() => { if (!on) return; const t = setInterval(() => set((n) => n + 1), 120); return () => clearInterval(t); }, [on]);
}
function Pop({ className = "", label, button, children }: { className?: string; label?: string; button: ReactNode; children: (close: () => void) => ReactNode }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null), trigger = useRef<HTMLButtonElement>(null), id = useId();
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { e.stopPropagation(); setOpen(false); trigger.current?.focus(); } };
    addEventListener("pointerdown", away);
    addEventListener("keydown", key, true);
    return () => { removeEventListener("pointerdown", away); removeEventListener("keydown", key, true); };
  }, [open]);
  return (
    <div className={`pop ${className}`} ref={box}>
      <button type="button" ref={trigger} aria-label={label} aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)}>{button}</button>
      {open && <div className="sheet" id={id}>{children(() => { setOpen(false); trigger.current?.focus(); })}</div>}
    </div>
  );
}
function Option({ on, onPick, children, note }: { on?: boolean; onPick: () => void; children: ReactNode; note?: string }) {
  return <button type="button" className="option" aria-pressed={on} onClick={onPick}><span>{children}{note && <small>{note}</small>}</span>{on && <Icon of={Check} size={15} />}</button>;
}
function LangSwitch() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  return (
    <div className="lang" role="group" aria-label={t(CONTENT.top.language)}>
      <button type="button" data-lang="en" lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      <button type="button" data-lang="zh" lang="zh-CN" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}
const useVoiceLine = () => { const t = useT(); return (id: VoiceId) => `${CONTENT.voices[id].name} - ${t(CONTENT.voices[id].about)}`; };

/* ---- sidebar ---- */
const MAIN_NAV: [NavId, LucideIcon][] = [["home", House], ["voices", LayoutGrid], ["projects", Clapperboard], ["chains", Waypoints], ["director", MessageSquarePlus], ["addons", Blocks], ["library", FolderOpen]];
const PINNED: [NavId, LucideIcon][] = [["script", AudioLines], ["builder", Mic], ["foley", Drum], ["pictures", ImagePlay], ["filter", ShieldCheck], ["swap", UsersRound], ["scores", Music], ["transcripts", Captions], ["retell", Languages], ["longreads", BookAudio], ["all", Ellipsis]];
function Sidebar({ onOpen }: { onOpen: (name: Words) => void }) {
  const t = useT();
  const item = ([id, shape]: [NavId, LucideIcon]) => {
    const name = t(CONTENT.nav[id]), here = id === "script";
    return <li key={id}><button type="button" title={name} aria-label={name} aria-current={here ? "page" : undefined} onClick={() => !here && onOpen(CONTENT.nav[id])}><Icon of={shape} size={16} /><span>{name}</span></button></li>;
  };
  return (
    <>
      <p className="brand"><svg viewBox="0 0 18 14" aria-hidden="true"><path d="M1.6 12c3.7 0 3.7-10 7.4-10s3.7 10 7.4 10" fill="none" stroke="currentColor" strokeWidth="3.1" strokeLinecap="round" /></svg><span>{CONTENT.brand}</span></p>
      <nav aria-label={t(CONTENT.nav.label)}>
        <ul>{MAIN_NAV.map(item)}</ul>
        <h2>{t(CONTENT.nav.pinned)}</h2>
        <ul>{PINNED.map(item)}</ul>
      </nav>
      <button type="button" className="invite" onClick={() => onOpen(CONTENT.nav.inviteTitle)}>
        <i><Icon of={Navigation} size={17} fill="currentColor" stroke={1} /></i><b>{t(CONTENT.nav.inviteTitle)}</b><small>{t(CONTENT.nav.inviteText)}</small>
      </button>
      <div className="product"><button type="button" title={t(CONTENT.nav.product)} aria-label={t(CONTENT.nav.product)} onClick={() => onOpen(CONTENT.nav.product)}><i /><span>{t(CONTENT.nav.product)}</span></button><LangSwitch /></div>
    </>
  );
}

/* ---- search ---- */
function SearchBox({ onVoice, onTag }: { onVoice: (id: VoiceId) => void; onTag: (id: TagId) => void }) {
  const t = useT(), line = useVoiceLine();
  const [query, setQuery] = useState(""), [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null), box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); input.current?.focus(); } };
    const away = (e: Event) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    addEventListener("keydown", key); addEventListener("pointerdown", away); addEventListener("focusin", away);
    return () => { removeEventListener("keydown", key); removeEventListener("pointerdown", away); removeEventListener("focusin", away); };
  }, []);
  const q = query.trim().toLowerCase(), hit = (...words: string[]) => words.join(" ").toLowerCase().includes(q);
  const voices = VOICE_IDS.filter((id) => { const v = CONTENT.voices[id]; return hit(v.name, v.about.en, v.about.zh); }).slice(0, q ? 8 : 4);
  const tags = TAG_IDS.filter((id) => hit(CONTENT.tags[id].en, CONTENT.tags[id].zh)).slice(0, q ? 7 : 3);
  const done = (act: () => void) => { setOpen(false); setQuery(""); act(); };
  const first = voices.length ? () => onVoice(voices[0]) : tags.length ? () => onTag(tags[0]) : null;
  return (
    <div className="search" ref={box} role="search">
      <Icon of={Search} size={15} /><input ref={input} type="text" value={query} placeholder={t(CONTENT.top.search)} aria-label={t(CONTENT.top.search)} onFocus={() => setOpen(true)} onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
        onKeyDown={(e) => { if (e.key === "Enter" && q && first) done(first); if (e.key === "Escape") { setOpen(false); input.current?.blur(); } }} />
      <kbd><Icon of={Command} size={10} stroke={2.2} /></kbd><kbd>K</kbd>
      {open && (
        <div className="sheet" role="group" aria-label={t(CONTENT.top.results)}>
          {voices.map((id) => <button type="button" className="option" key={id} onClick={() => done(() => onVoice(id))}><Orb voice={id} size={20} /><span>{line(id)}</span><small>{t(CONTENT.top.voice)}</small></button>)}
          {tags.map((id) => <button type="button" className="option" key={id} onClick={() => done(() => onTag(id))}><span className="tagword">[{t(CONTENT.tags[id])}]</span><small>{t(CONTENT.top.tag)}</small></button>)}
          {!voices.length && !tags.length && <p>{t(CONTENT.top.none)}</p>}
        </div>
      )}
    </div>
  );
}

/* ---- script editor: a real textarea over a painted copy of the same text ---- */
function ScriptBlock({ block, n, s, marked, onDo, onVoice, onFocus }: { block: Block; n: number; s: State; marked: Beat | null; onDo: (a: Action) => void; onVoice: () => void; onFocus: (el: HTMLTextAreaElement) => void }) {
  const t = useT(), line = useVoiceLine();
  const text = t(block.text), voice = s.cast[block.slot] ?? s.cast[0], name = CONTENT.voices[voice].name;
  const paint: ReactNode[] = [];
  let at = 0;
  for (const p of readPieces(text)) {
    const now = marked?.s === p.s;
    if (p.kind === "word" && !now) continue;
    paint.push(text.slice(at, p.s), <mark key={p.s} className={p.kind === "tag" ? (now ? "tag now" : "tag") : "word"}>{text.slice(p.s, p.e)}</mark>);
    at = p.e;
  }
  paint.push(text.slice(at), "\u200b");
  const elsewhere = s.cast[1 - block.slot];
  return (
    <li className="block">
      <div className="who">
        <button type="button" className="chip" aria-label={t(CONTENT.script.change, { n: block.slot + 1, voice: line(voice) })} onClick={onVoice}><Orb voice={voice} size={15} /><span>{line(voice)}</span></button>
        {elsewhere && s.blocks.length > 1 && <button type="button" className="icon" aria-label={t(CONTENT.script.swap, { n, voice: CONTENT.voices[elsewhere].name })} title={t(CONTENT.script.swap, { n, voice: CONTENT.voices[elsewhere].name })} onClick={() => onDo({ type: "swap", id: block.id })}><Icon of={ArrowLeftRight} size={15} /></button>}
        {s.blocks.length > 1 && <button type="button" className="icon" aria-label={t(CONTENT.script.remove, { n })} title={t(CONTENT.script.remove, { n })} onClick={() => onDo({ type: "remove", id: block.id })}><Icon of={X} size={15} /></button>}
      </div>
      <div className="field">
        <div className="paint" aria-hidden="true">{paint}</div>
        <textarea data-block={block.id} rows={1} value={text} placeholder={t(CONTENT.script.placeholder, { voice: name })} aria-label={t(CONTENT.script.block, { n, voice: name })}
          onFocus={(e) => onFocus(e.currentTarget)}
          onChange={(e) => onDo({ type: "write", id: block.id, text: e.target.value })}
          onKeyDown={(e) => {
            const el = e.currentTarget;
            if (e.nativeEvent.isComposing || e.key !== "Backspace" || el.selectionStart !== el.selectionEnd) return;
            const tag = /\u00a0?\[[^[\]\n]*\]\u00a0?$/.exec(text.slice(0, el.selectionStart));
            if (tag) { e.preventDefault(); el.setSelectionRange(tag.index, el.selectionStart); document.execCommand("delete"); }
            else if (!text && s.blocks.length > 1) { e.preventDefault(); onDo({ type: "remove", id: block.id }); }
          }} />
      </div>
    </li>
  );
}

/* ---- version card ---- */
function VersionCard({ take, picked, player, onDo, onSave }: { take: Take; picked: boolean; player: Player; onDo: (a: Action) => void; onSave: (take: Take) => void }) {
  const t = useT();
  const { lang } = useContext(LangContext);
  const ready = take.status.kind === "ready", on = player.playing?.id === take.id, plan = planOf(take, lang), n = { n: take.n };
  useTicker(!ready);
  return (
    <fieldset className="version" data-take={take.id}>
      <legend>{t(CONTENT.run.version, n)}</legend>
      <button type="button" className="play" disabled={!ready} aria-label={t(on ? CONTENT.run.pause : CONTENT.run.play, n)} onClick={() => { onDo({ type: "select", id: take.id }); if (on) player.pause(); else player.play(take.id, plan, take.cast, take.settings); }}><Icon of={on ? Pause : Play} size={14} fill="currentColor" stroke={on ? 0 : 2} /></button>
      <div className="bars"><Wave plan={plan} live={on || !ready} mode={ready ? "ready" : "voicing"} picked={picked} head={() => (ready ? player.at(take.id) / plan.length : voiced(take))} /></div>
      {ready ? (
        <div className="acts">
          <button type="button" className="icon" aria-pressed={take.rating === "like"} aria-label={t(CONTENT.run.like, n)} onClick={() => onDo({ type: "rate", id: take.id, rating: "like" })}><Icon of={ThumbsUp} size={13} /></button>
          <button type="button" className="icon" aria-pressed={take.rating === "dislike"} aria-label={t(CONTENT.run.dislike, n)} onClick={() => onDo({ type: "rate", id: take.id, rating: "dislike" })}><Icon of={ThumbsDown} size={13} /></button>
          <button type="button" className="icon save" aria-label={t(CONTENT.run.download, n)} onClick={() => onSave(take)}><Icon of={Download} size={15} stroke={2.3} /></button>
        </div>
      ) : <p className="voicing">{t(CONTENT.run.voicing, { n: Math.round(voiced(take) * 100) })}</p>}
    </fieldset>
  );
}

/* ---- right panel ---- */
function Slider({ words, value, onChange }: { words: { name: Words; low: Words; high: Words; text: Words }; value: number; onChange: (v: number) => void }) {
  const t = useT(), id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div className="slider">
      <div className="line"><label className="dotted" htmlFor={id}>{t(words.name)}</label><button type="button" className="icon" aria-expanded={open} aria-label={t(CONTENT.settings.explain, { name: t(words.name) })} onClick={() => setOpen(!open)}><Icon of={ChevronDown} size={15} /></button></div>
      <div className="ends" aria-hidden="true"><span>{t(words.low)}</span><span>{t(words.high)}</span></div>
      <input id={id} type="range" min={0} max={100} step={5} value={value} onChange={(e) => onChange(Number(e.target.value))} style={{ "--v": `${value}%` } as CSSProperties} />
      {open && <p className="hint">{t(words.text)}</p>}
    </div>
  );
}
function VoicePicker({ slot, cast, player, onUse, onBack }: { slot: Slot; cast: Cast; player: Player; onUse: (id: VoiceId) => void; onBack: () => void }) {
  const t = useT();
  const { lang } = useContext(LangContext);
  const [query, setQuery] = useState(""), [pitch, setPitch] = useState<Pitch | "all">("all");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { input.current?.focus({ preventScroll: true }); }, []);
  const found = VOICE_IDS.filter((id) => { const v = CONTENT.voices[id]; return (pitch === "all" || VOICES[id].pitch === pitch) && `${v.name} ${v.about.en} ${v.about.zh}`.toLowerCase().includes(query.trim().toLowerCase()); });
  return (
    <div className="picker" onKeyDown={(e) => { if (e.key === "Escape") onBack(); }}>
      <div className="line head"><button type="button" className="icon" aria-label={t(CONTENT.picker.back)} onClick={onBack}><Icon of={ChevronLeft} size={17} /></button><h2>{t(CONTENT.picker.title, { n: slot + 1 })}</h2></div>
      <label className="find"><Icon of={Search} size={15} /><input ref={input} type="text" value={query} placeholder={t(CONTENT.picker.search)} aria-label={t(CONTENT.picker.search)} onChange={(e) => setQuery(e.target.value)} /></label>
      <div className="pitches" role="group" aria-label={t(CONTENT.picker.pitch)}>{(["all", "low", "middle", "high"] as const).map((id) => <button key={id} type="button" aria-pressed={pitch === id} onClick={() => setPitch(id)}>{t(CONTENT.picker[id])}</button>)}</div>
      {found.length ? (
        <ul className="voices">
          {found.map((id) => {
            const key = `voice-${id}`, on = player.playing?.id === key, voice = CONTENT.voices[id].name, mine = cast[slot] === id, taken = cast[1 - slot] === id;
            return (
              <li key={id} data-voice={id}>
                <button type="button" className="hear" aria-label={t(on ? CONTENT.picker.hush : CONTENT.picker.hear, { voice })} onClick={() => (on ? player.pause() : player.play(key, makePlan([{ slot: 0, text: t(CONTENT.picker.sample) }], firstSettings, 5), [id, null], firstSettings, 0))}><Orb voice={id} size={34} /><Icon of={on ? Pause : Play} size={14} fill="currentColor" stroke={on ? 0 : 2} /></button>
                <p><b>{voice}</b><small className={taken ? "taken" : ""}>{taken ? t(CONTENT.picker.taken, { n: 2 - slot }) : t(CONTENT.voices[id].about)}</small></p>
                {mine ? <span className="mine"><Icon of={Check} size={14} />{t(CONTENT.picker.current)}</span> : <button type="button" className="outline" aria-label={t(CONTENT.settings.pick, { voice })} onClick={() => onUse(id)}>{t(CONTENT.picker.use)}</button>}
              </li>
            );
          })}
        </ul>
      ) : <div className="empty"><h3>{t(CONTENT.picker.none)}</h3><button type="button" className="outline" onClick={() => { setQuery(""); setPitch("all"); input.current?.focus(); }}>{t(CONTENT.picker.clear)}</button></div>}
      <p className="hint" lang={lang === "zh" ? "zh-CN" : "en"}>{t(CONTENT.picker.note)}</p>
    </div>
  );
}

/* ---- the screen ---- */
export default function App() {
  const [lang, setLangState] = useState<Lang>(firstLang);
  const setLang = useCallback((l: Lang) => { try { localStorage.setItem("lang", l); } catch { /* storage is blocked in some frames */ } setLangState(l); }, []);
  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);
  useEffect(() => { document.documentElement.lang = lang === "zh" ? "zh-CN" : "en"; document.title = say(CONTENT.pageTitle, lang); }, [lang]);
  return <LangContext.Provider value={value}><style>{CSS}</style><Desk /></LangContext.Provider>;
}

function Desk() {
  const t = useT(), line = useVoiceLine();
  const { lang } = useContext(LangContext);
  const [s, act] = useReducer(reduce, initial);
  const [sound, setSound] = useState(true);
  const [rail, setRail] = useState(false);
  const [small, setSmall] = useState(false);
  const [panel, setPanel] = useState<"settings" | "history">("settings");
  const [phone, setPhone] = useState<"script" | "panel">("script");
  const [picker, setPicker] = useState<Slot | null>(null);
  const [slot, setSlot] = useState<Slot>(0);
  const [tips, setTips] = useState(true);
  const [turn, setTurn] = useState(0);
  const [tipSeen, setTipSeen] = useState(false);
  const [staleSeen, setStaleSeen] = useState(0);
  const [news, setNews] = useState(true);
  const [more, setMore] = useState(false);
  const player = usePlayer(sound);
  const drawer = useRef<HTMLDialogElement>(null), scroller = useRef<HTMLDivElement>(null);
  const caret = useRef<{ id: number; s: number; e: number } | null>(null);
  const focusBlock = useRef<number | null>(null), returnTo = useRef<HTMLElement | null>(null);

  const active: Slot = slot === 1 && s.cast[1] ? 1 : 0;
  const characters = countOf(s.blocks, lang);
  const empty = !s.blocks.some((b) => readPieces(t(b.text)).some((p) => p.kind === "word"));
  const working = s.takes.filter((k) => k.status.kind === "voicing");
  const shown = s.takes.filter((k) => k.run === s.shown);
  const current = s.takes.find((k) => k.id === s.selected && k.status.kind === "ready");
  const stale = shown.length > 0 && !working.length && !sameScript(shown[0], s);
  const problem: Words | null = characters > MAX_CHARACTERS ? CONTENT.run.tooLong : characters > s.credits ? CONTENT.run.noCredits : null;
  const notice: { message: Message; alarm?: boolean; close?: () => void } | null =
    problem ? { message: { words: problem }, alarm: true }
    : s.message ? { message: s.message, close: () => act({ type: "tell", message: null }) }
    : stale && staleSeen !== s.shown ? { message: { words: CONTENT.run.edited }, close: () => setStaleSeen(s.shown) }
    : !tipSeen ? { message: { words: CONTENT.run.notice }, close: () => setTipSeen(true) } : null;

  const workingIds = working.map((k) => k.id).join();
  useEffect(() => {
    const timers = working.map((k) => k.status.kind === "voicing" ? window.setTimeout(() => act({ type: "ready", id: k.id }), k.status.startedAt + k.status.ms - performance.now()) : 0);
    return () => timers.forEach(clearTimeout);
  }, [workingIds]); // eslint-disable-line react-hooks/exhaustive-deps

  const blocked = !!problem || empty;
  const generate = useCallback(() => {
    if (blocked || working.length) return;
    player.pause();
    act({ type: "generate", at: performance.now(), cost: characters });
  }, [blocked, working.length, characters, player]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); generate(); } };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [generate]);

  const fieldOf = (id: number) => document.querySelector<HTMLTextAreaElement>(`textarea[data-block="${id}"]`);
  useLayoutEffect(() => {
    if (focusBlock.current === null) return;
    const el = fieldOf(focusBlock.current);
    focusBlock.current = null;
    el?.focus();
    el?.setSelectionRange(el.value.length, el.value.length);
  });
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const look = () => setMore(el.scrollHeight - el.scrollTop - el.clientHeight > 12);
    const watch = new ResizeObserver(look);
    watch.observe(el);
    if (el.firstElementChild) watch.observe(el.firstElementChild);
    el.addEventListener("scroll", look, { passive: true });
    return () => { watch.disconnect(); el.removeEventListener("scroll", look); };
  }, []);

  const edit = (a: Action) => {
    if (a.type === "remove") { const i = s.blocks.findIndex((b) => b.id === a.id); focusBlock.current = s.blocks[i ? i - 1 : 1].id; }
    if (a.type === "add" || a.type === "fresh") focusBlock.current = s.nextId;
    act(a);
  };
  // execCommand keeps the browser's own undo history
  const put = (el: HTMLTextAreaElement, from: number, to: number, text: string) => {
    el.focus();
    el.setSelectionRange(from, to);
    if (!document.execCommand(text ? "insertText" : "delete", false, text)) act({ type: "write", id: Number(el.dataset.block), text: el.value.slice(0, from) + text + el.value.slice(to) });
  };
  const insertTag = (id: TagId) => {
    setPhone("script");
    const target = s.blocks.find((b) => b.id === caret.current?.id) ?? s.blocks[s.blocks.length - 1], el = fieldOf(target.id);
    if (!el) return;
    const text = el.value, at = caret.current?.id === target.id ? caret.current : { s: text.length, e: text.length };
    put(el, at.s, at.e, `${at.s && !/\s/.test(text[at.s - 1]) ? " " : ""}\u00a0[${t(CONTENT.tags[id])}]\u00a0${/^\s/.test(text.slice(at.e)) ? "" : "\u00a0"}`);
  };
  const autoTag = () => {
    let added = 0;
    for (const b of s.blocks) {
      const el = fieldOf(b.id);
      if (!el) continue;
      let first = true;
      const next = el.value.replace(/[^.!?。！？…\n]*[^.!?。！？…\n\s][^.!?。！？…\n]*[.!?。！？…]*/g, (part, at: number) => {
        const opens = first, id: TagId | null = /[?？]/.test(part) ? "curious" : /[!！]/.test(part) ? "brightly" : opens ? "softly" : null;
        first = false;
        if (!id || part.includes("[")) return part;
        added++;
        return part.replace(/^(\s*)/, (gap) => `${gap || (at ? " " : "")}\u00a0[${t(CONTENT.tags[id])}]\u00a0\u00a0`);
      });
      if (next !== el.value) put(el, 0, el.value.length, next);
    }
    act({ type: "tell", message: added ? { words: CONTENT.run.tagged, values: { n: added } } : { words: CONTENT.run.noneTagged } });
  };
  const clearTags = () => s.blocks.forEach((b) => { const el = fieldOf(b.id); const next = el?.value.replace(new RegExp(`${TAG.source}[ \u00a0]?`, "g"), ""); if (el && next !== undefined && next !== el.value) put(el, 0, el.value.length, next); });

  const choose = (which: Slot) => { returnTo.current = document.activeElement as HTMLElement; setSlot(which); setPanel("settings"); setPicker(which); setPhone("panel"); };
  const leavePicker = (toScript = false) => {
    if (player.playing?.id.startsWith("voice-")) player.pause();
    setPicker(null);
    if (toScript) setPhone("script");
    const back = returnTo.current;
    requestAnimationFrame(() => { if (back?.isConnected && back.offsetParent) back.focus(); });
  };
  const useVoice = (which: Slot, voice: VoiceId) => {
    if (which === 1 && !s.cast[1]) { edit({ type: "add", voice }); setSlot(1); setPicker(null); setPhone("script"); if (player.playing) player.pause(); return; }
    act({ type: "cast", slot: which, voice });
    if (picker !== null) leavePicker(true);
  };
  const unwired = (name: Words) => { drawer.current?.close(); setPhone("script"); act({ type: "tell", message: { words: CONTENT.top.unwired, values: { name: t(name) } } }); };
  const save = (take: Take) => {
    saveWav(planOf(take, lang), take.cast, take.settings, `lilthouse-run-${take.run}-version-${take.n}.wav`).then(() => act({ type: "tell", message: { words: CONTENT.run.saved } }), () => act({ type: "tell", message: { words: CONTENT.run.unsaved } }));
  };

  const plan = current ? planOf(current, lang) : null;
  const playing = !!current && player.playing?.id === current.id;
  useTicker(playing);
  const place = current ? player.at(current.id) : 0;
  const beat = playing && plan && current && sameScript(current, s) ? plan.beats.find((b) => place >= b.t0 && place < b.t1) ?? null : null;
  const toggle = () => { if (!current || !plan) return; if (playing) player.pause(); else player.play(current.id, plan, current.cast, current.settings); };
  const seek = (to: number) => current && plan && player.seek(current.id, plan, current.cast, current.settings, to);
  const pool = VOICE_IDS.filter((id) => !s.cast.includes(id));
  const matched = [0, 1, 2].map((i) => pool[(turn * 3 + i) % pool.length]);
  const runs = [...new Set(s.takes.map((k) => k.run))];
  const set = (patch: Partial<Settings>) => act({ type: "set", patch });
  const suggest = <button type="button" className="suggest" onClick={() => setTips(!tips)}><Icon of={Sparkles} size={14} /><span>{t(tips ? CONTENT.settings.dismiss : CONTENT.settings.suggest)}</span></button>;

  return (
    <div className="desk">
      <div className={`window on-${phone}${rail ? " rail" : ""}${small ? " small" : ""}`}>
        <aside className="side"><Sidebar onOpen={unwired} /></aside>
        <dialog className="drawer side" ref={drawer} aria-label={t(CONTENT.nav.label)} onClick={(e) => { if (e.target === drawer.current) drawer.current?.close(); }}>
          <button type="button" className="icon shut" aria-label={t(CONTENT.nav.close)} onClick={() => drawer.current?.close()}><Icon of={X} size={20} /></button><Sidebar onOpen={unwired} />
        </dialog>

        <header className="top">
          <button type="button" className="icon fold" aria-pressed={rail} aria-label={t(CONTENT.nav.toggle)} onClick={() => setRail(!rail)}><Icon of={PanelLeft} size={17} /></button>
          <button type="button" className="icon burger" aria-label={t(CONTENT.nav.open)} onClick={() => drawer.current?.showModal()}><Icon of={Menu} size={20} /></button>
          <svg className="defs" aria-hidden="true"><linearGradient id="coach" x1="1" y1="0" x2="0" y2="1"><stop stopColor="#2fae9b" /><stop offset="1" stopColor="#2478d8" /></linearGradient></svg>
          <h1>{t(CONTENT.script.heading)}</h1>
          <SearchBox onVoice={(id) => useVoice(active, id)} onTag={insertTag} />
          <div className="tools">
            <LangSwitch />
            <button type="button" className="outline text" onClick={() => unwired(CONTENT.top.note)}>{t(CONTENT.top.note)}</button>
            <button type="button" className="outline text" onClick={() => unwired(CONTENT.top.guide)}>{t(CONTENT.top.guide)}</button>
            <button type="button" className="outline text ask" onClick={() => unwired(CONTENT.top.helper)}><Icon of={Navigation} size={14} fill="url(#coach)" stroke={1} />{t(CONTENT.top.helper)}</button>
            <button type="button" className="outline square" aria-label={t(CONTENT.top.files)} title={t(CONTENT.top.files)} onClick={() => { setPanel("history"); setPicker(null); setPhone("panel"); }}><Icon of={Folder} size={16} stroke={2} /></button>
            <Pop className="bell" label={t(CONTENT.top.bell)} button={<span onClick={() => setNews(false)}><Icon of={Bell} size={16} stroke={2} />{news && <i />}</span>}>{() => <><p>{t(CONTENT.top.bellOne)}</p><p>{t(CONTENT.top.bellTwo)}</p></>}</Pop>
            <Pop className="account" label={t(CONTENT.top.account)} button={<Icon of={UserRound} size={14} />}>{(close) => <>
              <Option onPick={() => setSound(!sound)}>{t(sound ? CONTENT.top.soundOn : CONTENT.top.soundOff)}</Option>
              <Option onPick={() => { if (working.length) act({ type: "stop" }); player.pause(); close(); setPhone("script"); edit({ type: "fresh" }); }}>{t(CONTENT.top.fresh)}</Option>
              <Option onPick={() => { close(); setPhone("script"); act({ type: "sample" }); }}>{t(CONTENT.top.sample)}</Option>
            </>}</Pop>
          </div>
        </header>

        <nav className="phone-tabs" aria-label={t(CONTENT.tabs.label)}>
          <button type="button" aria-pressed={phone === "script"} onClick={() => setPhone("script")}>{t(CONTENT.tabs.script)}</button>
          {(["settings", "history"] as const).map((id) => <button key={id} type="button" aria-pressed={phone === "panel" && panel === id} onClick={() => { setPicker(null); setPanel(id); setPhone("panel"); }}>{t(CONTENT.tabs[id])}</button>)}
        </nav>

        <main className="editor" onSelect={(e) => { const el = e.target as HTMLTextAreaElement; if (el.dataset?.block) caret.current = { id: Number(el.dataset.block), s: el.selectionStart, e: el.selectionEnd }; }}>
          <div className={more ? "script more" : "script"}>
            <div className="scroll" ref={scroller}>
              <ol>{s.blocks.map((b, i) => <ScriptBlock key={b.id} block={b} n={i + 1} s={s} marked={beat?.block === i ? beat : null} onDo={edit} onVoice={() => choose(b.slot)} onFocus={() => setSlot(b.slot)} />)}</ol>
            </div>
            {more && <button type="button" className="down" onClick={() => scroller.current?.scrollBy({ top: 120, behavior: "smooth" })}>{t(CONTENT.script.more)}<Icon of={ChevronDown} size={14} /></button>}
          </div>
          <div className="divider"><button type="button" onClick={() => (s.cast[1] ? edit({ type: "add" }) : choose(1))}><Icon of={Plus} size={17} stroke={2.2} />{t(s.cast[1] ? CONTENT.script.addPart : CONTENT.script.addSpeaker)}</button></div>
          <div className="bottom">
            {shown.length ? <div className="versions">{shown.map((k) => <VersionCard key={k.id} take={k} picked={k.id === s.selected} player={player} onDo={act} onSave={save} />)}</div>
              : <div className="versions none"><h2>{t(CONTENT.run.emptyTitle)}</h2><p>{t(CONTENT.run.emptyText)}</p></div>}
            <div role="status">{notice && <div className={notice.alarm ? "notice alarm" : "notice"}><Icon of={Info} size={16} stroke={2.2} /><p>{t(notice.message.words, notice.message.values)}</p>{notice.close && <button type="button" className="icon" aria-label={t(CONTENT.run.dismiss)} onClick={notice.close}><Icon of={X} size={13} stroke={2} /></button>}</div>}</div>
            <div className="foot">
              <p className="counts"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.8" /><circle cx="8" cy="8" r="6.8" pathLength={100} strokeDasharray={`${Math.max(3, 100 - (s.credits / 10000) * 100)} 100`} /></svg><span>{t(CONTENT.run.credits, { n: s.credits.toLocaleString("en") })}</span><span className={characters > MAX_CHARACTERS ? "over" : ""}>{t(CONTENT.run.characters, { n: characters.toLocaleString("en") })}</span></p>
              <div className="split"><button type="button" onClick={autoTag} disabled={empty}><Icon of={Drama} size={16} />{t(CONTENT.run.autoTag)}</button>
                <Pop className="up" label={t(CONTENT.run.tagMenu)} button={<Icon of={ChevronDown} size={16} />}>{(close) => <>
                  {TAG_IDS.map((id) => <Option key={id} onPick={() => { close(); insertTag(id); }}><span className="tagword">[{t(CONTENT.tags[id])}]</span></Option>)}
                  <Option onPick={() => { close(); clearTags(); }}>{t(CONTENT.run.clearTags)}</Option>
                </>}</Pop></div>
              {working.length ? <button type="button" className="main" onClick={() => act({ type: "stop" })}><Icon of={Square} size={12} fill="currentColor" />{t(CONTENT.run.stop)}</button>
                : <button type="button" className="main" disabled={blocked} aria-keyshortcuts="Control+Enter Meta+Enter" onClick={generate}>{t(shown.length ? CONTENT.run.again : CONTENT.run.generate)}</button>}
            </div>
          </div>
        </main>

        <aside className="panel" aria-label={t(CONTENT.tabs.label)}>
          <div className="tabs">{(["settings", "history"] as const).map((id) => <button key={id} type="button" aria-pressed={panel === id} onClick={() => { setPicker(null); setPanel(id); }}>{t(CONTENT.tabs[id])}</button>)}</div>
          <div className="body">
            {panel === "settings" && picker !== null && <VoicePicker key={picker} slot={picker} cast={s.cast} player={player} onUse={(id) => useVoice(picker, id)} onBack={() => leavePicker()} />}
            {panel === "settings" && picker === null && <>
              <div className="line voice-head"><h2>{t(CONTENT.settings.voice)}</h2>{suggest}</div>
              <div className="voicebox">
                {s.cast.map((id, i) => id && <button key={i} type="button" className="chosen" onClick={() => choose(i as Slot)}><Orb voice={id} size={19} /><span>{line(id)}</span>{s.cast[1] && <small>{t(CONTENT.settings.speaker, { n: i + 1 })}</small>}<Icon of={ChevronRight} size={15} /></button>)}
                {tips && <>
                  <div className="line matched"><p><Icon of={Sparkles} size={14} />{t(CONTENT.settings.matched)}</p><button type="button" className="icon" aria-label={t(CONTENT.settings.others)} onClick={() => setTurn(turn + 1)}><Icon of={RefreshCw} size={14} /></button><button type="button" className="icon" aria-label={t(CONTENT.settings.hide)} onClick={() => setTips(false)}><Icon of={X} size={12} stroke={2} /></button></div>
                  <ul>{matched.map((id) => <li key={id}><button type="button" onClick={() => act({ type: "cast", slot: active, voice: id })}><Orb voice={id} size={31} /><span>{line(id)}</span><small><Icon of={UsersRound} size={15} stroke={2.4} />{VOICES[id].uses}</small></button></li>)}</ul>
                </>}
              </div>
              <div className="line model-head"><h2>{t(CONTENT.settings.model)}</h2><Pop className="tips" button={<><span>{t(CONTENT.settings.tips)}</span><Icon of={ArrowUpRight} size={18} stroke={2} /></>}>{() => <p>{t(CONTENT.settings.tipsText)}</p>}</Pop></div>
              <Pop className="model" button={<><b>{CONTENT.models[s.settings.model].mark}</b><span>{CONTENT.models[s.settings.model].name}</span><Icon of={ChevronRight} size={16} /></>}>{(close) => (Object.keys(CONTENT.models) as Settings["model"][]).map((id) => <Option key={id} on={s.settings.model === id} note={t(CONTENT.models[id].about)} onPick={() => { set({ model: id }); close(); }}>{CONTENT.models[id].name}</Option>)}</Pop>
              <Slider words={{ name: CONTENT.settings.steady, low: CONTENT.settings.steadyLow, high: CONTENT.settings.steadyHigh, text: CONTENT.settings.steadyText }} value={s.settings.steady} onChange={(steady) => set({ steady })} />
              <Slider words={{ name: CONTENT.settings.like, low: CONTENT.settings.likeLow, high: CONTENT.settings.likeHigh, text: CONTENT.settings.likeText }} value={s.settings.like} onChange={(like) => set({ like })} />
              <Pop className="choice up" button={<><span className="dotted">{t(CONTENT.settings.language)}</span><em>{t(CONTENT.speech[s.settings.speech])}</em><Icon of={ChevronRight} size={15} /></>}>{(close) => (Object.keys(CONTENT.speech) as Settings["speech"][]).map((id) => <Option key={id} on={s.settings.speech === id} onPick={() => { set({ speech: id }); close(); }}>{t(CONTENT.speech[id])}</Option>)}</Pop>
              <Pop className="choice up" button={<><span>{t(CONTENT.settings.effects)}</span>{s.settings.effect !== "none" && <em>{t(CONTENT.effects[s.settings.effect])}</em>}<Icon of={ChevronRight} size={15} /></>}>{(close) => (Object.keys(CONTENT.effects) as Settings["effect"][]).map((id) => <Option key={id} on={s.settings.effect === id} onPick={() => { set({ effect: id }); close(); }}>{t(CONTENT.effects[id])}</Option>)}</Pop>
            </>}
            {panel === "history" && (runs.length ? runs.map((run) => {
              const takes = s.takes.filter((k) => k.run === run), first = takes[0];
              return (
                <section className="run" key={run} data-run={run}>
                  <div className="line"><h2>{t(CONTENT.history.run, { n: run })}</h2><span className="cast">{first.cast.map((v, i) => v && <Orb key={i} voice={v} size={18} />)}{first.cast.flatMap((v) => (v ? [CONTENT.voices[v].name] : [])).join(lang === "zh" ? "、" : ", ")}</span></div>
                  <p>{plain(t(first.blocks[0].text))}</p>
                  {takes.map((k) => <VersionCard key={k.id} take={k} picked={k.id === s.selected} player={player} onDo={act} onSave={save} />)}
                  <div className="line after">{run === s.shown ? <span>{t(CONTENT.history.shown)}</span> : <button type="button" className="outline" onClick={() => { act({ type: "show", run }); setPhone("script"); }}>{t(CONTENT.history.open)}</button>}{!sameScript(first, s) && <button type="button" className="outline" onClick={() => { act({ type: "restore", run }); setPhone("script"); }}>{t(CONTENT.history.restore)}</button>}</div>
                </section>
              );
            }) : <div className="empty"><h3>{t(CONTENT.history.emptyTitle)}</h3><p>{t(CONTENT.history.emptyText)}</p></div>)}
          </div>
        </aside>

        <section className="player" aria-label={t(CONTENT.player.label)}>
          <div className="clip"><b>{current ? plain(t(current.blocks[0].text)) : t(CONTENT.player.empty)}</b>{current && <small>{t(CONTENT.run.version, { n: current.n })}</small>}</div>
          <div className="moves">
            <button type="button" className="skip" disabled={!current} aria-label={t(CONTENT.player.back)} onClick={() => seek(place - 10)}><Icon of={Undo} size={15} stroke={2} /><i>10</i></button>
            <button type="button" className="play" disabled={!current} aria-label={t(playing ? CONTENT.run.pause : CONTENT.run.play, { n: current?.n ?? 1 })} onClick={toggle}><Icon of={playing ? Pause : Play} size={16} fill="currentColor" stroke={playing ? 0 : 2} /></button>
            <button type="button" className="skip" disabled={!current} aria-label={t(CONTENT.player.forward)} onClick={() => seek(place + 10)}><Icon of={Redo} size={15} stroke={2} /><i>10</i></button>
          </div>
          <div className="timeline"><span>{clock(place)}</span><input type="range" min={0} max={plan?.length ?? 1} step={0.1} value={place} disabled={!current} aria-label={t(CONTENT.player.seek)} aria-valuetext={clock(place)} style={{ "--v": `${plan ? (place / plan.length) * 100 : 0}%` } as CSSProperties} onChange={(e) => seek(Number(e.target.value))}
            onKeyDown={(e) => { const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (by) { e.preventDefault(); seek(place + by); } }} /><span>{clock(plan?.length ?? 0)}</span></div>
          <div className="acts">
            <button type="button" className="icon" aria-label={t(CONTENT.player.share)} onClick={() => unwired(CONTENT.player.share)}><Icon of={ArrowBigRight} size={20} stroke={1.9} /></button>
            <button type="button" className="icon" disabled={!current} aria-label={t(CONTENT.run.download, { n: current?.n ?? 1 })} onClick={() => current && save(current)}><Icon of={Download} size={17} stroke={2.2} /></button>
            <button type="button" className="icon" aria-expanded={!small} aria-label={t(small ? CONTENT.player.expand : CONTENT.player.collapse)} onClick={() => setSmall(!small)}><Icon of={ChevronDown} size={17} stroke={2.2} /></button>
          </div>
        </section>
      </div>
    </div>
  );
}
