# Prompt: "Go bananas" AI chat empty state with a fruit-physics easter egg

Build a one-screen **empty state for a fictional AI chat assistant**, centered on a "Go bananas" headline, a floating banana-bunch sticker and a cartoon pineapple sticker resting on top of a white pill-shaped ask box. When the page opens, 28 bananas rain down from above the screen and pile up along the bottom edge. Pressing a sticker shoots 8 pieces of that fruit into the air. Submitting the ask box shoots a mixed handful. Every piece spins, falls with real rigid-body physics and stacks on the floor. Use React with Tailwind CSS v4, lucide-react for icons and matter-js 0.20.0 for physics (`npm i matter-js @types/matter-js`). No motion library: all animation is CSS keyframes plus the physics loop. Images are six transparent webp files shipped with this template in `/assets/` (listed below). Font: Google Sans Flex 400/500 with Noto Sans SC 400/500 from Google Fonts. The page has an EN / 中文 switch (English by default).

## Scene and scale

- Full-viewport fixed stage (`fixed inset-0 overflow-hidden`), background `#f8fafd`, text `#1f1f1f`.
- Reference viewport 1440×900; phone 390×844 (breakpoint `md` = 768px).
- Vertical positions are in `vh` so the composition keeps its proportions at any height. Fruit sizes scale with `scale = clamp(W / 1000, .55, 1)`, where W is the stage width.
- Layers: glow `z-0`, physics pile `z-[2]`, headline `z-[3]`, ask box and stickers `z-[4]`, top bar `z-[5]`. The pile is `pointer-events-none`, so fruit lying on the box never blocks typing.

## Global styles

- Google Fonts: `https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500&family=Noto+Sans+SC:wght@400;500&display=swap`. Stage font stack `'Google Sans Flex','Noto Sans SC',system-ui,sans-serif`.
- Colors: ink `#1f1f1f`, muted `#5f6368`, icon gray `#444746`, icon hover `#f0f4f9`, focus ring `#0b57d0`, send button `#1f1f1f` (hover `#3c4043`).
- Put this CSS in a `<style>` element inside the component, exactly:

```css
.bb-body{position:absolute;top:0;left:0;will-change:transform;contain:size layout style}
.bb-pop{display:block;width:100%;height:100%;animation:bb-pop .42s cubic-bezier(.34,1.56,.64,1) both}
.bb-body img{display:block;width:100%;height:100%}
.bb-body.flip img{transform:scaleX(-1)}
.bb-body.out{transition:opacity .4s;opacity:0}
.bb-float{animation:bb-float var(--dur,5s) var(--delay,0s) ease-in-out infinite alternate}
.bb-rise{animation:bb-rise 1.05s cubic-bezier(.25,.85,.35,1) both}
@keyframes bb-pop{0%{transform:scale(.3);opacity:0}40%{transform:scale(.62);opacity:1}100%{transform:scale(1);opacity:1}}
@keyframes bb-float{from{transform:translateZ(0) rotate(0)}to{transform:translate3d(calc(var(--dir,1)*10px),-26px,0) rotate(calc(var(--dir,1)*2.5deg))}}
@keyframes bb-rise{from{transform:translateY(10px) scale(.9);opacity:0}}
@media (prefers-reduced-motion:reduce){.bb-float,.bb-rise{animation:none}.bb-pop{animation-duration:.01s}}
```

### Fruit catalog (must be exactly this)

Each kind has its image's natural size (w × h), a collision shape and an optional width range in px (default 44–125).

| id | file | natural size | shape | width range |
|---|---|---|---|---|
| single | `/assets/banana-single.webp` (one banana) | 450×332 | box | 44–125 |
| bunch | `/assets/bananas.webp` (a bunch of bananas) | 450×332 | box | 44–125 |
| slice | `/assets/banana-slice.webp` (round cross-section) | 450×336 | circle | 44–125 |
| peeled | `/assets/banana-peeled.webp` (cream peeled banana) | 450×336 | box | 44–125 |
| half | `/assets/banana-half-peeled.webp` (peel flaps open) | 450×336 | box | 44–125 |
| pineapple | `/assets/pineapple.webp` (cartoon pineapple with a face) | 274×421 | tall | 40–74 |

Collision bodies for a piece drawn at width w and height h = w·natural h / natural w:
- box: `Bodies.rectangle(x, y, w*.78, h*.5, { chamfer: { radius: h*.22 } })`.
- circle: `Bodies.circle(x, y, w*.3)`.
- tall: `Bodies.rectangle(x, y, w*.85, h*.75, { chamfer: { radius: w*.35 } })`.
- Shared options: `restitution .18, friction .6, frictionAir .012, density .0012`, initial angle random in ±.3 rad.

Stickers (must be exactly this):
- banana: image `bananas.webp`, pool `["single","single","bunch","slice","half","peeled","half","slice"]`, label "Drop bananas", float `--dur 5s`, `--delay 0s`, `--dir 1`.
- pineapple: image `pineapple.webp`, pool `["pineapple"]`, label "Drop pineapples", float `--dur 5.8s`, `--delay .35s`, `--dir -1`.
- MIXED pool = both pools concatenated (used by the ask box).

## Glow

- **Layout:** `pointer-events-none absolute left-1/2 top-[58%] aspect-[1.6] w-[min(1100px,140vw)] -translate-x-1/2 -translate-y-1/2`.
- **Style:** `bg-[radial-gradient(closest-side,rgba(168,206,255,.75),rgba(200,225,255,.35)_55%,transparent)]`.
- **Content:** none.
- **Motion:** none.

## Top bar

- **Layout:** count text at `absolute left-4 top-[22px] z-[5]`; controls group `absolute right-4 top-4 z-[5] flex gap-2`, `role="group"`, `aria-label="Controls"`.
- **Style:** count is `text-sm tabular-nums text-[#5f6368]`, `aria-live="polite"`. Each control button: `h-10 rounded-full bg-white/85 px-4 text-sm font-medium text-[#1f1f1f] shadow-[0_1px_2px_rgba(60,64,67,.2)] hover:bg-white focus-visible:outline-2 focus-visible:outline-[#0b57d0]`.
- **Content:**
  - Count: empty when 0; otherwise "{n} pieces of fruit on the floor" (中文 "地上有 {n} 个水果").
  - Button 1, language: shows "中文" in English mode and "EN" in Chinese mode.
  - Button 2: "Clear pile".
- **Motion:** none.

## Headline

- **Layout:** `bb-rise absolute inset-x-0 mx-auto top-[14vh] md:top-[20vh] z-[3] w-[min(560px,90vw)] text-center`.
- **Content:**
  - h1 "Go bananas": 400, `text-[clamp(30px,4.2vw,44px)]`, `leading-[1.1]`, `tracking-[-0.01em]`, `[text-wrap:balance]`, #1f1f1f.
  - p "Press a fruit, or type and hit Enter.": 17px, `mt-3`, #5f6368, `[text-wrap:balance]`.
- **Motion:** `bb-rise` on load (see Load).

## Ask box

- **Layout:** `<form autoComplete="off">` with `bb-rise absolute inset-x-0 mx-auto top-[36vh] md:top-[46vh] z-[4] flex h-16 w-[min(660px,calc(100vw-32px))] items-center gap-1 px-2.5`.
- **Style:** `rounded-[32px] bg-white shadow-[0_2px_6px_rgba(31,31,31,.08),0_10px_28px_rgba(66,133,244,.12)] focus-within:shadow-[0_2px_6px_rgba(31,31,31,.1),0_10px_32px_rgba(66,133,244,.2)]`.
- **Content (left to right):**
  - Icon button "Add": lucide `Plus` 22, button `grid size-11 place-items-center rounded-full text-[#444746] hover:bg-[#f0f4f9]`. Decorative, no action.
  - Text input, placeholder "Ask anything" (also its aria-label): `h-full flex-1 bg-transparent px-1.5 text-base text-[#1f1f1f] outline-none placeholder:text-[#5f6368]`.
  - When the trimmed input is empty: icon button "Voice", lucide `Mic` 22, same icon-button classes, decorative.
  - When it has text: the Voice button is replaced by a submit button "Send", lucide `ArrowUp` 22, same size, `bg-[#1f1f1f] text-white hover:bg-[#3c4043]`.
- **Motion:** `bb-rise` on load. Submit behavior is in Interaction.

## Stickers

- **Layout:** group `role="group"`, `aria-label="Fruit"`, `bb-rise absolute z-[4] flex items-end gap-1.5`, at `left-[calc(50%-155px)] top-[calc(36vh-84px)] h-[83px]` on phones and `md:left-[calc(50%-219px)] md:top-[calc(46vh-112px)] md:h-[124px]`. The stickers sit just left of center, with their bottoms overlapping the ask box's top edge by about 12px.
- **Buttons:** one per sticker, banana first. Banana `h-[83px] w-[112px] md:h-[124px] md:w-[168px]`; pineapple `h-[79px] w-[51px] md:h-[112px] md:w-[73px]`. Classes `group flex-none cursor-pointer border-0 bg-transparent p-0 focus-visible:rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-[#0b57d0]`. Inline style sets `--dur`, `--delay`, `--dir` from the sticker data. aria-label is the sticker label.
- **Inside:** `<span class="bb-float block h-full w-full">` wrapping `<img alt="" draggable={false}>` with `block h-full w-full select-none drop-shadow-[0_14px_18px_rgba(60,64,67,.22)] transition-transform`.
- **Motion:**
  - Idle float: `bb-float` alternates between rest and `translate3d(dir·10px, -26px) rotate(dir·2.5deg)`, ease-in-out. The two stickers drift in opposite directions because their `--dir` differs.
  - Hover: `scale(1.06) rotate(-3deg)`, 250ms `cubic-bezier(.34,1.56,.64,1)`.
  - Press: for 110ms after a click the image is `scale(.9) rotate(2deg)` with a 75ms transition, then returns.

## Interaction

### Physics world

- `Engine.create({ enableSleeping: true })`, `engine.gravity.y = 1.57`, driven by `Runner.run`.
- Static walls, T = 200: floor `rectangle(W/2, H + T/2, W*3, T, { friction: .9 })`; left wall `rectangle(-T/2, H/2 - 2000, T, H + 4000)`; right wall `rectangle(W + T/2, H/2 - 2000, T, H + 4000)`. The walls reach 4000px above the screen so fruit spawned above the top stays inside.
- A `ResizeObserver` on the stage removes and rebuilds the walls and wakes every sleeping body.
- Rendering: each piece is a `div.bb-body` (size w×h) in the pile layer. Each frame (`requestAnimationFrame`), for each body that is awake or not yet drawn, set `transform: translate3d(x - w/2, y - h/2, 0) rotate(angle rad)` (1 decimal for px, 4 for radians). Sleeping, already-drawn bodies are skipped.
- 50 % of pieces get class `flip` (mirrored image).

### Adding one piece

Size: `w = round(rnd(lo, hi) · scale)`, `h = round(w · naturalH / naturalW)`. Create the body, set its velocity, set angular velocity `rnd(-.09, .09)`, add it to the world, append the div, push `{ body, el, w, h }` to the live list.

After each add: cap the live list at 260 pieces (120 when W < 600). While over the cap, remove the oldest body from the world, give its div class `out` (fades over 400ms) and delete the div after 400ms. Then update the count.

### Burst (sticker press or ask submit)

- Origin: center of the pressed sticker; for the ask box, its center moved up 50px.
- 8 pieces, each kind picked at random from the pool (repeats in the pool weight the odds).
- Each spawns at origin + (rnd(-60, 60), rnd(-40, 30)).
- Velocity: `vx = clamp((W · rnd(.06, .94) - x) / 40, -16, 16)` aims each piece at a random landing spot across the floor, so the pile spreads over the full width. `vy = rnd(-7.5, -4.5)` is an upward pop.
- The image sits inside `<span class="bb-pop" style="animation-delay: i·18ms">`, so the 8 pieces grow in one after another.
- Ask box submit: `preventDefault`; ignore when the trimmed text is empty; burst MIXED; clear the input (which brings back the Voice button).

### Clear pile

Every live piece gets the same removal as the cap (body removed, 400ms fade, div deleted). The count becomes empty.

## States and data

- Data: `KINDS` record and `STICKERS` array as specified above; the live list is `{ body: Matter.Body; el: HTMLDivElement; w: number; h: number; drawn: boolean }[]`, kept in a ref (not React state). React state holds only `count`, `pressed` sticker id, `query` and `lang`.
- Empty state: no fruit, count text hidden, only before the intro rain starts or after Clear pile.
- Loading: none; the images are small and render when ready.
- Output: there is no chat backend. Submitting a question only drops fruit; no reply appears.
- Error: none.
- Lots of data: the cap (260 / 120) removes the oldest fruit first; the page never scrolls.
- Main flow: open page → bananas rain onto the floor → press the banana sticker → 8 bananas pop out and fall → press the pineapple → 8 pineapples → type "hi" and press Enter → 8 mixed pieces from above the box → Clear pile empties the floor.
- Nothing persists across reloads except the language choice.

## Load

- 0ms: glow is static. Headline `bb-rise` starts (1.05s, `cubic-bezier(.25,.85,.35,1)`, from `translateY(10px) scale(.9)` and opacity 0). Ask box and sticker group start the same `bb-rise`.
- 350ms: the intro rain starts. 28 bananas (14 when W < 600) from the banana sticker pool. Banana i spawns at `350 + (i/n)·1600 + rnd(0, 60)` ms. Its x is `W · rnd(.04, .96)` and its y is `rnd(-260, -120)`, above the visible top. Velocity is `(rnd(-1.2, 1.2), rnd(3, 7))`. No `bb-pop` wrapper (the image goes straight into the div), because the pieces are born off screen. Each goes through the same cap and count update as any other piece.
- About 2.0s: the last banana leaves the top edge. By about 4s the pile has settled and the bodies fall asleep. The rained bananas stay on the floor and count toward the total.
- Clear the rain timers when the component unmounts.

## Responsive

- Below `md`: headline at `top-[14vh]`, ask box at `top-[36vh]`, sticker group at `left-[calc(50%-155px)] top-[calc(36vh-84px)] h-[83px]` with banana 112×83 and pineapple 51×79.
- Fruit sizes shrink by `scale` (0.55 at 390px wide). Cap 120. Intro rain 14 bananas.
- The ask box is `calc(100vw - 32px)` wide on phones.

## Language (EN / 中文)

- The language button toggles `lang` between `en` and `zh`. Store it in `localStorage.lang` (wrap reads and writes in try/catch); set `<html lang>` to `en` or `zh-CN`.
- `t(s) = lang === "zh" ? ZH[s] ?? s : s` for every visible string, placeholder and aria-label. The dictionary must be exactly this:

```json
{
  "Go bananas": "香蕉，管够",
  "Press a fruit, or type and hit Enter.": "点一下水果，或者输入点什么再按回车。",
  "Ask anything": "问点什么",
  "Add": "添加",
  "Voice": "语音",
  "Send": "发送",
  "Clear pile": "清空",
  "Drop bananas": "掉香蕉",
  "Drop pineapples": "掉菠萝"
}
```

- The count text has its own template per language (see Top bar).

## Reduced motion / fallback

- With `prefers-reduced-motion: reduce`: no intro rain; `bb-float` and `bb-rise` are off; `bb-pop` runs in 10ms. Bursts on press still happen, because the visitor asked for them.

## Design constraints

- Only one screen. No sidebar, chat history, model picker, suggestion chips or reply bubbles.
- The intro rain uses bananas only. Pineapples appear only from the pineapple sticker or the mixed ask-box burst.
- Fruit never blocks input: the pile layer is `pointer-events-none` and sits below the ask box and stickers.
- No CSS borders, rings or background boxes around fruit and stickers; depth comes from the sticker drop-shadow and the blue glow only.
- Only font weights 400 and 500.
- Do not add copy, icons or buttons that are not listed above.

## Acceptance check (1440×900)

- First view: "Go bananas" centered at about 20 % of the height; a 660px white pill at 46 % of the height; the banana bunch (168×124) and pineapple (73×112) float just left of center, resting on the pill's top edge.
- Within 0.9s of load, bananas are falling from above the top edge across the full width. About 4s after load, 28 bananas lie along the bottom edge and the count reads "28 pieces of fruit on the floor".
- Pressing the pineapple adds exactly 8 pineapples; they pop in one after another, fly up, then land spread across the floor rather than in one heap.
- Typing enables the dark Send button; Enter drops 8 mixed pieces from just above the pill and clears the field.
- Clear pile fades every piece out in 400ms and hides the count.
- At 390×844: the stickers sit above the pill at 36 % of the height, and the rain drops 14 smaller bananas.
- Content: no real brands, logos or domains.
