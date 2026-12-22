# Prompt: Fernhall "Rooms that grow on you" garden-room studio site

Build a one-screen **site for a fictional studio that builds glasshouses, Fernhall**. The first view is a centred two-line 89px headline on white, and under it a full-width ribbon of six greenhouse photos that drifts to the left. Two white arcs lie over the ribbon, so its top edge sags and its bottom edge rises toward the middle, like the inside of a cylinder. The ribbon can be dragged and thrown; a caption under it names the house in the middle of the window. A two-bar button opens a drawer. Use React 19 with Tailwind CSS v4 (its reset is enough, the stylesheet below holds every rule), motion/react 12 or later for the entrances and lucide-react for icons. Images are listed with exact URLs below. Font: Geist from Google Fonts, weights 400–600, with Noto Sans SC for Chinese. With an EN / 中文 switch (English by default).

## Scene and scale
- Background #FFFFFF. The page is exactly one screen: `height: 100svh`, minimum 640px, three stacked blocks in a flex column. The ribbon takes all the height that the copy leaves (about 420px at 1440×900).
- Reference viewport 1440×900. The ribbon runs edge to edge; copy blocks are centred, at most 780px wide.
- Arc depth `--arc: clamp(34px, 7.2svh, 84px)`, 65px at 900 tall.

## Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;700&display=swap`

Paste this stylesheet as it is. It covers the bar, the copy, the ribbon and arcs, the caption, the drawer, the entrances, Chinese type, phones and reduced motion.
```css
:root { --ink: #171717; --soft: #5c5c58; --stone: #f0eeea; --ease: cubic-bezier(.16,1,.3,1); --arc: clamp(34px, 7.2svh, 84px); }
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: #fff; overflow-x: clip; }
body { color: var(--ink); font-family: "Geist", "Noto Sans SC", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
button { font: 400 14px/1 "Geist", "Noto Sans SC", system-ui, sans-serif; color: inherit; background: none; border: 0; cursor: pointer; }
img, svg { display: block; }
:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }

/* one screen: copy, ribbon, copy. The ribbon takes whatever height is left */
.page { display: flex; flex-direction: column; height: 100vh; height: 100svh; min-height: 640px; overflow: hidden; background: #fff; }

.nav { position: fixed; z-index: 50; inset: 0 0 auto; display: flex; align-items: center; justify-content: space-between; padding: 20px 40px; }
.mark { display: flex; align-items: center; gap: 11px; font-size: 19px; font-weight: 600; letter-spacing: -.02em; }
.mark svg { width: 25px; height: 31px; }
.burger { position: absolute; left: 50%; top: 50%; display: grid; gap: 6px; padding: 14px 12px; transform: translate(-50%, -50%); }
.burger i { display: block; width: 26px; height: 2px; border-radius: 99px; background: var(--ink); transition: transform .3s var(--ease); }
.burger:hover i:first-child { transform: translateX(-4px); }
.burger:hover i:last-child { transform: translateX(4px); }
.side { display: flex; align-items: center; gap: 18px; }
.lang { display: flex; font-size: 14px; }
.lang button { min-height: 36px; padding: 0 7px; color: var(--soft); }
.lang button[aria-pressed="true"] { color: var(--ink); font-weight: 500; text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 6px; }
.pill { display: inline-flex; align-items: center; height: 38px; padding: 0 20px; border-radius: 9999px; background: var(--ink); color: #fff; font-size: 14px; font-weight: 500; white-space: nowrap; transition: background-color .2s; }
.pill:hover { background: #3a4a35; }

.hero { position: relative; z-index: 3; flex: none; padding: clamp(80px, 10.6svh, 140px) 24px 0; text-align: center; }
h1 { max-width: 780px; margin: 0 auto; font-size: clamp(60px, min(6.3vw, 9.9svh), 150px); font-weight: 600; line-height: 1; letter-spacing: -.045em; white-space: nowrap; }
h1 .ln { display: block; overflow: hidden; padding-bottom: .14em; margin-bottom: -.14em; }
h1 .ln > span { display: block; animation: line 1.1s var(--ease) both; }
h1 .ln:nth-child(2) > span { animation-delay: .09s; }
.sub { max-width: 32em; margin: clamp(14px, 2.2svh, 30px) auto 0; font-size: clamp(16px, 2.22svh, 26px); line-height: 1.5; animation: rise .9s var(--ease) .35s both; text-wrap: balance; }

/* the ribbon: a drifting track with two white arcs lying over its edges */
.ribbon { position: relative; flex: 1 1 0; min-height: 300px; margin: calc(var(--arc) * -.42) 0 calc(var(--arc) * -.5); overflow: hidden; }
.arc { position: absolute; z-index: 2; left: -1px; right: -1px; height: var(--arc); pointer-events: none; }
.arc svg { width: 100%; height: 100%; }
.arc.top { top: -1px; transform-origin: 50% 0; animation: bend 1.5s var(--ease) .25s both; }
.arc.bottom { bottom: -1px; transform-origin: 50% 100%; animation: bend 1.5s var(--ease) .25s both; }
.track { display: flex; gap: 16px; width: max-content; height: 100%; cursor: grab; touch-action: pan-y; user-select: none; -webkit-user-select: none; will-change: transform; }
.track:active { cursor: grabbing; }
.slide { position: relative; flex: none; height: 100%; width: clamp(236px, min(24vw, 46svh), 520px); overflow: hidden; border-radius: 16px; background: var(--stone); }
.slide img { width: 100%; height: 100%; object-fit: cover; pointer-events: none; transition: transform 1.2s var(--ease); }
.slide:hover img { transform: scale(1.04); }

/* caption of the slide nearest the middle of the window */
.foot { flex: none; width: 100%; max-width: 780px; position: relative; z-index: 3; margin: 0 auto; padding: clamp(6px, 1.2svh, 18px) 24px clamp(20px, 3.6svh, 48px); text-align: center; }
.now { display: grid; justify-items: center; font-size: 14px; line-height: 20px; color: var(--soft); }
.now span { grid-area: 1 / 1; visibility: hidden; opacity: 0; transform: translateY(6px); transition: opacity .35s, transform .5s var(--ease), visibility 0s .35s; }
.now span.on { visibility: visible; opacity: 1; transform: none; transition: opacity .35s .1s, transform .5s var(--ease) .1s; }
.now b { font-weight: 500; color: var(--ink); }
.foot p { max-width: 32em; margin: clamp(12px, 2.4svh, 30px) auto 0; font-size: clamp(16px, 2.22svh, 26px); line-height: 1.45; text-wrap: balance; }
.links { margin-top: clamp(12px, 2.2svh, 28px); font-size: clamp(16px, 1.9svh, 20px); font-weight: 600; }
.links a { display: inline-block; margin: 0 16px; padding: 4px 0; text-decoration: underline; text-decoration-color: #a3a3a3; text-underline-offset: 5px; transition: text-decoration-color .2s; }
.links a:hover { text-decoration-color: var(--ink); }

/* drawer */
.veil { position: fixed; z-index: 60; inset: 0; background: rgba(0,0,0,.5); opacity: 0; pointer-events: none; transition: opacity .5s var(--ease); }
.veil.open { opacity: 1; pointer-events: auto; }
.drawer { position: fixed; z-index: 70; inset: 0 0 0 auto; display: flex; flex-direction: column; width: min(100%, 420px); padding: 20px 32px 36px; overflow: auto; background: #fff; visibility: hidden; transform: translateX(100%); transition: transform .6s var(--ease), visibility 0s .6s; }
.drawer.open { visibility: visible; transform: none; transition: transform .6s var(--ease); }
.shut { align-self: flex-end; display: grid; place-items: center; width: 44px; height: 44px; margin-right: -12px; border-radius: 50%; transition: background-color .2s; }
.shut:hover { background: var(--stone); }
.shut svg { width: 22px; height: 22px; }
.menu { display: grid; margin: 28px 0 auto; }
.menu a { display: flex; align-items: baseline; justify-content: space-between; padding: 15px 0; border-bottom: 1px solid #dedbd4; font-size: 32px; font-weight: 500; letter-spacing: -.03em; transition: padding-left .4s var(--ease); }
.menu a:hover { padding-left: 10px; }
.menu a span:last-child { font-size: 14px; letter-spacing: 0; color: var(--soft); }
.drawer address { margin: 32px 0 22px; font-size: 15px; font-style: normal; line-height: 1.6; }
.drawer .pill { align-self: flex-start; height: 42px; padding: 0 24px; }

@keyframes line { from { transform: translateY(112%); } to { transform: none; } }
@keyframes rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
@keyframes bend { from { transform: scaleY(0); } to { transform: none; } }

html[lang="zh-CN"] h1 { letter-spacing: -.01em; line-height: 1.12; font-weight: 700; font-size: clamp(50px, min(5.8vw, 9svh), 136px); }
html[lang="zh-CN"] .menu a { letter-spacing: 0; }

@media (max-width: 700px) {
  :root { --arc: 40px; }
  .nav { padding: 14px 18px; }
  .nav .pill { display: none; }
  .hero { padding: 92px 20px 0; }
  h1 { font-size: min(10.5vw, 48px); }
  html[lang="zh-CN"] h1 { font-size: min(10.4vw, 48px); }
  .sub { margin-top: 14px; font-size: 16px; }
  .ribbon { margin: 14px 0 0; }
  .track { gap: 12px; }
  .slide { width: 250px; }
  .foot { padding: 12px 20px 26px; }
  .foot p { margin-top: 14px; font-size: 16px; }
  .links { margin-top: 14px; font-size: 16px; }
}
@media (max-height: 560px) and (min-width: 701px) {
  .page { height: auto; } .ribbon { flex: 0 0 300px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  /* nothing drifts past, so all six names are listed */
  .now { display: block; } .now span { visibility: visible; opacity: 1; transform: none; }
  .now span + span::before { content: " · "; }
}
```

## Navigation
- **Layout:** fixed at the top, 78px tall, 20px 40px padding, no background.
- **Content:** left: the mark (this exact SVG at 25×31px) `<svg viewBox="0 0 25 31" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 30V12.5a11.5 11.5 0 0 1 23 0V30Z"/><path d="M12.5 30V1M12.5 22C7 22 4.5 18.5 4.5 14.5 9.5 14.5 12.5 17.5 12.5 22ZM12.5 17c0-4.5 3-7.5 8-7.5 0 4-2.5 7.5-8 7.5Z"/></svg>` and "Fernhall" (19px, 600, tracking −0.02em). Centre: a button of two 26×2px bars, 6px apart. Right: the switch "EN 中文" (14px, active one #171717 with a 1.5px underline, the other #5C5C58) and the pill "Plan a visit" (38px tall, 20px side padding, #FFFFFF on #171717, 14px weight 500; hover → #3A4A35 in 200ms).
- **Motion:** on hover the upper bar moves 4px left and the lower bar 4px right in 300ms.

## Hero
- **Layout:** centred, 95px top padding.
- **Content:** headline "Rooms that / grow on you" (Geist 600, 89px, line-height 1, tracking −0.045em, #171717); line "We build glasshouses for people who own too many plants." (20px / 1.5, 20px below).
- **Motion:** each headline line rises from 112 % inside its own clip in 1100ms, the second 90ms later, `cubic-bezier(.16,1,.3,1)`. The line below fades up 16px at 350ms.

## Ribbon
- **Layout:** full width, slides 346px wide at 1440×900 (`clamp(236px, min(24vw, 46svh), 520px)`), 16px apart, full ribbon height, radius 16px, placeholder #F0EEEA. The block overlaps the copy above by 42 % of the arc depth and the copy below by 50 %, so text sits inside the dips.
- **Arcs:** two SVGs, `viewBox="0 0 1440 100" preserveAspectRatio="none"`, white fill, full width, one arc depth tall. Top path `M0 0H1440Q720 200 0 0Z`, bottom path `M0 100H1440Q720 -100 0 100Z`.
- **Photos in order:** `https://images.pexels.com/photos/ID/pexels-photo-ID.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=760&h=900`, must be exactly these IDs: 29676479, 29077091, 2448532, 17962614, 18408543, 14239634. The set is rendered twice; the second set is `aria-hidden`.
- **Motion:** drifts left 0.7px per 16.7ms frame. While dragged it follows the pointer 1:1. After release it keeps the last pointer speed, multiplied by 0.95 per frame, on top of the drift. The offset wraps at the width of one set. Hovered photo scales to 1.04 in 1200ms.

## Caption and closing copy
- **Caption (14px / 20px, name in #171717 weight 500, rest #5C5C58):** six stacked lines, one visible: "Wren Cottage, palm house, 64 m²" · "Alder Yard, breakfast room, 22 m²" · "The Long Acre, fern dome, 90 m²" · "Number Nine, garden hall, 38 m²" · "Saltmarsh House, rotunda, 120 m²" · "Tanner’s Row, reading corner, 18 m²". The one whose slide crosses the middle of the window fades in and rises 6px in 500ms.
- **Paragraph (20px / 1.45):** "Each one starts with your light, your soil and the plant you refuse to give away. Built in oak and glass, by eleven people."
- **Links (17px, weight 600, underline #A3A3A3, 5px offset; hover → underline #171717):** "Plan a visit" and "See the houses", 32px apart.

## Drawer
- **Layout:** 420px wide panel from the right over a `rgba(0,0,0,.5)` veil; slides in over 600ms.
- **Content:** close button (44px circle, lucide `X` 22px); rows "Houses 46", "Materials Oak & glass", "Workshop 11 people", "Journal Monthly" (32px weight 500, notes 14px #5C5C58, 1px #DEDBD4 lines); address "Fernhall Workshop / Unit 4, the old bus depot / Open Thursday to Saturday, 10–16" (15px / 1.6); pill "Plan a visit".
- **Behaviour:** Escape, the veil, the close button or a link closes it and focus returns to the two-bar button. The page behind is `inert`.

## Language (EN / 中文)
- Default `en`; the choice is stored in `localStorage.lang` inside try/catch and mirrored to `<html lang>` (`en` / `zh-CN`). The switch stays visible at 390px.
- Every string goes through `t()`, which looks up the English text here. "Fernhall" stays in English. Switching must not replay the entrance. The Chinese dictionary must be exactly this:
```json
{
  "Fernhall · Glasshouses and garden rooms": "Fernhall · 玻璃温室与花园房",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Menu": "菜单",
  "Language": "语言",
  "Plan a visit": "预约看场地",
  "Rooms that": "让房间",
  "grow on you": "慢慢长大",
  "We build glasshouses for people who own too many plants.": "专为植物太多的人，造一间玻璃房。",
  "Drag to walk through six of our glasshouses": "拖动照片，逛逛我们建的六间玻璃房",
  "Wren Cottage": "鹪鹩小屋",
  ", palm house, 64 m²": "，棕榈温室，64 平方米",
  "Alder Yard": "桤木院",
  ", breakfast room, 22 m²": "，早餐房，22 平方米",
  "The Long Acre": "长亩园",
  ", fern dome, 90 m²": "，蕨类穹顶，90 平方米",
  "Number Nine": "九号宅",
  ", garden hall, 38 m²": "，花园门厅，38 平方米",
  "Saltmarsh House": "盐沼别墅",
  ", rotunda, 120 m²": "，圆形大温室，120 平方米",
  "Tanner’s Row": "制革巷",
  ", reading corner, 18 m²": "，读书角，18 平方米",
  "Each one starts with your light, your soil and the plant you refuse to give away. Built in oak and glass, by eleven people.": "每一间都从你家的光照、土壤和那盆舍不得送人的植物开始设计。橡木加玻璃，由十一个人亲手建成。",
  "See the houses": "看看建成的房子",
  "Houses": "作品",
  "Materials": "材料",
  "Workshop": "工坊",
  "Journal": "手记",
  "Oak & glass": "橡木与玻璃",
  "11 people": "11 人",
  "Monthly": "每月更新",
  "Fernhall Workshop": "Fernhall 工坊",
  "Unit 4, the old bus depot": "旧公交车库 4 号",
  "Open Thursday to Saturday, 10–16": "周四至周六 10–16 点开放",
  "Lush planting under an arched glass roof": "弧形玻璃屋顶下茂密的植物",
  "Table and bench under a glazed roof in full sun": "玻璃屋顶下洒满阳光的餐桌和长椅",
  "Banana leaves in front of a tall glazed dome": "高大玻璃穹顶前的芭蕉叶",
  "White arch and potted palms in a garden hall": "花园门厅里的白色拱门和盆栽棕榈",
  "White iron rotunda with palms": "种着棕榈的白色铁艺圆形温室",
  "Two pink armchairs beside a wall of plants": "植物墙旁的两把粉色扶手椅"
}
```

## Interaction
- Drag, throw, or press the left and right arrow keys while the ribbon has focus (each press adds 16px per frame).
- The caption always follows the slide in the middle, also during a drag.

## Load
- 0ms headline; 250ms both arcs grow from flat (`scaleY(0)`) to full depth over 1500ms, so the straight strip bends into a curve; 350ms the line under the headline.

## Responsive
- Below 700px: bar padding 14px 18px and the pill hides; headline `min(10.5vw, 48px)` (41px at 390); body text 16px; slides 250px wide, 12px apart; arcs 40px deep; no overlap between ribbon and copy.
- Every portrait and landscape size stays one screen tall and fills the full width; from 1920px up all type grows with the window height.

## Reduced motion / fallback
- With `prefers-reduced-motion: reduce` the drift speed is 0, entrances and transitions are off, dragging still works, and the caption lists all six houses at once, separated by " · ".

## Design constraints
- Use only #FFFFFF, #171717, #5C5C58, #F0EEEA, #DEDBD4, #A3A3A3 and #3A4A35 (button hover). Colour comes from the photos.
- No shadows, gradients or outlines around the photos.
- No text on top of the photos.
- Do not add sections, badges or copy that are not listed above.

## Acceptance check (1440×900 and 390×844)
- Headline, ribbon, caption, paragraph and both links are visible without scrolling.
- The ribbon is tallest at the window edges and narrowest in the middle, on both its edges.
- Dragging throws the ribbon and it settles back into the slow drift with no jump at the loop.
- The caption changes when a new photo reaches the middle.
- At 390 the switch is visible, no button text wraps and there is no sideways scroll.
- No real brands, logos or domains.
