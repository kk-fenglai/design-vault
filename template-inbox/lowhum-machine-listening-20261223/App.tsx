// Lowhum: a one-page site for an AI that listens to machines. Needs React 18+ and lucide-react.
// Change words, prices and the email address in CONTENT (English and Chinese sit side by side), photos in MACHINES.
// Buttons open the visitor's mail app; connect your own form or checkout before going live.

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { BellOff, CalendarClock, Check, Fan, Plus, Volume1, Volume2 } from "lucide-react";

const CONTENT = {
  defaultLang: "en",
  brand: "Lowhum",
  pageTitle: { en: "{brand} · AI that hears machines fail early", zh: "{brand} · 提前听见机器故障的 AI" },
  email: "hello@lowhum.example",
  nav: {
    label: { en: "Main", zh: "主导航" },
    menu: { en: "Menu", zh: "菜单" },
    language: { en: "Language", zh: "语言" },
    hears: { en: "What it hears", zh: "听什么" },
    proof: { en: "Forty days", zh: "四十天" },
    how: { en: "How it works", zh: "怎么用" },
    pricing: { en: "Pricing", zh: "价格" },
    cta: { en: "Start a pilot", zh: "开始试用" },
  },
  hero: {
    badge: { en: "Machine listening AI", zh: "会听机器的 AI" },
    line1a: { en: "Hear it ", zh: "停机前几周，" },
    line1em: { en: "failing", zh: "先听见" },
    line1b: { en: " weeks", zh: "异响，" },
    line2: { en: "before it stops.", zh: "再从容安排检修。" },
    lede: {
      en: "One small microphone per machine. {brand} learns its normal sound and tells your crew when something new creeps in.",
      zh: "每台机器装一个小麦克风。{brand} 记住它正常时的声音，一有异样就通知你的班组。",
    },
    primary: { en: "Start a pilot", zh: "开始试用" },
    secondary: { en: "Hear the difference", zh: "听听区别" },
    stats: [
      { en: "18 days of notice on average", zh: "平均提前18天预警" },
      { en: "6,400 machines on the line", zh: "正在监听6400台机器" },
      { en: "Under 2 false alarms a year each", zh: "每台每年误报不到2次" },
    ],
  },
  hears: {
    title1: { en: "Every fault has ", zh: "每种故障，都有" },
    titleEm: { en: "its own sound.", zh: "自己的声音" },
    lede: {
      en: "People notice a bad bearing when it screams. {brand} picks it up while it is still a whisper under the normal noise.",
      zh: "轴承叫得刺耳，人才会察觉。它还只是噪声里的一丝杂音时，{brand} 就已经听到了。",
    },
    items: [
      {
        name: { en: "Fans", zh: "风机" },
        sound: { en: "A slow throb, once per turn, when dust or a bent blade throws it off balance.", zh: "积灰或叶片变形会让风机失衡，每转一圈就多出一声闷响。" },
        notice: { en: "Usually 24 days of notice", zh: "通常提前24天发现" },
        alt: { en: "Polished hub and wire guard of a fan, seen up close", zh: "风扇抛光轮毂和护网的特写" },
      },
      {
        name: { en: "Gearboxes", zh: "齿轮箱" },
        sound: { en: "A short tick each time the chipped tooth comes round, buried under the mesh noise.", zh: "崩了口的齿每转回来一次，就会轻响一声，平时淹没在啮合声里。" },
        notice: { en: "Usually 31 days of notice", zh: "通常提前31天发现" },
        alt: { en: "Interlocking steel gears inside a gearbox", zh: "齿轮箱内相互啮合的钢齿轮" },
      },
      {
        name: { en: "Generators", zh: "发电机" },
        sound: { en: "Two tones drifting apart, then beating against each other as a winding loosens.", zh: "绕组松动后，两个音渐渐错位，叠在一起忽强忽弱。" },
        notice: { en: "Usually 16 days of notice", zh: "通常提前16天发现" },
        alt: { en: "Copper windings and bearings of a large generator", zh: "大型发电机的绕组与轴承" },
      },
    ],
  },
  proof: {
    title1: { en: "Forty days of ", zh: "一台风机的" },
    titleEm: { en: "one fan.", zh: "四十天" },
    lede: {
      en: "Each bright line is a tone the fan always makes. The orange one is new. Play both days and listen for it.",
      zh: "每条亮线都是这台风机一直有的音，橙色那条是后来才有的。两天都放一遍，听听看。",
    },
    playGood: { en: "Play day 1", zh: "播放第1天" },
    playBad: { en: "Play day 30", zh: "播放第30天" },
    chart: { en: "Sound of one fan over forty days. A new tone appears on day 12 and grows until day 40.", zh: "一台风机四十天的声音图。第12天出现新的音，之后越来越强。" },
    cursor: { en: "Day ", zh: "天数 " },
    notes: [
      { day: { en: "Day 1", zh: "第1天" }, text: { en: "Normal. {brand} is still learning this fan.", zh: "一切正常，还在熟悉这台风机。" } },
      { day: { en: "Day 12", zh: "第12天" }, text: { en: "A new tone at 118 hertz, far too quiet for a person to notice. The crew gets a message.", zh: "118赫兹处多了一个音，人耳根本听不出来。班组收到通知。" } },
      { day: { en: "Day 30", zh: "第30天" }, text: { en: "Now anyone walking past can hear it.", zh: "这时候，路过的人都能听见了。" } },
    ],
  },
  how: {
    title1: { en: "On the machine ", zh: "装上只要" },
    titleEm: { en: "in ten minutes.", zh: "十分钟" },
    steps: [
      { name: { en: "Clamp it on", zh: "夹上去" }, text: { en: "The sensor grips any housing with a magnet. No wiring, no shutdown, and the battery lasts five years.", zh: "传感器靠磁铁吸在机壳上，无需布线，也无需停机，电池能用五年。" } },
      { name: { en: "Let it listen", zh: "让它听" }, text: { en: "For seven days it learns how this one machine sounds at every speed and load.", zh: "用七天时间，记住这台机器在各种转速和负载下的声音。" } },
      { name: { en: "Get a work order", zh: "收到工单" }, text: { en: "When a new sound stays, your crew gets the part to check and the date to do it by.", zh: "异响一直不消失，班组就会收到工单，写明查哪个零件、最晚哪天查。" } },
    ],
    alt: { en: "Front view of a large turbine with dozens of blades", zh: "大型涡轮的正面，几十片叶片环绕中心" },
    order: {
      tag: { en: "Work order 2041", zh: "工单2041" },
      machine: { en: "Supply fan 3, roof level", zh: "屋顶3号送风机" },
      text: { en: "New tone at 118 hertz, growing each week. Check the drive-end bearing.", zh: "118赫兹处有新的音，声音越来越大。请检查驱动端轴承。" },
      due: { en: "Do it by 4 March", zh: "请在3月4日前完成" },
    },
  },
  pricing: {
    title1: { en: "Pay for the machines ", zh: "听几台机器，" },
    titleEm: { en: "you listen to.", zh: "就付几台的钱" },
    plans: [
      {
        name: { en: "Pilot", zh: "试用" }, price: { en: "$0", zh: "$0" }, unit: { en: "for 30 days", zh: "30天" },
        points: [
          { en: "Three sensors on loan", zh: "借用三个传感器" },
          { en: "Alerts by text and email", zh: "短信和邮件通知" },
          { en: "Send them back or keep going", zh: "不合适就寄回" },
        ],
        cta: { en: "Start a pilot", zh: "开始试用" },
      },
      {
        name: { en: "Plant", zh: "工厂" }, price: { en: "$14", zh: "$14" }, unit: { en: "per machine, per month", zh: "每台每月" },
        points: [
          { en: "Sensors and spares included", zh: "含传感器和备件" },
          { en: "Work orders in your own system", zh: "工单直接进你的系统" },
          { en: "A year of sound kept per machine", zh: "每台保留一年的录音" },
        ],
        cta: { en: "Order sensors", zh: "订购传感器" },
      },
      {
        name: { en: "Group", zh: "集团" }, price: { en: "$9", zh: "$9" }, unit: { en: "per machine, from 500 up", zh: "每台每月，500台起" },
        points: [
          { en: "One view across every site", zh: "所有厂区一屏看全" },
          { en: "Runs on your own servers", zh: "可部署在自己的服务器" },
          { en: "A named engineer to call", zh: "有专属工程师对接" },
        ],
        cta: { en: "Talk to us", zh: "联系我们" },
      },
    ],
  },
  faq: {
    title1: { en: "Before you ", zh: "安装之前" },
    titleEm: { en: "clamp one on.", zh: "先看这几条" },
    items: [
      { q: { en: "Does it record people talking?", zh: "会录到人说话吗？" }, a: { en: "No. Speech is filtered out inside the sensor, before anything is stored or sent.", zh: "不会。传感器会先滤除人声，不保存，也不上传。" } },
      { q: { en: "Our plant is loud. Will it work?", zh: "车间特别吵，还能用吗？" }, a: { en: "Yes. The sensor listens through the housing it is clamped to, so the noise in the room hardly reaches it.", zh: "能。传感器贴着机壳听，车间里的噪声几乎传不进来。" } },
      { q: { en: "What if the network goes down?", zh: "断网了怎么办？" }, a: { en: "It keeps listening for up to 14 days and sends everything once the connection returns.", zh: "断网后还能继续听14天，网络恢复后一起补传。" } },
      { q: { en: "Which machines does it not suit?", zh: "哪些机器不适合？" }, a: { en: "Anything that runs for less than a minute at a time. There is not enough sound to learn from.", zh: "每次只转几十秒的机器。声音太短，学不到规律。" } },
    ],
  },
  close: {
    title1: { en: "Somewhere, a bearing ", zh: "此刻，也许有个轴承" },
    titleEm: { en: "is already humming.", zh: "已经在响了" },
    cta: { en: "Start a pilot", zh: "开始试用" },
    note: { en: "Three sensors, 30 days, no card needed.", zh: "三个传感器，30天，不用绑卡。" },
  },
  foot: {
    label: { en: "Footer", zh: "页脚" },
    email: { en: "Email us", zh: "发邮件给我们" },
    questions: { en: "Questions", zh: "常见问题" },
    line: { en: "© 2026 {brand}. Sensors made in Tampere.", zh: "© 2026 {brand}，传感器产自芬兰坦佩雷。" },
  },
};

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Instrument+Serif:ital@1&family=Noto+Sans+SC:wght@400;500&family=Noto+Serif+SC:wght@400&display=swap");

:root { font-size: clamp(16px, 1.111vw, 28px); }
html { background: #000; scroll-behavior: auto; }
html, body { margin: 0; overflow-x: clip; }
body { background: #000; }

.lh { --muted: #9a9a9a; --line: rgba(255, 255, 255, .16); --metal: rgba(198, 198, 198, .5); --hot: #f26b1d; --x: clamp(20px, 5vw, 9rem);
  background: #000; color: #fff; font: 400 1rem/1.55 "Inter", "Noto Sans SC", system-ui, sans-serif; letter-spacing: -.011em; -webkit-font-smoothing: antialiased; }
.lh *, .lh *::before, .lh *::after { box-sizing: border-box; }
:where(.lh) :where(h1, h2, h3, p, ul, ol, li) { margin: 0; padding: 0; }
.lh ul, .lh ol { list-style: none; }
.lh a { color: inherit; text-decoration: none; }
.lh button { font: inherit; letter-spacing: inherit; color: inherit; cursor: pointer; }
.lh img, .lh canvas, .lh svg { display: block; }
.lh svg { flex: none; }
.lh summary span, .lh p, .lh h1, .lh h2, .lh h3 { text-wrap: balance; }
.lh :focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.lh section[id] { scroll-margin-top: 1rem; }
html[lang="zh-CN"] .lh { letter-spacing: 0; line-height: 1.7; word-break: keep-all; overflow-wrap: anywhere; }

/* headings: white grotesk with one grey serif phrase */
.lh-h { font-weight: 500; font-size: clamp(34px, calc(1.2rem + 2.9vw), 112px); line-height: 1.1; letter-spacing: -.045em; }
.lh-h em { font: italic 400 1.08em/1 "Instrument Serif", "Noto Serif SC", serif; letter-spacing: -.02em; color: var(--muted); }
html[lang="zh-CN"] .lh-h { letter-spacing: 0; line-height: 1.3; font-size: clamp(28px, calc(.9rem + 2.6vw), 98px); }
html[lang="zh-CN"] .lh-h em { font-style: normal; font-size: 1em; letter-spacing: 0; line-height: inherit; }
.lh-lede { color: #b4b4b4; max-width: 31rem; }

/* metal controls */
.lh-btn { position: relative; overflow: hidden; display: inline-flex; align-items: center; justify-content: center; gap: .55rem; height: 2.75rem; padding: 0 1.15rem; border-radius: 6px; border: 1px solid #fff;
  background: linear-gradient(180deg, #fff 0%, #e7e7e7 48%, #cfcfcf 100%); color: #111 !important; font-size: .9rem; font-weight: 500; line-height: 1; white-space: nowrap; transition: box-shadow .35s, border-color .35s, background-color .35s; }
.lh-btn::after { content: ""; position: absolute; inset: 0; background: linear-gradient(115deg, transparent 20%, rgba(255, 255, 255, .5) 48%, transparent 76%); transform: translateX(-130%); transition: transform .65s ease; }
.lh-btn:hover { box-shadow: 0 0 24px rgba(186, 208, 255, .38); }
.lh-btn:hover::after { transform: translateX(130%); }
.lh-ghost { border-color: var(--metal); background: linear-gradient(135deg, rgba(255, 255, 255, .14), rgba(0, 0, 0, .55) 48%, rgba(170, 185, 210, .12)), #0b0b0b; color: #fff !important; }
.lh-ghost::after { opacity: .35; }
.lh-ghost:hover { border-color: rgba(230, 236, 255, .85); }
.lh-ghost[aria-pressed="true"] { border-color: #fff; background: #2c2c2c; }

/* header */
.lh-head { position: absolute; inset: 0 0 auto 0; z-index: 10; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 1rem; padding: 1.35rem var(--x); font-size: .875rem; }
.lh-logo { justify-self: start; display: inline-flex; align-items: center; gap: .55rem; font-size: 1.05rem; font-weight: 600; letter-spacing: -.03em; }
.lh-logo svg { width: 1.5rem; height: 1.5rem; }
.lh-nav { display: flex; gap: .5rem; }
.lh-nav a { display: flex; align-items: center; height: 2.5rem; padding: 0 1.1rem; border: 1px solid var(--metal); border-radius: 7px; background: linear-gradient(105deg, #050505 0%, #2a2a2a 48%, #4a4a4a 100%); color: #f3f3f3; white-space: nowrap; transition: border-color .35s, box-shadow .35s; }
.lh-nav a:hover { border-color: rgba(235, 235, 235, .9); box-shadow: 0 0 18px rgba(200, 210, 230, .2); }
.lh-tools { justify-self: end; display: flex; align-items: center; gap: .9rem; }
.lh-lang { display: flex; gap: .1rem; white-space: nowrap; }
.lh-lang button { min-height: 2.5rem; padding: 0 .4rem; border: 0; background: none; color: var(--muted); font-size: .82rem; }
.lh-lang button[aria-pressed="true"] { color: #fff; }
.lh-lang button:hover { color: #fff; }
.lh-menu { display: none; }

/* hero */
.lh-hero { position: relative; display: flex; flex-direction: column; height: 100vh; height: 100svh; min-height: 640px; overflow: hidden; }
.lh-wave { position: absolute; left: 0; top: 0; width: 100%; height: 66%; }
.lh-copy { position: relative; margin-top: auto; padding: 0 var(--x); display: flex; flex-direction: column; align-items: center; text-align: center; }
.lh-badge { display: inline-flex; align-items: center; gap: .5rem; margin-bottom: 1.2rem; padding: .5rem .9rem; border-radius: 5px; background: linear-gradient(90deg, #5f5f5f 0%, #2a2a2a 52%, #0a0a0a 100%); color: #f2f2f2; font-size: .8rem; line-height: 1.3; white-space: nowrap; }
.lh-row { display: block; white-space: nowrap; }
.lh-copy .lh-lede { margin-top: 1.1rem; }
.lh-acts { display: flex; flex-wrap: wrap; justify-content: center; gap: .65rem; margin-top: 1.6rem; }
.lh-stats { position: relative; display: grid; grid-template-columns: 1fr auto 1fr; gap: 1.5rem; padding: clamp(28px, 7.2vh, 5.5rem) var(--x) 2.1rem; color: #d8d8d8; font-size: .875rem; }
.lh-stats li:last-child { justify-self: end; }
.lh-stats li { display: inline-flex; align-items: center; gap: .75rem; white-space: nowrap; }
.lh-stats svg { width: 1.2rem; height: 1.2rem; color: #fff; }
@keyframes lh-up { from { opacity: 0; transform: translateY(16px); } }
@keyframes lh-in { from { opacity: 0; } }
.lh-wave { animation: lh-in 1.6s ease both; }
.lh-up { animation: lh-up 1s cubic-bezier(.16, 1, .3, 1) both; animation-delay: calc(var(--d, 0) * 1ms); }

/* sections */
.lh-sec { padding: clamp(88px, calc(2.2rem + 7vw), 240px) var(--x) 0; }
.lh-top { display: grid; grid-template-columns: 1fr auto; align-items: end; gap: 1.5rem 3rem; }

.lh-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; margin-top: 3.25rem ; }
.lh-photo { overflow: hidden; border-radius: 7px; background: #111; }
.lh-photo img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(1) contrast(1.05) brightness(.86); transition: transform .9s cubic-bezier(.16, 1, .3, 1), filter .9s; }
.lh-cards .lh-photo { aspect-ratio: 4 / 4.4; }
.lh-cards li:hover img { transform: scale(1.035); filter: grayscale(1) contrast(1.05) brightness(1); }
.lh-trace { width: 100%; height: 4rem; margin: 1.1rem 0 .9rem; }
.lh-h3 { font-weight: 500; font-size: 1.5rem; line-height: 1.25; letter-spacing: -.03em; }
html[lang="zh-CN"] .lh-h3 { letter-spacing: 0; }
.lh-cards p { margin-top: .5rem; color: #b4b4b4; max-width: 25rem; }
.lh-cards .lh-notice { margin-top: .9rem; color: #fff; font-size: .875rem; }

.lh-play { display: flex; gap: .65rem; }
.lh-sec .lh-lede { margin-top: 1.1rem; }
.lh-chart { position: relative; margin: 3.25rem calc(var(--x) * -1) 0; height: clamp(260px, 27rem, 720px); cursor: crosshair; }
.lh-chart canvas { width: 100%; height: 100%; }
.lh-cursor { position: absolute; top: 0; bottom: 0; left: 0; width: 1px; background: #fff; opacity: 0; pointer-events: none; transition: opacity .2s; }
.lh-cursor p { position: absolute; top: 1rem; left: .6rem; padding: .3rem .6rem; border-radius: 5px; background: #fff; color: #111; font-size: .8rem; line-height: 1.3; white-space: nowrap; }
.lh-cursor.is-left p { left: auto; right: .6rem; }
.lh-notes { display: grid; grid-template-columns: 11fr 18fr 11fr; margin: 0 calc(var(--x) * -1); }
.lh-notes li { position: relative; padding: 1.75rem 1.5rem 0 0; }
.lh-notes li:first-child { padding-left: var(--x); }
.lh-notes li::before { content: ""; position: absolute; top: 0; left: 0; width: 1px; height: 1.1rem; background: #fff; }
.lh-notes li:first-child::before { left: var(--x); }
.lh-notes p { max-width: 23rem; margin-top: .35rem; color: #b4b4b4; }
.lh-notes li:nth-child(2)::before { background: var(--hot); }

.lh-how { display: grid; grid-template-columns: 1.08fr 1fr; gap: 5.5rem; align-items: stretch; }
.lh-machine { position: relative; min-height: 40rem; }
.lh-machine .lh-photo { position: absolute; inset: 0; }
.lh-order { position: absolute; left: 1.25rem; bottom: 1.25rem; width: min(23rem, calc(100% - 2.5rem)); padding: 1.25rem 1.35rem 1.35rem; border-radius: 7px; background: #f4f4f4; color: #111; }
.lh-order p { font-size: .92rem; color: #444; }
.lh-order .lh-tag { display: flex; align-items: center; gap: .5rem; font-size: .8rem; }
.lh-order .lh-tag::before { content: ""; width: .5rem; height: .5rem; border-radius: 50%; background: var(--hot); }
.lh-order .lh-h3 { margin: .5rem 0 .35rem; font-size: 1.2rem; }
.lh-order .lh-due { margin-top: .8rem; color: #111; font-weight: 500; }
.lh-steps { display: flex; flex-direction: column; }
.lh-steps ol { flex: 1; display: grid; margin-top: 3rem; }
.lh-steps li { padding: 1.6rem 0; border-top: 1px solid var(--line); }
.lh-steps li:last-child { padding-bottom: 0; }
.lh-steps li p { margin-top: .4rem; max-width: 29rem; color: #b4b4b4; }

.lh-plans { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; margin-top: 3.25rem; }
.lh-plans > li { display: flex; flex-direction: column; padding: 1.75rem; border: 1px solid var(--metal); border-radius: 7px; background: linear-gradient(115deg, #050505 0%, #161616 55%, #2b2b2b 100%); }
.lh-price { display: flex; align-items: baseline; flex-wrap: wrap; gap: .2rem .7rem; margin-top: 2.6rem; }
.lh-price strong { font-weight: 500; font-size: 3.5rem; line-height: 1; letter-spacing: -.05em; }
.lh-price span { color: #b4b4b4; font-size: .92rem; }
.lh-plans ul { display: grid; gap: .6rem; margin: 1.6rem 0 2.2rem; }
.lh-plans ul li { display: flex; align-items: center; gap: .65rem; }
.lh-plans svg { width: 1rem; height: 1rem; }
.lh-plans .lh-btn { margin-top: auto; }
.lh-plans > .is-main { border-color: #fff; background: linear-gradient(180deg, #fff 0%, #ececec 55%, #d6d6d6 100%); color: #111; }
.lh-plans > .is-main .lh-price span { color: #4a4a4a; }
.lh-plans > .is-main .lh-btn { border-color: #111; background: #111; color: #fff !important; }
.lh-plans > .is-main .lh-btn::after { opacity: .25; }

.lh-faq { display: grid; grid-template-columns: 1fr 1.25fr; gap: 3rem 5.5rem; align-items: start; }
.lh-faq details { border-top: 1px solid var(--line); }
.lh-faq details:last-child { border-bottom: 1px solid var(--line); }
.lh-faq summary { display: flex; justify-content: space-between; align-items: center; gap: 1.5rem; padding: 1.3rem 0; font-size: 1.15rem; font-weight: 500; letter-spacing: -.02em; line-height: 1.4; cursor: pointer; list-style: none; }
html[lang="zh-CN"] .lh-faq summary { letter-spacing: 0; }
.lh-faq summary::-webkit-details-marker { display: none; }
.lh-faq summary svg { width: 1.15rem; height: 1.15rem; transition: transform .3s; }
.lh-faq details[open] summary svg { transform: rotate(45deg); }
.lh-faq details p { padding: 0 3rem 1.5rem 0; color: #b4b4b4; max-width: 36rem; }

.lh-close { position: relative; margin-top: clamp(88px, calc(2.2rem + 7vw), 240px); padding: 21.5rem var(--x) 0; overflow: hidden; display: flex; flex-direction: column; align-items: center; text-align: center; }
.lh-close .lh-wave { height: 25rem; animation: none; }
.lh-close > .lh-h, .lh-close > .lh-btn, .lh-close > p { position: relative; }
.lh-close .lh-btn { margin-top: 1.9rem; }
.lh-close > p { margin-top: 1rem; color: var(--muted); font-size: .875rem; }
.lh-foot { align-self: stretch; position: relative; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem 2.5rem; margin-top: 6rem; padding: 1.6rem 0 1.9rem; border-top: 1px solid var(--line); color: #b4b4b4; font-size: .875rem; text-align: left; }
.lh-foot nav { display: flex; flex-wrap: wrap; gap: .4rem 1.75rem; }
.lh-foot a { padding: .3rem 0; }
.lh-foot a:hover { color: #fff; }

@media (min-width: 901px) and (max-height: 760px) {
  .lh-hero { min-height: 560px; }
  .lh-hero .lh-h { font-size: 2.9rem; }
  .lh-hero .lh-badge { margin-bottom: .7rem; }
  .lh-hero .lh-acts { margin-top: 1.1rem; }
  .lh-hero .lh-stats { padding-top: 1.5rem; padding-bottom: 1.3rem; }
}
@media (max-width: 1100px) {
  .lh-how { gap: 3rem; }
  .lh-nav a { padding: 0 .8rem; }
}
@media (max-width: 900px) {
  .lh-head { grid-template-columns: 1fr auto; padding-top: 1rem; }
  .lh-head .lh-btn { display: none; }
  .lh-menu { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border: 1px solid var(--metal); border-radius: 6px; background: #0b0b0b; }
  .lh-menu span, .lh-menu span::before { content: ""; display: block; width: 17px; height: 1.5px; background: #fff; transition: transform .25s; }
  .lh-menu span { transform: translateY(-3px); }
  .lh-menu span::before { transform: translateY(6px); }
  .is-open .lh-menu span { transform: rotate(45deg); }
  .is-open .lh-menu span::before { transform: rotate(-90deg); }
  .lh-nav { display: none; position: absolute; top: 100%; left: var(--x); right: var(--x); flex-direction: column; padding: .6rem; border: 1px solid var(--metal); border-radius: 7px; background: #0b0b0b; }
  .is-open .lh-nav { display: flex; }
  .lh-nav a { height: 3.25rem; font-size: 1.05rem; }
  .lh-stats li:last-child { justify-self: center; }
  .lh-stats { grid-template-columns: 1fr; justify-items: center; gap: .7rem; padding: 1.9rem var(--x) 1.6rem; }
  .lh-top { grid-template-columns: 1fr; }
  .lh-cards { grid-template-columns: 1fr; gap: 3rem; margin-top: 2.25rem; }
  .lh-cards .lh-photo { aspect-ratio: 4 / 3.4; }
  .lh-chart { margin-top: 2.25rem; height: 300px; }
  .lh-notes { grid-template-columns: 1fr; gap: 1.4rem; margin: 1.6rem 0 0; }
  .lh-notes li, .lh-notes li:first-child { padding: 0; display: grid; grid-template-columns: 5rem 1fr; }
  .lh-notes li::before { content: none; }
  .lh-notes li:nth-child(2) .lh-h3 { color: #ff8a47; }
  .lh-notes .lh-h3 { font-size: 1.1rem; line-height: 1.55; }
  .lh-notes p { margin: 0; }
  .lh-how { grid-template-columns: 1fr; gap: 3rem; }
  .lh-machine { min-height: 0; aspect-ratio: 4 / 5.2; max-height: 90vh; width: 100%; order: 2; }
  .lh-order { left: .9rem; bottom: .9rem; width: calc(100% - 1.8rem); }
  .lh-steps ol { margin-top: 2.25rem; }
  .lh-plans { grid-template-columns: 1fr; margin-top: 2.25rem; }
  .lh-price { margin-top: 1.5rem; }
  .lh-faq { grid-template-columns: 1fr; gap: 2.25rem; }
  .lh-faq details p { padding-right: 1.5rem; }
  .lh-close { padding-top: 15.5rem; }
  .lh-close .lh-wave { height: 17rem; }
  .lh-foot nav { gap: .4rem 1.15rem; }
  .lh-foot { flex-direction: column; align-items: flex-start; margin-top: 4rem; }
}
@media (prefers-reduced-motion: reduce) {
  .lh *, .lh *::before, .lh *::after { animation: none !important; transition: none !important; }
}
`;

/** Chinese has no spaces, so mark the gaps between words; CSS keep-all then never splits a word across two lines. */
function phrase(text: string): string {
  if (!("Segmenter" in Intl)) return text;
  const han = /^[\u4e00-\u9fff]/, tiny = /^[的了着过们里上下在就都也还才又被把和与是到得地个台天条片圈下声单]$/;
  let out = "", before = "";
  for (const { segment } of new Intl.Segmenter("zh", { granularity: "word" }).segment(text)) {
    if (han.test(segment) && han.test(before) && !tiny.test(segment) && segment.length + before.length > 2) out += "\u200b";
    out += segment;
    before = segment;
  }
  return out;
}

/** Draws the ribbons, the traces and the forty-day chart, and plays the two sounds. Returns a cleanup function. */
function mountPage(root: HTMLElement): () => void {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stops: (() => void)[] = [];
  const all = <T extends Element>(q: string) => Array.from(root.querySelectorAll<T>(q));
  const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const random = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const listen = (el: EventTarget, type: string, fn: (e: any) => void) => { el.addEventListener(type, fn); stops.push(() => el.removeEventListener(type, fn)); };

  // Ribbon: three folded sheets whose two edges cross, plus dust. Light adds up, so narrow parts glow.
  for (const canvas of all<HTMLCanvasElement>("[data-wave]")) {
    const ctx = canvas.getContext("2d");
    if (!ctx) continue;
    const footer = canvas.dataset.wave === "close";
    const rnd = random(footer ? 77 : 41);
    const DUST = 26000;
    const dust = new Float32Array(DUST * 3);
    for (let i = 0; i < DUST; i++) {
      dust[i * 3] = rnd();
      dust[i * 3 + 1] = Math.sqrt(-2 * Math.log(rnd() + 1e-6)) * Math.cos(6.283 * rnd());
      dust[i * 3 + 2] = rnd();
    }
    const glow = Float32Array.from({ length: 1025 }, (_, i) => Math.exp(-i / 128));
    const tone = Float32Array.from({ length: 1025 }, (_, i) => (1 - Math.exp(-i / 160)) * 252);
    const grain = Float32Array.from({ length: 65536 }, () => .72 + .56 * rnd());
    let W = 0, H = 0, pause = 32, light = new Float32Array(0), hot = new Float32Array(0), image = ctx.createImageData(1, 1);
    let px = -999, py = -999, push = 0, visible = false, frame = 0, last = 0, clock = 0;

    const size = () => {
      const box = canvas.getBoundingClientRect();
      const scale = Math.min(1, 1680 / box.width) * (box.width < 700 ? Math.min(2, devicePixelRatio) : 1);
      const w = Math.max(2, Math.round(box.width * scale)), h = Math.max(2, Math.round(box.height * scale));
      if (w === W && h === H) return;
      W = canvas.width = w; H = canvas.height = h;
      light = new Float32Array(W * H); hot = new Float32Array(W * H); image = ctx.createImageData(W, H);
    };
    const draw = (t: number) => {
      const narrow = W / H < 1.2;
      const tall = narrow ? H * .8 : H;
      light.fill(0); hot.fill(0);
      const mid = new Float32Array(W), half = new Float32Array(W);
      const knot = .7 + .015 * Math.sin(t * .4);
      for (let x = 0; x < W; x++) {
        const u = x / W, d = u - .5;
        const shake = Math.exp(-(((u - knot) / .035) ** 2)) * Math.sin(x * .23 * 1440 / W + t * 9) * tall * .008
          + push * Math.exp(-(((x - px) / (W * .06)) ** 2)) * Math.sin(x * .2 * 1440 / W + t * 20) * tall * .03;
        mid[x] = tall * ((footer ? .36 : .335) + (narrow ? 1.1 : 1.6) * d * d + .02 * Math.sin(5 * u + t * .32)) + (narrow ? H * .1 : 0) + shake;
        half[x] = tall * (.13 + .035 * Math.sin(4 * u + 1 + t * .21));
        const ends = smooth(.01, .2, u) * smooth(.99, .82, u);
        for (let s = 0; s < 3; s++) {
          const turn = 8.4 * u + .5 + s * .3 + t * .24 + .45 * Math.sin(2.4 * u + t * .17 + s);
          const reach = half[x] * (1 - s * .17) * Math.sin(turn);
          const lean = reach / (Math.abs(reach) + tall * .03), h = Math.hypot(reach, tall * .014);
          const soft = tall * (.012 + .022 * s), power = ends * (s ? .3 : .42) * (.35 + half[x] * .42 / (h + half[x] * .16));
          const fall = 128 / (tall * .012), blur = .5 / soft;
          const y0 = Math.max(0, Math.floor(mid[x] - h - soft)), y1 = Math.min(H - 1, Math.ceil(mid[x] + h + soft));
          for (let y = y0; y <= y1; y++) {
            const v = (y - mid[x]) / h * lean, out = (1 - Math.abs(v)) * h;
            const e = Math.min(1, Math.max(0, .5 + out * blur)), rim = glow[Math.min(1024, (Math.abs(out) * fall) | 0)];
            light[y * W + x] += power * e * e * (3 - 2 * e) * (.4 + .34 * v + .3 * v * v + .6 * rim);
          }
        }
      }
      const count = DUST * Math.min(1, .3 + W / 1800);
      for (let i = 0; i < count; i++) {
        const u = (dust[i * 3] + t * .0012 * (dust[i * 3 + 2] - .5) + 1) % 1, x = (u * W) | 0;
        const loose = 1 + 1.5 * (1 - smooth(0, .22, u) * smooth(1, .78, u)) + (dust[i * 3 + 2] > .8 ? 2.4 : 0);
        const y = (mid[x] + dust[i * 3 + 1] * half[x] * .62 * loose + Math.sin(t * .5 + i) * 1.5) | 0;
        if (y < 0 || y >= H) continue;
        const near = i % 6 === 0 && dust[i * 3 + 2] < Math.exp(-(((u - knot) / .045) ** 2)) * .8;
        if (near) { hot[y * W + x] += 1; if (x + 1 < W && y + 1 < H) { hot[y * W + x + 1] += .8; hot[(y + 1) * W + x] += .8; hot[(y + 1) * W + x + 1] += .6; } }
        else light[y * W + x] += .08 + .26 * dust[i * 3 + 2];
      }
      const out = image.data;
      for (let y = 0, i = 0; y < H; y++) {
        const fade = 1 - smooth(H * .8, H, y);
        for (let x = 0; x < W; x++, i++) {
          const l = tone[Math.min(1024, (light[i] * grain[(x * 7 + y * 131) & 65535] * 270) | 0)] * fade, o = Math.min(1, hot[i]) * fade, k = i * 4;
          out[k] = l + (242 - l) * o; out[k + 1] = l + (107 - l) * o; out[k + 2] = l + (29 - l) * o; out[k + 3] = 255;
        }
      }
      ctx.putImageData(image, 0, 0);
    };
    const loop = (now: number) => {
      frame = visible && !still ? requestAnimationFrame(loop) : 0;
      if (now - last < pause) return;
      clock += Math.min(.2, (now - last) / 1000); last = now;
      push *= .95;
      const began = performance.now();
      draw(clock);
      pause = Math.max(32, Math.min(250, (performance.now() - began) * 2.5)); // a slow device gets fewer frames, not a blurry picture
    };
    const redraw = () => { size(); draw(clock); };
    redraw();
    listen(window, "resize", redraw);
    const watch = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !frame && !still) { last = performance.now(); frame = requestAnimationFrame(loop); } });
    watch.observe(canvas);
    stops.push(() => { watch.disconnect(); cancelAnimationFrame(frame); visible = false; });
    listen(canvas.parentElement!, "pointermove", (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      px = (e.clientX - box.left) / box.width * W; py = (e.clientY - box.top) / box.height * H;
      if (py < H) push = Math.min(1, push + .16);
    });
  }

  // One trace per machine: white is the normal hum, orange is the fault.
  const signals: Record<string, (p: number) => [number, number]> = {
    fan: (p) => { const beat = Math.exp(-((((p * 4) % 1) - .5) ** 2) * 60); return [Math.sin(p * 260) * (.2 + .7 * beat), beat]; },
    gear: (p) => { const c = (p * 6) % 1, hit = c > .42 ? Math.exp(-(c - .42) * 26) : 0; return [Math.sin(p * 520) * (.24 + .72 * hit), hit]; },
    generator: (p) => { const beat = Math.abs(Math.sin(p * 11)); return [Math.sin(p * 400) * (.16 + .72 * beat * beat), beat ** 8]; },
  };
  const traces = () => {
    for (const canvas of all<HTMLCanvasElement>("[data-trace]")) {
      const ctx = canvas.getContext("2d"), signal = signals[canvas.dataset.trace ?? ""];
      if (!ctx || !signal) continue;
      const dpr = Math.min(2, devicePixelRatio), w = canvas.width = Math.round(canvas.clientWidth * dpr), h = canvas.height = Math.round(canvas.clientHeight * dpr);
      for (let x = 0; x < w; x += 2 * dpr) {
        const [v, fault] = signal(x / w), y = Math.max(dpr, Math.abs(v) * h * .48);
        ctx.fillStyle = fault > .3 ? "#f26b1d" : "rgba(255,255,255,.72)";
        ctx.fillRect(x, h / 2 - y, dpr, y * 2);
      }
    }
  };
  traces();
  listen(window, "resize", traces);

  // Forty days of sound. Rows are pitch, columns are time.
  const DAYS = 40, FLAG = 12;
  for (const chart of all<HTMLElement>("[data-chart]")) {
    const canvas = chart.querySelector("canvas"), ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) continue;
    const plot = () => {
      const w = canvas.width = Math.min(1800, Math.round(canvas.clientWidth)), h = canvas.height = Math.round(canvas.clientHeight);
      const img = ctx.createImageData(w, h), rnd = random(9);
      const tones = [[.9, 1, .011], [.8, .5, .008], [.69, .75, .009], [.55, .3, .007], [.41, .36, .008], [.24, .2, .007], [.13, .14, .006]];
      const slow = Array.from({ length: DAYS * 6 + 2 }, () => rnd());
      for (let x = 0; x < w; x++) {
        const day = x / w * DAYS, at = day * 6, n = at | 0, load = slow[n] + (slow[n + 1] - slow[n]) * (at - n);
        const shift = .5 + .5 * Math.tanh(4 * Math.sin(day * 6.283)), hum = .55 + .3 * shift + .2 * load;
        const grow = smooth(FLAG - 1, DAYS - 3, day), start = smooth(FLAG - .6, FLAG + .6, day);
        const pitch = .47 - .05 * grow + .004 * Math.sin(day * 2.1), streak = rnd() < .035 ? .22 : 0;
        for (let y = 0; y < h; y++) {
          const f = y / h, k = (y * w + x) * 4;
          let v = (.035 + .13 * f * f) * hum + streak * f * rnd();
          for (const [c, a, s] of tones) { const d = (f - c - .003 * (load - .5)) / s; if (d > -7 && d < 7) v += a * hum * (Math.exp(-d * d) + .16 * Math.exp(-Math.abs(d) * .8)); }
          let o = 0;
          if (start) {
            const line = (c: number, a: number) => { const d = (f - c) / (.006 + .008 * grow); return a * (Math.exp(-d * d) + .3 * grow * Math.exp(-Math.abs(d) * .45)); };
            o = start * (.6 + .9 * grow) * (line(pitch, 1) + grow * (line(pitch - .075, .5) + line(pitch + .075, .4) + line(pitch - .3, .34)));
          }
          const g = .62 + .76 * rnd(), l = (1 - Math.exp(-v * g * 1.7)) * 255, m = Math.min(1, o * (.7 + .4 * g));
          img.data[k] = l + (250 - l) * m; img.data[k + 1] = l + (112 + 60 * grow * m - l) * m; img.data[k + 2] = l + (32 + 40 * grow * m - l) * m; img.data[k + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };
    let width = 0;
    const replot = () => { if (canvas.clientWidth !== width) { width = canvas.clientWidth; plot(); } };
    replot();
    listen(window, "resize", replot);
    const cursor = chart.querySelector<HTMLElement>("[data-cursor]"), number = chart.querySelector<HTMLElement>("[data-day]");
    listen(chart, "pointermove", (e: PointerEvent) => {
      const box = chart.getBoundingClientRect(), p = Math.min(.999, Math.max(0, (e.clientX - box.left) / box.width));
      if (!cursor || !number) return;
      cursor.style.opacity = "1"; cursor.style.left = `${p * 100}%`; cursor.classList.toggle("is-left", p > .8);
      number.textContent = String(Math.floor(p * DAYS) + 1);
    });
    listen(chart, "pointerleave", () => { if (cursor) cursor.style.opacity = "0"; });
  }

  // The two sounds are made in the browser, no audio files.
  let audio: AudioContext | null = null, playing: { gain: GainNode; button: HTMLElement; timer: number } | null = null;
  const hush = () => {
    if (!playing || !audio) return;
    playing.gain.gain.setTargetAtTime(0, audio.currentTime, .08);
    playing.button.setAttribute("aria-pressed", "false");
    clearTimeout(playing.timer);
    playing = null;
  };
  for (const button of all<HTMLElement>("[data-play]")) {
    listen(button, "click", () => {
      const again = playing?.button === button;
      hush();
      if (again) return;
      const ac = audio ??= new AudioContext(), gain = ac.createGain(), end = ac.currentTime + 6, bad = button.dataset.play === "bad";
      void ac.resume();
      gain.gain.setValueAtTime(0, ac.currentTime);
      gain.gain.linearRampToValueAtTime(.22, ac.currentTime + .4);
      gain.connect(ac.destination);
      const tone = (hz: number, level: number, to: AudioNode = gain) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = hz; g.gain.value = level; o.connect(g).connect(to); o.start(); o.stop(end); };
      [[58, .6], [87, .4], [174, .3], [261, .14], [348, .08]].forEach(([hz, level]) => tone(hz, level));
      const air = ac.createBufferSource(), pass = ac.createBiquadFilter(), buffer = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      pass.type = "lowpass"; pass.frequency.value = 420; air.buffer = buffer; air.loop = true;
      air.connect(pass).connect(gain); air.start(); air.stop(end);
      if (bad) {
        const rub = ac.createGain(), wobble = ac.createOscillator(), depth = ac.createGain();
        rub.gain.value = .5; wobble.frequency.value = 7; depth.gain.value = .45;
        wobble.connect(depth).connect(rub.gain); rub.connect(gain); wobble.start(); wobble.stop(end);
        [[118, .7], [236, .5], [472, .4], [944, .22], [1416, .1]].forEach(([hz, level]) => tone(hz, level, rub));
      }
      button.setAttribute("aria-pressed", "true");
      playing = { gain, button, timer: window.setTimeout(hush, 5600) };
    });
  }
  stops.push(() => { hush(); void audio?.close(); });
  return () => stops.forEach((stop) => stop());
}

const PHOTO = (id: number, w: number, h: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
const MACHINES = [
  { trace: "fan", photo: PHOTO(730750, 900, 990) },
  { trace: "gear", photo: PHOTO(19658259, 900, 990) },
  { trace: "generator", photo: PHOTO(29807088, 900, 990) },
];
const STAT_ICONS = [CalendarClock, Fan, BellOff];

type Text = string | { en: string; zh: string };
type Lang = "en" | "zh";
const LangContext = createContext<Lang>("en");

function useT() {
  const lang = useContext(LangContext);
  return (text: Text): string => {
    const own = (typeof text === "string" ? text : text[lang]).replaceAll("{brand}", CONTENT.brand);
    return lang === "zh" ? phrase(own) : own;
  };
}

function Mark() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M2 12h2.5M7.5 8v8M12 3.5v17M16.5 8v8M19.5 12H22" />
    </svg>
  );
}

function Heading({ a, em, id }: { a: Text; em: Text; id?: string }) {
  const t = useT();
  return <h2 className="lh-h" id={id}><span>{t(a)}</span><em>{t(em)}</em></h2>;
}

function Header({ lang, setLang }: { lang: Lang; setLang: (lang: Lang) => void }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, []);
  const c = CONTENT.nav;
  return (
    <header className={open ? "lh-head is-open" : "lh-head"} data-head>
      <a className="lh-logo" href="#top"><Mark /><span>{t(CONTENT.brand)}</span></a>
      <nav className="lh-nav" id="site-nav" aria-label={t(c.label)} onClick={() => setOpen(false)}>
        <a href="#hears">{t(c.hears)}</a>
        <a href="#proof">{t(c.proof)}</a>
        <a href="#how">{t(c.how)}</a>
        <a href="#pricing">{t(c.pricing)}</a>
      </nav>
      <div className="lh-tools">
        <div className="lh-lang" role="group" aria-label={t(c.language)}>
          <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
          <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
        </div>
        <a className="lh-btn" href="#pricing">{t(c.cta)}</a>
        <button type="button" className="lh-menu" data-menu aria-label={t(c.menu)} aria-controls="site-nav" aria-expanded={open} onClick={() => setOpen(!open)}><span /></button>
      </div>
    </header>
  );
}

function Hero() {
  const t = useT();
  const c = CONTENT.hero;
  return (
    <section className="lh-hero" id="top">
      <canvas className="lh-wave" data-wave="hero" aria-hidden="true" />
      <div className="lh-copy">
        <p className="lh-badge lh-up" style={delay(220)}>{t(c.badge)}</p>
        <h1 className="lh-h">
          <span className="lh-row lh-up" style={delay(380)}><span>{t(c.line1a)}</span><em>{t(c.line1em)}</em><span>{t(c.line1b)}</span></span>
          <span className="lh-row lh-up" style={delay(520)}>{t(c.line2)}</span>
        </h1>
        <p className="lh-lede lh-up" style={delay(700)}>{t(c.lede)}</p>
        <div className="lh-acts lh-up" style={delay(840)}>
          <a className="lh-btn" href="#pricing">{t(c.primary)}</a>
          <a className="lh-btn lh-ghost" href="#proof">{t(c.secondary)}</a>
        </div>
      </div>
      <ul className="lh-stats lh-up" style={delay(1000)}>
        {c.stats.map((stat, i) => {
          const Icon = STAT_ICONS[i];
          return <li key={i}><Icon strokeWidth={1.6} aria-hidden="true" /><span>{t(stat)}</span></li>;
        })}
      </ul>
    </section>
  );
}

function Hears() {
  const t = useT();
  const c = CONTENT.hears;
  return (
    <section className="lh-sec" id="hears">
      <Heading a={c.title1} em={c.titleEm} />
      <p className="lh-lede">{t(c.lede)}</p>
      <ul className="lh-cards">
        {c.items.map((item, i) => (
          <li key={i}>
            <div className="lh-photo"><img src={MACHINES[i].photo} alt={t(item.alt)} width="900" height="990" loading="lazy" /></div>
            <canvas className="lh-trace" data-trace={MACHINES[i].trace} aria-hidden="true" />
            <h3 className="lh-h3">{t(item.name)}</h3>
            <p>{t(item.sound)}</p>
            <p className="lh-notice">{t(item.notice)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Proof() {
  const t = useT();
  const c = CONTENT.proof;
  return (
    <section className="lh-sec" id="proof">
      <div className="lh-top">
        <div><Heading a={c.title1} em={c.titleEm} /><p className="lh-lede">{t(c.lede)}</p></div>
        <div className="lh-play">
          <button type="button" className="lh-btn lh-ghost" data-play="good" aria-pressed="false"><Volume1 size={18} aria-hidden="true" /><span>{t(c.playGood)}</span></button>
          <button type="button" className="lh-btn lh-ghost" data-play="bad" aria-pressed="false"><Volume2 size={18} aria-hidden="true" /><span>{t(c.playBad)}</span></button>
        </div>
      </div>
      <div className="lh-chart" data-chart>
        <canvas role="img" aria-label={t(c.chart)} />
        <div className="lh-cursor" data-cursor aria-hidden="true"><p><span>{t(c.cursor)}</span><span data-day>12</span></p></div>
      </div>
      <ol className="lh-notes">
        {c.notes.map((note, i) => <li key={i}><h3 className="lh-h3">{t(note.day)}</h3><p>{t(note.text)}</p></li>)}
      </ol>
    </section>
  );
}

function How() {
  const t = useT();
  const c = CONTENT.how;
  return (
    <section className="lh-sec lh-how" id="how">
      <div className="lh-machine">
        <div className="lh-photo"><img src={PHOTO(19716542, 1400, 1300)} alt={t(c.alt)} width="1400" height="1300" loading="lazy" /></div>
        <div className="lh-order">
          <p className="lh-tag"><span>{t(c.order.tag)}</span></p>
          <h3 className="lh-h3">{t(c.order.machine)}</h3>
          <p>{t(c.order.text)}</p>
          <p className="lh-due">{t(c.order.due)}</p>
        </div>
      </div>
      <div className="lh-steps">
        <Heading a={c.title1} em={c.titleEm} />
        <ol>{c.steps.map((step, i) => <li key={i}><h3 className="lh-h3">{t(step.name)}</h3><p>{t(step.text)}</p></li>)}</ol>
      </div>
    </section>
  );
}

function Pricing() {
  const t = useT();
  const c = CONTENT.pricing;
  return (
    <section className="lh-sec" id="pricing">
      <Heading a={c.title1} em={c.titleEm} />
      <ul className="lh-plans">
        {c.plans.map((plan, i) => (
          <li key={i} className={i === 1 ? "is-main" : undefined}>
            <h3 className="lh-h3">{t(plan.name)}</h3>
            <p className="lh-price"><strong>{t(plan.price)}</strong><span>{t(plan.unit)}</span></p>
            <ul>{plan.points.map((point, k) => <li key={k}><Check aria-hidden="true" /><span>{t(point)}</span></li>)}</ul>
            <a className={i === 1 ? "lh-btn" : "lh-btn lh-ghost"} href={`mailto:${CONTENT.email}`}>{t(plan.cta)}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Faq() {
  const t = useT();
  const c = CONTENT.faq;
  return (
    <section className="lh-sec lh-faq" id="faq">
      <Heading a={c.title1} em={c.titleEm} />
      <div>
        {c.items.map((item, i) => (
          <details key={i} open={i === 0}><summary><span>{t(item.q)}</span><Plus aria-hidden="true" /></summary><p>{t(item.a)}</p></details>
        ))}
      </div>
    </section>
  );
}

function Close() {
  const t = useT();
  const c = CONTENT.close;
  return (
    <section className="lh-close">
      <canvas className="lh-wave" data-wave="close" aria-hidden="true" />
      <Heading a={c.title1} em={c.titleEm} />
      <a className="lh-btn" href={`mailto:${CONTENT.email}`}>{t(c.cta)}</a>
      <p>{t(c.note)}</p>
      <footer className="lh-foot">
        <p>{t(CONTENT.foot.line)}</p>
        <nav aria-label={t(CONTENT.foot.label)}>
          <a href="#hears">{t(CONTENT.nav.hears)}</a>
          <a href="#how">{t(CONTENT.nav.how)}</a>
          <a href="#pricing">{t(CONTENT.nav.pricing)}</a>
          <a href="#faq">{t(CONTENT.foot.questions)}</a>
        </nav>
        <a href={`mailto:${CONTENT.email}`}>{t(CONTENT.foot.email)}</a>
      </footer>
    </section>
  );
}

const delay = (ms: number) => ({ "--d": ms }) as CSSProperties;

function firstLang(): Lang {
  try {
    const asked = new URLSearchParams(location.search).get("lang") ?? localStorage.getItem("lang");
    if (asked === "en" || asked === "zh") return asked;
  } catch {}
  return CONTENT.defaultLang as Lang;
}

export default function App() {
  const [lang, show] = useState<Lang>(firstLang);
  const root = useRef<HTMLDivElement>(null);
  const setLang = (next: Lang) => {
    try { localStorage.setItem("lang", next); } catch {}
    show(next);
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = CONTENT.pageTitle[lang].replaceAll("{brand}", CONTENT.brand);
    dispatchEvent(new Event("resize"));
  }, [lang]);
  useEffect(() => (root.current ? mountPage(root.current) : undefined), []);
  return (
    <LangContext.Provider value={lang}>
      <style>{CSS}</style>
      <div className="lh" ref={root}>
        <Header lang={lang} setLang={setLang} />
        <main><Hero /><Hears /><Proof /><How /><Pricing /><Faq /><Close /></main>
      </div>
    </LangContext.Provider>
  );
}
