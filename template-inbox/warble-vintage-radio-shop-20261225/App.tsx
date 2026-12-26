// Warble & Co: a vintage radio shop. Needs React 18+ and lucide-react. The stylesheet and fonts are included.
// Change words, prices and the email address in CONTENT (English and Chinese sit side by side), pictures in LOOKS and GONE.
// Pictures live in ./assets. Orders and bookings open the visitor's mail app; connect your own checkout before going live.

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { ArrowRight, Check, Menu, MoveHorizontal, Square, Volume2, X } from "lucide-react";

const CONTENT = {
  brand: "Warble & Co",
  defaultLang: "en",
  email: "hello@warble.example",
  pageTitle: { en: "{brand} · Vintage radios, repaired in Lisbon", zh: "{brand} · 里斯本老收音机修复店" },
  tagline: { en: "Vintage radios · Lisbon", zh: "老收音机 · 里斯本" },
  dialText: { en: "{brand} · Lisbon · Vintage radios · Repaired by hand · ", zh: "{brand} · 里斯本 · 老收音机 · 手工修复 · " },
  nav: {
    label: { en: "Main", zh: "主导航" },
    workshop: { en: "Workshop", zh: "工作台" },
    shelf: { en: "The shelf", zh: "货架" },
    visit: { en: "Visit", zh: "到店" },
    book: { en: "Book a visit", zh: "预约到店" },
    bag: { en: "Bag", zh: "购物袋" },
    menu: { en: "Menu", zh: "菜单" },
    language: { en: "Language", zh: "语言" },
  },
  hero: {
    stage: { en: "Six radios on a tuning dial", zh: "调谐盘上的六台收音机" },
    buy: { en: "See this one", zh: "看看这台" },
    hint: { en: "Turn the dial: scroll or pull", zh: "滚动或拖动，换一台收音机" },
    details: { en: "View details", zh: "查看详情" },
    unit: { en: "MHz", zh: "兆赫" },
    show: { en: "Tune to", zh: "调到" },
  },
  lineup: {
    title: { en: "Will it fit your shelf?", zh: "家里的架子放得下吗？" },
    text: { en: "Width, height and depth, knobs included.", zh: "宽、高、深，连旋钮一起量。" },
  },
  radios: [
    {
      name: { en: "Marlin 64", zh: "马林 64" }, type: { en: "Portable", zh: "便携式" }, year: 1964, price: 340,
      text: { en: "A lunchbox-sized portable with a brushed aluminium face and a dial you can read from across the room. Carry it by the handle, not the aerial.", zh: "饭盒大小的便携机，拉丝铝面板，隔着房间也能看清刻度。请提把手，别拎天线。" },
      chips: [{ en: "Portable", zh: "便携" }, { en: "FM and shortwave", zh: "调频和短波" }, { en: "Runs on six D cells", zh: "用六节一号电池" }],
      size: "31 × 21 × 9 cm",
      specs: [
        [{ en: "Bands", zh: "波段" }, { en: "FM, shortwave", zh: "调频、短波" }], [{ en: "Speaker", zh: "扬声器" }, { en: "13 cm paper cone", zh: "13 厘米纸盆" }],
        [{ en: "Power", zh: "供电" }, { en: "Six D cells or mains", zh: "六节一号电池或市电" }], [{ en: "Case", zh: "机身" }, { en: "Leatherette, aluminium", zh: "人造革、铝" }],
        [{ en: "Weight", zh: "重量" }, { en: "2.9 kg", zh: "2.9 千克" }], [{ en: "Made", zh: "年份" }, { en: "1964", zh: "1964 年" }],
      ],
      care: [{ en: "New capacitors", zh: "电容全换新" }, { en: "Dial glass polished", zh: "刻度玻璃已抛光" }, { en: "Handle restitched", zh: "把手重新缝过" }],
    },
    {
      name: { en: "Osten 510", zh: "奥斯滕 510" }, type: { en: "Table set", zh: "台式" }, year: 1938, price: 780,
      text: { en: "Marbled bakelite, an arched grille and a dial that glows like a kitchen window. It takes forty seconds to warm up, then fills the room.", zh: "大理石纹电木机身，拱形格栅，刻度盘亮起来像厨房的窗。预热四十秒，然后声音铺满房间。" },
      chips: [{ en: "Bakelite", zh: "电木" }, { en: "Five valves", zh: "五只电子管" }, { en: "Medium wave", zh: "中波" }],
      size: "44 × 29 × 22 cm",
      specs: [
        [{ en: "Bands", zh: "波段" }, { en: "Medium and long wave", zh: "中波、长波" }], [{ en: "Speaker", zh: "扬声器" }, { en: "20 cm, field coil", zh: "20 厘米励磁式" }],
        [{ en: "Power", zh: "供电" }, { en: "Mains, 230 V", zh: "市电 230 V" }], [{ en: "Case", zh: "机身" }, { en: "Marbled bakelite", zh: "大理石纹电木" }],
        [{ en: "Weight", zh: "重量" }, { en: "7.4 kg", zh: "7.4 千克" }], [{ en: "Made", zh: "年份" }, { en: "1938", zh: "1938 年" }],
      ],
      care: [{ en: "Rewired inside", zh: "内部重新布线" }, { en: "Valves tested", zh: "电子管已测试" }, { en: "New grille cloth", zh: "格栅布已换新" }],
    },
    {
      name: { en: "Norrby T3", zh: "诺比 T3" }, type: { en: "Portable", zh: "便携式" }, year: 1961, price: 420,
      text: { en: "One wheel, one slider and 169 holes. The Norrby was drawn by people who owned a ruler and trusted it. Fits a bookshelf like a book.", zh: "一个转盘，一个滑钮，169 个孔。画图的人有一把尺子，也信得过它。放上书架，就像一本书。" },
      chips: [{ en: "Slim case", zh: "薄机身" }, { en: "FM", zh: "调频" }, { en: "Nine volt", zh: "九伏电池" }],
      size: "26 × 16 × 5 cm",
      specs: [
        [{ en: "Bands", zh: "波段" }, { en: "FM", zh: "调频" }], [{ en: "Speaker", zh: "扬声器" }, { en: "10 cm paper cone", zh: "10 厘米纸盆" }],
        [{ en: "Power", zh: "供电" }, { en: "One 9 V battery", zh: "一节 9 V 电池" }], [{ en: "Case", zh: "机身" }, { en: "Moulded polystyrene", zh: "聚苯乙烯模压" }],
        [{ en: "Weight", zh: "重量" }, { en: "1.1 kg", zh: "1.1 千克" }], [{ en: "Made", zh: "年份" }, { en: "1961", zh: "1961 年" }],
      ],
      care: [{ en: "Case de-yellowed", zh: "机身已去黄" }, { en: "Slider freed up", zh: "滑钮已清洁" }, { en: "Tuning realigned", zh: "调谐已校准" }],
    },
    {
      name: { en: "Dot Seven", zh: "小点七号" }, type: { en: "Pocket set", zh: "袖珍式" }, year: 1967, price: 160,
      text: { en: "Seven transistors in a cherry red case the size of a paperback. Made for beaches, bus stops and listening under the covers.", zh: "七只晶体管装进樱桃红的小机身，只有一本平装书大。适合海边、车站，还有躲在被窝里听。" },
      chips: [{ en: "Pocket size", zh: "口袋大小" }, { en: "Medium wave", zh: "中波" }, { en: "Wrist strap", zh: "带腕绳" }],
      size: "11 × 17 × 4 cm",
      specs: [
        [{ en: "Bands", zh: "波段" }, { en: "Medium wave", zh: "中波" }], [{ en: "Speaker", zh: "扬声器" }, { en: "6 cm paper cone", zh: "6 厘米纸盆" }],
        [{ en: "Power", zh: "供电" }, { en: "One 9 V battery", zh: "一节 9 V 电池" }], [{ en: "Case", zh: "机身" }, { en: "Red polystyrene", zh: "红色聚苯乙烯" }],
        [{ en: "Weight", zh: "重量" }, { en: "310 g", zh: "310 克" }], [{ en: "Made", zh: "年份" }, { en: "1967", zh: "1967 年" }],
      ],
      care: [{ en: "Battery clip replaced", zh: "电池扣已换" }, { en: "Grille re-plated", zh: "格栅重新电镀" }, { en: "New strap", zh: "腕绳换新" }],
    },
    {
      name: { en: "Boulevard", zh: "林荫大道" }, type: { en: "Table set", zh: "台式" }, year: 1957, price: 960,
      text: { en: "High gloss walnut, gold cloth and ten ivory keys. Twelve cities are printed on the glass, and on a clear night a few of them answer.", zh: "高光胡桃木，金色网布，十个象牙色按键。玻璃上印着十二座城市，天气好的夜里，有几座会回应你。" },
      chips: [{ en: "Walnut", zh: "胡桃木" }, { en: "Ten keys", zh: "十个按键" }, { en: "Lit glass scale", zh: "发光玻璃刻度" }],
      size: "62 × 38 × 27 cm",
      specs: [
        [{ en: "Bands", zh: "波段" }, { en: "FM, medium, long, short", zh: "调频、中波、长波、短波" }], [{ en: "Speaker", zh: "扬声器" }, { en: "Two, 18 cm and 8 cm", zh: "两只，18 和 8 厘米" }],
        [{ en: "Power", zh: "供电" }, { en: "Mains, 230 V", zh: "市电 230 V" }], [{ en: "Case", zh: "机身" }, { en: "Walnut veneer, lacquer", zh: "胡桃木皮、清漆" }],
        [{ en: "Weight", zh: "重量" }, { en: "11.2 kg", zh: "11.2 千克" }], [{ en: "Made", zh: "年份" }, { en: "1957", zh: "1957 年" }],
      ],
      care: [{ en: "Lacquer refinished", zh: "清漆重新做过" }, { en: "Keys unstuck", zh: "按键不再卡滞" }, { en: "Scale lamps new", zh: "刻度灯换新" }],
    },
    {
      name: { en: "Comet 9", zh: "彗星 9" }, type: { en: "Space age", zh: "太空风" }, year: 1971, price: 290,
      text: { en: "An orange ball with a speaker for a face. Stand it on the chrome foot or hang it by the ring. It plays the same either way up.", zh: "一只橙色的球，脸就是扬声器。可以立在镀铬底座上，也可以用拉环挂起来，怎么放都一样响。" },
      chips: [{ en: "Round case", zh: "球形机身" }, { en: "FM", zh: "调频" }, { en: "Hangs or stands", zh: "可挂可立" }],
      size: "17 × 21 × 17 cm",
      specs: [
        [{ en: "Bands", zh: "波段" }, { en: "FM", zh: "调频" }], [{ en: "Speaker", zh: "扬声器" }, { en: "8 cm paper cone", zh: "8 厘米纸盆" }],
        [{ en: "Power", zh: "供电" }, { en: "Four AA cells", zh: "四节五号电池" }], [{ en: "Case", zh: "机身" }, { en: "Orange ABS, chrome", zh: "橙色 ABS、镀铬" }],
        [{ en: "Weight", zh: "重量" }, { en: "980 g", zh: "980 克" }], [{ en: "Made", zh: "年份" }, { en: "1971", zh: "1971 年" }],
      ],
      care: [{ en: "Foot re-chromed", zh: "底座重新镀铬" }, { en: "Hairline crack filled", zh: "细裂纹已修补" }, { en: "Knobs matched", zh: "旋钮已配齐" }],
    },
  ],
  workshop: {
    label: { en: "Workshop", zh: "工作台" },
    title: [{ en: "Dust out.", zh: "除灰" }, { en: "Hum gone.", zh: "去噪" }, { en: "Music in.", zh: "出声" }],
    text: { en: "Every radio goes across the bench before it goes on the shelf. We take the back off, change the parts that dry out, brush each contact and line the dial up with real stations. Then it plays all weekend. If it hums, it goes back.", zh: "每台收音机上架之前都要先过工作台。我们打开后盖，换掉老化的零件，清洁每个触点，再对着真实电台校准刻度。然后让它连响一个周末。有杂音，就回工作台。" },
    stats: [{ value: 31, label: { en: "point check", zh: "项检查" } }, { value: 48, label: { en: "hours on test", zh: "小时试听" } }, { value: 12, label: { en: "month warranty", zh: "个月质保" } }],
    eye: { en: "A tuning eye. The shadow closes as the signal gets stronger.", zh: "调谐眼。信号越强，阴影合得越拢。" },
    drifting: { en: "Hover to tune in", zh: "移到这里来调准" },
    driftingTouch: { en: "Tap to tune in", zh: "点一下来调准" },
    locked: { en: "Station locked", zh: "已锁定电台" },
  },
  shelf: {
    label: { en: "The shelf", zh: "货架" },
    title: [{ en: "Working", zh: "修好了" }, { en: "and waiting", zh: "等你来听" }],
    groups: [{ en: "Portable", zh: "便携" }, { en: "Table sets", zh: "台式" }, { en: "Pocket and round", zh: "袖珍和球形" }],
    ready: { en: "In stock", zh: "有货" },
    gone: [
      { name: { en: "Marlin Oxblood", zh: "马林 酒红版" }, type: { en: "Portable", zh: "便携式" }, year: 1965, price: 360, state: { en: "Reserved", zh: "已预订" } },
      { name: { en: "Norrby Moss", zh: "诺比 苔绿版" }, type: { en: "Portable", zh: "便携式" }, year: 1962, price: 440, state: { en: "Sold", zh: "已售出" } },
      { name: { en: "Osten Ivory", zh: "奥斯滕 象牙版" }, type: { en: "Table set", zh: "台式" }, year: 1939, price: 890, state: { en: "Reserved", zh: "已预订" } },
      { name: { en: "Comet White", zh: "彗星 白色版" }, type: { en: "Space age", zh: "太空风" }, year: 1972, price: 310, state: { en: "On the bench", zh: "修复中" } },
    ],
  },
  visit: {
    label: { en: "Visit", zh: "到店" },
    title: [{ en: "Old set?", zh: "家里的老机器" }, { en: "Let us listen.", zh: "拿来听听" }],
    hours: [{ en: "Wednesday to Sunday", zh: "周三至周日" }, { en: "Open from 11:00 until 19:00", zh: "11:00 至 19:00" }],
    address: { en: "Rua da Onda Média 47 · Lisbon", zh: "里斯本 中波街 47 号" },
    note: { en: "We look at any radio for free and tell you what it needs. There is a soldering class on the first Friday of the month.", zh: "任何收音机都免费看，并告诉你它需要什么。每月第一个周五有焊接课。" },
    day: { en: "Day", zh: "日期" },
    time: { en: "Time", zh: "时间" },
    reason: { en: "Reason", zh: "事由" },
    reasons: [{ en: "Free look at my radio", zh: "免费看看我的收音机" }, { en: "Price for a repair", zh: "维修报价" }, { en: "Soldering class, 28 €", zh: "焊接课，28 €" }, { en: "Listen before I buy", zh: "买之前先听听" }],
    name: { en: "Name", zh: "姓名" },
    namePlaceholder: { en: "Your name", zh: "你的名字" },
    submit: { en: "Book a visit", zh: "预约到店" },
    done: { en: "One step left", zh: "还差一步" },
    doneText: { en: "This form does not send anything by itself. Email us these details and we will confirm.", zh: "这张表单不会自动发送。把下面的内容用邮件发给我们，我们会回信确认。" },
    send: { en: "Email the booking", zh: "用邮件发送预约" },
    back: { en: "Change details", zh: "修改内容" },
  },
  drawer: {
    close: { en: "Close", zh: "关闭" },
    hear: { en: "Hear its speaker", zh: "听听它的声音" },
    stop: { en: "Stop", zh: "停止" },
    hearNote: { en: "A short tune, shaped by this speaker size", zh: "一小段旋律，按这台的扬声器大小处理" },
    specs: { en: "Specs", zh: "参数" },
    care: { en: "What we did", zh: "我们做了什么" },
    kit: { en: "Set", zh: "套装" },
    alone: { en: "Radio only", zh: "只要收音机" },
    aloneNote: { en: "Tested and ready to play", zh: "已测试，拿来就能听" },
    full: { en: "Listening set", zh: "聆听套装" },
    fullNote: { en: "+ aerial wire, spare parts, cloth", zh: "加天线、备件和擦布" },
    cover: { en: "Second year of warranty", zh: "第二年质保" },
    coverNote: { en: "Repairs covered to month 24", zh: "保修到第 24 个月" },
    add: { en: "Add to bag", zh: "加入购物袋" },
    added: { en: "Added to bag", zh: "已加入购物袋" },
  },
  bag: {
    title: { en: "Your bag", zh: "你的购物袋" },
    empty: { en: "Nothing here yet. Turn the dial and pick one.", zh: "还是空的。转动调谐盘，挑一台吧。" },
    total: { en: "Total", zh: "合计" },
    order: { en: "Order by email", zh: "用邮件下单" },
    remove: { en: "Remove", zh: "移除" },
  },
  footer: {
    line: { en: "© 2026 {brand} · Vintage radios, repaired in Lisbon", zh: "© 2026 {brand} · 老收音机，在里斯本修复" },
    write: { en: "Email us", zh: "给我们写信" },
    top: { en: "Back to the dial", zh: "回到调谐盘" },
  },
};

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Barlow+Semi+Condensed:wght@500;600&family=Inter:wght@400;500&family=Noto+Sans+SC:wght@400;500;700&display=swap");
:root { --bg: #0b0c0e; --panel: #101114; --card: #121317; --ink: #eef0f3; --soft: #c3c7cf; --mute: #9096a0; --line: rgba(255,255,255,.1); --edge: rgba(255,255,255,.2); --blue: #2f6ae8; --sky: #7aa4ff; --amber: #f2a33a; --settle: cubic-bezier(.16,1,.3,1); --slide: cubic-bezier(.77,0,.18,1); --bounce: cubic-bezier(.34,1.56,.64,1); --display: "Barlow Condensed", "Noto Sans SC", sans-serif; --label: "Barlow Semi Condensed", "Noto Sans SC", sans-serif; --side: max(20px, 6vw); }
html, body { margin: 0; overflow-x: clip; background: var(--bg); }
.wb { position: relative; background: var(--bg); color: var(--ink); font: 400 16px/1.6 Inter, "Noto Sans SC", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
.wb *, .wb *::before, .wb *::after { box-sizing: border-box; }
.wb h1, .wb h2, .wb h3, .wb p, .wb ul, .wb dl, .wb dd, .wb fieldset { margin: 0; padding: 0; border: 0; min-width: 0; }
.wb ul { list-style: none; }
.wb button, .wb input, .wb select { font: inherit; color: inherit; background: none; border: 0; margin: 0; }
.wb button { cursor: pointer; padding: 0; }
.wb a { color: inherit; text-decoration: none; }
.wb img { display: block; user-select: none; -webkit-user-drag: none; }
.wb :focus-visible { outline: 2px solid var(--sky); outline-offset: 3px; }
.wb-label { font: 600 12px/1.4 var(--label); letter-spacing: .16em; text-transform: uppercase; }
.wb-sky { color: var(--sky); }
.wb-grain { position: fixed; inset: 0; z-index: 90; pointer-events: none; opacity: .05; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23g)'/%3E%3C/svg%3E"); }

.wb-head { position: fixed; inset: 0 0 auto; backdrop-filter: blur(14px); z-index: 50; height: 84px; padding: 0 max(20px, 6vw); display: flex; align-items: center; justify-content: space-between; gap: 20px; border-bottom: 1px solid transparent; transition: height .5s, background .5s, border-color .5s; }
.wb-head.is-solid { height: 70px; background: rgba(11,12,14,.8); border-color: var(--line); }
.wb-brand { display: flex; align-items: center; gap: 12px; white-space: nowrap; }
.wb-brand svg { width: 40px; height: 40px; flex: none; }
.wb-brand b { display: block; font: 600 23px/1 var(--display); letter-spacing: .08em; text-transform: uppercase; }
.wb-brand small { display: block; margin-top: 4px; font: 500 10.5px/1.2 var(--label); letter-spacing: .22em; text-transform: uppercase; color: var(--mute); }
.wb-nav { display: flex; align-items: center; gap: 28px; }
.wb-links { display: flex; align-items: center; gap: 28px; }
.wb-links a { position: relative; font: 600 13px/1.4 var(--label); letter-spacing: .16em; text-transform: uppercase; color: #cfd3da; white-space: nowrap; }
.wb-links a::after { content: ""; position: absolute; inset: auto 0 -5px; height: 1px; background: var(--sky); transform: scaleX(0); transform-origin: right; transition: transform .5s var(--settle); }
.wb-links a:hover::after { transform: scaleX(1); transform-origin: left; }
.wb-lang { display: flex; align-items: center; gap: 2px; font: 600 12px/1 var(--label); letter-spacing: .08em; white-space: nowrap; }
.wb-lang button { height: 32px; padding: 0 7px; color: var(--mute); transition: color .3s; }
.wb-lang button[aria-pressed="true"] { color: var(--ink); box-shadow: inset 0 -1px var(--sky); }
.wb-lang button:hover { color: #fff; }
.wb .wb-bag { height: 42px; padding: 0 8px 0 18px; border: 1px solid rgba(255,255,255,.22); border-radius: 99px; display: flex; align-items: center; gap: 10px; font: 600 13px/1 var(--label); letter-spacing: .16em; text-transform: uppercase; white-space: nowrap; transition: border-color .3s, transform .45s var(--bounce); }
.wb .wb-bag:hover { border-color: rgba(255,255,255,.5); }
.wb-count { min-width: 26px; height: 26px; padding: 0 7px; border-radius: 99px; display: grid; place-items: center; background: var(--blue); color: #fff; font: 500 12px/1 Inter, sans-serif; letter-spacing: 0; }
.wb-count.is-bump { animation: wb-bump .5s var(--bounce); }
@keyframes wb-bump { 40% { transform: scale(1.4); } }
.wb .wb-btn { height: 44px; padding: 0 24px; border-radius: 99px; display: inline-flex; align-items: center; justify-content: center; gap: 10px; background: var(--blue); color: #fff; font: 600 13.5px/1 var(--label); letter-spacing: .14em; text-transform: uppercase; white-space: nowrap; transition: transform .4s var(--bounce), background .3s, box-shadow .3s; }
.wb .wb-btn:hover { transform: translateY(-2px); background: #3b74ec; box-shadow: 0 12px 30px -10px rgba(61,123,255,.7); }
.wb-btn svg { flex: none; }
.wb .wb-menu { display: none; }

.wb-track { position: relative; overflow: clip; background: var(--bg); }
.wb-track::after { content: ""; display: block; height: 45vh; height: 45svh; }
.wb-pin { padding: 0 var(--side) 30px; position: sticky; top: 0; z-index: 1; background: linear-gradient(180deg, #111216 calc(100% - 420px), var(--bg)); }
.wb-stage::after { content: ""; position: absolute; inset: auto 0 0; height: 22%; pointer-events: none; background: linear-gradient(180deg, rgba(17,18,22,0), #111216); }
.wb-pin > .wb-stage { margin: 0 calc(var(--side) * -1); }
.wb-stage { position: relative; height: 100vh; height: 100svh; overflow: hidden; background: var(--bg); touch-action: pan-y; cursor: grab; }
.wb-stage.is-held { cursor: grabbing; }
.wb-sky-light { position: absolute; left: 50%; top: -30vh; width: 120vw; height: 80vh; transform: translateX(-50%); pointer-events: none; background: radial-gradient(closest-side, rgba(122,164,255,.16), rgba(122,164,255,.05) 55%, transparent); }
.wb-stage canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.wb-item { position: absolute; left: 0; top: 0; will-change: transform; }
.wb-item > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; pointer-events: none; filter: drop-shadow(0 24px 26px rgba(0,0,0,.75)); }
.wb-hit { position: absolute; inset: 8% 6%; cursor: pointer; }
.wb-part { position: absolute; left: 0; top: 0; aspect-ratio: 1; pointer-events: none; opacity: 0; will-change: transform, opacity; }
.wb-part img { width: 100%; height: 100%; filter: drop-shadow(0 10px 14px rgba(0,0,0,.6)); }
.wb-shade { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(90deg, rgba(11,12,14,.94) 0, rgba(11,12,14,.78) 26%, rgba(11,12,14,0) 46%); }
.wb-frame { position: absolute; left: 0; top: 0; pointer-events: none; opacity: 0; transition: opacity .35s; }
.wb-frame.is-on { opacity: 1; }
.wb-frame i { position: absolute; width: 26px; height: 26px; border: 2px solid var(--sky); transition: transform .45s var(--bounce); }
.wb-frame i:nth-child(1) { left: 0; top: 0; border-width: 2px 0 0 2px; }
.wb-frame i:nth-child(2) { right: 0; top: 0; border-width: 2px 2px 0 0; }
.wb-frame i:nth-child(3) { left: 0; bottom: 0; border-width: 0 0 2px 2px; }
.wb-frame i:nth-child(4) { right: 0; bottom: 0; border-width: 0 2px 2px 0; }
.wb-frame:not(.is-on) i { transform: scale(1.5); }
.wb-mark { position: absolute; left: 0; top: 0; display: flex; flex-direction: column; align-items: center; gap: 6px; pointer-events: none; }
.wb-mark::before { content: ""; border: 7px solid transparent; border-top: 10px solid #3d7bff; border-bottom: 0; }
.wb-mark b { font: 600 15px/1.2 var(--display); letter-spacing: .1em; color: var(--sky); font-variant-numeric: tabular-nums; white-space: nowrap; }
.wb-copy { position: absolute; left: max(20px, 6vw); top: 24vh; z-index: 5; width: 36vw; pointer-events: none; }
.wb-index { display: flex; align-items: center; gap: 14px; font: 600 16px/1.2 var(--display); letter-spacing: .12em; color: var(--sky); }
.wb-index i { position: relative; width: 72px; height: 1px; background: rgba(255,255,255,.2); }
.wb-index i::before { content: ""; position: absolute; inset: 0 auto 0 0; width: var(--at); background: var(--sky); transition: width .8s var(--settle); }
.wb-index span:last-child { color: var(--mute); }
.wb-title { font: 600 clamp(56px, 7.4vw, 190px)/.88 var(--display); letter-spacing: .005em; text-transform: uppercase; white-space: nowrap; }
.wb-title > span { display: block; overflow: hidden; padding: .14em 0 .2em; margin: .06em 0 0; }
.wb-title > span > span { display: inline-block; transition: transform .28s var(--slide); animation: wb-up .7s var(--settle) backwards; }
@keyframes wb-up { from { transform: translateY(140%); } }
.wb-type { font: 600 13px/1.4 var(--label); letter-spacing: .2em; text-transform: uppercase; color: var(--mute); }
.wb .wb-type { margin: 0 0 14px; }
.wb-text { max-width: 40ch; font-size: clamp(15px, 1.08vw, 20px); color: var(--soft); text-wrap: pretty; }
.wb-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.wb-copy .wb-chips { margin: 22px 0 28px; }
.wb-chip { height: 32px; padding: 0 14px; border: 1px solid rgba(255,255,255,.18); border-radius: 99px; display: inline-flex; align-items: center; gap: 7px; font: 600 12px/1 var(--label); letter-spacing: .12em; text-transform: uppercase; color: #d9dde3; white-space: nowrap; }
.wb-buy { display: flex; align-items: center; gap: 22px; pointer-events: auto; width: max-content; }
.wb-price { font: 600 38px/1 var(--display); letter-spacing: .02em; }
.wb-swap { transition: opacity .25s, transform .28s; animation: wb-in .6s var(--settle) backwards; }
@keyframes wb-in { from { opacity: 0; transform: translateY(10px); } }
.wb-copy.is-out .wb-swap { opacity: 0; transform: translateY(-8px); }
.wb-copy.is-out .wb-title > span > span { transform: translateY(-140%); }
.wb-dots { position: absolute; right: calc(6vw - 8px); top: calc(29vh + 4vw - 24px); z-index: 6; transform: translateY(-100%); display: flex; flex-direction: column; }
.wb-dots button { width: 26px; height: 20px; display: grid; place-items: center; }
.wb-dots button::before { content: ""; width: 10px; height: 10px; border: 1.5px solid rgba(255,255,255,.45); border-radius: 99px; transition: height .5s var(--settle), width .5s var(--settle), background .3s, border-color .3s; }
.wb-dots button:hover::before { border-color: #fff; }
.wb-dots button[aria-current="true"] { height: 36px; }
.wb-dots button[aria-current="true"]::before { height: 28px; background: #3d7bff; border-color: #3d7bff; }
.wb-hint { position: absolute; z-index: 4; bottom: 30px; left: 60%; transform: translateX(-50%); display: flex; align-items: center; gap: 12px; font: 600 11.5px/1.4 var(--label); letter-spacing: .28em; text-transform: uppercase; color: rgba(255,255,255,.62); white-space: nowrap; pointer-events: none; transition: opacity .6s; }
.wb-hint svg { animation: wb-nudge 1.8s var(--slide) infinite; }
@keyframes wb-nudge { 0%, 100% { transform: translateX(-4px); } 50% { transform: translateX(4px); } }
.wb-pill { position: fixed; left: 0; top: 0; z-index: 60; height: 34px; padding: 0 14px; border-radius: 99px; display: flex; align-items: center; background: var(--blue); color: #fff; font: 600 12px/1 var(--label); letter-spacing: .14em; text-transform: uppercase; white-space: nowrap; pointer-events: none; opacity: 0; transition: opacity .25s; }
.wb-pill.is-on { opacity: 1; }

.wb-lead { width: 40vw; margin-top: 90px; }
.wb-lead p:first-child { font: 600 clamp(30px, 3.6vw, 80px)/1.1 var(--display); text-transform: uppercase; }
.wb .wb-lead p:last-child { margin-top: 12px; font-size: clamp(15px, 1.08vw, 20px); color: var(--soft); }
.wb .wb-one { display: block; width: 39vw; margin-top: -5.2vw; text-align: left; }
.wb .wb-lead + .wb-one { margin-top: -6vw; }
.wb .wb-one:nth-child(odd) { margin-left: auto; }
.wb-one img { width: 86%; height: auto; margin: 0 auto; filter: drop-shadow(0 24px 26px rgba(0,0,0,.6)); transition: transform .6s var(--bounce); }
.wb-one:hover img { transform: translateY(-8px) rotate(-1.5deg); }
.wb-one > span { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--edge); }
.wb-one b { font: 600 clamp(26px, 2.2vw, 48px)/1.1 var(--display); letter-spacing: .02em; white-space: nowrap; }
.wb-one small { font-size: 15px; line-height: 1.5; color: var(--soft); }

.wb-sec { position: relative; padding: 150px var(--side) 140px; scroll-margin-top: 0; }
.wb-h2 { font: 600 clamp(52px, 6.6vw, 170px)/.88 var(--display); text-transform: uppercase; }
.wb-h2 span { display: block; }
.wb .wb-sec > .wb-label, .wb .wb-intro > .wb-label { margin-bottom: 22px; }
.wb-reveal { opacity: 0; transform: translateY(40px); transition: opacity 1s var(--settle), transform 1.2s var(--settle); }
.wb-reveal.is-in { opacity: 1; transform: none; }
.wb-work { padding-top: 30px; display: grid; grid-template-columns: 1.05fr 1fr; gap: 6vw; align-items: center; }
.wb .wb-body { margin-top: 28px; max-width: 46ch; font-size: clamp(17px, 1.18vw, 22px); line-height: 1.7; color: var(--soft); text-wrap: pretty; }
.wb-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.wb .wb-stats { margin-top: 56px; }
.wb-stats li { border-top: 1px solid var(--line); padding-top: 18px; color: var(--mute); }
.wb-stats b { display: block; font: 600 clamp(48px, 4.6vw, 110px)/1 var(--display); color: var(--ink); }
.wb-eye { position: relative; justify-self: center; width: 100%; max-width: 40vw; padding-bottom: 46px; }
.wb-eye::before { content: ""; position: absolute; inset: 6% 6% 14%; border-radius: 50%; background: radial-gradient(circle, rgba(61,123,255,.55), rgba(61,123,255,.12) 45%, transparent 70%); filter: blur(30px); opacity: var(--glow, .4); }
.wb-eye svg { position: relative; display: block; width: 100%; height: auto; }
.wb-touch { display: none; }
@media (max-width: 860px), (hover: none) { .wb-mouse { display: none; } .wb-touch { display: inline; } }
.wb-eye p { position: absolute; inset: auto 0 0; text-align: center; font: 600 20px/1.2 var(--display); letter-spacing: .2em; text-transform: uppercase; color: var(--sky); white-space: nowrap; }

.wb-shelf { padding-bottom: 96px; }
.wb-shelf .wb-h2 { margin-bottom: 70px; }
.wb-visit { padding-top: 60px; }
.wb-cols { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4vw; }
.wb .wb-cols .wb-label { padding-bottom: 16px; border-bottom: 1px solid var(--line); color: var(--sky); }
.wb .wb-row { position: relative; width: 100%; padding: 18px 10px 18px 0; border-bottom: 1px solid var(--line); display: grid; grid-template-columns: 74px 1fr auto; align-items: center; gap: 16px; text-align: left; transition: padding .45s var(--settle); }
.wb button.wb-row::before { content: ""; position: absolute; inset: 0 -14px; border-radius: 14px; background: rgba(61,123,255,.08); opacity: 0; transition: opacity .3s; }
.wb button.wb-row:hover::before { opacity: 1; }
.wb button.wb-row:hover { padding-left: 8px; }
.wb-thumb { width: 74px; height: 74px; border-radius: 99px; display: grid; place-items: center; background: radial-gradient(circle, #24272e, #131418); box-shadow: inset 0 0 0 1px rgba(255,255,255,.08); }
.wb-thumb img { width: 60px; max-width: none; height: auto; transition: transform .6s var(--bounce); }
.wb button.wb-row:hover .wb-thumb img { transform: scale(1.18) rotate(-8deg); }
.wb-row b { display: block; font: 600 25px/1.1 var(--display); text-transform: uppercase; }
.wb-row small { display: block; font-size: 13px; line-height: 1.5; color: var(--mute); }
.wb-row > span:last-child { text-align: right; white-space: nowrap; }
.wb-row em { display: block; font: 600 22px/1.1 var(--display); }
.wb-row .wb-state { margin-top: 5px; font: 600 11px/1.3 var(--label); letter-spacing: .12em; text-transform: uppercase; color: var(--sky); }
.wb-row.is-gone .wb-state { color: var(--amber); }

.wb-visit { display: grid; grid-template-columns: 1fr 1fr; gap: 6vw; align-items: center; }
.wb .wb-hours { margin-top: 30px; font-size: 18px; line-height: 1.7; color: var(--soft); }
.wb-hours span { display: block; }
.wb .wb-addr { margin-top: 22px; color: var(--mute); }
.wb .wb-note { margin-top: 26px; max-width: 44ch; font-size: 15px; line-height: 1.7; color: var(--mute); text-wrap: pretty; }
.wb-form { position: relative; padding: 32px; border: 1px solid var(--line); border-radius: 22px; background: var(--card); min-height: 393px; }
.wb-fields { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.wb-fields label { display: flex; flex-direction: column; gap: 8px; min-width: 0; color: var(--mute); font: 600 11px/1.4 var(--label); letter-spacing: .16em; text-transform: uppercase; }
.wb-fields .is-wide { grid-column: 1 / -1; }
.wb .wb-fields input, .wb .wb-fields select { width: 100%; height: 50px; padding: 0 14px; border: 1px solid rgba(255,255,255,.14); border-radius: 12px; background: #0d0e11; color: var(--ink); font: 400 16px/1.4 Inter, "Noto Sans SC", sans-serif; letter-spacing: 0; text-transform: none; color-scheme: dark; transition: border-color .3s; }
.wb .wb-fields select { appearance: none; padding-right: 38px; background: #0d0e11 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%239096a0' stroke-width='1.6'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E") no-repeat right 15px center; }
.wb .wb-fields option { background: #0d0e11; }
.wb .wb-fields input:focus, .wb .wb-fields select:focus { border-color: var(--sky); }
.wb-fields ::placeholder { color: var(--mute); opacity: 1; }
.wb .wb-fields .wb-btn { height: 54px; margin-top: 6px; width: 100%; }
.wb-done { min-height: 348px; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 14px; }
.wb-done h3 { font: 600 40px/1 var(--display); text-transform: uppercase; }
.wb-done p { color: var(--soft); max-width: 42ch; }
.wb-done .wb-slip { width: 100%; max-width: none; padding: 14px 16px; border: 1px dashed var(--edge); border-radius: 12px; color: var(--ink); }
.wb-acts { display: flex; flex-wrap: wrap; gap: 10px 20px; align-items: center; }
.wb-quiet { font-size: 14px; color: var(--soft); text-decoration: underline; text-underline-offset: 4px; }

.wb-foot { padding: 80px max(20px, 6vw) 36px; border-top: 1px solid var(--line); }
.wb-word { font: 700 18.7vw/.8 var(--display); letter-spacing: -.01em; text-transform: uppercase; white-space: nowrap; text-align: center; padding: .1em 0; margin: -.1em 0; background: linear-gradient(180deg, #eef0f3 30%, #3a3d44); -webkit-background-clip: text; background-clip: text; color: transparent; }
.wb-last { margin-top: 34px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px 28px; font-size: 13px; color: var(--mute); }
.wb-last div { display: flex; gap: 24px; }
.wb-last a:hover { color: #fff; }

.wb-scrim { position: fixed; inset: 0; z-index: 70; background: rgba(6,7,9,.62); opacity: 0; pointer-events: none; transition: opacity .6s; }
.wb-scrim.is-on { opacity: 1; pointer-events: auto; }
.wb-drawer { position: fixed; inset: 0 0 0 auto; z-index: 71; width: min(560px, 46vw); display: flex; flex-direction: column; background: var(--panel); border-left: 1px solid var(--line); transform: translateX(102%); visibility: hidden; transition: transform .75s var(--slide), visibility 0s .75s; }
.wb-drawer.is-on { transform: none; visibility: visible; transition: transform .75s var(--slide), visibility 0s; }
.wb-top { flex: none; display: flex; align-items: center; justify-content: space-between; height: 72px; padding: 0 22px 0 40px; border-bottom: 1px solid var(--line); }
.wb-scroll { flex: 1; overflow-y: auto; padding: 22px 40px 30px; scrollbar-width: thin; scrollbar-color: #2a2d33 transparent; }
.wb .wb-x { width: 46px; height: 46px; border: 1px solid var(--edge); border-radius: 99px; display: grid; place-items: center; background: var(--panel); transition: transform .5s var(--bounce), border-color .3s; }
.wb .wb-x:hover { transform: rotate(90deg); border-color: #fff; }
.wb-shown { position: relative; height: 270px; margin: 10px -10px 10px; perspective: 900px; display: grid; place-items: center; }
.wb-shown::before { content: ""; position: absolute; left: 50%; top: 50%; width: 290px; height: 290px; margin: -145px; border-radius: 50%; background: repeating-radial-gradient(circle, rgba(255,255,255,.035) 0 1px, transparent 1px 5px), radial-gradient(circle, #1a1c21, #121317 70%); box-shadow: 0 0 0 1px rgba(255,255,255,.06), 0 30px 80px -30px rgba(61,123,255,.4); }
.wb-shown img { position: relative; width: min(370px, 88%); height: auto; filter: drop-shadow(0 24px 26px rgba(0,0,0,.7)); transition: transform .2s; }
.wb-drawer h2 { font: 600 56px/1 var(--display); text-transform: uppercase; margin: 0 0 12px; }
.wb-drawer .wb-text { font-size: 15px; max-width: none; }
.wb .wb-drawer h3 { margin: 28px 0 12px; color: var(--sky); }
.wb-specs { display: grid; grid-template-columns: 1fr 1fr; column-gap: 14px; border-top: 1px solid var(--line); }
.wb-specs div { padding: 12px 0; border-bottom: 1px solid var(--line); }
.wb-specs dt { font: 600 11px/1.4 var(--label); letter-spacing: .16em; text-transform: uppercase; color: var(--mute); }
.wb-specs dd { font-weight: 500; font-size: 14.5px; }
.wb .wb-specs dd { margin-top: 3px; }
.wb-chip svg { color: var(--sky); }
.wb-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.wb .wb-opt { width: 100%; min-height: 72px; padding: 14px 16px; border: 1px solid rgba(255,255,255,.16); border-radius: 14px; text-align: left; font-size: 12.5px; line-height: 1.5; color: var(--mute); transition: border-color .3s, background .3s, transform .4s var(--bounce); }
.wb .wb-opt:hover { transform: translateY(-2px); }
.wb-opt b { display: block; font-weight: 500; font-size: 14.5px; color: var(--ink); }
.wb .wb-opt[aria-pressed="true"], .wb .wb-opt[aria-checked="true"] { border-color: #3d7bff; background: rgba(61,123,255,.1); }
.wb .wb-line { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin-top: 10px; }
.wb-tog { flex: none; width: 46px; height: 26px; border-radius: 99px; background: #2a2d33; padding: 3px; transition: background .3s; }
.wb-tog::before { content: ""; display: block; width: 20px; height: 20px; border-radius: 99px; background: #fff; transition: transform .45s var(--bounce); }
[aria-checked="true"] > .wb-tog { background: #3d7bff; }
[aria-checked="true"] > .wb-tog::before { transform: translateX(20px); }
.wb-play { flex: none; width: 40px; height: 40px; border-radius: 99px; display: grid; place-items: center; background: var(--blue); color: #fff; }
.wb-pay { padding: 18px 40px 24px; border-top: 1px solid var(--line); }
.wb .wb-pay .wb-btn { width: 100%; height: 56px; font-size: 14.5px; }
.wb .wb-pay .wb-btn.is-done { background: #1f7a4a; }

.wb:has(.wb-drop.is-on) .wb-dots { opacity: 0; }
.wb-drop { position: fixed; right: max(20px, 3.6vw); top: 78px; z-index: 55; width: 350px; padding: 18px; border: 1px solid var(--line); border-radius: 18px; background: #14151a; box-shadow: 0 30px 60px -20px rgba(0,0,0,.7); opacity: 0; visibility: hidden; transform: translateY(-8px); transition: opacity .35s var(--settle), transform .35s var(--settle), visibility 0s .35s; }
.wb-drop.is-on { opacity: 1; visibility: visible; transform: none; transition: opacity .35s var(--settle), transform .35s var(--settle), visibility 0s; }
.wb-drop > p { font-size: 14px; color: var(--soft); }
.wb-drop li { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--line); }
.wb-drop li img { width: 60px; height: 40px; object-fit: contain; }
.wb-drop li div { flex: 1; min-width: 0; font-size: 12px; line-height: 1.5; color: var(--mute); }
.wb-drop li b { display: block; font: 600 18px/1.1 var(--display); text-transform: uppercase; color: var(--ink); }
.wb-drop li em { font-style: normal; font-size: 14px; font-weight: 500; white-space: nowrap; }
.wb-drop li button { width: 28px; height: 28px; border-radius: 99px; display: grid; place-items: center; color: var(--mute); }
.wb-drop li button:hover { color: #fff; background: #2a2d33; }
.wb-sum { display: flex; justify-content: space-between; align-items: center; margin: 14px 0 12px; font-weight: 500; }
.wb-sum b { font: 600 26px/1 var(--display); }
.wb-drop .wb-btn { width: 100%; }
.wb-lamp { position: fixed; inset: 0; z-index: 96; background: #fff; opacity: 0; pointer-events: none; }
.wb-fly { position: fixed; z-index: 97; pointer-events: none; object-fit: contain; }

html[lang="zh-CN"] .wb :is(.wb-label, .wb-type, .wb-chip, .wb-btn, .wb-bag, .wb-links a, .wb-brand small, .wb-hint, .wb-eye p, .wb-state, .wb-fields label, .wb-specs dt, .wb-pill) { letter-spacing: .04em; }
html[lang="zh-CN"] .wb :is(.wb-title, .wb-lead p:first-child, .wb-h2, .wb-drawer h2, .wb-row b, .wb-drop li b) { font-family: "Noto Sans SC", sans-serif; }
html[lang="zh-CN"] .wb-type { margin-top: 10px; }
html[lang="zh-CN"] .wb-title { font-size: clamp(50px, 6.4vw, 164px); font-weight: 700; line-height: 1; letter-spacing: 0; }
html[lang="zh-CN"] .wb-title > span { padding: .08em 0 .1em; }
html[lang="zh-CN"] .wb :is(.wb-h2, .wb-drawer h2, .wb-done h3) { font-weight: 700; line-height: 1.12; }
html[lang="zh-CN"] .wb .wb-h2 { font-size: clamp(44px, 5.4vw, 140px); }
html[lang="zh-CN"] .wb .wb-row b { font-size: 21px; font-weight: 700; }
html[lang="zh-CN"] .wb :is(p, li, small, dd, .wb-opt) { word-break: keep-all; overflow-wrap: anywhere; }

@media (min-width: 861px) { .wb-links .wb-only { display: none; } }
@media (min-width: 861px) and (max-width: 1180px) { .wb-nav, .wb-links { gap: 18px; } .wb-nav > .wb-btn { display: none; } .wb-cols { gap: 28px; } .wb-row b { font-size: 21px; } .wb .wb-row { grid-template-columns: 56px 1fr auto; gap: 12px; } .wb-thumb { width: 56px; height: 56px; } .wb-thumb img { width: 46px; } }
@media (max-width: 860px) {
  .wb-head { height: 70px; gap: 8px; padding: 0 20px; }
  .wb-brand small { display: none; }
  .wb-brand { gap: 7px; }
  .wb-brand svg { width: 34px; height: 34px; }
  .wb-brand b { font-size: 18px; letter-spacing: .04em; }
  .wb-lang button { padding: 0 4px; }
  .wb-nav { gap: 6px; }
  .wb-nav > .wb-btn { display: none; }
  .wb .wb-bag { padding: 0 6px 0 12px; gap: 6px; letter-spacing: .04em; }
  .wb .wb-menu { display: grid; place-items: center; width: 42px; height: 42px; border: 1px solid rgba(255,255,255,.22); border-radius: 99px; }
  .wb-links { position: fixed; inset: 70px 0 auto; padding: 10px 20px 26px; display: grid; gap: 0; background: var(--panel); border-bottom: 1px solid var(--line); visibility: hidden; opacity: 0; transform: translateY(-10px); transition: opacity .3s, transform .3s, visibility 0s .3s; }
  .wb-links.is-open { visibility: visible; opacity: 1; transform: none; transition: opacity .3s, transform .3s, visibility 0s; }
  .wb-links a { padding: 18px 0; font-size: 16px; border-bottom: 1px solid var(--line); }
  .wb-links a::after { content: none; }
  .wb-track::after { height: 35vh; height: 35svh; }
  .wb-pin { padding: 0 20px 20px; }
  .wb-pin > .wb-stage { margin: 0 -20px; }
  .wb-lead { width: auto; margin: 44px 0 26px; }
  .wb-lead p:first-child { font-size: 28px; }
  .wb .wb-lead p:last-child { margin-top: 8px; }
  .wb .wb-one { width: calc(50% - 9px); margin-top: -16vw; }
  .wb .wb-lead + .wb-one { margin-top: 0; }
  .wb-one img { width: 100%; }
  .wb-one > span { display: block; margin-top: 10px; padding-top: 12px; }
  .wb-one b { font-size: 23px; }
  .wb-one small { display: block; margin-top: 4px; font-size: 13px; }
  .wb-shade { background: linear-gradient(180deg, rgba(11,12,14,.92) 0, rgba(11,12,14,.75) 40%, rgba(11,12,14,0) 56%); }
  .wb-copy { left: 20px; right: 20px; top: 92px; width: auto; }
  .wb-title { font-size: 15vw; }
  html[lang="zh-CN"] .wb-title { font-size: 13vw; }
  .wb-title > span { margin-top: .16em; }
  .wb .wb-type { margin-bottom: 10px; }
  .wb-copy .wb-text { font-size: 15px; max-width: 46ch; }
  .wb-copy .wb-chips { display: none; }
  .wb-copy .wb-buy { margin-top: 20px; }
  .wb-price { font-size: 32px; }
  .wb-dots { top: auto; right: 50%; bottom: 14px; transform: translateX(50%); flex-direction: row; padding: 0 6px; border-radius: 99px; background: rgba(11,12,14,.78); }
  .wb-dots button, .wb-dots button[aria-current="true"] { width: 26px; height: 30px; }
  .wb-dots button[aria-current="true"] { width: 40px; }
  .wb-dots button[aria-current="true"]::before { width: 28px; height: 10px; }
  .wb-hint { display: none; }
  .wb-sec { padding: 100px 20px; }
  .wb-work, .wb-visit, .wb-cols { grid-template-columns: 1fr; }
  .wb-work, .wb-visit { gap: 56px; }
  .wb-work { padding-top: 20px; }
  .wb-cols { gap: 48px; }
  .wb-shelf .wb-h2 { margin-bottom: 48px; }
  .wb-stats { gap: 14px; }
  .wb-stats li { font-size: 14px; line-height: 1.45; }
  .wb-eye { max-width: 460px; }
  .wb-eye p { font-size: 17px; }
  .wb-form { padding: 22px 18px; }
  .wb-fields { grid-template-columns: 1fr; }
  .wb-last { display: grid; }
  .wb-last div { display: block; }
  .wb-last a { margin-right: 24px; }
  .wb-foot { padding: 60px 20px 36px; }
  .wb-word { font-size: 18.6vw; }
  .wb-drawer { width: 100%; border: 0; }
  .wb-top { padding: 0 14px 0 20px; }
  .wb-scroll { padding: 20px; }
  .wb-pay { padding: 14px 20px 20px; }
  .wb-drawer h2 { font-size: 46px; }
  .wb-drop { left: 12px; right: 12px; width: auto; }
}
@media (max-width: 380px) {
  .wb .wb-bag { padding: 0 7px; gap: 0; font-size: 0; }
  .wb .wb-count { font-size: 13px; }
}
@media (prefers-reduced-motion: reduce) {
  .wb *, .wb *::before, .wb *::after { animation: none !important; transition: none !important; }
  .wb-reveal { opacity: 1; transform: none; }
}
`;

type Lang = "en" | "zh";
type Text = string | { en: string; zh: string };
type Pick = { radio: number; full: boolean; cover: boolean };
type Part = { src: string; x: number; y: number; turn: number; size: number };

const PART = { battery: "./assets/battery.webp", valve: "./assets/valve.webp", knob: "./assets/knob.webp", driver: "./assets/driver.webp", cone: "./assets/cone.webp" };
const part = (src: string, x: number, y: number, turn: number, size: number): Part => ({ src, x, y, turn, size });

// Same order as CONTENT.radios. Part positions are fractions of the radio width, measured from its centre.
// low and high are the speaker's pass band in Hz, used by the listening button.
const LOOKS: { src: string; group: number; low: number; high: number; parts: Part[] }[] = [
  { src: "./assets/marlin.webp", group: 0, low: 180, high: 5200, parts: [part(PART.knob, -0.64, -0.13, -20, 0.17), part(PART.battery, 0.64, 0.2, 14, 0.2), part(PART.driver, -0.5, 0.43, 62, 0.25), part(PART.valve, 0.6, -0.17, 22, 0.21)] },
  { src: "./assets/osten.webp", group: 1, low: 120, high: 3400, parts: [part(PART.valve, -0.6, -0.16, -16, 0.23), part(PART.valve, 0.6, 0.12, 24, 0.2), part(PART.knob, -0.48, 0.42, 12, 0.16), part(PART.cone, 0.56, -0.17, 0, 0.21)] },
  { src: "./assets/norrby.webp", group: 0, low: 220, high: 6000, parts: [part(PART.driver, -0.64, -0.18, 24, 0.26), part(PART.battery, 0.63, 0.26, -12, 0.19), part(PART.cone, 0.56, -0.17, 8, 0.2), part(PART.knob, -0.52, 0.42, 30, 0.15)] },
  { src: "./assets/dot.webp", group: 2, low: 420, high: 3000, parts: [part(PART.battery, -0.5, 0.12, -14, 0.21), part(PART.cone, 0.48, -0.17, 10, 0.21), part(PART.driver, 0.5, 0.36, 48, 0.24), part(PART.knob, -0.44, -0.17, 0, 0.15)] },
  { src: "./assets/boulevard.webp", group: 1, low: 90, high: 7000, parts: [part(PART.valve, -0.64, -0.2, -12, 0.22), part(PART.cone, 0.64, 0.3, 0, 0.22), part(PART.knob, 0.6, -0.17, 18, 0.16), part(PART.driver, -0.54, 0.44, 70, 0.25)] },
  { src: "./assets/comet.webp", group: 2, low: 320, high: 4200, parts: [part(PART.cone, 0.5, -0.17, 12, 0.22), part(PART.battery, -0.5, 0.18, -18, 0.2), part(PART.driver, 0.5, 0.36, 40, 0.24), part(PART.knob, -0.46, -0.17, -10, 0.15)] },
];
const GONE = [{ src: "./assets/marlin-oxblood.webp", group: 0 }, { src: "./assets/norrby-moss.webp", group: 0 }, { src: "./assets/osten-ivory.webp", group: 1 }, { src: "./assets/comet-white.webp", group: 2 }];
const LAST = CONTENT.radios.length - 1;
const COVER_PRICE = 45;
const TIMES = ["11:00", "12:30", "14:00", "16:00", "17:30"];

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));
const two = (n: number) => String(n).padStart(2, "0");
const euro = (n: number) => `${n.toLocaleString("en-US")} €`;
const setPrice = (radio: number) => Math.round((CONTENT.radios[radio].price * 0.08) / 5) * 5 + 20;
const total = (p: Pick) => CONTENT.radios[p.radio].price + (p.full ? setPrice(p.radio) : 0) + (p.cover ? COVER_PRICE : 0);
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const say = (text: Text, lang: Lang): string => (typeof text === "string" ? text : text[lang]).replaceAll("{brand}", CONTENT.brand);
const mail = (subject: string, lines: string[]) => `mailto:${CONTENT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;

const LangContext = createContext<Lang>("en");
function useT() {
  const lang = useContext(LangContext);
  return (text: Text) => say(text, lang);
}

function firstLang(): Lang {
  const asked = new URLSearchParams(location.search).get("lang");
  if (asked === "en" || asked === "zh") return asked;
  try {
    const kept = localStorage.getItem("lang");
    if (kept === "en" || kept === "zh") return kept;
  } catch {}
  return CONTENT.defaultLang === "zh" ? "zh" : "en";
}

/* ---------- the tuning dial: scroll or drag turns it, one station per radio ---------- */

type Dial = { goTo: (i: number) => void; stop: () => void; setText: (text: string) => void; hover: (on: boolean) => void };

function startDial(track: HTMLElement, onActive: (i: number) => void): Dial {
  const stage = track.querySelector<HTMLElement>(".wb-stage")!;
  const [face, ring] = [...stage.querySelectorAll("canvas")];
  const mark = stage.querySelector<HTMLElement>(".wb-mark")!;
  const readout = mark.querySelector("span")!;
  const pin = track.querySelector<HTMLElement>(".wb-pin")!;
  const frame = stage.querySelector<HTMLElement>(".wb-frame")!;
  const items = [...stage.querySelectorAll<HTMLElement>(".wb-item")].map((el, i) => ({
    el,
    img: el.firstElementChild as HTMLElement,
    parts: [...el.querySelectorAll<HTMLElement>(".wb-part")].map((node, k) => ({ node, at: LOOKS[i].parts[k], s: 0, v: 0, seed: (i * 5 + k * 3) % 7 })),
  }));
  let w = 0, h = 0, r = 0, cx = 0, cy = 0, orbit = 0, iw = 0, ih = 0, step = 0, seg = 1, text = "";
  let shown = 0, before = 0, speed = 0, active = -1, drawn = NaN, over = false, raf = 0, last = 0, moved = 0;
  let glide: { from: number; to: number; start: number; ms: number } | null = null;
  let held: { x: number; at: number; lastX: number; lastT: number; v: number; dragging: boolean; el: Element } | null = null;

  const top = () => track.offsetTop;
  const position = () => clamp((scrollY - top()) / seg, 0, LAST);
  const inside = () => scrollY >= top() - 2 && scrollY <= top() + LAST * seg + 2;
  const angle = (d: number) => d * step - Math.PI / 2;

  function measure() {
    w = stage.clientWidth; h = stage.clientHeight;
    if (w < 100 || h < 100) return;
    const phone = w <= 860;
    r = w * (phone ? 1.5 : 1.45);
    cx = w * (phone ? 0.5 : 0.6);
    cy = h * (phone ? 0.55 : 0.29) + r;
    iw = phone ? Math.min(w * 0.76, h * 0.36) : Math.min(w * 0.34, h * 0.72);
    ih = iw * 0.671;
    orbit = r - (phone ? Math.max(h * 0.235, 98 + ih / 2) : Math.max(h * 0.31, 64 + Math.max(14, w * 0.0125) * 2.6 + ih / 2));
    step = (w * (phone ? 0.95 : 0.47)) / orbit;
    seg = Math.max(1, (track.offsetHeight - pin.offsetHeight) / LAST);
    mark.style.transform = `translate(${cx}px,${cy - r - 36}px) translateX(-50%)`;
    items.forEach(({ el, parts }) => {
      el.style.width = `${iw}px`; el.style.height = `${ih}px`;
      parts.forEach((p) => { p.node.style.width = `${iw * p.at.size}px`; });
    });
    const dpr = Math.min(1.5, devicePixelRatio || 1);
    [face, ring].forEach((c) => {
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      c.getContext("2d")!.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    drawFace();
    drawn = NaN;
  }

  function circle(g: CanvasRenderingContext2D, radius: number, color: string, width = 1) {
    g.strokeStyle = color; g.lineWidth = width;
    g.beginPath(); g.arc(cx, cy, radius, Math.PI, Math.PI * 2); g.stroke();
  }

  function drawFace() {
    const g = face.getContext("2d")!;
    g.clearRect(0, 0, w, h);
    const metal = g.createRadialGradient(cx, cy, r * 0.6, cx, cy, r);
    metal.addColorStop(0, "#111216"); metal.addColorStop(1, "#15161a");
    g.save();
    g.shadowColor = "rgba(61,123,255,.28)"; g.shadowBlur = 120; g.shadowOffsetY = -30;
    g.fillStyle = metal; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
    g.restore();
    for (let q = r - 122; q > Math.max(0, cy - h - 40); q -= 4.5) circle(g, q, "rgba(255,255,255,.022)");
    const light = g.createLinearGradient(0, cy - r, 0, cy - r + h / 2);
    light.addColorStop(0, "rgba(255,255,255,.07)"); light.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = light; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
    circle(g, r, "rgba(255,255,255,.24)", 1.2);
    circle(g, r - 15, "rgba(255,255,255,.12)");
  }

  function drawRing(turn: number) {
    const g = ring.getContext("2d")!;
    g.clearRect(0, 0, w, h);
    const half = Math.asin(Math.min(1, (Math.max(cx, w - cx) + 60) / r)) + 0.04;
    const from = -Math.PI / 2 - half, to = -Math.PI / 2 + half;
    const spokes = (gap: number, a: (k: number) => number, b: (k: number) => number) => {
      g.beginPath();
      for (let k = Math.ceil((from + Math.PI / 2 - turn) / gap); k * gap + turn - Math.PI / 2 < to; k++) {
        const t = k * gap + turn - Math.PI / 2, c = Math.cos(t), s = Math.sin(t);
        g.moveTo(cx + c * a(k), cy + s * a(k)); g.lineTo(cx + c * b(k), cy + s * b(k));
      }
      g.stroke();
    };
    g.strokeStyle = "#2a2c32"; g.lineWidth = 2.2;
    spokes(4.8 / r, () => r - 1, () => r - 14);
    g.strokeStyle = "rgba(255,255,255,.26)"; g.lineWidth = 1;
    spokes(step / 20, () => r - 20, (k) => (k % 5 ? r - 27 : r - 36));
    const letter = (ch: string, t: number, radius: number) => {
      if (t < from || t > to || ch === " ") return;
      const x = (cx + Math.cos(t) * radius) / w;
      g.save();
      // the lettering fades out before it reaches the copy on wide screens
      if (w > 860) g.globalAlpha = clamp((x - 0.38) / 0.08, 0, 1);
      g.translate(cx + Math.cos(t) * radius, cy + Math.sin(t) * radius);
      g.rotate(t + Math.PI / 2);
      g.fillText(ch, 0, 0);
      g.restore();
    };
    g.textAlign = "center"; g.textBaseline = "middle";
    const size = Math.max(14, w * 0.0125);
    const names = r - 60 - size * 0.1, numbers = names - size * 2.1;
    g.font = `600 ${size}px "Barlow Condensed", "Noto Sans SC", sans-serif`;
    g.fillStyle = "rgba(255,255,255,.3)";
    const gap = size * 0.42;
    const widths = [...text].map((ch) => g.measureText(ch).width + gap);
    const lap = widths.reduce((a, b) => a + b, 0) / names;
    if (lap > 0) {
      for (let n = Math.floor((from - turn) / lap) - 1; n * lap + turn < to; n++) {
        let along = n * lap + turn;
        [...text].forEach((ch, i) => { letter(ch, along + widths[i] / 2 / names, names); along += widths[i] / names; });
      }
    }
    // stations: 1 MHz per quarter step, so every radio sits on its own number
    for (let k = -8; k <= LAST * 4 + 8; k++) {
      const main = k % 4 === 0 && k >= 0 && k <= LAST * 4;
      g.font = `600 ${size * (main ? 1.35 : 0.85)}px "Barlow Condensed", sans-serif`;
      g.fillStyle = main ? "rgba(122,164,255,.85)" : "rgba(122,164,255,.4)";
      letterRow(String(88 + k), -Math.PI / 2 + turn + (k * step) / 4, numbers, size * (main ? 0.72 : 0.5));
    }
    function letterRow(word: string, t: number, radius: number, pitch: number) {
      [...word].forEach((ch, i) => letter(ch, t + ((i - (word.length - 1) / 2) * pitch) / radius, radius));
    }
  }

  function goTo(i: number, ms?: number) {
    const from = scrollY, to = top() + clamp(i, 0, LAST) * seg;
    if (Math.abs(to - from) < 1) return;
    if (calm()) { scrollTo(0, to); return; }
    glide = { from, to, start: performance.now(), ms: ms ?? Math.min(1100, 420 + (Math.abs(to - from) / seg) * 260) };
  }

  function loop(now: number) {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.25, Math.max(0.001, (now - last) / 1000));
    last = now;
    if (glide) {
      const k = clamp((now - glide.start) / glide.ms, 0, 1);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      scrollTo(0, glide.from + (glide.to - glide.from) * e);
      if (k >= 1) glide = null;
    } else if (!held && now - moved > 180 && inside()) {
      const p = position();
      if (Math.abs(p - Math.round(p)) > 0.004) goTo(Math.round(p), 520);
    }
    if (!r || scrollY > top() + track.offsetHeight) return;
    const still = calm();
    const p = position();
    shown = still || Math.abs(p - shown) < 0.0004 ? p : shown + (p - shown) * (1 - Math.exp(-dt * 11));
    speed += ((shown - before) / dt - speed) * 0.25;
    before = shown;
    const near = Math.round(shown);
    if (near !== active) { active = near; onActive(near); }
    if (shown !== drawn) {
      drawn = shown;
      drawRing(-shown * step);
      readout.textContent = (88 + shown * 4).toFixed(1);
    }
    const blur = still ? 0 : Math.round(Math.min(6, Math.abs(speed) * 2.2) * 2) / 2;
    items.forEach(({ el, img, parts }, i) => {
      const d = i - shown, near = Math.abs(d) < 1.9;
      el.style.visibility = near ? "" : "hidden";
      if (!near) return;
      const a = angle(d), x = cx + Math.cos(a) * orbit, y = cy + Math.sin(a) * orbit;
      el.style.transform = `translate(${x - iw / 2}px,${y - ih / 2}px) rotate(${d * step}rad) scale(${over && i === active ? 1.035 : 1})`;
      img.style.opacity = String(1 - Math.min(d < 0 && w > 860 ? 1 : 0.62, Math.abs(d) * (d < 0 && w > 860 ? 1.15 : 0.5)));
      img.style.filter = blur ? `blur(${blur}px)` : "";
      const want = Math.max(0, 1 - Math.abs(d) * 1.15);
      parts.forEach((q, k) => {
        if (still) { q.s = want; q.v = 0; }
        else for (let left = dt; left > 0; left -= 0.008) {
          const slice = Math.min(0.008, left);
          q.v += ((want - q.s) * (90 - k * 12) - q.v * 13) * slice;
          q.s += q.v * slice;
        }
        const s = Math.max(0, q.s), sway = still ? 0 : now / 1000 + q.seed;
        const reach = 1 + (1 - s) * 0.9, side = (iw * q.at.size) / 2;
        const px = iw / 2 + q.at.x * iw * reach - side, py = ih / 2 + q.at.y * iw * reach - side + (still ? 0 : Math.sin(sway * 0.8) * 3);
        q.node.style.transform = `translate(${px}px,${py}px) rotate(${q.at.turn + (1 - s) * 40 * (q.seed % 2 ? 1 : -1) + (still ? 0 : Math.sin(sway * 0.6) * 2)}deg)`;
        q.node.style.opacity = String(clamp(s * 1.4, 0, 1));
      });
    });
    if (over) {
      const a = angle(active - shown), fw = iw * 0.94, fh = ih * 1.02;
      frame.style.width = `${fw}px`; frame.style.height = `${fh}px`;
      frame.style.transform = `translate(${cx + Math.cos(a) * orbit - fw / 2}px,${cy + Math.sin(a) * orbit - fh / 2}px)`;
    }
  }

  const down = (e: PointerEvent) => {
    if (e.button || (e.target as Element).closest("button, a")) return;
    glide = null;
    held = { x: e.clientX, at: position(), lastX: e.clientX, lastT: performance.now(), v: 0, dragging: false, el: e.target as Element };
  };
  const move = (e: PointerEvent) => {
    if (!held) return;
    const dx = e.clientX - held.x, per = orbit * step;
    if (!held.dragging && Math.abs(dx) > 6) { held.dragging = true; stage.setPointerCapture(e.pointerId); stage.classList.add("is-held"); }
    if (!held.dragging) return;
    scrollTo(0, top() + clamp(held.at - dx / per, 0, LAST) * seg);
    const now = performance.now(), dt = Math.max(1, now - held.lastT);
    held.v = held.v * 0.7 + ((held.lastX - e.clientX) / per / dt) * 300;
    held.lastX = e.clientX; held.lastT = now;
  };
  const up = () => {
    const h0 = held;
    held = null;
    stage.classList.remove("is-held");
    if (h0?.dragging) goTo(Math.round(position() + clamp(h0.v * 0.22, -1.2, 1.2)));
    else if (h0) stage.dispatchEvent(new CustomEvent("tap", { detail: items.findIndex(({ el }) => el.contains(h0.el)) }));
  };
  const cancel = () => { held = null; stage.classList.remove("is-held"); };
  const scrolled = () => { moved = performance.now(); };
  const stopGlide = () => { glide = null; };
  const keys = (e: KeyboardEvent) => {
    if (!inside() || (e.target as Element).closest("input, select, [role=dialog]") || document.querySelector("[aria-modal=true].is-on")) return;
    if (e.key === "ArrowRight") goTo(Math.round(position()) + 1);
    if (e.key === "ArrowLeft") goTo(Math.round(position()) - 1);
  };
  const resize = new ResizeObserver(measure);
  const quiet = new AbortController(), on = { signal: quiet.signal, passive: true };
  stage.addEventListener("pointerdown", down, on);
  stage.addEventListener("pointermove", move, on);
  stage.addEventListener("pointerup", up, on);
  stage.addEventListener("pointercancel", cancel, on);
  addEventListener("scroll", scrolled, on);
  addEventListener("wheel", stopGlide, on);
  addEventListener("touchstart", stopGlide, on);
  addEventListener("keydown", keys, on);
  resize.observe(stage);
  resize.observe(pin);
  measure();
  document.fonts.ready.then(() => { drawn = NaN; });
  last = performance.now();
  raf = requestAnimationFrame(loop);
  return {
    goTo,
    stop: () => { cancelAnimationFrame(raf); quiet.abort(); resize.disconnect(); },
    setText: (next) => { text = next.toUpperCase(); drawn = NaN; document.fonts.load(`600 18px "Noto Sans SC"`, next).then(() => { drawn = NaN; }); },
    hover: (on) => { over = on; },
  };
}

/* ---------- a short tune through a small speaker ---------- */

const TUNE = [[62, 1], [66, 1], [69, 1], [74, 2], [71, 1], [69, 2], [66, 1], [67, 1], [71, 1], [76, 2], [74, 1], [69, 3], [64, 1], [67, 1], [69, 1], [73, 2], [71, 1], [69, 1], [67, 1], [66, 1], [64, 1], [62, 4]] as const;

function playTune(radio: number, ended: () => void) {
  const { low, high } = LOOKS[radio];
  const ctx = new AudioContext(), out = ctx.createGain(), cut = ctx.createBiquadFilter(), lift = ctx.createBiquadFilter();
  cut.type = "lowpass"; cut.frequency.value = high;
  lift.type = "highpass"; lift.frequency.value = low;
  out.gain.value = 0.22;
  cut.connect(lift).connect(out).connect(ctx.destination);
  const air = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), data = air.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.05;
  const hiss = ctx.createBufferSource();
  hiss.buffer = air; hiss.loop = true; hiss.connect(cut); hiss.start();
  let at = ctx.currentTime + 0.35;
  for (const [note, beats] of TUNE) {
    const len = beats * 0.21;
    for (const [shift, level, type] of [[0, 0.5, "triangle"], [-12, 0.3, "sine"], [12, 0.08, "square"]] as const) {
      const tone = ctx.createOscillator(), env = ctx.createGain();
      tone.type = type; tone.frequency.value = 440 * 2 ** ((note + shift - 69) / 12);
      env.gain.setValueAtTime(0, at);
      env.gain.linearRampToValueAtTime(level, at + 0.02);
      env.gain.exponentialRampToValueAtTime(0.001, at + len + 0.12);
      tone.connect(env).connect(cut); tone.start(at); tone.stop(at + len + 0.15);
    }
    at += len;
  }
  const timer = setTimeout(ended, (at - ctx.currentTime + 0.3) * 1000);
  return () => { clearTimeout(timer); void ctx.close(); };
}

/* ---------- pieces ---------- */

function Mark() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#3d7bff" />
      <g fill="none" stroke="#0b0c0e" strokeWidth="2.4" strokeLinecap="round">
        <path d="M20 27V14.5" /><path d="M14.6 19.4a7.4 7.4 0 0 1 0-9.4M25.4 19.4a7.4 7.4 0 0 0 0-9.4" /><path d="M10.4 22.8a13 13 0 0 1 0-16.2M29.6 22.8a13 13 0 0 0 0-16.2" /><path d="M14 31h12" />
      </g>
      <circle cx="20" cy="14.5" r="2.6" fill="#0b0c0e" />
    </svg>
  );
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting || entry.boundingClientRect.top < 0) { setSeen(true); io.disconnect(); } }, { rootMargin: "9999px 0px -8% 0px" });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`wb-reveal ${className} ${seen ? "is-in" : ""}`}>{children}</div>;
}

function Lines({ of }: { of: Text[] }) {
  const t = useT();
  return <>{of.map((line, i) => <span key={i}>{t(line)}</span>)}</>;
}

function Header({ lang, setLang, count, bagOpen, toggleBag }: { lang: Lang; setLang: (l: Lang) => void; count: number; bagOpen: boolean; toggleBag: () => void }) {
  const t = useT(), c = CONTENT.nav;
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const scroll = () => setSolid(scrollY > 40);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    scroll();
    addEventListener("scroll", scroll, { passive: true });
    addEventListener("keydown", key);
    return () => { removeEventListener("scroll", scroll); removeEventListener("keydown", key); };
  }, []);
  return (
    <header className={`wb-head ${solid || open ? "is-solid" : ""}`}>
      <a className="wb-brand" href="#top"><Mark /><span><b>{CONTENT.brand}</b><small>{t(CONTENT.tagline)}</small></span></a>
      <nav className="wb-nav" aria-label={t(c.label)}>
        <div id="wb-links" className={`wb-links ${open ? "is-open" : ""}`} onClick={() => setOpen(false)}>
          <a href="#workshop">{t(c.workshop)}</a>
          <a href="#shelf">{t(c.shelf)}</a>
          <a href="#visit">{t(c.visit)}</a>
        </div>
        <div className="wb-lang" role="group" aria-label={t(c.language)}>
          <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
          <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
        </div>
        <button type="button" className="wb-bag" data-bag aria-expanded={bagOpen} aria-controls="wb-bag" onClick={toggleBag}>
          {t(c.bag)} <span key={count} className={`wb-count ${count ? "is-bump" : ""}`}>{count}</span>
        </button>
        <a className="wb-btn" href="#visit">{t(c.book)}</a>
        <button type="button" className="wb-menu" aria-label={t(c.menu)} aria-expanded={open} aria-controls="wb-links" onClick={() => setOpen(!open)}>
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
}

function Lineup({ openRadio }: { openRadio: (i: number) => void }) {
  const t = useT(), c = CONTENT.lineup;
  return (
    <>
      <div className="wb-lead"><p>{t(c.title)}</p><p>{t(c.text)}</p></div>
      {CONTENT.radios.map((r, i) => (
        <button type="button" className="wb-one" key={i} onClick={() => openRadio(i)}>
          <img src={LOOKS[i].src} alt="" width={800} height={537} />
          <span><b>{r.size}</b><small>{t(r.name)} · {t(r.specs[4][1])}</small></span>
        </button>
      ))}
    </>
  );
}

function Hero({ openRadio }: { openRadio: (i: number) => void }) {
  const t = useT(), lang = useContext(LangContext), c = CONTENT.hero;
  const track = useRef<HTMLElement>(null), dial = useRef<Dial | null>(null), pill = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [over, setOver] = useState(false);

  useEffect(() => {
    const d = startDial(track.current!, setActive);
    dial.current = d;
    return d.stop;
  }, []);
  useEffect(() => { dial.current?.setText(t(CONTENT.dialText)); }, [lang]);
  useEffect(() => {
    if (active === shown) return;
    const timer = setTimeout(() => setShown(active), calm() ? 0 : 280);
    return () => clearTimeout(timer);
  }, [active, shown]);
  useEffect(() => {
    const stage = track.current!.querySelector(".wb-stage")!;
    const tap = (e: Event) => {
      const i = (e as CustomEvent<number>).detail;
      if (i < 0) return;
      if (i === active) openRadio(i);
      else dial.current?.goTo(i);
    };
    stage.addEventListener("tap", tap);
    return () => stage.removeEventListener("tap", tap);
  }, [active, openRadio]);

  const hover = (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const on = e.type !== "pointerleave" && !e.buttons && (e.target as Element).closest(".wb-hit")?.parentElement === track.current!.querySelectorAll(".wb-item")[active];
    if (pill.current) pill.current.style.transform = `translate(${e.clientX + 18}px,${e.clientY + 18}px)`;
    if (on !== over) { setOver(on); dial.current?.hover(on); }
  };
  const radio = CONTENT.radios[shown];

  return (
    <section className="wb-track" id="top" ref={track} aria-label={t(c.stage)}>
      <div className="wb-pin">
      <div className="wb-stage" onPointerMove={hover} onPointerLeave={hover}>
        <div className="wb-sky-light" />
        <canvas aria-hidden="true" /><canvas aria-hidden="true" />
        {LOOKS.map((look, i) => (
          <div className="wb-item" key={look.src}>
            <img src={look.src} alt={t(CONTENT.radios[i].name)} width={800} height={537} draggable={false} />
            {look.parts.map((p, k) => <div className="wb-part" key={k}><img src={p.src} alt="" draggable={false} /></div>)}
            <div className="wb-hit" />
          </div>
        ))}
        <div className="wb-shade" />
        <div className={`wb-frame ${over ? "is-on" : ""}`} aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="wb-mark" aria-hidden="true"><b><span>88.0</span> {t(CONTENT.hero.unit)}</b></div>
        <p className="wb-hint" style={{ opacity: active ? 0 : 1 }}><MoveHorizontal size={20} strokeWidth={1.6} aria-hidden="true" />{t(c.hint)}</p>
        <div className={`wb-copy ${active === shown ? "" : "is-out"}`}>
          <div className="wb-index" style={{ "--at": `${((active + 1) / (LAST + 1)) * 100}%` } as CSSProperties}><span>{two(active + 1)}</span><i /><span>{two(LAST + 1)}</span></div>
          <h1 className="wb-title" key={`h${shown}`}><span><span>{t(radio.name)}</span></span></h1>
          <div className="wb-swap" key={shown}>
            <p className="wb-type">{t(radio.type)} · {radio.year}</p>
            <p className="wb-text">{t(radio.text)}</p>
            <ul className="wb-chips">{radio.chips.map((chip, i) => <li className="wb-chip" key={i}>{t(chip)}</li>)}</ul>
            <div className="wb-buy">
              <span className="wb-price">{euro(radio.price)}</span>
              <button type="button" className="wb-btn" onClick={() => openRadio(shown)}>{t(c.buy)} <ArrowRight size={15} strokeWidth={2.4} aria-hidden="true" /></button>
            </div>
          </div>
        </div>
        <div className="wb-dots">
          {CONTENT.radios.map((r, i) => <button type="button" key={i} aria-label={`${t(c.show)} ${t(r.name)}`} aria-current={i === active} onClick={() => dial.current?.goTo(i)} />)}
        </div>
      </div>
      <Lineup openRadio={openRadio} />
      </div>
      <div ref={pill} className={`wb-pill ${over ? "is-on" : ""}`} aria-hidden="true">{t(c.details)}</div>
    </section>
  );
}

const EYE = 170;
const polar = (r: number, deg: number) => `${(r * Math.sin((deg * Math.PI) / 180)).toFixed(2)} ${(-r * Math.cos((deg * Math.PI) / 180)).toFixed(2)}`;
const fan = (from: number, to: number, inner: number, outer: number) => `M${polar(inner, from)}L${polar(outer, from)}A${outer} ${outer} 0 ${to - from > 180 ? 1 : 0} 1 ${polar(outer, to)}L${polar(inner, to)}A${inner} ${inner} 0 ${to - from > 180 ? 1 : 0} 0 ${polar(inner, from)}Z`;

function TuningEye() {
  const t = useT(), c = CONTENT.workshop;
  const box = useRef<HTMLDivElement>(null), aim = useRef(false);
  const [locked, setLocked] = useState(false);
  useEffect(() => {
    const el = box.current!, shadows = [...el.querySelectorAll<SVGPathElement>("[data-shadow]")];
    let raf = 0, open = 0.7, drawn = NaN;
    const loop = () => {
      const r = el.getBoundingClientRect();
      const mid = clamp(Math.abs(r.top + r.height / 2 - innerHeight / 2) / innerHeight, 0, 1);
      const want = aim.current ? 0 : 0.42 + mid * 0.5;
      open = calm() ? want : open + (want - open) * 0.09;
      if (Math.abs(open - drawn) > 0.0008 || Number.isNaN(drawn)) {
        drawn = open;
        const half = 3 + open * 56;
        shadows.forEach((s, i) => s.setAttribute("d", fan(i * 180 - half, i * 180 + half, 52, EYE - 6)));
        el.style.setProperty("--glow", String(1 - open * 0.8));
      }
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop); });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  const tune = (on: boolean) => { aim.current = on; setLocked(on); };
  return (
    <div className="wb-eye" ref={box} onPointerEnter={(e) => { if (e.pointerType === "mouse") tune(true); }} onPointerLeave={(e) => { if (e.pointerType === "mouse") tune(false); }} onPointerDown={(e) => { if (e.pointerType !== "mouse") tune(!locked); }}>
      <svg viewBox="-200 -200 400 400" role="img" aria-label={t(c.eye)}>
        <defs>
          <radialGradient id="wb-glow" gradientUnits="userSpaceOnUse" cx="0" cy="0" r={EYE}><stop offset=".3" stopColor="#d5e2ff" /><stop offset=".48" stopColor="#6b9bff" /><stop offset=".78" stopColor="#2f6ae8" /><stop offset="1" stopColor="#123078" /></radialGradient>
          <radialGradient id="wb-bulb" gradientUnits="userSpaceOnUse" cx="-50" cy="-70" r="260"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset=".6" stopColor="#000" stopOpacity=".08" /><stop offset="1" stopColor="#000" stopOpacity=".7" /></radialGradient>
          <linearGradient id="wb-rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8f96a3" /><stop offset=".3" stopColor="#23262c" /><stop offset=".65" stopColor="#16181c" /><stop offset="1" stopColor="#5a606b" /></linearGradient>
          <radialGradient id="wb-cap" cx=".38" cy=".3" r=".8"><stop offset="0" stopColor="#4a505c" /><stop offset=".35" stopColor="#20232a" /><stop offset="1" stopColor="#0c0d10" /></radialGradient>
          <radialGradient id="wb-gloss"><stop offset="0" stopColor="#fff" stopOpacity=".34" /><stop offset=".45" stopColor="#fff" stopOpacity=".1" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <circle r="196" fill="#0f1013" stroke="rgba(255,255,255,.14)" />
        <circle r="186" fill="none" stroke="#2a2d33" strokeWidth="12" strokeDasharray="2 2.4" />
        {Array.from({ length: 48 }, (_, k) => <path key={k} d={`M${polar(178, k * 7.5)}L${polar(k % 6 ? 174 : 170, k * 7.5)}`} stroke="rgba(255,255,255,.35)" />)}
        <circle r={EYE} fill="#05070c" />
        <circle r={EYE - 5} fill="url(#wb-glow)" />
        {Array.from({ length: 72 }, (_, k) => <path key={k} d={`M${polar(50, k * 5)}L${polar(EYE - 5, k * 5)}`} stroke="#0a1a48" strokeOpacity=".28" strokeWidth=".9" />)}
        <path data-shadow fill="#0a1536" /><path data-shadow fill="#0a1536" />
        <circle r={EYE - 5} fill="url(#wb-bulb)" />
        <circle r="54" fill="url(#wb-cap)" stroke="#05070c" strokeWidth="5" />
        <ellipse cx="-46" cy="-96" rx="86" ry="46" transform="rotate(-26 -46 -96)" fill="url(#wb-gloss)" />
        <circle r={EYE - 1} fill="none" stroke="url(#wb-rim)" strokeWidth="5" />
      </svg>
      <p aria-hidden="true">{locked ? t(c.locked) : <><span className="wb-mouse">{t(c.drifting)}</span><span className="wb-touch">{t(c.driftingTouch)}</span></>}</p>
    </div>
  );
}

function Workshop() {
  const t = useT(), c = CONTENT.workshop;
  return (
    <section className="wb-sec wb-work" id="workshop">
      <Reveal className="wb-intro">
        <p className="wb-label wb-sky">{t(c.label)}</p>
        <h2 className="wb-h2"><Lines of={c.title} /></h2>
        <p className="wb-body">{t(c.text)}</p>
        <ul className="wb-stats">{c.stats.map((s, i) => <li key={i}><b>{s.value}</b>{t(s.label)}</li>)}</ul>
      </Reveal>
      <TuningEye />
    </section>
  );
}

function Shelf({ openRadio }: { openRadio: (i: number) => void }) {
  const t = useT(), c = CONTENT.shelf;
  return (
    <section className="wb-sec wb-shelf" id="shelf">
      <p className="wb-label wb-sky">{t(c.label)}</p>
      <h2 className="wb-h2"><Lines of={c.title} /></h2>
      <Reveal className="wb-cols">
        {c.groups.map((group, g) => (
          <div key={g} role="group" aria-labelledby={`wb-group-${g}`}>
            <p className="wb-label" id={`wb-group-${g}`}>{t(group)}</p>
            {CONTENT.radios.map((r, i) => LOOKS[i].group === g && (
              <button type="button" className="wb-row" key={i} onClick={() => openRadio(i)}>
                <span className="wb-thumb"><img src={LOOKS[i].src} alt="" width={88} height={59} loading="lazy" /></span>
                <span><b>{t(r.name)}</b><small>{t(r.type)} · {r.year}</small></span>
                <span><em>{euro(r.price)}</em><small className="wb-state">{t(c.ready)}</small></span>
              </button>
            ))}
            {c.gone.map((r, i) => GONE[i].group === g && (
              <div className="wb-row is-gone" key={i}>
                <span className="wb-thumb"><img src={GONE[i].src} alt="" width={88} height={59} loading="lazy" /></span>
                <span><b>{t(r.name)}</b><small>{t(r.type)} · {r.year}</small></span>
                <span><em>{euro(r.price)}</em><small className="wb-state">{t(r.state)}</small></span>
              </div>
            ))}
          </div>
        ))}
      </Reveal>
    </section>
  );
}

function Visit() {
  const t = useT(), c = CONTENT.visit;
  // two days from now, or the next open day (Wednesday to Sunday)
  const [soon] = useState(() => {
    const day = new Date(Date.now() + 2 * 864e5);
    while (day.getUTCDay() === 1 || day.getUTCDay() === 2) day.setUTCDate(day.getUTCDate() + 1);
    return day.toISOString().slice(0, 10);
  });
  const [form, setForm] = useState({ day: soon, time: "16:00", reason: 0, name: "" });
  const [ready, setReady] = useState(false);
  const slip = [`${form.day} · ${form.time}`, t(c.reasons[form.reason]), form.name].filter(Boolean);
  const submit = (e: FormEvent) => { e.preventDefault(); setReady(true); };
  return (
    <section className="wb-sec wb-visit" id="visit">
      <Reveal className="wb-intro">
        <p className="wb-label wb-sky">{t(c.label)}</p>
        <h2 className="wb-h2"><Lines of={c.title} /></h2>
        <p className="wb-hours"><Lines of={c.hours} /></p>
        <p className="wb-label wb-addr">{t(c.address)}</p>
        <p className="wb-note">{t(c.note)}</p>
      </Reveal>
      <Reveal>
        <form className="wb-form" onSubmit={submit}>
          {ready ? (
            <div className="wb-done" role="status">
              <h3>{t(c.done)}</h3>
              <p>{t(c.doneText)}</p>
              <p className="wb-slip">{slip.map((line) => <span key={line} style={{ display: "block" }}>{line}</span>)}</p>
              <div className="wb-acts">
                <a className="wb-btn" href={mail(t(c.submit), slip)}>{t(c.send)}</a>
                <button type="button" className="wb-quiet" onClick={() => setReady(false)}>{t(c.back)}</button>
              </div>
            </div>
          ) : (
            <div className="wb-fields">
              <label>{t(c.day)}<input type="date" required value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })} /></label>
              <label>{t(c.time)}<select value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })}>{TIMES.map((time) => <option key={time}>{time}</option>)}</select></label>
              <label className="is-wide">{t(c.reason)}<select value={form.reason} onChange={(e) => setForm({ ...form, reason: +e.target.value })}>{c.reasons.map((r, i) => <option key={i} value={i}>{t(r)}</option>)}</select></label>
              <label className="is-wide">{t(c.name)}<input required value={form.name} placeholder={t(c.namePlaceholder)} autoComplete="name" onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
              <button type="submit" className="wb-btn is-wide">{t(c.submit)}</button>
            </div>
          )}
        </form>
      </Reveal>
    </section>
  );
}

function Footer() {
  const t = useT(), c = CONTENT.footer;
  return (
    <footer className="wb-foot">
      <div className="wb-word">{CONTENT.brand}</div>
      <div className="wb-last"><span>{t(c.line)}</span><div><a href={`mailto:${CONTENT.email}`}>{t(c.write)}</a><a href="#top">{t(c.top)}</a></div></div>
    </footer>
  );
}

function Drawer({ radio, close, add }: { radio: number | null; close: () => void; add: (pick: Pick, image: HTMLElement) => void }) {
  const t = useT(), c = CONTENT.drawer;
  const [last, setLast] = useState(0);
  const [full, setFull] = useState(false);
  const [cover, setCover] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [done, setDone] = useState(false);
  const panel = useRef<HTMLElement>(null), image = useRef<HTMLImageElement>(null), silence = useRef<(() => void) | null>(null);
  const on = radio !== null, i = radio ?? last, r = CONTENT.radios[i];
  const stop = () => { silence.current?.(); silence.current = null; setPlaying(false); };

  useEffect(() => {
    if (radio === null) return;
    setLast(radio); setFull(false); setCover(false); setDone(false);
    const from = document.activeElement as HTMLElement | null;
    panel.current!.querySelector(".wb-scroll")!.scrollTop = 0;
    panel.current!.querySelector<HTMLElement>(".wb-x")!.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab") return;
      const stops = [...panel.current!.querySelectorAll<HTMLElement>("button")], end = stops.length - 1, at = stops.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey ? at <= 0 : at === end) { e.preventDefault(); stops[e.shiftKey ? end : 0].focus(); }
    };
    addEventListener("keydown", key);
    return () => { removeEventListener("keydown", key); stop(); from?.focus({ preventScroll: true }); };
  }, [radio, close]);
  useEffect(() => {
    if (!done) return;
    const timer = setTimeout(() => { setDone(false); close(); }, 1100);
    return () => clearTimeout(timer);
  }, [done, close]);

  const tilt = (e: ReactPointerEvent) => {
    const b = e.currentTarget.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
    if (image.current) image.current.style.transform = e.type === "pointerleave" || calm() ? "" : `rotateY(${x * 24}deg) rotateX(${-y * 20}deg)`;
  };
  const hear = () => { if (playing) return stop(); silence.current = playTune(i, stop); setPlaying(true); };
  const pick = { radio: i, full, cover };

  return (
    <>
      <div className={`wb-scrim ${on ? "is-on" : ""}`} onClick={close} />
      <aside ref={panel} className={`wb-drawer ${on ? "is-on" : ""}`} role="dialog" aria-modal="true" aria-label={t(r.name)}>
        <div className="wb-top">
          <p className="wb-label wb-sky">{two(i + 1)} / {two(LAST + 1)} · {t(r.type)}</p>
          <button type="button" className="wb-x" aria-label={t(c.close)} onClick={close}><X size={18} aria-hidden="true" /></button>
        </div>
        <div className="wb-scroll" tabIndex={on ? 0 : -1} role="region" aria-label={t(c.specs)}>
          <div className="wb-shown" onPointerMove={tilt} onPointerLeave={tilt}><img ref={image} src={LOOKS[i].src} alt="" width={800} height={537} /></div>
          <h2>{t(r.name)}</h2>
          <p className="wb-text">{t(r.text)}</p>
          <button type="button" className="wb-opt wb-line" style={{ marginTop: 20 }} aria-pressed={playing} onClick={hear}>
            <span><b>{t(playing ? c.stop : c.hear)}</b>{t(c.hearNote)}</span>
            <span className="wb-play">{playing ? <Square size={14} fill="currentColor" aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}</span>
          </button>
          <h3 className="wb-label">{t(c.specs)}</h3>
          <dl className="wb-specs">{r.specs.map(([k, v], n) => <div key={n}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>)}</dl>
          <h3 className="wb-label">{t(c.care)}</h3>
          <ul className="wb-chips">{r.care.map((x, n) => <li className="wb-chip" key={n}><Check size={13} strokeWidth={2.4} aria-hidden="true" />{t(x)}</li>)}</ul>
          <h3 className="wb-label">{t(c.kit)}</h3>
          <div className="wb-opts">
            <button type="button" className="wb-opt" aria-pressed={!full} onClick={() => setFull(false)}><b>{t(c.alone)}</b>{t(c.aloneNote)}</button>
            <button type="button" className="wb-opt" aria-pressed={full} onClick={() => setFull(true)}><b>{t(c.full)} · {euro(setPrice(i))}</b>{t(c.fullNote)}</button>
          </div>
          <button type="button" role="switch" aria-checked={cover} className="wb-opt wb-line" onClick={() => setCover(!cover)}>
            <span><b>{t(c.cover)} · {euro(COVER_PRICE)}</b>{t(c.coverNote)}</span><span className="wb-tog" />
          </button>
        </div>
        <div className="wb-pay">
          <button type="button" className={`wb-btn ${done ? "is-done" : ""}`} onClick={() => { if (done) return; add(pick, image.current!); setDone(true); }}>{done ? t(c.added) : `${t(c.add)} · ${euro(total(pick))}`}</button>
        </div>
      </aside>
    </>
  );
}

function Bag({ open, picks, remove }: { open: boolean; picks: Pick[]; remove: (at: number) => void }) {
  const t = useT(), c = CONTENT.bag, d = CONTENT.drawer;
  const note = (p: Pick) => t(p.full ? d.full : d.alone) + (p.cover ? ` · ${t(d.cover)}` : "");
  const sum = picks.reduce((s, p) => s + total(p), 0);
  return (
    <div id="wb-bag" className={`wb-drop ${open ? "is-on" : ""}`} role="region" aria-label={t(c.title)}>
      {picks.length === 0 ? <p>{t(c.empty)}</p> : (
        <>
          <ul>{picks.map((p, i) => (
            <li key={i}>
              <img src={LOOKS[p.radio].src} alt="" />
              <div><b>{t(CONTENT.radios[p.radio].name)}</b>{note(p)}</div>
              <em>{euro(total(p))}</em>
              <button type="button" aria-label={`${t(c.remove)} ${t(CONTENT.radios[p.radio].name)}`} onClick={() => remove(i)}><X size={14} aria-hidden="true" /></button>
            </li>
          ))}</ul>
          <div className="wb-sum"><span>{t(c.total)}</span><b>{euro(sum)}</b></div>
          <a className="wb-btn" href={mail(t(c.order), [...picks.map((p) => `${t(CONTENT.radios[p.radio].name)} · ${note(p)} · ${euro(total(p))}`), `${t(c.total)}: ${euro(sum)}`])}>{t(c.order)}</a>
        </>
      )}
    </div>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>(firstLang);
  const [radio, setRadio] = useState<number | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [picks, setPicks] = useState<Pick[]>([]);
  const setLang = (next: Lang) => { setLangState(next); try { localStorage.setItem("lang", next); } catch {} };
  const close = useCallback(() => setRadio(null), []);
  const openRadio = useCallback((i: number) => { setBagOpen(false); setRadio(i); }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = say(CONTENT.pageTitle, lang);
  }, [lang]);
  useEffect(() => {
    const away = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !(e.target as Element).closest("#wb-bag, [data-bag]")) setBagOpen(false);
    };
    addEventListener("keydown", away);
    addEventListener("pointerdown", away);
    return () => { removeEventListener("keydown", away); removeEventListener("pointerdown", away); };
  }, []);

  const lamp = useRef<HTMLDivElement>(null);
  const add = (pick: Pick, image: HTMLElement) => {
    setPicks((all) => [...all, pick]);
    if (calm()) return;
    lamp.current!.animate([{ opacity: 0 }, { opacity: 0.14, offset: 0.2 }, { opacity: 0 }], { duration: 900, delay: 650, easing: "ease-out" });
    const from = image.getBoundingClientRect(), to = document.querySelector(".wb-count")!.getBoundingClientRect();
    const copy = image.cloneNode() as HTMLElement;
    copy.className = "wb-fly";
    copy.style.cssText = `left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px`;
    document.body.append(copy);
    const x = to.left + to.width / 2 - from.left - from.width / 2, y = to.top + to.height / 2 - from.top - from.height / 2;
    copy.animate([{ transform: "none" }, { transform: `translate(${x}px,${y}px) scale(.06) rotate(-20deg)`, opacity: 0.4 }], { duration: 750, easing: "cubic-bezier(.6,0,.3,1)" }).finished.finally(() => copy.remove());
  };

  return (
    <LangContext.Provider value={lang}>
      <style>{CSS}</style>
      <div className="wb">
        <div className="wb-grain" aria-hidden="true" />
        <div className="wb-lamp" ref={lamp} aria-hidden="true" />
        <Header lang={lang} setLang={setLang} count={picks.length} bagOpen={bagOpen} toggleBag={() => setBagOpen(!bagOpen)} />
        <Bag open={bagOpen} picks={picks} remove={(at) => setPicks(picks.filter((_, i) => i !== at))} />
        <main>
          <Hero openRadio={openRadio} />
          <Workshop />
          <Shelf openRadio={openRadio} />
          <Visit />
        </main>
        <Footer />
        <Drawer radio={radio} close={close} add={add} />
      </div>
    </LangContext.Provider>
  );
}
