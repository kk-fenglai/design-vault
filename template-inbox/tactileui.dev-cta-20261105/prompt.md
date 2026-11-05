Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build one CTA banner: a two-line headline with two actions beside a hardware control panel split by a draggable seam into a raised and a flat finish, plus an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Instrument Sans for text, Geist Mono for the LCD, Noto Sans SC for Chinese):
`https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Geist+Mono:wght@500&family=Noto+Sans+SC:wght@400;500;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Instrument Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-page: #d8d7d2;
  --color-well: #d3d4d0;
  --color-plate: #e6e6e2;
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
html[lang="zh-CN"] .cta-title { line-height: 1.3; word-break: keep-all; }
```

2. The "two finishes" CSS:
Add this exact custom CSS. The Studio finish (raised) and the Plain finish (flat) use the same markup with different classes. Raised keys keep `background-color: transparent` and paint their face with `background-image`; only the flat dark key has a solid `background-color`.
```css
/* shared surfaces */
.well { background-color: #d3d4d0; background-image: linear-gradient(#b6b7b4, #d3d4d0 55%); box-shadow: inset 0 3px 3px -2px rgba(24,25,28,.62), inset 0 9px 12px -9px rgba(24,25,28,.43), inset 0 0 0 1px rgba(24,25,28,.11), inset 0 -1px 0 rgba(255,255,255,.54), 0 1px 0 rgba(255,255,255,.9); }
.lamp { display: inline-block; width: 7px; height: 7px; flex: none; border-radius: 50%; background-color: var(--lamp); background-image: radial-gradient(circle at 35% 30%, rgba(255,255,255,.85), rgba(255,255,255,0) 45%); box-shadow: 0 0 0 1px rgba(0,0,0,.2), 0 0 6px 1px color-mix(in srgb, var(--lamp) 70%, transparent), 0 0 14px 2px color-mix(in srgb, var(--lamp) 30%, transparent); }
.lamp-blink { animation: lamp-blink 1.2s linear infinite; }
@keyframes lamp-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: .25; } }
.lcd { background-color: #b8bea9; background-image: linear-gradient(170deg, rgba(255,255,255,.18), rgba(255,255,255,0) 40%); color: #1d2318; }
.screw { position: absolute; width: 7px; height: 7px; border-radius: 50%; background: radial-gradient(circle at 40% 35%, #f4f4f1, #9fa09c); box-shadow: inset 0 0 0 1px rgba(24,25,28,.35); }
.screw::after { content: ""; position: absolute; left: 1px; right: 1px; top: 3px; height: 1px; background: rgba(24,25,28,.55); transform: rotate(-35deg); }
.ladder { background-color: #080b0b; }
.ladder i { flex: 1; height: 100%; background: #1f2a20; }
.ladder i.on { background: #3fa34d; }
.grille { background-color: #cbccc8; background-image: radial-gradient(circle, rgba(0,0,0,.6) 1.1px, rgba(255,255,255,.9) 1.5px, rgba(255,255,255,0) 1.9px); background-size: 7px 7px; }

/* Studio finish (raised) */
.studio .panel { background-color: #e6e6e2; box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 0 0 1px rgba(24,25,28,.08), 0 1px 1.5px rgba(24,25,28,.29), 0 5px 12px -5px rgba(24,25,28,.24); }
.studio .lcd, .studio .ladder { box-shadow: inset 0 2px 4px rgba(0,0,0,.28), inset 0 0 0 1px rgba(0,0,0,.18), 0 1px 0 rgba(255,255,255,.9); }
.studio .grille { box-shadow: inset 0 3px 3px -2px rgba(24,25,28,.62), inset 0 0 0 1px rgba(24,25,28,.11), 0 1px 0 rgba(255,255,255,.9); }
.studio .seg { background-color: #d3d4d0; background-image: linear-gradient(#b6b7b4, #d3d4d0 55%); box-shadow: inset 0 3px 3px -2px rgba(24,25,28,.62), inset 0 0 0 1px rgba(24,25,28,.11), 0 1px 0 rgba(255,255,255,.9); }
.studio .seg-opt { background-image: linear-gradient(#f2f2ef, #e1e1dd); box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 1.5px 0 #646561, 0 2px 4px rgba(24,25,28,.2); }
.studio .seg-opt[aria-pressed="true"] { box-shadow: inset 0 5px 5px -4px rgba(24,25,28,.72), inset 4px 0 4px -4px rgba(24,25,28,.34), inset -4px 0 4px -4px rgba(24,25,28,.34), 0 -1px 0 rgba(24,25,28,.68); }
.studio .switch { background-color: #b9bab6; box-shadow: inset 0 0 0 1px rgba(24,25,28,.68), inset 0 1.5px 3px rgba(0,0,0,.3), 0 1px 0 rgba(255,255,255,.9); }
.studio .switch[aria-checked="true"] { background-color: #5aae63; box-shadow: inset 0 0 0 1px rgba(24,25,28,.68), inset 0 1.5px 3px rgba(0,0,0,.3), 0 1px 0 rgba(255,255,255,.9), 0 0 10px -2px rgba(63,163,77,.6); }
.studio .thumb { background-image: repeating-linear-gradient(90deg, rgba(24,25,28,.25) 0 1px, transparent 1px 3px), linear-gradient(#f7f7f4, #dcddd9); background-size: 7px 10px, 100% 100%; background-position: center; background-repeat: no-repeat; box-shadow: inset 0 1px 0 #fff, 0 1px 2px rgba(24,25,28,.45); }
.studio .k { background-color: transparent; background-image: radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,.9), rgba(255,255,255,0) 60%), linear-gradient(#f2f2ef, #e1e1dd); box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 2px 0 #646561, 0 3px 2px rgba(24,25,28,.34), 0 8px 12px -6px rgba(24,25,28,.24); color: #1b1c1e; }
.studio .k-dark { background-color: transparent; background-image: radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,.1), rgba(255,255,255,0) 60%), linear-gradient(#2d2e31, #1e1f21); box-shadow: inset 0 1px 0 rgba(255,255,255,.14), 0 2px 0 #070708, 0 3px 2px rgba(24,25,28,.34), 0 8px 12px -6px rgba(24,25,28,.24); color: #efede8; }
.studio .k:active, .studio .k-dark:active { transform: translateY(2px); box-shadow: inset 0 1px 0 rgba(255,255,255,.4), 0 0 0 #646561, 0 1px 1px rgba(24,25,28,.3); }
.studio .dial { background-image: conic-gradient(#d9dad6, #f7f7f4, #a9aaa6, #efefec, #c4c5c1, #f7f7f4, #a9aaa6, #e8e8e5, #d9dad6); box-shadow: 0 0 0 4px #bdbeba, 0 0 0 5px rgba(24,25,28,.25), 0 8px 14px -6px rgba(24,25,28,.55), inset 0 1px 0 rgba(255,255,255,.9); }

/* Plain finish (flat) */
.plain .panel { background-color: #e6e6e2; box-shadow: inset 0 1px 0 rgba(255,255,255,.8), 0 0 0 1px rgba(27,28,30,.13), 0 1px 2px rgba(24,25,28,.07); }
.plain .lcd, .plain .ladder, .plain .grille { box-shadow: inset 0 0 0 1px rgba(27,28,30,.5); }
.plain .screw { background: #d3d4d0; }
.plain .seg { background-color: #dcddd9; box-shadow: inset 0 0 0 1px rgba(27,28,30,.5); }
.plain .seg-opt { background-image: linear-gradient(#f3f3f0, #f3f3f0); box-shadow: 0 0 0 1px rgba(27,28,30,.5); }
.plain .seg-opt[aria-pressed="true"] { box-shadow: 0 0 0 1px rgba(27,28,30,.5), inset 0 1px 1px rgba(24,25,28,.12), inset 0 0 0 2px rgba(27,28,30,.22); }
.plain .switch { background-color: #b9bab6; box-shadow: inset 0 0 0 1px rgba(0,0,0,.55); }
.plain .switch[aria-checked="true"] { background-color: #1e1f21; }
.plain .thumb { background-color: #f3f3f0; }
.plain .k { background-color: transparent; background-image: linear-gradient(#f3f3f0, #f3f3f0); box-shadow: inset 0 1px 0 rgba(255,255,255,.8), 0 0 0 1px rgba(27,28,30,.5), 0 1px 2px rgba(24,25,28,.07); color: #1b1c1e; }
.plain .k-dark { background-color: #1e1f21; box-shadow: inset 0 1px 0 rgba(255,255,255,.12), 0 0 0 1px rgba(0,0,0,.55), 0 1px 2px rgba(24,25,28,.18); color: #efede8; transition: background-color 120ms ease; }
.plain .k-dark:hover { background-color: #2d2e31; }
.plain .dial { background-color: #f3f3f0; box-shadow: 0 0 0 1px rgba(27,28,30,.5); }

/* the call-to-action key outside the panel */
.btn-key { background-color: transparent; background-image: radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,.9), rgba(255,255,255,0) 60%), linear-gradient(#f2f2ef, #e1e1dd); box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 2px 0 #646561, 0 3px 2px rgba(24,25,28,.34), 0 8px 12px -6px rgba(24,25,28,.24); transition: transform 70ms cubic-bezier(.2,.7,.2,1), box-shadow 70ms cubic-bezier(.2,.7,.2,1), filter 120ms ease; }
.btn-key:hover { filter: brightness(1.03); }
.btn-key:active { transform: translateY(2px); box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 0 0 #646561, 0 1px 1px rgba(24,25,28,.3); }
.k, .k-dark, .seg-opt { transition: transform 70ms cubic-bezier(.2,.7,.2,1), box-shadow 70ms cubic-bezier(.2,.7,.2,1); }
.thumb { transition: transform 160ms cubic-bezier(.2,.7,.2,1); }
@media (prefers-reduced-motion: reduce) { .lamp-blink { animation: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the block in a `<main>` with exactly these classes: `relative min-h-screen bg-page text-ink font-sans`.
- Background layer: none; the page is flat `#d8d7d2`. No external images or videos anywhere in this block.
- The block is `<section className="relative px-5 py-[10vh] lg:px-[150px]">`, centered with 10vh above and below.

4. Content Wrapper:
Inside the section put `<div className="relative mx-auto lg:px-[4vw]">`. It holds, in this order: the banner grid (point 5) and the language switch (point 8, absolutely positioned at the top-right corner).

5. The Banner grid (`<div>`):
- Container / Layout: `grid grid-cols-1 items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-[4vw]`. Left: copy column (point 6). Right: the split console (point 7).
- Animation: scroll reveal on the four copy items (eyebrow, headline, paragraph, actions): `initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1], delay: i * 0.04 }}`. The console has no entrance animation. Hover: `btn-key` brightens (1.03, 120ms) and presses down 2px on `:active` (70ms); the flat dark key darkens to #2d2e31 on hover (120ms). The amber lamp blinks (1.2s steps, infinite) and the LCD counts up once per second.

6. The Copy column (`<div>`):
- Eyebrow `<p>`: "The panel, two finishes" (`text-[12px] font-semibold uppercase leading-[1.3] tracking-[0.1em] text-muted`).
- Headline `<h2>`: "Same keys. Pick your finish." (`cta-title mt-[30px] max-w-[400px] lg:max-w-none text-[34px] font-bold leading-none tracking-[-0.038em] text-ink lg:text-[3.6vw]`).
- Paragraph `<p>`: "148 controls for every room: dimmers, timers, meters, scenes and alerts. Drag the seam to see each one raised (Studio) and flat (Plain)." (`mt-6 text-[18px] leading-[1.5] text-ink2 lg:text-[calc(14.04px+0.41vw)]`).
- Actions `flex flex-wrap items-center gap-x-7 gap-y-4 mt-9`:
  - `<a href="#" className="btn-key inline-flex h-[44px] items-center rounded-[8px] px-5 text-[14.5px] font-semibold text-ink">`"Browse the panels"`</a>`
  - `<a href="#" className="text-[14px] font-medium text-ink2 underline decoration-ink/30 underline-offset-[6px] transition-colors hover:decoration-ink">`"See a kitchen set up with it"`</a>`

7. The Split console (`<div>`):
- Container: `well relative w-full select-none overflow-hidden rounded-[20.16px]` holding one stage `relative px-[29px] pb-[29px] pt-[28px] lg:absolute lg:left-0 lg:top-0 lg:h-[413px] lg:w-[580px] lg:origin-top-left lg:pb-0`. Below `lg` the stage sits in normal flow at its natural height. From `lg` the stage keeps its 580x413 design size and is scaled to the column: a ResizeObserver on the container sets `transform: scale(containerWidth / 580)` on the stage and `height: 413 * scale` px on the container (the scale is exactly 1 at a 1440px viewport). Everything below lives inside the stage, and pointer maths use the stage's bounding box.
- Two finish labels on top: "Studio" at `absolute left-[29px] top-[9px]` and "Plain" at `absolute right-[29px] top-[9px]`, both `text-[12px] font-semibold uppercase leading-none tracking-[0.14em] text-ink2`.
- Two copies of the same Panel (below), stacked: the Studio copy in normal flow wrapped in `<div className="studio">`, the Plain copy wrapped in `<div className="plain absolute inset-x-[29px] top-[28px]" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>` so only the part right of the seam shows. `split` is a number from 0 to 100, default 50, measured across the stage width (convert it to the panel's own percentage, `(split% * stageWidth - 29) / (stageWidth - 58)`, before using it in `clipPath`).
- Seam: `absolute inset-y-0 w-px bg-ink/70` at `left: split%`, and a handle centered on it: `absolute top-1/2 h-[44px] w-[26px] -translate-x-1/2 -translate-y-1/2 rounded-[7px] cursor-ew-resize` with the raised key look (`k` styles from `.studio .k`, i.e. put the handle inside a `studio` wrapper), `role="slider"`, `tabIndex={0}`, `aria-label="Drag to compare finishes"`, `aria-valuenow={split}`. Inside the handle two `h-[16px] w-px bg-ink/30` grip lines with `gap-[3px]`. Dragging (pointer capture on the handle) sets `split` from the pointer x inside the stage, clamped 4–96. Arrow Left / Right move it by 4.
- Both copies share state (`stage`, `locked`, `level`, `seconds`), so clicking a control on either side updates both.
- Panel markup (`panel relative rounded-[12px] p-[23px] lg:h-[355px]`):
  - Four `screw` elements at `left-[7px] top-[7px]`, `right-[7px] top-[7px]`, `left-[7px] bottom-[7px]`, `right-[7px] bottom-[7px]`.
  - Top row `flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4`:
    - Left: "Kitchen scene · routine 07" (`text-[12px] font-medium uppercase leading-[1.2] tracking-[0.09em] text-muted`), then the LCD `lcd mt-2 flex h-[75px] w-[180px] items-center justify-center rounded-[4px] font-mono text-[44px] font-medium tracking-[-0.02em]` showing `mm:ss` of `seconds` (starts at 462 = "07:42", +1 every second).
    - Right (`flex flex-col gap-1.5 sm:mt-[30px] text-[12px] leading-[1.55] text-muted`): a row with a green lamp (`--lamp: #3fa34d`) + "Heating · 2 rooms", and a row with an amber blinking lamp (`lamp lamp-blink`, `--lamp: #f29f05`) + "1 door open"; each row `flex items-center gap-2`.
  - Level ladder: `ladder mt-[14px] flex h-[10px] gap-[2px] rounded-[2px] p-[2px]` holding 32 `<i>` segments; the first `round(level / 100 × 32)` get `on` (level default 62).
  - Lower row `mt-4 flex flex-wrap items-start gap-x-8 gap-y-4`:
    - Dial column `flex w-[86px] flex-col items-center`: a `relative size-[86px]` box with 11 tick marks (`h-[5px] w-[1.5px] rounded-full bg-muted`, angles −135° to +135° in 27° steps, `rotate(a) translateY(-40px)`), and a centered `dial size-[56px] rounded-full` rotated by `−135° + level × 2.7°` with a `absolute left-1/2 top-[6px] h-[16px] w-[2.5px] -translate-x-1/2 rounded-full bg-ink` pointer. Clicking the dial adds 10 to `level` (wraps after 100 to 10). Under it "Level" (`mt-1 text-[12px] font-medium uppercase tracking-[0.09em] text-muted`).
    - Controls column `flex flex-col gap-3`:
      - Segmented control `seg flex w-max gap-[3px] rounded-[9px] p-[3px]` with three `<button>`s `seg-opt flex h-[30px] items-center gap-1.5 rounded-[6px] px-3 text-[12px] font-semibold text-muted aria-pressed:text-ink`: "Dawn", "Day", "Dusk". Each starts with a 5px dot `size-[5px] rounded-full`, amber `#f29f05` on the pressed option and `rgba(27,28,30,.25)` on the others. Default pressed: "Dawn".
      - Toggle row `flex items-center gap-2.5 text-[13.5px] text-ink`: `<button role="switch" aria-checked>` `switch relative h-[26px] w-[48px] rounded-full` with a `thumb absolute left-[3px] top-[3px] size-[20px] rounded-full` that moves `translate-x-[22px]` when checked (default checked), then the text "Lock at midnight".
      - Keys row `flex gap-2.5`: `<button className="k h-[36px] rounded-[7px] px-4 text-[12px] font-semibold tracking-[0.01em]">`"Snooze" and `<button className="k-dark h-[36px] min-w-[72px] rounded-[7px] px-4 text-[12px] font-semibold tracking-[0.01em]">`"Run".
  - Grille: `grille mt-4 h-[22px] rounded-[7px]`.

8. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language">` with classes `well absolute -top-12 right-0 flex gap-1 rounded-[9px] p-1 lg:right-[4vw]`, placed after the banner grid in the DOM. Two buttons `data-lang="en"` "EN" and `data-lang="zh"` "中文", each `h-6 rounded-[6px] px-2.5 text-[11px] font-semibold text-muted`; the active one (`aria-pressed="true"`) also gets `btn-key text-ink`.
- Default `en`. Save the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and every `aria-label` goes through `t()`. The finish names "Studio" and "Plain" stay in English in both languages.
- The dictionary must be exactly this:
```json
{
  "Language": "语言",
  "The panel, two finishes": "同一块面板，两种质感",
  "Same keys. Pick your finish.": "按键都一样，质感你来挑。",
  "148 controls for every room: dimmers, timers, meters, scenes and alerts. Drag the seam to see each one raised (Studio) and flat (Plain).": "148 个控件，覆盖每个房间：调光、定时、仪表、场景和提醒。拖动中间的分割线，看看每个控件凸起（Studio）和扁平（Plain）的样子。",
  "Browse the panels": "浏览全部面板",
  "See a kitchen set up with it": "看一个用它装好的厨房",
  "Drag to compare finishes": "拖动对比两种质感",
  "Kitchen scene · routine 07": "厨房场景 · 例程 07",
  "Heating · 2 rooms": "供暖中 · 2 个房间",
  "1 door open": "1 扇门没关",
  "Level": "亮度",
  "Dawn": "清晨",
  "Day": "白天",
  "Dusk": "黄昏",
  "Lock at midnight": "午夜自动上锁",
  "Snooze": "稍后",
  "Run": "运行"
}
```

9. Responsive Notes:
- Below `lg`: one column; the headline is `text-[34px]`, the paragraph `text-[18px]`; the console fills the width at its natural height, the LCD and the status lines stack (from `sm` they sit side by side), and the lower row wraps.
- From `lg`: the headline is `3.6vw`, the paragraph `calc(14.04px + 0.41vw)`, the columns are `2fr / 3fr` with a `4vw` gap, and the console scales with its column, so the banner keeps its proportions at 1920 and 2560.
- Respect `prefers-reduced-motion`: no reveal transition and no lamp blinking.

10. Design Constraints (do not deviate):
- Use exactly these colors and no others: #d8d7d2, #d3d4d0, #e6e6e2, #1b1c1e, #26272a, #45474b, #b8bea9, #1d2318, #080b0b, #3fa34d, #f29f05, #1e1f21, #efede8, plus the greys inside the CSS above. No brand accent color.
- Depth comes only from the surface CSS above; the Plain finish never gets drop shadows larger than `0 1px 2px`. Do not add glows except the lamps and the switch.
- Raised keys never get a solid `background-color`; only the flat dark key does.
- Only two type families: Instrument Sans (400/500/600/700) and Geist Mono (500) for the LCD.
- One headline, one paragraph, one key and one text link on the left. Do not add badges, icons, extra buttons or illustrations.
- No external images, videos or logos.
