Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build one pricing block: an aluminium hardware desk with a draggable rate dial, a receipt printer and two price panels, plus an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Instrument Sans for text, Geist Mono for the LCD and the receipt, Noto Sans SC for Chinese):
`https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Geist+Mono:wght@500&family=Noto+Sans+SC:wght@400;500;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Instrument Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-page: #d8d7d2;
  --color-well: #d3d4d0;
  --color-plate: #e6e6e2;
  --color-slip: #f3efe4;
  --color-ink: #1b1c1e;
  --color-ink2: #26272a;
  --color-muted: #45474b;
  --color-lcd: #b8bea9;
  --color-lcdink: #1d2318;
  --color-green: #3fa34d;
  --color-amber: #f29f05;
}
html { background: #d8d7d2; color: #1b1c1e; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. The "hardware surfaces" CSS:
Add this exact custom CSS. Every raised or recessed surface in the block uses one of these classes; keys keep `background-color: transparent` and draw their face with `background-image`.
```css
.desk { background-color: #d3d4d0; box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 0 0 1px rgba(24,25,28,.09), 0 30px 60px -36px rgba(24,25,28,.48); }
.well { background-color: #d3d4d0; background-image: linear-gradient(#b6b7b4, #d3d4d0 55%); box-shadow: inset 0 3px 3px -2px rgba(24,25,28,.62), inset 0 9px 12px -9px rgba(24,25,28,.43), inset 0 0 0 1px rgba(24,25,28,.11), inset 0 -1px 0 rgba(255,255,255,.54), 0 1px 0 rgba(255,255,255,.9); }
.plate { background-color: #e6e6e2; box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 0 0 1px rgba(24,25,28,.08), 0 1px 1.5px rgba(24,25,28,.29), 0 5px 12px -5px rgba(24,25,28,.24); }
.key { background-color: transparent; background-image: radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,.9), rgba(255,255,255,0) 60%), linear-gradient(#f2f2ef, #e1e1dd); box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 2px 0 #646561, 0 3px 2px rgba(24,25,28,.34), 0 8px 12px -6px rgba(24,25,28,.24); color: #1b1c1e; transition: transform 70ms cubic-bezier(.2,.7,.2,1), box-shadow 70ms cubic-bezier(.2,.7,.2,1), filter 120ms ease; }
.key:hover { filter: brightness(1.03); }
.key:active { transform: translateY(2px); box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 0 0 #646561, 0 1px 1px rgba(24,25,28,.3); }
.lcd { background-color: #b8bea9; background-image: linear-gradient(170deg, rgba(255,255,255,.18), rgba(255,255,255,0) 40%); box-shadow: inset 0 2px 4px rgba(0,0,0,.28), inset 0 0 0 1px rgba(0,0,0,.18), 0 1px 0 rgba(255,255,255,.9); color: #1d2318; }
.lamp { display: inline-block; width: 7px; height: 7px; flex: none; border-radius: 50%; background-color: var(--lamp); background-image: radial-gradient(circle at 35% 30%, rgba(255,255,255,.85), rgba(255,255,255,0) 45%); box-shadow: 0 0 0 1px rgba(0,0,0,.2), 0 0 6px 1px color-mix(in srgb, var(--lamp) 70%, transparent), 0 0 14px 2px color-mix(in srgb, var(--lamp) 30%, transparent); }
.knob { border-radius: 50%; background-image: radial-gradient(circle at 50% 50%, rgba(255,255,255,0) 52%, rgba(24,25,28,.18) 53%, rgba(255,255,255,0) 56%), conic-gradient(#d9dad6, #f7f7f4, #a9aaa6, #efefec, #c4c5c1, #f7f7f4, #a9aaa6, #e8e8e5, #d9dad6); box-shadow: 0 0 0 5px #bdbeba, 0 0 0 6px rgba(24,25,28,.25), 0 10px 18px -6px rgba(24,25,28,.55), inset 0 1px 0 rgba(255,255,255,.9); cursor: grab; touch-action: none; }
.knob:active { cursor: grabbing; }
.printer { background-color: #e6e6e2; background-image: linear-gradient(#f4f4f1, #d9dad6); box-shadow: inset 0 1px 0 rgba(255,255,255,.95), 0 0 0 1px rgba(24,25,28,.14), 1px 1.7px 3.6px rgba(24,25,28,.3), 6px 11px 24px -9px rgba(24,25,28,.5); }
.printer-teeth { background-image: linear-gradient(#8f908c, #c9cac6), repeating-linear-gradient(90deg, #6e6f6b 0 2px, transparent 2px 5px); background-size: 100% 6px, 100% 4px; background-position: 0 0, 0 6px; background-repeat: no-repeat; }
.slip { background-color: #f3efe4; background-image: linear-gradient(rgba(27,28,30,.025) 1px, transparent 1px), linear-gradient(90deg, rgba(27,28,30,.025) 1px, transparent 1px); background-size: 6px 6px; box-shadow: 0 6px 14px -8px rgba(24,25,28,.45); }
.slip-roll { transform: translateY(-100%); }
.slip-roll.is-printed { transform: none; transition: transform 1.6s steps(24); }
.reveal { opacity: 0; transform: translateY(8px); transition: opacity .28s cubic-bezier(.16,1,.3,1), transform .28s cubic-bezier(.16,1,.3,1); }
.reveal.in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .reveal { opacity: 1; transform: none; transition: none; } .slip-roll { transform: none; transition: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the block in a `<main>` with exactly these classes: `relative min-h-screen bg-page text-ink font-sans`.
- Background layer: none; the page is flat `#d8d7d2`. No external images or videos anywhere in this block.
- The block sits inside `<section className="relative px-5 py-[10vh] lg:px-[150px]">` so it is centered with 10vh above and below.

4. Content Wrapper:
Inside the section put `<div className="relative mx-auto lg:px-[4vw]">`. It holds, in this order: the Pricing Desk (point 5) and the language switch (point 9, absolutely positioned at the top-right corner).

5. The Pricing Desk (`<div>`):
- Container: `desk relative rounded-[20.16px] p-5 lg:p-[2.6vw]`.
- Animation: scroll reveal. Every direct child column and each item inside the plan column carries `reveal`; when the desk enters the viewport (IntersectionObserver / `whileInView`, `once: true`, margin `-80px`) they get `.in`, i.e. `initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}` with a 0.04s stagger. Hover: only on `.key` elements (brightness 1.03, 120ms) and press (`translateY(2px)`, 70ms).
- Layout: `grid grid-cols-1 gap-[34.56px] lg:grid-cols-[1fr_1fr_1.35fr] lg:gap-[2.4vw] lg:items-start`. Columns in DOM order: Dial (point 6), Printer (point 7), Plans (point 8).
- Wide screens: from `lg`, a ResizeObserver on the desk sets `zoom = (desk inner width) / 950` (exactly 1 at a 1440px viewport, 1 below `lg`) on the Dial column and the Printer column, so the dial, LCD, printer and slip grow with the desk while the plan cards keep their type size.
- State: one number `rate` (USD per hour), default `60`, min `20`, max `200`, step `5`. It drives the LCD, the receipt "Per hour" value, the receipt total and the first plan's price.
- Formulas (format with `toLocaleString("en-US")`, en dash between numbers, no spaces): `labourLow = rate × 48`, `labourHigh = rate × 96`, `totalLow = 640 + labourLow`, `totalHigh = 1180 + labourHigh`. At 60 the total reads `$3,520–$6,940`.

6. The Dial column (`<div>`):
- Container: `reveal flex flex-col items-center justify-center lg:self-center lg:pt-[120px]`.
- Dial: a `relative size-[150px]` box. Inside it:
  - 19 tick marks for the values 20, 30 … 200, spread evenly from −135° to +135° (0° = straight up): each is an absolutely centered `h-[6px] w-[1.5px] rounded-full bg-muted` rotated by its angle and pushed out 55px from the center (`transform: rotate(a) translateY(-55px)`).
  - 10 number labels 20, 40 … 200 at radius 68px on the same angles, `font-mono text-[8.5px] text-muted`, centered on their point.
  - The knob: an absolutely centered `knob size-[88px]` with `role="slider"`, `tabIndex={0}`, `aria-label="Your hourly rate"`, `aria-valuemin={20}`, `aria-valuemax={200}`, `aria-valuenow={rate}`. Its rotation is `−135° + (rate − 20) / 180 × 270°`. It contains a `absolute left-1/2 top-[9px] h-[24px] w-[3px] -translate-x-1/2 rounded-full bg-ink` pointer bar.
  - Drag: on `pointerdown` capture the pointer; on `pointermove` take the angle of the pointer around the dial center (`atan2(dx, −dy)` in degrees), clamp to −135…135, map back to 20…200 and snap to steps of 5. Arrow Right / Up add 5, Arrow Left / Down subtract 5, Home = 20, End = 200.
- Under the dial: the text "Rate" (`mt-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted`).
- LCD: `lcd relative mt-4 flex h-[42px] w-[72px] items-center justify-end rounded-[4px] px-2 font-mono text-[24.64px] font-medium tracking-[-0.02em]`. It shows a ghost layer `absolute right-2 opacity-[0.08]` with the text `$888` and on top the live value `$` + rate (e.g. `$60`).
- Caption: "Your rate: turn the dial" (`mt-3 text-[12px] font-medium uppercase tracking-[0.09em] text-muted`).
- On mobile (below `lg`) the column keeps the same vertical order: dial, "Rate", LCD, caption.

7. The Printer column (`<div>`):
- Container: `reveal hidden flex-col items-center lg:flex lg:pt-[170px]`.
- Printer body: `printer flex h-[92px] w-[265px] flex-col rounded-[15px_15px_2.7px_2.7px]`. Top row `flex flex-1 items-center gap-3 px-4`:
  - an amber lamp `lamp size-[12px]` with `style={{ "--lamp": "#f29f05" }}`;
  - a two-line label: "RX-7" (`text-[11px] font-bold text-ink`) and "Receipt unit" (`text-[8px] font-semibold uppercase tracking-[0.14em] text-muted`);
  - on the right (`ml-auto flex gap-1.5`) two keys `key flex h-[36px] w-[46px] flex-col items-center justify-center gap-[2px] rounded-[5.4px] text-[9px] font-bold uppercase tracking-[0.08em]`: "Feed" with lucide `ArrowDownToLine size={10}` above the word, and "Cut" with lucide `Scissors size={10}` above the word. Feed reprints the slip (remove `is-printed`, then add it again on the next frame).
  - Bottom strip: `printer-teeth h-[10px] mx-1 mb-1 rounded-b-[2px]`.
- Slip: under the body, `-mt-[2px] w-[212px] overflow-hidden` holding `slip slip-roll px-3 pb-3 pt-2 font-mono text-[9.5px] leading-[1.45] text-ink2`; it gets `is-printed` when the column enters the viewport. Every line is a `<div>` (no `<p>`), rows with two values are `flex justify-between`. Lines in order:
  - "OHMFIELD" (`text-center font-bold`)
  - "What a contractor would quote" (`text-center`)
  - "Estimate · rates of 05 Nov 2026" (`text-center`), then a `my-1.5 border-t-[3px] border-double border-ink/70` rule
  - "Rooms to wire" / "6" (`font-bold`), "Scenes, sensors, switches" (`pl-2`), "Parts and hubs" / "$640–$1,180"
  - a `my-1.5 border-t border-dashed border-ink/40` rule
  - "Visits per room" / "2–4", "Their hours" / "48–96 h", "Per hour" / live `$` + rate (`font-bold`)
  - dashed rule; "Total" / live total (`font-bold`)
  - dotted rule `border-t-2 border-dotted border-ink/50`; "The Box, one payment" / "$149" (`font-bold`); "Setup calls after install: zero." (`pl-2`)

8. The Plans column (`<div>`):
- Container: `flex flex-col gap-3`.
- Plan A (`reveal well rounded-[17.28px] px-[22px] pb-4 pt-5`):
  - Label `<h3>` `flex items-center gap-2 text-[12px] font-semibold uppercase leading-none tracking-[0.12em] text-ink2`: an amber `lamp` (`--lamp: #f29f05`) + "Hire a contractor".
  - Price `<p>` `mt-3 text-[34.72px] font-bold leading-none tracking-[-0.04em] text-ink`: a `<span>` with the live total, then a `<small>` on its own line `mt-1.5 block text-[13px] font-medium leading-[1.35] tracking-normal text-ink2` reading "48–96 hours of theirs, at the rate on the dial".
  - List `<ul>` `mt-3 text-[14px] leading-[1.55] text-ink2`, each `<li>` `border-t border-ink/10 py-2.5`, bold parts `<b className="font-semibold text-ink">`:
    - "Parts and hubs: " + **"$640–$1,180"**
    - "Visits per room: " + **"2–4"** + ", each one billed"
    - "And a weekend of yours to walk them through the house"
- Plan B (`reveal plate rounded-[17.28px] px-[22px] pb-4 pt-5`):
  - Label `<h3>` (same classes as Plan A) with a green `lamp` (`--lamp: #3fa34d`) + "Or get the Ohmfield Box".
  - Price `<p>` (same classes): `<span>`"$149"`</span>` + " once", then `<small>` (same classes) "One payment, every panel now and later".
  - List (same classes):
    - "Every scene already " + **"tested in real homes"**
    - "Your assistant reads the panel notes, so setup questions cost " + **"next to nothing"**
    - "Point your hub at " + `<code className="font-mono text-[13px]">ohmfield.local/hub</code>` + ": it imports every panel, " + **"no account needed"**
    - "Add Ohmfield from your voice assistant's skill list in one tap." + two links `underline decoration-ink/30 underline-offset-4 font-medium hover:decoration-ink transition-colors` "Pair it" and "Other hubs", separated by " · "
    - "At $149, a full refund within " + **"30 days"** + ", for any reason"
- Fine print `<p>` (`reveal mt-2 text-[14px] leading-[1.55] text-muted`): "The slip shows its working. Parts and hubs run $640–$1,180 for six rooms at current supplier prices. A contractor needs 5 to 10 hours a room to wire and pair, plus 2 to 4 return visits of 1.5 hours each. The box's own panels aren't billed."

9. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language">` with classes `well absolute right-0 lg:right-[4vw] -top-12 flex gap-1 rounded-[9px] p-1`, placed after the desk in the DOM. Two buttons `data-lang="en"` "EN" and `data-lang="zh"` "中文", each `h-6 rounded-[6px] px-2.5 text-[11px] font-semibold text-muted`; the active one (`aria-pressed="true"`) also gets `key text-ink`.
- Default `en`. Save the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, the knob `aria-label` and the group `aria-label` go through `t()`. Numbers, prices, "RX-7", "OHMFIELD", "Ohmfield" and `ohmfield.local/hub` stay as they are.
- The dictionary must be exactly this:
```json
{
  "Language": "语言",
  "Rate": "时薪",
  "Your hourly rate": "你的时薪",
  "Your rate: turn the dial": "你的时薪：转动旋钮",
  "Receipt unit": "小票打印机",
  "Feed": "进纸",
  "Cut": "裁切",
  "What a contractor would quote": "请师傅上门的报价",
  "Estimate · rates of 05 Nov 2026": "估算 · 按 2026-11-05 价格",
  "Rooms to wire": "要布线的房间",
  "Scenes, sensors, switches": "场景、传感器、开关",
  "Parts and hubs": "零件和网关",
  "Visits per room": "每间上门次数",
  "Their hours": "师傅工时",
  "Per hour": "每小时",
  "Total": "合计",
  "The Box, one payment": "Ohmfield Box，一次付清",
  "Setup calls after install: zero.": "装好后的咨询电话：零。",
  "Hire a contractor": "请师傅来装",
  "48–96 hours of theirs, at the rate on the dial": "师傅的 48–96 小时，按旋钮上的时薪算",
  "Parts and hubs:": "零件和网关：",
  "Visits per room:": "每个房间上门",
  ", each one billed": " 次，每次都收费",
  "And a weekend of yours to walk them through the house": "还要搭上你一个周末，带师傅熟悉整套房子",
  "Or get the Ohmfield Box": "或者买一台 Ohmfield Box",
  "once": "买断",
  "One payment, every panel now and later": "付一次，现在和以后的面板全都有",
  "Every scene already": "每个场景都已经",
  "tested in real homes": "在真实住宅里测过",
  "Your assistant reads the panel notes, so setup questions cost": "语音助手会读面板说明，设置问题的成本",
  "next to nothing": "几乎为零",
  "Point your hub at": "把网关指向",
  ": it imports every panel,": "：它会导入全部面板，",
  "no account needed": "不用注册账号",
  "Add Ohmfield from your voice assistant's skill list in one tap.": "在语音助手的技能列表里一键添加 Ohmfield。",
  "Pair it": "去配对",
  "Other hubs": "其他网关",
  "At $149, a full refund within": "$149 的盒子，",
  "30 days": "30 天",
  ", for any reason": "内无理由全额退款",
  "The slip shows its working. Parts and hubs run $640–$1,180 for six rooms at current supplier prices. A contractor needs 5 to 10 hours a room to wire and pair, plus 2 to 4 return visits of 1.5 hours each. The box's own panels aren't billed.": "小票把算法都打出来了。按现在的供货价，六个房间的零件和网关要 $640–$1,180。师傅布线加配对每间要 5 到 10 小时，另外还要回访 2 到 4 次，每次 1.5 小时。盒子自带的面板不另收费。"
}
```

10. Responsive Notes:
- Below `lg`: the desk is one column with `p-5`; the printer column is hidden; the dial column (dial, LCD, caption stacked) sits above the two plans; the plans fill the width.
- The language switch sits at `right-0` above the desk on mobile and at `right-[4vw]` on desktop.
- From `lg` the desk padding is `2.6vw`, the column gap `2.4vw` and the columns `1fr / 1fr / 1.35fr`, so the desk and the plan column widen with the viewport (355px plan column at 1440, about 515px at 1920).
- Respect `prefers-reduced-motion`: no reveal transition and the slip shows fully printed.

11. Design Constraints (do not deviate):
- Use exactly these colors and no others: #d8d7d2, #d3d4d0, #e6e6e2, #f3efe4, #1b1c1e, #26272a, #45474b, #b8bea9, #1d2318, #3fa34d, #f29f05, plus the greys inside the surface CSS above. No brand accent color.
- Depth comes only from the `desk`, `well`, `plate`, `key`, `printer` and `lcd` shadows above; do not add other shadows, glows or blurs.
- Keys never get a solid `background-color`; their face is the `background-image` gradient.
- Only two type families: Instrument Sans (400/500/600/700) and Geist Mono (500) for the LCD and the receipt.
- Labels are 12px uppercase with letter spacing; prices are 34.72px bold with negative tracking. Do not add icons, badges, ribbons or "most popular" tags beyond the ones listed.
- No external images, videos or logos.
