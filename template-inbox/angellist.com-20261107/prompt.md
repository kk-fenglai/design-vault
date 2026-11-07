Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a year-in-review long page for an investment platform: a giant salmon title on a dotted ink-green ground, counting number cards, rotating quotes, a 212 odometer and a hover-fill release list, with an EN / 中文 language switch in the nav.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Inter is used as a variable font so weight 550 renders):
`https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=JetBrains+Mono:wght@400;500&family=Noto+Sans+SC:wght@400;500;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-ink: #001d21;
  --color-accent: var(--accent);
}
@property --accent { syntax: "<color>"; inherits: true; initial-value: #fb8569; }
@property --n { syntax: "<integer>"; inherits: false; initial-value: 0; }
html, body { background: #ffffff; overflow-x: clip; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2, html[lang="zh-CN"] .display { line-height: 1.3; font-weight: 500; }
```
The page uses exactly four colours: ink `#001d21` (every background) and one accent per part, set as the CSS variable `--accent` with an inline style on each part wrapper: salmon `#fb8569` (Intro, Numbers, first quote), lavender `#9b99ff` (Launches, second quote), pale lime `#f4fcc0` (Summit, Partners, Careers), salmon `#fb8569` again (Suite, sign-off, footer). Text on an accent fill is always ink `#001d21`. Never use Tailwind opacity modifiers on `accent` (`bg-accent/30`); fade with the `opacity-*` utility on a separate element instead.

2. Custom CSS Effects (add all of these to `index.css` exactly):

2a. "dot-grid" texture (hero and the Partners band):
```css
.dot-grid { background-image: radial-gradient(circle, var(--accent) 1px, transparent 1.5px); background-size: 16px 16px; background-position: 8px 8px; }
.dot-grid-soft { position: relative; }
.dot-grid-soft::before { content: ""; position: absolute; inset: 0; background-image: radial-gradient(circle, var(--accent) 1px, transparent 1.5px); background-size: 16px 16px; background-position: 8px 8px; opacity: .45; pointer-events: none; }
.dot-grid-soft > * { position: relative; }
```

2b. "brackets" — every button, icon button and the active nav link is drawn as `[ … ]` instead of a box:
```css
.brackets { position: relative; }
.brackets::before, .brackets::after { content: ""; position: absolute; top: 0; bottom: 0; width: 7px; border: 1.5px solid currentColor; pointer-events: none; }
.brackets::before { left: 0; border-right: 0; }
.brackets::after { right: 0; border-left: 0; }
.nav-link::before { content: "[\00a0"; opacity: 0; transition: opacity 150ms; }
.nav-link::after { content: "\00a0]"; opacity: 0; transition: opacity 150ms; }
.nav-link:hover::before, .nav-link:hover::after, .nav-link.is-active::before, .nav-link.is-active::after { opacity: 1; }
.lang-btn { font-size: 16px; line-height: 1; padding: 5px 6px; transition: background-color 150ms, color 150ms; }
.lang-btn[aria-pressed="true"] { background: var(--accent); color: #001d21; }
```

2c. "row-fill" — list rows fill with the accent from the bottom edge up on hover:
```css
.row-fill { position: relative; isolation: isolate; transition: color 240ms cubic-bezier(.55,.045,.37,.96); }
.row-fill::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--accent); clip-path: polygon(0 100%, 100% 100%, 100% 100%, 0 100%); transition: clip-path 240ms cubic-bezier(.55,.045,.37,.96); }
.row-fill:hover { color: #001d21; }
.row-fill:hover::before { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); }
```

2d. "swipe" — heading lines rise out of a clip mask (hero on load, every h2 when it scrolls into view):
```css
@keyframes swipe-up { from { clip-path: inset(100% -5% -30% -5%); transform: translateY(30%); } to { clip-path: inset(-20% -5% -30% -5%); transform: none; } }
.swipe-load > span { display: block; animation: swipe-up .8s cubic-bezier(.77,0,.18,1) both; }
.swipe-load > span:nth-child(2) { animation-delay: .12s; }
.swipe > span { display: block; clip-path: inset(100% -5% -30% -5%); transform: translateY(30%); transition: clip-path .8s cubic-bezier(.77,0,.18,1), transform .8s cubic-bezier(.77,0,.18,1); }
.swipe > span:nth-child(2) { transition-delay: .12s; }
.swipe.in > span { clip-path: inset(-20% -5% -30% -5%); transform: none; }
.fade-late { animation: fade-in .6s ease-out .3s both; }
@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
```

2e. "digit" counters (number cards) and "odometer" (the 212 block). Digits are drawn with CSS counters, so the number text never sits in the DOM; each counter element carries `style="--to: <digit>"` and counts from 0 to that digit when its card gets `.in`:
```css
.digit { counter-reset: n var(--n); transition: --n 2s cubic-bezier(.2,.8,.3,.97); }
.digit::after { content: counter(n); }
.in .digit { --n: var(--to); }
.odo-col { display: inline-block; height: 1em; overflow: hidden; vertical-align: top; text-align: center; font-variant-numeric: tabular-nums; }
.odo-strip { display: block; transition: transform 2s cubic-bezier(.2,.8,.3,.97); }
.odo-strip > span { display: block; height: 1em; }
.in .odo-strip { transform: translateY(calc(var(--d) * -1em)); }
.in .odo-col:nth-child(2) .odo-strip { transition-delay: .15s; }
.in .odo-col:nth-child(3) .odo-strip { transition-delay: .3s; }
```

2f. Quote tab progress and reduced motion:
```css
.tab-fill { transform: scaleX(0); transform-origin: left; }
.tab-fill.is-running { animation: tab-progress 5s linear forwards; }
@keyframes tab-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .swipe > span { clip-path: none; transform: none; }
}
```

3. Main App Structure (`App.tsx`):
- Render a fixed `<header>` (section 5) and then a `<main>` with exactly these classes: `relative bg-ink font-sans text-accent`. `<main>` holds, in this exact order: Intro (hero + Horizons card), Numbers, Quote A, Launches, Quote B, Summit (with Partners and Careers), Suite (with the sign-off and the footer).
- Each part wrapper (and each quote wrapper) is a `<div>` (not `<section>`) that carries the class `text-accent` (so `color` resolves against its own `--accent`; inherited colour from `<main>` would stay salmon) and the inline style `--accent`: `#intro` and `#numbers` and Quote A `#fb8569`; `#launches` and Quote B `#9b99ff`; `#summit` `#f4fcc0`; `#ahead` `#fb8569`.
- No external images or videos anywhere. All illustrations are the inline SVGs given in section 15 (A0–A3) plus the CSS circles described in section 12.
- No inner content container: every part wrapper, quote wrapper and the Horizons card wrapper is `mx-auto max-w-[1440px]` with `px-4 md:px-12` side padding (so wider screens keep a centred 1440px column on the full-width ink `<main>`); the hero keeps its dot texture full width and centres its title with `md:px-[max(48px,calc((100vw_-_1344px)/2))]`. Do not use any other `max-w-*` on elements wider than half the screen.

4. Language (EN / 中文):
- A `LangContext` holds `{ lang, setLang }`; default `"en"`; the choice is saved to `localStorage.lang` (wrap every read and write in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`) and to `document.title` (EN "Cairnfield · The Year Tallied 2025", ZH "Cairnfield · 2025 年度盘点").
- `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every component calls `const t = useT()` and passes every visible string, `aria-label` and the language group label through `t()`. Data arrays are functions of `t` (`const releases = (t: T) => [...]`).
- Switch: `<div role="group" aria-label={t("Language")} class="flex items-center gap-1 font-mono">` with two buttons `<button data-lang="en" class="lang-btn" aria-pressed>`: inner `<span class="text-[12px]">EN</span>` and `<span class="text-[12px]">中文</span>`. The active button has `aria-pressed="true"` (accent fill, ink text, from 2b). It is visible at every width.
- Brand names, people's names, firm names and digits stay in English. Chinese dictionary (must be exactly this):
```json
{
  "Cairnfield · The Year Tallied 2025": "Cairnfield · 2025 年度盘点",
  "Language": "语言",
  "2025 in review": "2025 年度回顾",
  "Intro": "开篇",
  "Numbers": "数据",
  "Launches": "发布",
  "Summit": "峰会",
  "Ahead": "展望",
  "Careers": "加入我们",
  "The Year": "年度",
  "Tallied": "盘点",
  "Mapping": "绘出",
  "New Ground": "新的版图",
  "Twelve months of building": "回看 Cairnfield",
  "at Cairnfield, in review": "埋头建设的十二个月",
  "Numbers & signals": "数据与信号",
  "Part [01]": "第 [01] 部分",
  "Part [02]": "第 [02] 部分",
  "Part [03]": "第 [03] 部分",
  "Part [04]": "第 [04] 部分",
  "Cairnfield": "Cairnfield",
  "in figures": "数字里的一年",
  "2025 was a year of compounding for Cairnfield. We kept laying down the rails that move capital between founders, funds and the people who back them.": "2025 年，Cairnfield 在复利中成长。我们继续铺设资金流动的轨道，连接创始人、基金，以及支持他们的出资人。",
  "We pushed on two fronts: sharpening the products our customers already rely on, and shipping new software for every seat at the private-markets table.": "这一年我们同时推进两件事：把客户每天依赖的产品打磨得更好，并为私募市场里的每一个角色推出新的软件。",
  "Total capital on platform": "平台资金总额",
  "Capital under": "托管管理",
  "administration": "资产规模",
  "Companies backed in 2025": "2025 年获投公司",
  "“From first-time angels to century-old endowments, the people on our platform have never been more varied — or more ambitious.”": "“从第一次出手的天使投资人，到百年历史的捐赠基金，平台上的用户从未如此多元，也从未如此雄心勃勃。”",
  "Priya Ramanathan, Head of LP Partnerships": "Priya Ramanathan，LP 合作负责人",
  "“Every release this year started with a conversation with a fund manager who was tired of spreadsheets.”": "“今年的每一次发布，都始于和一位受够了电子表格的基金经理的一次长谈。”",
  "Owen Halloran, Director of Product": "Owen Halloran，产品总监",
  "“We measure the year in founders funded, not features shipped. Both numbers went up.”": "“我们用获投的创始人数量来衡量这一年，而不是上线了多少功能。好在两个数字都涨了。”",
  "Maya Okonjo, Chief Operating Officer": "Maya Okonjo，首席运营官",
  "What we shipped": "这一年",
  "this year": "我们发布了什么",
  "In 2025 the team shipped 212 product releases. For the first time we also launched seven standalone tools built for funds of every size and structure.": "2025 年，团队共完成 212 次产品发布；我们也第一次推出了七款独立工具，适配各种规模和架构的基金。",
  "Each launch came from the same place: listening to venture and growth firms, founders and LPs, then removing one more manual step from their week.": "每一次发布都出自同一个起点：倾听创投与成长基金、创始人和 LP 的声音，再从他们的一周里拿掉一个手工步骤。",
  "[ Launches ]": "[ 次发布 ]",
  "Investor Hub : a branded home for every LP update": "Investor Hub：为每一份 LP 报告打造品牌主页",
  "Ledgerbot : AI bookkeeping that reads your inbox": "Ledgerbot：读懂收件箱的 AI 记账助手",
  "Vault : permissioned file rooms for your next raise": "Vault：为下一轮募资准备的权限文件室",
  "Onramp : guided LP onboarding in minutes": "Onramp：几分钟完成 LP 引导入驻",
  "Reserve : one view of every capital account": "Reserve：一屏看清所有资本账户",
  "Forecast : scenario planning for fund portfolios": "Forecast：基金组合的情景推演",
  "Ask Cap : a chat assistant for your cap table": "Ask Cap：股权结构表的对话助手",
  "Reconcile : AI checks for cap table drift": "Reconcile：用 AI 核对股权表偏差",
  "Grant Flow : issue options in a few clicks": "Grant Flow：点几下就能发放期权",
  "Tax document tracker for limited partners": "LP 税务文件追踪",
  "Back office for management companies : books, payroll & tax": "管理公司后台：账务、薪酬与税务",
  "Faster SPV setup and LP transfers": "更快的 SPV 设立与 LP 份额转让",
  "Deal review checklists for follow-on rounds": "跟投轮次的交易审查清单",
  "And plenty more…": "还有更多……",
  "[Investor relations]": "[投资者关系]",
  "[Portfolio ops]": "[组合运营]",
  "[Treasury]": "[资金管理]",
  "[Equity]": "[股权管理]",
  "[Fund services]": "[基金服务]",
  "Open": "打开",
  "“Working here feels like running a small company inside a big one — real ownership, sharp colleagues and customers who keep us honest.”": "“在这里工作，就像在大公司里经营一家小公司：真正的主人翁感，敏锐的同事，还有让我们保持清醒的客户。”",
  "Lena Voss, Engineering Lead": "Lena Voss，工程负责人",
  "“The best part of the year was watching a tool we sketched in March become something three thousand funds use every week.”": "“这一年最棒的时刻，是看着三月份还只是草图的工具，变成三千家基金每周都在用的产品。”",
  "Darius Cole, Design Lead": "Darius Cole，设计负责人",
  "Cairnfield Summit": "Cairnfield 峰会",
  "Our annual gathering": "一年一度的聚会",
  "Our ninth annual Summit nearly doubled in size, bringing roughly 4,800 fund managers, LPs and founders together.": "第九届年度峰会规模接近翻倍，汇聚了约 4,800 位基金经理、LP 和创始人。",
  "For the first time we streamed every session live from our Brooklyn studio, with 25+ guest speakers — institutional allocators, emerging managers, AI founders and long-time partners.": "我们第一次从布鲁克林的演播室全程直播每一场分享，25 位以上的嘉宾里，有机构配置人、新锐基金经理、AI 创始人，也有多年的合作伙伴。",
  "Watch the replay": "观看回放",
  "Opening keynote": "开幕主题演讲",
  "Where fund operations quietly lose money": "基金运营在哪些地方悄悄亏钱",
  "How LPs read a first-time fund deck": "LP 如何看首支基金的路演材料",
  "You closed a fund in a down market. Now what?": "在下行市场募完了基金，接下来呢？",
  "[June Alcott, CEO]": "[June Alcott，CEO]",
  "[Northwind VC, Bramble Capital, Oakrest]": "[Northwind VC、Bramble Capital、Oakrest]",
  "[Harbor LP, Fenway Trust, Alder & Co]": "[Harbor LP、Fenway Trust、Alder & Co]",
  "[Glasswing Fund, Tideline, Meridian Seed]": "[Glasswing Fund、Tideline、Meridian Seed]",
  "Play": "播放",
  "Partners": "合作伙伴",
  "Leading private-market service firms — fund administrators, auditors, law firms and banks — plug straight into Cairnfield, so your operations run through the providers you already trust.": "基金管理人、审计机构、律所和银行等私募市场服务商直接接入 Cairnfield，让你的运营继续交给已经信任的伙伴。",
  "Become a partner": "成为合作伙伴",
  "See open roles": "查看在招职位",
  "The Cairnfield suite": "Cairnfield 产品家族",
  "Explore more": "进一步了解",
  "of Cairnfield": "Cairnfield",
  "Fund Administration": "基金行政管理",
  "Full back-office support for venture funds, rolling funds and syndicates — 60+ services in one place.": "为创投基金、滚动基金和联合投资提供完整后台支持，60 多项服务一站搞定。",
  "Private Markets Toolkit": "私募市场工具箱",
  "Standalone software for venture and private equity teams at any stage, with any administrator.": "面向各阶段创投与私募股权团队的独立软件，搭配任何基金管理人都能用。",
  "Cap Table Software": "股权管理软件",
  "Equity management built for fast-growing companies.": "为快速成长的公司打造的股权管理工具。",
  "[ Cairnfield · 2025 in review ]": "[ Cairnfield · 2025 年度回顾 ]",
  "[Say hello]": "[打个招呼]",
  "Terms": "条款",
  "Privacy": "隐私",
  "Disclosures": "披露",
  "Cookie settings": "Cookie 设置",
  "© 2026 Cairnfield Advisors LLC": "© 2026 Cairnfield Advisors LLC",
  "Figures are as of December 31, 2025 and are illustrative. “Capital on platform” means the total amount deployed by fund managers using Cairnfield software and does not represent assets held by Cairnfield. Quotes reflect the personal views of employees and are not investment advice or an endorsement of any service.": "数据截至 2025 年 12 月 31 日，仅作示意。“平台资金总额”指使用 Cairnfield 软件的基金经理所部署的资金总额，并不代表 Cairnfield 持有的资产。引言仅代表员工个人观点，不构成投资建议，也不代表对任何服务的背书。"
}
```

5. The Navigation (`<header>`):
- Container: `fixed inset-x-0 top-0 z-50 h-[50px] bg-ink text-accent` with `style="--accent: <accent of the part in view>"` and `transition: --accent .6s`.
- Bottom rule: an absolutely positioned `absolute inset-x-0 bottom-0 h-px bg-accent opacity-20` line, and on top of it a progress line `absolute bottom-0 left-0 h-px w-full origin-left bg-accent` whose `transform: scaleX(p)` follows `p = scrollY / (scrollHeight − innerHeight)`.
- Animation: none on load. Track the part in view on scroll: the active part is the last of `#intro, #numbers, #launches, #summit, #ahead` whose top is ≤ 120px; copy that part's `--accent` onto the header (Quote A counts as Numbers, Quote B as Launches) and give its nav link `is-active`.
- Layout: inner `<div class="flex h-full w-full items-center justify-between gap-6 px-4 text-[13px] uppercase tracking-[0.08em] md:px-12">`.
- Content:
  - Left: `<div class="flex items-center gap-3">` with the logo link `<a href="#intro" class="flex items-center gap-2 text-[16px] font-[550] normal-case tracking-[-0.01em]">` = SVG A0 + "Cairnfield", then `<span class="hidden opacity-60 sm:inline">/</span>` and `<a href="#intro" class="hidden sm:inline">2025 in review</a>`.
  - Middle: `<nav class="hidden flex-1 items-center justify-around md:flex">` with five `<a class="nav-link transition-opacity">` links: Intro (`#intro`), Numbers (`#numbers`), Launches (`#launches`), Summit (`#summit`), Ahead (`#ahead`). Hover and active show the `[ ]` from 2b.
  - Right: `<div class="flex items-center gap-3">` with the language switch (section 4) and the CTA `<a href="#ahead" class="bg-accent px-2 py-[4px] text-ink transition-colors">Careers</a>`.
  - Below `md` the five links are hidden; there is no menu button.

6. The Intro (`<div id="intro">`, accent `#fb8569`):
- Hero container: `<div class="dot-grid-soft px-4 pt-[120px] pb-[96px] md:px-[max(48px,calc((100vw_-_1344px)/2))] md:pt-[160px] md:pb-[150px]">`.
- Animation (enter): the h1 uses `swipe-load` (2d): two line spans rise with 0.8s cubic-bezier(.77,0,.18,1), the second 0.12s later; the year tag uses `fade-late` (0.6s ease-out, 0.3s delay). Scroll reveal: none. Hover: none.
- Content: `<h1 class="swipe-load text-[min(16.4vw,236px)] font-[550] leading-[0.84] tracking-[-0.02em]">` with `<span>The Year</span>` and `<span>Tallied<span class="fade-late ml-[0.25em] inline-block align-middle font-mono text-[13px] font-normal tracking-[0.08em] md:text-[32px]">[ 2025 ]</span></span>`.
- Horizons card wrapper: `<div class="mx-auto max-w-[1440px] px-4 md:px-12">`; card: `<div class="overflow-hidden rounded-[20px] border-2 border-accent">`.
  - Heading row: `<div class="flex flex-col gap-4 p-5 md:flex-row md:items-start md:justify-between md:p-10">` with `<h2 class="swipe text-[28px] font-[550] leading-[1.1] md:text-[45px]"><span>Mapping</span><span>New Ground</span></h2>`, a slash `<svg viewBox="0 0 60 60" class="hidden size-[60px] md:block" stroke="currentColor" stroke-width="2"><line x1="2" y1="58" x2="58" y2="2"/></svg>`, and `<h2 class="swipe text-[28px] font-[550] leading-[1.1] md:text-right md:text-[45px]"><span>Twelve months of building</span><span>at Cairnfield, in review</span></h2>`.
  - Then SVG A1 as a direct child of the card (not wrapped).
  - Animation: h2 lines use `swipe` when in view; no hover.

7. Numbers (`<div id="numbers" class="px-4 pt-[120px] md:px-12 md:pt-[180px]">`, accent `#fb8569`):
- Part rule (same on every part): `<div class="flex items-center justify-between border-t border-accent pt-3 text-[11px] uppercase tracking-[0.08em] md:text-[13px]">` with "Numbers & signals" left and "Part [01]" right.
- Layout: `<div class="grid grid-cols-1 gap-8 pt-[60px] md:grid-cols-2">`.
- Left column `<div class="md:sticky md:top-[80px] md:self-start">`: `<h2 class="swipe text-[28px] font-[550] leading-[1.1] md:text-[45px]"><span>Cairnfield</span><span>in figures</span></h2>` and two paragraphs `<p class="mt-6 text-[15px] leading-[1.25] md:mt-8 md:max-w-[480px] md:pl-[42px] md:text-[20px]">` ("2025 was a year of compounding for Cairnfield. We kept laying down the rails that move capital between founders, funds and the people who back them.") and the same classes with `mt-5` ("We pushed on two fronts: sharpening the products our customers already rely on, and shipping new software for every seat at the private-markets table.").
- Right column `<div class="flex flex-col gap-4 md:gap-5">` with three cards. Every card: `reveal relative flex h-[346px] flex-col overflow-hidden rounded-[20px] border-2 border-accent md:h-[650px]` (no padding, no fill).
  - Card 1 (`items-center justify-center`): `<p class="font-mono text-[13px] tracking-[0.08em]">2025</p>`, a vertical line `<div class="my-3 h-[40px] w-[2px] bg-accent md:my-6 md:h-[90px]"></div>`, the tile strip `<div aria-label="$138B" class="whitespace-nowrap overflow-hidden rounded-[8px] border-2 border-accent font-mono text-[32px] font-medium leading-none md:text-[64px]">` holding five inline tiles with no whitespace between them: `<span class="inline-block w-[1.1em] bg-accent py-[0.2em] text-center text-ink">$</span>`, three digit tiles `<span class="inline-block w-[1.1em] border-l-2 border-accent py-[0.2em] text-center"><span class="digit" style="--to:1"></span></span>` (digits 1, 3, 8) and `<span class="dot-grid inline-block w-[1.1em] border-l-2 border-accent py-[0.2em] text-center">B</span>`; a second vertical line with the same classes; label `<p class="text-center text-[13px] uppercase tracking-[0.08em] md:text-[20px]">Total capital on platform</p>`.
  - Card 2: top `<div class="relative h-[48%] border-b-2 border-accent">` holding SVG A2 (with `<span class="absolute bottom-[6px] left-1/2 -translate-x-1/2 font-mono text-[10px] text-ink">[2025]</span>` over its foot); bottom `<div class="flex flex-1 flex-col items-center justify-center">` with `<p aria-label="$21.4B+" class="text-[44px] font-[550] leading-none md:text-[88px]">$<span class="digit" style="--to:2"></span><span class="digit" style="--to:1"></span>.<span class="digit" style="--to:4"></span>B+</p>` and `<p class="mt-3 text-center text-[13px] uppercase leading-[1.25] tracking-[0.08em] md:mt-4 md:text-[20px]"><span class="block">Capital under</span><span class="block">administration</span></p>`.
  - Card 3: top `<div class="relative h-[48%] border-b-2 border-accent">` holding SVG A3; bottom `<div class="flex flex-1 flex-col items-center justify-center">` with `<p aria-label="5,280" class="font-mono text-[48px] font-medium leading-none md:text-[96px]">` = digit 5, a literal comma, digits 2, 8, 0, and the label `<p class="mt-3 text-center text-[13px] uppercase tracking-[0.08em] md:mt-4 md:text-[20px]">Companies backed in 2025</p>`.
- Animation: scroll reveal on each card `initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.3, 0.97] }}`; when a card is in view it also gets the class `in`, which starts its digit counters (2e). h2 uses `swipe`. Hover: none.

8. Quote A (`<div class="px-4 py-[100px] md:px-12 md:py-[180px]">`, accent `#fb8569`):
- Card: `reveal rounded-[20px] border-2 border-accent px-6 pt-16 pb-10 md:px-[110px] md:py-[100px]` with the same scroll reveal as section 7.
- Slides: `<div class="grid">`; each slide is `<blockquote class="col-start-1 row-start-1 transition-[opacity,visibility] duration-[400ms]">` (inactive: `invisible opacity-0`) with `<p class="-indent-[0.45em] text-[24px] font-[550] leading-[1.1] md:text-[45px]">` and `<cite class="mt-6 block text-[11px] not-italic uppercase tracking-[0.08em] md:mt-8 md:text-[13px]">` (a `cite`, not a `footer`). Three slides:
  1. "“From first-time angels to century-old endowments, the people on our platform have never been more varied — or more ambitious.”" — "Priya Ramanathan, Head of LP Partnerships"
  2. "“Every release this year started with a conversation with a fund manager who was tired of spreadsheets.”" — "Owen Halloran, Director of Product"
  3. "“We measure the year in founders funded, not features shipped. Both numbers went up.”" — "Maya Okonjo, Chief Operating Officer"
- Tabs: `<div role="tablist" class="mt-10 flex w-full gap-3 md:mt-12">` with one `<button role="tab" aria-selected class="w-[84px] text-left text-[16px]">` per slide: a track `<span class="relative block h-[3px]"><span class="absolute inset-0 bg-accent opacity-30"></span><span class="tab-fill absolute inset-0 bg-accent"></span></span>` and `<span class="mt-3 block font-mono text-[11px] tracking-[0.08em]">[ 01 ]</span>` (inactive label `opacity-35`). The active tab's fill gets `is-running` (5s linear); when it ends the next slide becomes active (wrap to the first). Clicking a tab jumps to it and restarts the fill.

9. Launches (`<div id="launches" class="px-4 pt-[60px] md:px-12 md:pt-[120px]">`, accent `#9b99ff`):
- Part rule (classes from section 7) with "Launches" and "Part [02]".
- Intro block `<div class="pt-[48px] md:w-1/2">`: `<h2 class="swipe text-[28px] font-[550] leading-[1.1] md:text-[45px]"><span>What we shipped</span><span>this year</span></h2>` and two paragraphs with the paragraph classes from section 7 ("In 2025 the team shipped 212 product releases. For the first time we also launched seven standalone tools built for funds of every size and structure." / "Each launch came from the same place: listening to venture and growth firms, founders and LPs, then removing one more manual step from their week.").
- Odometer: `<div class="reveal relative mt-10 text-right md:mt-6 md:pr-[120px]">` with `<div aria-label="212" class="inline-block text-[110px] font-[550] leading-none tracking-[-0.03em] md:text-[300px]">` holding three `<span class="odo-col"><span class="odo-strip" style="--d:2">` columns (digits 2, 1, 2), each strip containing ten spans 0–9; and `<span class="absolute right-0 top-0 font-mono text-[11px] uppercase tracking-[0.08em] md:text-[13px]">[ Launches ]</span>`. Same scroll reveal as section 7; when in view it gets `in`, which rolls the columns (2e).
- Release list `<ul class="mt-10 border-t border-accent md:mt-12">`. Each row: `<li class="row-fill flex flex-col gap-3 border-b border-accent px-2 py-4 md:min-h-[96px] md:flex-row md:items-center md:justify-between md:gap-6 md:px-4 md:py-0">` with the title `<span class="text-[16px] font-[550] leading-[1.15] md:text-[28px]">` and the right group `<span class="flex items-center gap-3 md:shrink-0">` = tag `<span class="flex-1 font-mono text-[11px] uppercase tracking-[0.04em] md:flex-none">` + (rows 1–9 only) icon button `<a href="#launches" aria-label={t("Open")} class="brackets inline-flex size-[34px] items-center justify-center"><ArrowUpRight size={14} /></a>`. Rows:
  1. "Investor Hub : a branded home for every LP update" — "[Investor relations]"
  2. "Ledgerbot : AI bookkeeping that reads your inbox" — "[Portfolio ops]"
  3. "Vault : permissioned file rooms for your next raise" — "[Investor relations]"
  4. "Onramp : guided LP onboarding in minutes" — "[Investor relations]"
  5. "Reserve : one view of every capital account" — "[Treasury]"
  6. "Forecast : scenario planning for fund portfolios" — "[Portfolio ops]"
  7. "Ask Cap : a chat assistant for your cap table" — "[Equity]"
  8. "Reconcile : AI checks for cap table drift" — "[Equity]"
  9. "Grant Flow : issue options in a few clicks" — "[Equity]"
  10. "Tax document tracker for limited partners" — "[Fund services]" (no icon)
  11. "Back office for management companies : books, payroll & tax" — "[Fund services]" (no icon)
  12. "Faster SPV setup and LP transfers" — "[Fund services]" (no icon)
  13. "Deal review checklists for follow-on rounds" — "[Fund services]" (no icon)
  14. "And plenty more…" (title only)
- Animation: odometer as above; rows hover with `row-fill` (2c: accent wipes up from the bottom in 240ms cubic-bezier(.55,.045,.37,.96), text turns ink). No scroll reveal on rows.

10. Quote B (`<div class="px-4 py-[100px] md:px-12 md:py-[180px]">`, accent `#9b99ff`): identical structure, classes and behaviour to section 8, with two slides:
  1. "“Working here feels like running a small company inside a big one — real ownership, sharp colleagues and customers who keep us honest.”" — "Lena Voss, Engineering Lead"
  2. "“The best part of the year was watching a tool we sketched in March become something three thousand funds use every week.”" — "Darius Cole, Design Lead"

11. Summit (`<div id="summit" class="px-4 pt-[60px] md:px-12 md:pt-[120px]">`, accent `#f4fcc0`):
- Part rule with "Summit" and "Part [03]".
- Intro block `<div class="pt-[48px] md:w-1/2">`: `<h2 class="swipe ..."><span>Cairnfield Summit</span><span>Our annual gathering</span></h2>` (h2 classes from section 9), two paragraphs with the section 7 paragraph classes ("Our ninth annual Summit nearly doubled in size, bringing roughly 4,800 fund managers, LPs and founders together." / "For the first time we streamed every session live from our Brooklyn studio, with 25+ guest speakers — institutional allocators, emerging managers, AI founders and long-time partners.") and the button `<a href="#summit" class="brackets mt-8 inline-flex items-center gap-2 px-4 py-2 text-[13px] uppercase tracking-[0.08em] transition-colors duration-[240ms] hover:bg-accent hover:text-ink md:ml-[42px]">Watch the replay <ArrowUpRight size={14} /></a>`.
- Talk list `<ul class="mt-12 border-t border-accent md:mt-16">` with the row classes from section 9; the icon button uses `<Play size={14} />` and `aria-label={t("Play")}`. Rows: "Opening keynote" — "[June Alcott, CEO]"; "Where fund operations quietly lose money" — "[Northwind VC, Bramble Capital, Oakrest]"; "How LPs read a first-time fund deck" — "[Harbor LP, Fenway Trust, Alder & Co]"; "You closed a fund in a down market. Now what?" — "[Glasswing Fund, Tideline, Meridian Seed]".

12. Partners and Careers (inside `#summit`, after the talk list):
- Band: `<div class="dot-grid-soft -mx-4 mt-[100px] px-4 pt-[100px] md:-mx-12 md:mt-[140px] md:px-12 md:pt-[140px]">` holding both cards in `flex flex-col gap-4 md:gap-5`.
- Partners card: `reveal flex flex-col gap-10 overflow-hidden rounded-[20px] border-2 border-accent p-6 md:flex-row md:items-center md:justify-between md:px-[110px] md:py-[72px]` (scroll reveal from section 7).
  - Left `<div class="md:w-[48%]">`: `<h2 class="display text-[56px] font-[550] leading-none tracking-[-0.02em] md:text-[96px]">Partners<sup class="ml-2 align-top font-mono text-[11px] font-normal tracking-[0.08em]">[40+]</sup></h2>`, `<p class="mt-5 text-[15px] leading-[1.3] md:text-[18px]">Leading private-market service firms — fund administrators, auditors, law firms and banks — plug straight into Cairnfield, so your operations run through the providers you already trust.</p>`, and the bracket button from section 11 with "Become a partner" (`mt-6`, no `md:ml-[42px]`).
  - Right: `<div class="grid grid-cols-4 gap-5 self-center">` with twelve `<span class="block size-[44px] rounded-full border-2 border-accent md:size-[52px]"></span>`.
- Careers card: same container classes. Left `<div class="md:w-[48%]">`: `<h2 class="display ...">Careers<sup ...>[14]</sup></h2>` (same classes as Partners) and the bracket button "See open roles" (`mt-6`). Right: `<div class="relative mx-auto size-[260px] md:mx-0 md:size-[340px]">` with six concentric `absolute rounded-full border-2 border-accent` circles all centred on (42%, 50%): diameters 100%, 76%, 58%, 44%, 32%, 22% (each `left: calc(42% - d/2); top: calc(50% - d/2); width/height: d`), plus a filled dot `absolute size-[28px] rounded-full bg-accent` centred on (36%, 50%).
- Hover: bracket buttons fill with accent (text ink, 240ms). Circles: none.

13. Suite, sign-off and footer (`<div id="ahead" class="px-4 pt-[120px] pb-6 md:px-12 md:pt-[180px]">`, accent `#fb8569`):
- Part rule with "The Cairnfield suite" and "Part [04]"; `<h2 class="swipe mt-12 ..."><span>Explore more</span><span>of Cairnfield</span></h2>` (h2 classes from section 9).
- Cards `<div class="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">`; each `<a href="#ahead" class="group flex h-[240px] flex-col justify-between rounded-[20px] border-2 border-accent p-5 transition-colors duration-[240ms] hover:bg-accent hover:text-ink md:h-[340px] md:p-6">` with `<span class="brackets inline-flex size-[34px] items-center justify-center self-end"><ArrowUpRight size={14} /></span>` on top and a bottom block: `<span class="block text-[30px] font-[550] leading-[1.1] md:text-[45px]">` title + `<span class="mt-3 block text-[14px] leading-[1.3] transition-[opacity,max-height] duration-[250ms] md:max-h-0 md:overflow-hidden md:opacity-0 md:group-hover:max-h-40 md:group-hover:opacity-100">` description. Cards: "Fund Administration" / "Full back-office support for venture funds, rolling funds and syndicates — 60+ services in one place."; "Private Markets Toolkit" / "Standalone software for venture and private equity teams at any stage, with any administrator."; "Cap Table Software" / "Equity management built for fast-growing companies." (Below `md` the descriptions are always visible.)
- Sign-off rule: `<div class="mt-[100px] flex justify-end border-t border-accent pt-3 font-mono text-[11px] uppercase tracking-[0.08em] md:mt-[140px] md:text-[13px]">[ Cairnfield · 2025 in review ]</div>`, then `<p class="reveal display mt-[120px] whitespace-nowrap text-center text-[min(19.5vw,281px)] font-[550] leading-[0.95] tracking-[-0.03em] md:mt-[220px]">[Say hello]</p>` with the section 7 scroll reveal.
- Footer `<footer class="mt-10 border-t border-accent text-[13px] md:mt-14">`: row `<div class="flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">` = left `<div class="flex flex-wrap items-center gap-x-5 gap-y-2">` with `<span class="text-[16px] font-[550]">Cairnfield</span>`, links Terms, Privacy, Disclosures, Cookie settings (`hover:opacity-70 transition-opacity`) and "© 2026 Cairnfield Advisors LLC"; right `<div class="flex gap-2">` with three `brackets inline-flex size-[34px] items-center justify-center transition-colors duration-[240ms] hover:bg-accent hover:text-ink` links holding `Linkedin`, `Twitter`, `Instagram` (lucide, size 14, aria-labels "LinkedIn", "X", "Instagram"). Then `<p class="border-t border-accent py-4 text-[11px] leading-[1.5] opacity-80">Figures are as of December 31, 2025 and are illustrative. “Capital on platform” means the total amount deployed by fund managers using Cairnfield software and does not represent assets held by Cairnfield. Quotes reflect the personal views of employees and are not investment advice or an endorsement of any service.</p>`.

14. Responsive Notes:
- Below `md`: nav keeps logo, language switch and CTA (no menu button); the numbers grid, suite grid and partners/careers cards become one column; h1 stays `min(16.4vw,236px)` (64px at 390px, capped at 236px from 1440px up); h2 28px; number cards 346px tall; release and talk rows stack title over a tag + icon line; the odometer is 110px.
- `html, body { overflow-x: clip }` — nothing may scroll sideways at 390px.
- Respect `prefers-reduced-motion` with the block in 2f (counters jump straight to their final digits).

15. Illustrations (paste exactly; they inherit the accent through `currentColor`):
A0 — logo (`size-[18px]`):
```html
<svg viewBox="0 0 20 20" class="size-[18px]" fill="currentColor" aria-hidden="true"><rect x="6" y="2" width="8" height="4" rx="2"/><rect x="4" y="8" width="12" height="4" rx="2"/><rect x="2" y="14" width="16" height="4" rx="2"/></svg>
```
A1 — Horizons card illustration (direct child of the card):
```html
<svg viewBox="0 0 1340 800" class="block h-auto w-full text-accent" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
<defs><pattern id="dots-h" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.4" fill="currentColor" stroke="none"/></pattern></defs>
<path d="M430 560 A240 240 0 0 1 910 560 Z" fill="currentColor" stroke="none"/>
<line x1="0" y1="560" x2="1340" y2="560"/>
<path d="M670 560 L250 800 M670 560 L1090 800" opacity=".45"/>
<path d="M150 260 L143.1 256 L143.1 146 L150 150 Z" fill="#001d21"/>
<path d="M150 260 L170.8 248 L170.8 138 L150 150 Z" fill="#001d21"/>
<path d="M150 150 L170.8 138 L163.9 134 L143.1 146 Z" fill="#001d21"/>
<circle cx="120" cy="200" r="20" fill="currentColor" stroke="none"/>
<path d="M330 700 L104.8 570 L104.8 320 L330 450 Z" fill="#001d21"/>
<path d="M330 700 L364.6 680 L364.6 430 L330 450 Z" fill="#001d21"/>
<path d="M330 700 L364.6 680 L364.6 430 L330 450 Z" fill="url(#dots-h)"/>
<path d="M330 450 L364.6 430 L139.5 300 L104.8 320 Z" fill="#001d21"/>
<path d="M140 520 L290 607 M140 548 L290 635 M140 576 L240 634" stroke-width="10"/>
<path d="M470 600 L409.4 565 L409.4 495 L470 530 Z" fill="#001d21"/>
<path d="M470 600 L530.6 565 L530.6 495 L470 530 Z" fill="#001d21"/>
<path d="M470 530 L530.6 495 L470 460 L409.4 495 Z" fill="#001d21"/>
<path d="M640 800 L588 770 L588 540 L640 570 Z" fill="currentColor"/>
<path d="M640 800 L692 770 L692 540 L640 570 Z" fill="#001d21"/>
<path d="M640 800 L692 770 L692 540 L640 570 Z" fill="url(#dots-h)"/>
<path d="M640 570 L692 540 L640 510 L588 540 Z" fill="#001d21"/>
<path d="M760 640 L737.5 627 L737.5 357 L760 370 Z" fill="#001d21"/>
<path d="M760 640 L737.5 627 L737.5 357 L760 370 Z" fill="url(#dots-h)"/>
<path d="M760 640 L1019.8 490 L1019.8 220 L760 370 Z" fill="#001d21"/>
<path d="M760 370 L1019.8 220 L997.3 207 L737.5 357 Z" fill="#001d21"/>
<path d="M800 520 L800 600 M830 503 L830 583" stroke-width="2"/>
<rect x="880" y="430" width="70" height="40" transform="skewY(-30) translate(0 510)" />
<path d="M1080 520 L1060.9 509 L1060.9 269 L1080 280 Z" fill="#001d21"/>
<path d="M1080 520 L1270.5 410 L1270.5 170 L1080 280 Z" fill="#001d21"/>
<path d="M1080 520 L1270.5 410 L1270.5 170 L1080 280 Z" fill="url(#dots-h)"/>
<path d="M1080 280 L1270.5 170 L1251.5 159 L1060.9 269 Z" fill="#001d21"/>
<path d="M1180 780 L1102.1 735 L1102.1 645 L1180 690 Z" fill="#001d21"/>
<path d="M1180 780 L1257.9 735 L1257.9 645 L1180 690 Z" fill="#001d21"/>
<path d="M1180 690 L1257.9 645 L1180 600 L1102.1 645 Z" fill="currentColor"/>
<path d="M90 800 L72.7 790 L72.7 730 L90 740 Z" fill="#001d21"/>
<path d="M90 800 L193.9 740 L193.9 680 L90 740 Z" fill="#001d21"/>
<path d="M90 740 L193.9 680 L176.6 670 L72.7 730 Z" fill="#001d21"/>
</svg>
```
A2 — arch for number card 2:
```html
<svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMax meet" class="absolute inset-x-0 bottom-0 h-full w-full text-accent" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
<defs><pattern id="dots-a" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.1" fill="currentColor" stroke="none"/></pattern></defs>
<path d="M24 300 A276 276 0 0 1 576 300 L536 300 A236 236 0 0 0 64 300 Z" fill="url(#dots-a)" stroke="none"/>
<path d="M24 300 A276 276 0 0 1 576 300"/>
<path d="M64 300 A236 236 0 0 1 536 300 Z" fill="currentColor" stroke="none"/>
</svg>
```
A3 — columns for number card 3:
```html
<svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMax meet" class="absolute inset-x-0 bottom-0 h-full w-full text-accent" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
<defs><pattern id="dots-c" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="currentColor" stroke="none"/></pattern></defs>
<path d="M300 262 L246.3 231 L246.3 61 L300 92 Z" fill="#001d21"/>
<path d="M300 262 L246.3 231 L246.3 61 L300 92 Z" fill="url(#dots-c)"/>
<path d="M300 262 L353.7 231 L353.7 61 L300 92 Z" fill="#001d21"/>
<path d="M300 262 L353.7 231 L353.7 61 L300 92 Z" fill="url(#dots-c)"/>
<path d="M300 92 L353.7 61 L300 30 L246.3 61 Z" fill="currentColor"/>
<path d="M215 300 L161.3 269 L161.3 159 L215 190 Z" fill="#001d21"/>
<path d="M215 300 L161.3 269 L161.3 159 L215 190 Z" fill="url(#dots-c)"/>
<path d="M215 300 L268.7 269 L268.7 159 L215 190 Z" fill="#001d21"/>
<path d="M215 300 L268.7 269 L268.7 159 L215 190 Z" fill="url(#dots-c)"/>
<path d="M215 190 L268.7 159 L215 128 L161.3 159 Z" fill="currentColor"/>
<path d="M385 300 L331.3 269 L331.3 134 L385 165 Z" fill="#001d21"/>
<path d="M385 300 L331.3 269 L331.3 134 L385 165 Z" fill="url(#dots-c)"/>
<path d="M385 300 L438.7 269 L438.7 134 L385 165 Z" fill="#001d21"/>
<path d="M385 300 L438.7 269 L438.7 134 L385 165 Z" fill="url(#dots-c)"/>
<path d="M385 165 L438.7 134 L385 103 L331.3 134 Z" fill="currentColor"/>
</svg>
```

16. Design Constraints (do not deviate):
- Use only ink `#001d21` plus the one accent of the current part; never show two accents inside one part, and do not add greys, whites or extra accents.
- Do not add box-shadows, glows, blurs or gradients anywhere; the only patterned fill is the dot grid from 2a and the dot patterns inside the SVGs.
- Every card is a 2px accent outline with a 20px radius and no fill; buttons are bracket outlines, never filled pills. The only filled boxes are the nav CTA, the `$` tile and hover states.
- Headings use weight 550 only, body 400; labels are uppercase with `tracking-[0.08em]`.
- No photos, videos or stock imagery; illustrations are the SVGs in section 15 only.
- Motion only where specified: heading swipes, the opacity/y60 reveals, the counters, the odometer, the quote tabs and hover fills. No parallax, no marquee, no smooth-scroll library.
- Do not add sections, badges, icons or copy that are not listed above.
