# Sky Tear: CRM landing page with a cursor-torn paper sky

Build a SaaS landing page for a fictional sales CRM called **Halden** as one HTML file with plain CSS and vanilla JavaScript plus one small hand-written WebGL shader (no libraries, no build step). The signature effect: the hero's cloudy sky behaves like a sheet of printed paper. On load it tears open in the middle to reveal an old-master oil painting behind it (an eye looking out, with a painted hand draped over the torn edge), and wherever the visitor moves the cursor the paper rips open in ragged holes that slowly heal. A second band lower down uses the same tear to rip the daytime sky away to a starry night. The page has an EN / 中文 switch in the nav (English by default). Recreate every value, string and asset below exactly.

## 0. Scene and scale

- Reference viewports 1440×900 and 390×844. Breakpoints 860 px and 480 px.
- Page order: hero (with nav and hint) → intro → logo strip → features → night band → footer row.
- The page always fills the browser window: no maximum width, no grey margins, and the hero is exactly one screen tall, edge to edge, on every screen size. At 1440×900 the tear opens at the centre about 360 px wide and 420 px tall, and the hand's fingertips hang roughly 120 px below its bottom edge.
- Shader units: origin at the canvas centre, y up, the canvas height spans 1 unit (`p = (gl_FragCoord.xy − 0.5·res) / res.y`). Every radius below is in these units.

## 1. Fonts and tokens

- Load exactly: `https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Newsreader:opsz,wght@6..72,300..500&family=Noto+Sans+SC:wght@400;500&family=Noto+Serif+SC:wght@400&display=swap`
- Sans: **Inter Tight** (400, 500, 600); fallbacks "Helvetica Neue", Arial, "Noto Sans SC", sans-serif.
- Serif: **Newsreader** variable (optical size 6–72, weight 300–500), used at weight 340 with `font-optical-sizing: auto`; fallbacks "Iowan Old Style", Georgia, "Noto Serif SC", serif.
- Blue `#2b8bf2` (hover `#1f78dc`); ink `#14161c`; muted `#7b7f8a`; hairline `#e6e7ea`; paper white.
- Easing for all UI motion: `cubic-bezier(.2, .8, .2, 1)`. Body text 16 px / 1.5, letter-spacing −0.01em. No rounded corners on buttons, tabs or images (only the chart card, its bars, the tag pill and avatars are rounded).
- The whole page is a full-width white sheet (`padding: 0 6px 6px`, no maximum width, body background white). The hero breaks out of the side padding (`margin: 0 −6px`) so it fills the window edge to edge; the sections below keep the 6 px side inset. `html, body { overflow-x: clip }`.

## 2. Assets (all seven must be used, exactly these URLs)

| Slot | URL |
|---|---|
| Sky, 16:9 photo of blue sky packed with white cumulus clouds (full texture) | `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_093712_934889a1-5507-486a-85e0-31c87bb725b2.png&w=2400&q=88` |
| Sky placeholder, CSS background of the hero and the night band while WebGL loads | `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_093712_934889a1-5507-486a-85e0-31c87bb725b2.png&w=640&q=70` |
| Painting, 16:9 baroque oil close-up of a weathered old man's face with one hazel eye | `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_093759_e422d95f-ccf0-42a4-ad64-da55c989689a.png&w=2400&q=88` |
| Hand, square transparent cut-out of an aged painted hand, wrist entering top-right, four fingers hanging down | `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_094238_0cb8b41c-6868-49d6-b48c-0012d95b2932.png&w=900&q=90` |
| Statues collage, 5:4, sandstone classical statues against the same cloudy sky | `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_094339_21b17037-cb1b-43e1-9e92-030a5e55fb67.png&w=1400&q=88` |
| Starry night sky, 16:9 | `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_094037_b5fcf34f-3245-4e3e-9e1d-9d2a2d441bf9.png&w=2400&q=88` |
| Avatar sheet, 2×2 grid of four headshots | `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_094139_ba6408ec-3977-49ad-bba9-e0e20f5f557a.png&w=200&q=85` |

All textures load with `crossOrigin = "anonymous"` (the host sends `access-control-allow-origin: *`). Preload the sky placeholder with `<link rel="preload" as="image">`.

## 3. Hero

- Height: exactly one screen, `height: 100vh; height: 100svh; min-height: 440px`, full window width (`margin: 0 −6px`), `overflow: hidden`, background the sky placeholder (`center / cover`), `touch-action: pan-y`. A full-size `<canvas>` fills it (`cursor: crosshair`); UI sits on top (z-index 3).
- **Nav** (`top: 16px; left: 14px; right: 14px`, flex, space-between): left, a white box `width: min(344px, 56vw); height: 52px; flex: none` with 16 px left padding containing a 22 px logo glyph (this exact SVG: `<svg width="22" height="22" viewBox="0 0 22 22"><path d="M3 19A16 16 0 0 1 19 3" fill="none" stroke="#14161c" stroke-width="2.4"/><circle cx="17.5" cy="17.5" r="2.6" fill="#2b8bf2"/></svg>`), a 10 px gap and the word **"Halden"** (22 px, weight 500, −0.03em); flush right inside it (3 px inset) a 46 px blue square menu button (`aria-label="Menu"`) with two 1.5 px white lines 6 px apart that spread to 11 px apart on hover and while open (0.45 s). The button toggles a white dropdown directly under the box, as wide as the box, with three 15 px / 500 rows separated by hairlines: "Features" (→ `#features`), "Sign In", "Contact Sales" (→ `#contact`); hover turns a row blue.
- Nav right (gap 22 px): the language switch (see Language), a white **"Sign In"** text link (16 px / 500, text-shadow `0 1px 8px rgba(20,22,28,.35)`, hover opacity .75) and a blue **"Contact Sales"** button (52 px tall, 32 px side padding, 16 px weight 500, hover `#1f78dc`).
- Bottom centre, 18 px from the bottom: a tiny uppercase hint "Move to tear the sky" (11 px, letter-spacing .14em, white, text-shadow `0 1px 10px rgba(20,22,28,.45)`) that fades out over 0.8 s on the first pointer move over the hero (hidden from the start with reduced motion).

### 3.1 The torn-paper shader

One full-screen triangle and one fragment shader (WebGL 1, `precision highp float`) composite three textures: the sky (the "paper"), the painting underneath, and the hand on top. Textures: `UNPACK_FLIP_Y_WEBGL = true`, `LINEAR` filtering, `CLAMP_TO_EDGE`, no mipmaps.

Noise helpers: `hash(p)` = fract of `p·(123.34, 456.21)` folded with `dot(p, p + 45.32)`; `noise(p)` = smoothstep-interpolated value noise remapped to −1..1; `fbm(p) = 0.5·noise(p) + 0.25·noise(2.03p + 7.1) + 0.125·noise(4.01p + 3.3)`; smooth union `smax(a, b, k) = max(a, b) + h²·k/4` with `h = max(k − |a − b|, 0) / k`.

- **Hole field** `f` (positive where the paper is torn away) is the smooth union (`smax`, blend 0.045) of:
  - the *base hole*: `f = open·(0.235 + 0.08·fbm(2.2p + 1.7)) − length(q) − (1 − clamp(open, 0, 1))·0.12`, where `q = p − (0, −0.03)` with `q.x /= 0.86` (squeezed 14 % horizontally, so a little taller than wide). The last term keeps the closed hole from flickering open before the animation starts;
  - up to 18 *cursor tears*: circles `r − length(p − c)` around recent pointer positions. Each new tear gets a radius of 0.085 + random·0.03 and a life of 2.8 s; its current radius is `r · smoothstep(0, 0.07, age) · (1 − smoothstep(0.07, 1, age))` with age = elapsed / life (grows in over the first 7 % of its life, shrinks away with a smoothstep). A new tear is added each time the pointer has travelled 0.055 units since the last one; beyond 18 the oldest is dropped;
  - the live cursor: a circle at the pointer whose radius eases toward 0.075 while the pointer is over the hero and toward 0 after it leaves (`1 − exp(−dt·10)` per frame);
  - a click or tap (not on a link or button) drops a 0.17 tear that lasts 4.2 s.
  - Then three octaves of edge noise are added to the whole field: `f += 0.05·noise(13p) + 0.022·noise(42p) + 0.006·noise(120p)`, so every edge is ragged like ripped paper.
- **Paper edge** (anti-aliased over `1.5 / res.y`): just outside the hole runs a white torn-paper core of width `w = mix(0.007, 0.023, noise(9p + 4)·0.5 + 0.5)`. Its colour is `(0.984, 0.980, 0.965)·(1 + 0.025·fibre)` with `fibre = 0.5·noise(p·(260, 90)) + 0.5·noise(600p)`, multiplied by `mix(0.86, 1, smoothstep(0, 0.6w, −f))` so it darkens right at the hole. Beyond the core (`d = −f − w > 0`) the printed sky is multiplied by `1 − 0.13·(1 − smoothstep(0, 0.05, d))` (the lifted lip) and gets `+0.07·(1 − smoothstep(0, 0.008, d))` (a thin highlight just before the core).
- **Inside the hole**: the painting times `mix(0.42, 1, smoothstep(0, 0.075, f))`, so the paper visibly casts a shadow into the opening.
- **Sky**: cover-fitted (`cover(p, imageAspect, zoom)` maps p to 0..1 UV and crops the longer side), zoom 1.06, `uv.x += 0.012·sin(t·2π/120)`, warped by `0.006·(noise(1.5p + (0.03t, 0)), noise(1.5p + (5.2, 0.03t)))`, and shifted `+0.006·pointer`. The painting is cover-fitted at zoom 1.10 and shifted `−0.016·pointer`. `pointer` is the cursor position over the canvas in −1..1 (y up), eased with `1 − exp(−dt·3)` and back to 0 on leave.
- **Hand**: drawn last, a square 0.5 units wide centred at `(0.045, −0.03 − 0.165 + 0.05·(1 − handT))` (0.045 right of and 0.165 below the hole centre, dropping 0.05 units into place). Its alpha is multiplied by `smoothstep(0.2, 0.7, distance(uv, top-right corner))` so the wrist melts into the painting, and by `handT`. Inside the hole the hand colour is ×0.62; outside it is fully lit. Its shadow: the hand alpha sampled at an offset of (0.014, −0.022), averaged over four taps ±0.016 in UV, with the same wrist fade, darkens only the paper by up to 42 %.
- Film grain over everything: `col += (hash(fragCoord + fract(7t)·91) − 0.5)·0.018`.
- **Opening**: once all textures are loaded, wait 0.35 s, then over 1.5 s (k = 0..1, `e = 1 − (1 − k)⁴`) set `open = e + 0.08·sin(πk)·k²` (quartic ease-out with a slight overshoot), and `handT = smoothstep(0.5, 1, e)`, so the hand appears as the hole passes half open.
- Render at `min(devicePixelRatio, 1.5)` (ResizeObserver), only while the canvas is on screen (IntersectionObserver) and the tab is visible. Frame `dt` is capped at 0.1 s. With reduced motion the hole is simply open, the hand in place, there are no tears and the canvas renders only when its size changes. Without WebGL, or if a texture fails, the canvas is hidden and the hero shows the full sky photo.

## 4. Intro and logo strip

- Intro padding `clamp(56px, 7vw, 104px) 20px clamp(48px, 5.6vw, 84px)`, centred. A row with hairlines fading out to both sides (220 px gradients from transparent to `#e6e7ea`): four 22 px circular avatars overlapping by 6 px (the four quadrants of the avatar sheet via `background-size: 200% 200%`, white 2 px ring, popping in from scale 0 over 0.5 s, 80 ms apart, when the intro enters view), a 1 × 16 px hairline divider, and **"Used by 1,000+ sales teams"** (17 px, grey), 14 px gaps.
- Headline, serif, `clamp(40px, 4.7vw, 68px)`, line-height 0.92, letter-spacing −0.045em, 26 px below the row, two lines: **"All-in-One CRM"** / **"for Sales Teams"**. Each line is a mask (`overflow: hidden; padding: .12em 0 .2em; margin: -.12em 0 -.13em`, the second line `margin-top: -.25em`) whose inner span slides up from `translateY(140%)` over 1 s, the second 90 ms later. The line-height is tighter than the letters, so the mask needs that room above and below or it shaves the tops of the capitals; the negative margins keep the lines where they are.
- Logo strip: full-bleed row (`margin: 0 −6px`) between two hairlines, `overflow: hidden`; cells 224.5 × 67 px separated by right hairlines; the track holds three copies of the set and scrolls left endlessly (`translateX(−33.333%)` over 26 s, linear). Seven invented wordmarks in `#a3a6ae`, glyph and word 8 px apart: "Orbita" (ring-and-dot glyph, 21 px / 400), "Quillhub" (filled disc with a white compass needle, 19 px / 600, −0.04em), "Bascule" (circle with a rising line, 19 px / 500), "tessera" (serif 24 px, lowercase), "MONOROW" (16 px / 600 caps, .06em), "INTERLOCK" (11.5 px / 500 caps, .32em, with a barcode square), "clove" (chain-link glyph, 21 px / 500, −0.05em). Hovering a cell turns it ink on `#f6f6f7` (0.3 s).

## 5. Features

`id="features"`. Grid `1fr 43.5%`, gap `clamp(28px, 4vw, 64px)`, padding `clamp(70px, 10.4vw, 150px) clamp(14px, 2.6vw, 38px) clamp(56px, 6.5vw, 96px)`.

- **Tab bar**: a solid blue bar `width: 100%; max-width: 580px; height: 52px; padding: 6px` with four equal tabs ("Outreach", "Automation", "Analytics", "Integrations", white 14 px / 500). A white slab sits under the active tab and slides with `translateX(i·100%)` over 0.55 s; the active label turns ink. A 2 px white progress line sits 2 px from the bottom of the bar under the active tab and fills (`scaleX` 0 → 1) over 4.2 s, then the next tab activates automatically; hovering the bar pauses it, and clicking any tab stops the auto-advance for good.
- **Heading** (serif, `clamp(34px, 3.75vw, 54px)`, line-height 1.02, −0.04em, max 8.7em, `clamp(34px, 4vw, 56px)` below the tabs) and **paragraph** (17.5 px grey, max 27.5em, 20 px below). On tab change both take `opacity 0; translateY(14px); filter: blur(6px)` over 0.35 s, swap text, and return.
- **Four feature items** in a 2 × 2 grid (gap 30 px 28 px) pinned to the bottom of the column (`margin-top: auto`, at least 44 px above): a 20 px blue line icon (sparkle burst, two people, bar chart, smiley; 1.6 stroke), a 16.5 px / 500 label 12 px below and a short grey line (14.5 px). Label and grey line both change with the tab.
- Content per tab (heading · paragraph · four labels, each with its grey line · chart tag · bar heights Mon–Sun in % · highlighted day · dashed-line height):
  1. "Enhanced your team productivity" · "Halden is an advanced analytics tools provide insights into team performance, engagement, and satisfaction." · Insights ("Trends worth acting on"), Engagement ("Who replies, who goes quiet"), Performance ("Results for every rep"), Satisfaction ("How customers feel") · "Interactions" · 14, 56, 74, 100, 74, 56, 56 · Wed · 60 %
  2. "Automate the busywork away" · "Sequences, reminders and hand-offs run on their own, so reps spend the day talking to customers." · Sequences ("Follow-ups sent on time"), Reminders ("A nudge before it's late"), Routing ("Each lead to the right rep"), Hand-offs ("Notes move with the deal") · "Tasks saved" · 40, 48, 62, 70, 96, 30, 22 · Fri · 38 %
  3. "See the whole pipeline clearly" · "Live dashboards show where every deal stands and which ones need attention before the week is out." · Forecasts ("What is likely to close"), Dashboards ("Every deal on one screen"), Win rates ("Where deals are won or lost"), Cohorts ("Customers grouped by type") · "Pipeline" · 30, 44, 58, 88, 72, 90, 64 · Thu · 50 %
  4. "Plug into the tools you use" · "Calendar, inbox, calls and billing connect in a click and stay in sync without a single spreadsheet." · Calendar ("Meetings land on the deal"), Inbox ("Emails filed by contact"), Telephony ("Calls logged as you talk"), Billing ("Invoices beside each deal") · "Syncs" · 52, 92, 66, 60, 78, 36, 44 · Tue · 30 %
- **Image card**: the statues collage, `min-height: clamp(340px, 37.5vw, 540px)`, `overflow: hidden`, drawn on an inner layer with `inset: −12px` so it can shift up to 10 px against the pointer (0.9 s transition). Over its top-right corner (inset `clamp(14px, 2vw, 28px)`) floats a **glass chart card** (54 % wide, max 340 px, `perspective: 900px`): a frosted frame (7 px padding, `rgba(255,255,255,.34)`, `backdrop-filter: blur(14px)`, 10 px radius, `0 18px 40px rgba(20,22,28,.16)`) around a white panel (6 px radius, padding 18 px 14 px 10 px) with seven bars (`clamp(120px, 11vw, 160px)` tall area, 8 px gaps, 6 px radius, `#eceef1`; the highlighted day blue with a 6 px white dot 7 px from its top and a 10 × 1.5 px white dash 18 px from its top), a 1.5 px dashed white guide line across the bars with a blue pill tag (10.5 px / 500 white, 3 px 8 px padding) at its left end, and weekday labels beneath (10.5 px grey). Bars animate to new heights over 0.9 s with a 45 ms stagger; the guide line moves with them. With the pointer over the features section the card moves up to 14 px with the pointer and tilts up to 5° (`rotateY(nx·5deg) rotateX(−ny·5deg)`); on leave everything returns.
- Every element marked for reveal (tab bar, heading, paragraph, the four items, the image card) fades and rises 26 px into place over 0.9 s when scrolled into view (IntersectionObserver, bottom margin −60 px), staggered 70 ms apart.

## 6. Night band

- `id="contact"`. A band `clamp(300px, 31vw, 460px)` tall inside the sheet padding, `overflow: hidden`, background the sky placeholder, `touch-action: pan-y`, running the same shader in mode 1: sky on top, the starry sky underneath, no base hole, no hand. Instead the paper is torn away along a ragged slanted vertical line: `f = p.x − (split + 0.07·p.y + 0.17·fbm((2.4·p.y, 3.1)))`, so the left is daytime clouds and the right is stars, with the same white torn edge and lip. `split` settles at `0.1·aspect` (60 % across) and sweeps in from `0.5·aspect + 0.4` (off the right edge) over 1.6 s with the quartic ease-out, 0.35 s after its textures load. Cursor tears work here too and last 3.6 s.
- Over it in white (padding `clamp(22px, 3.2vw, 46px)`, pointer-events only on the button): serif headline **"Turn Data Into"** / **"Decisions"** (`clamp(36px, 4.4vw, 64px)`, line-height 0.98, −0.045em, text-shadow `0 2px 24px rgba(20,22,28,.25)`) top-left with the same line reveal; bottom-left the sentence "Every call, email and deal in one place, so the next move is always obvious." (16 px, max 25em); bottom-right a white **"Contact Sales"** button (52 px tall, 32 px padding, ink 16 px / 500) that turns blue with white text on hover.
- Footer row (padding 22 px 8px 16px): "© 2026 Halden Labs" left, "Privacy · Terms · Status" right (each word a link, hover ink), 13.5 px grey.

## 7. Language (EN / 中文)

- In the nav, before "Sign In": `<div role="group" aria-label="Language">` with two buttons `data-lang="en"` "EN" and `data-lang="zh"` "中文", separated by a 1 × 11 px `rgba(255,255,255,.6)` bar; white 12.5 px / 500 with the nav text-shadow; inactive buttons at opacity .65, the active one (`aria-pressed="true"`) and hover at 1.
- Default English. The choice is saved in `localStorage.lang` (wrapped in try/catch) and sets `<html lang>` to `en` or `zh-CN`. Every visible string, `aria-label` and the document title go through `tr(s) = lang === "zh" ? ZH[s] ?? s : s`; tab content is re-rendered in the current language. Brand names (Halden, Halden Labs, the seven wordmarks), "CRM" and numbers stay as they are.
- Chinese headings use Noto Serif SC 400 through the serif stack with letter-spacing 0 and line-height 1.2; the feature heading gets `max-width: 10em; text-wrap: balance` and the paragraph `text-wrap: pretty`; the hint uses letter-spacing .3em.
- The dictionary must be exactly this:

```json
{
  "Halden · All-in-One CRM for Sales Teams": "Halden · 为销售团队打造的一站式 CRM",
  "A paper sky torn open onto an oil painting of an eye": "被撕开的纸质天空，露出一幅眼睛的油画",
  "Menu": "菜单",
  "Features": "功能",
  "Sign In": "登录",
  "Contact Sales": "联系销售",
  "Language": "语言",
  "Move to tear the sky": "移动鼠标，撕开天空",
  "Used by 1,000+ sales teams": "1,000+ 销售团队都在用",
  "All-in-One CRM": "一站式 CRM",
  "for Sales Teams": "为销售团队而生",
  "Customers": "客户",
  "Outreach": "触达",
  "Automation": "自动化",
  "Analytics": "分析",
  "Integrations": "集成",
  "Classical sandstone statues under a cloudy sky": "云天下的砂岩古典雕像",
  "Mon": "周一",
  "Tue": "周二",
  "Wed": "周三",
  "Thu": "周四",
  "Fri": "周五",
  "Sat": "周六",
  "Sun": "周日",
  "Daytime sky torn away to a starry night": "白天的天空被撕开，露出星空",
  "Turn Data Into": "把数据",
  "Decisions": "变成决策",
  "Every call, email and deal in one place, so the next move is always obvious.": "每一通电话、每一封邮件、每一笔交易都在同一个地方，下一步该做什么一目了然。",
  "Privacy": "隐私",
  "Terms": "条款",
  "Status": "运行状态",
  "Enhanced your team productivity": "提升团队的工作效率",
  "Halden is an advanced analytics tools provide insights into team performance, engagement, and satisfaction.": "Halden 的高级分析工具，让你看清团队的业绩、投入度和满意度。",
  "Trends worth acting on": "值得跟进的趋势",
  "Who replies, who goes quiet": "谁在回应，谁没了消息",
  "Results for every rep": "每位销售的成绩",
  "How customers feel": "客户的真实感受",
  "Follow-ups sent on time": "跟进消息按时发出",
  "A nudge before it's late": "到期之前先提醒",
  "Each lead to the right rep": "线索分给合适的销售",
  "Notes move with the deal": "备注跟着交易走",
  "What is likely to close": "哪些交易有望成交",
  "Every deal on one screen": "一屏看完所有交易",
  "Where deals are won or lost": "在哪一步赢单或丢单",
  "Customers grouped by type": "按类型给客户分组",
  "Meetings land on the deal": "会议自动记到交易里",
  "Emails filed by contact": "邮件按联系人归档",
  "Calls logged as you talk": "通话自动留下记录",
  "Invoices beside each deal": "账单就在交易旁边",
  "Insights": "洞察",
  "Engagement": "投入度",
  "Performance": "业绩",
  "Satisfaction": "满意度",
  "Interactions": "互动次数",
  "Automate the busywork away": "把琐碎的事交给自动化",
  "Sequences, reminders and hand-offs run on their own, so reps spend the day talking to customers.": "跟进序列、提醒和交接都会自动运行，销售可以把一整天都用在和客户沟通上。",
  "Sequences": "跟进序列",
  "Reminders": "提醒",
  "Routing": "分配",
  "Hand-offs": "交接",
  "Tasks saved": "节省的任务",
  "See the whole pipeline clearly": "把整条销售管道看清楚",
  "Live dashboards show where every deal stands and which ones need attention before the week is out.": "实时看板告诉你每笔交易走到了哪一步，哪些需要在本周结束前跟进。",
  "Forecasts": "预测",
  "Dashboards": "看板",
  "Win rates": "赢单率",
  "Cohorts": "客户分组",
  "Pipeline": "销售管道",
  "Plug into the tools you use": "接入你已经在用的工具",
  "Calendar, inbox, calls and billing connect in a click and stay in sync without a single spreadsheet.": "日历、邮箱、电话和账单一键连接，自动保持同步，再也不用表格。",
  "Calendar": "日历",
  "Inbox": "邮箱",
  "Telephony": "电话",
  "Billing": "账单",
  "Syncs": "同步次数"
}
```

## 8. Responsive

- Below 860 px: hide "Sign In" in the nav (it stays in the menu), shrink the nav box and the Contact Sales button to 46 px tall (button 20 px padding, 15 px), the menu button to 40 px, stack the features with the image first, narrow logo cells to 170 px, nav-right gap 14 px.
- Below 480 px: nav insets 10 px; the nav-right column stacks Contact Sales (16 px padding, 14 px) above the language switch, right-aligned, 10 px apart; single-column feature list; wider chart card (66 %); the night band's sentence and button stack; the proof-row hairlines hide; "Halden" 20 px.
- The shader always works in aspect-corrected units, so the hole, hand and tears keep their proportions at any size. Touch: horizontal drags tear the paper the same way; vertical drags still scroll the page (`touch-action: pan-y`), and a tap drops a big tear.

## 9. Reduced motion / fallback

- With `prefers-reduced-motion: reduce`: the hero hole is open with the hand in place and the night split at 60 % from the first frame; no cursor tears, drift, grain animation or parallax; the logo strip stops; masks, reveals and avatars show at their final state; tabs don't auto-advance and swap without the blur transition.
- Without WebGL or if a texture fails to load: hide the canvas and show the full sky photo as the CSS background.

## 10. Design constraints

- Use only these colours: `#2b8bf2`, `#1f78dc`, `#14161c`, `#7b7f8a`, `#e6e7ea`, `#a3a6ae`, `#eceef1`, `#f6f6f7`, and white, plus whatever comes from the seven images.
- No rounded corners on buttons, tabs, the nav box or images.
- No libraries: one HTML file, plain CSS, vanilla JS and one hand-written shader.
- No gradients other than the fading hairlines of the proof row.
- Do not add sections, copy or images that are not listed above.

## 11. Acceptance check (1440×900 and 390×844)

- About 2 s after load, the hero sky has torn open in the middle onto the painted eye, with a white ragged paper edge, a darker lip around it and the painted hand's fingertips hanging over the bottom edge onto the sky.
- Moving the cursor across the hero rips a trail of ragged holes that merge with the main tear and heal within about 3 s; a click rips a big one.
- Scrolling to the night band shows clouds on the left and stars on the right of a ragged slanted tear at about 60 % across, which swept in from the right.
- The tabs advance every 4.2 s with the slab sliding, the text blurring through, and the chart bars regrowing; clicking a tab stops the cycle.
- On any window size the hero fills the whole first screen edge to edge and the page has no grey margins at either side.
- At 390 px the nav shows the Halden box, Contact Sales and the language switch with nothing overlapping, and nothing scrolls horizontally.
- Switching to 中文 translates every string except the brand names.
