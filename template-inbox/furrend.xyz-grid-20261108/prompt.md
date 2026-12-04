Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a white rounded panel on an orange page with a chunky orange headline and a drag-scrollable row of ten tall 9:16 video cards that play muted clips on hover or tap, with an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and set Inter as the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Rubik:wght@300..900&family=Noto+Sans+SC:wght@400;700&family=ZCOOL+KuaiLe&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-brand: #ff4b00;
}
html, body { overflow-x: clip; }
html { background: #ff4b00; color: #ff4b00; -webkit-font-smoothing: antialiased; }
body { margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```
Chinese text uses ZCOOL KuaiLe for the display headline (rounded, playful, matches the chunky Latin display face) and Noto Sans SC for everything else.

2. Custom CSS Effects:

The "display-black" CSS (the headline face). Rubik is loaded as a variable font and used as a single black cut: the element keeps `font-weight: 400` and the `wght` axis is pinned to 900, so the face behaves like a one-weight ultra-black display font:
```css
.display-black {
  font-family: "Rubik", "ZCOOL KuaiLe", ui-sans-serif, system-ui, sans-serif;
  font-weight: 400;
  font-variation-settings: "wght" 900;
}
html[lang="zh-CN"] .display-black { line-height: 1.3; }
```

The "clip-scroller" CSS (hides the horizontal scrollbar of the card row and shows grab cursors for mouse dragging):
```css
.clip-scroller { scrollbar-width: none; cursor: grab; overscroll-behavior-x: contain; }
.clip-scroller::-webkit-scrollbar { display: none; }
.clip-scroller.is-dragging { cursor: grabbing; }
.clip-scroller.is-dragging a { pointer-events: none; }
```

The "play-disc" CSS (the play disc fades out while its clip is playing):
```css
.play-disc { transition: opacity 0.3s ease; }
.is-playing .play-disc { opacity: 0; }
```

The "corner-tick" CSS (the four orange L-shaped corner brackets on the panel; each is a 24px square showing two 2px sides):
```css
.corner-tick { position: absolute; width: 24px; height: 24px; border-color: #ff4b00; border-style: solid; border-width: 0; pointer-events: none; }
.corner-tick.tl { top: 14px; left: 14px; border-top-width: 2px; border-left-width: 2px; }
.corner-tick.tr { top: 14px; right: 14px; border-top-width: 2px; border-right-width: 2px; }
.corner-tick.bl { bottom: 14px; left: 14px; border-bottom-width: 2px; border-left-width: 2px; }
.corner-tick.br { bottom: 14px; right: 14px; border-bottom-width: 2px; border-right-width: 2px; }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-brand font-sans text-brand`.
- Background layer: first child of `<main>` is `<div aria-hidden="true" data-s2t-ignore class="fixed inset-0 z-0 bg-brand"></div>` (flat #ff4b00). No external images or videos in the background.
- The page has no navigation bar and no footer: it is only the panel below.
- A `LangContext` holds `{ lang, setLang }` (default `"en"`); see section 6.

4. Content Wrapper:
On top of the background, add a `relative z-10 mx-auto max-w-[1184px] px-4 py-[10vh]` container that holds the one panel section.

5. The Clips Panel (`<section>`):
- Container: `relative overflow-hidden rounded-[32px] bg-white pb-[22px] text-brand md:pb-[70px]`
- Animation:
  - Entrance: none.
  - Scroll reveal: none.
  - Hover: each card `transition-[transform,box-shadow] duration-500 ease-in-out hover:scale-[1.02] hover:shadow-[3px_2px_9px_rgba(255,75,0,0.2),-1px_0_10px_rgba(255,77,0,0.1)]`; the ">" link `transition-transform duration-200 hover:translate-x-1`.
  - Clip playback: no clip autoplays. On mouse pointers, `pointerenter` on a card calls `video.play()` and `pointerleave` calls `video.pause()`; a click or tap on the card calls `preventDefault()` and toggles play / pause. The card gets the class `is-playing` on the video's `play` event and loses it on `pause` (the play disc fades out and back in, 0.3s). All clips are muted and loop.
  - Drag: on mouse pointers, pressing inside the card row and moving horizontally scrolls it (`scrollLeft = startScroll - (clientX - startX)`); while dragging the row gets the `is-dragging` class; touch and trackpad use native horizontal scrolling.
- Layout: title block on top, then the horizontal card row `flex w-max gap-10 md:gap-6` inside the scroller.
- Content:
  - Four corner brackets first: `<span aria-hidden="true" class="corner-tick tl"></span>`, then `tr`, `bl`, `br`.
  - Title block `<div class="pl-5 pr-24 pt-4 md:px-16 md:pt-14">`:
    - Headline `<h2>`: "Clips from the pack" (`display-black text-[28px] leading-[28px] md:text-[62px] md:leading-[62px]`)
    - Subline `<p>`: "Short films our members shot at home this month." followed by `<a href="#clips" aria-label="See all clips" class="ml-3 inline-block text-[19.2px] font-bold transition-transform duration-200 hover:translate-x-1">&gt;</a>` (`mt-2 text-[16px] md:mt-4 md:text-[24px]`)
  - Scroller `<div class="clip-scroller mx-4 overflow-x-auto px-1 pt-4 md:mx-[60px] md:pt-14">` holding the row.
  - Ten cards in this order; each card is `<a href="#clips" class="relative block h-[533px] w-[300px] shrink-0 overflow-hidden rounded-[30px] border border-brand bg-black md:h-[576px] md:w-[324px] (hover classes above)">` containing `<video muted loop playsInline preload="metadata" class="pointer-events-none h-full w-full object-cover">` (its `aria-label` is the description below) and a centered play disc `<span class="play-disc absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[50%] bg-black/60" aria-label="Play clip">` with lucide `Play` (`size={24}`, `fill="white"`, `strokeWidth={0}`, `className="ml-0.5 text-white"`). The videos are 1280×720 (clip 3 is 720×1280) and `object-cover` crops them to the 9:16 card; the `#t=1` fragment makes the browser show the frame at 1s before playback. Videos must be exactly these URLs and descriptions:
    1. `https://assets.mixkit.co/videos/45864/45864-720.mp4#t=1` — "Corgi sitting on the grass with its tongue out"
    2. `https://assets.mixkit.co/videos/49058/49058-720.mp4#t=1` — "Grey cat wearing round sunglasses"
    3. `https://assets.mixkit.co/videos/1548/1548-720.mp4#t=1` — "Brown and white border collie panting outdoors"
    4. `https://assets.mixkit.co/videos/45843/45843-720.mp4#t=1` — "Pug trotting across a grassy park"
    5. `https://assets.mixkit.co/videos/4103/4103-720.mp4#t=1` — "Siamese cat curled up inside a straw hat"
    6. `https://assets.mixkit.co/videos/50669/50669-720.mp4#t=1` — "Pit bull panting with a wide grin"
    7. `https://assets.mixkit.co/videos/1778/1778-720.mp4#t=1` — "Tabby and white cat getting a chin scratch"
    8. `https://assets.mixkit.co/videos/50686/50686-720.mp4#t=1` — "Black and white border collie on a white backdrop"
    9. `https://assets.mixkit.co/videos/33017/33017-720.mp4#t=1` — "Puppies eating together from one bowl"
    10. `https://assets.mixkit.co/videos/1552/1552-720.mp4#t=1` — "Border collie looking straight into the camera"
  - Language switch: last child of the section, `absolute right-6 top-6 z-20` (see section 6).

6. Language (EN / 中文):
- The switch is `<div role="group" aria-label="Language" data-s2t-ignore class="absolute right-6 top-6 z-20 flex overflow-hidden rounded-full border border-brand bg-white text-[12px] font-semibold text-brand">` holding `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-6 px-2.5 transition-colors duration-200`; the active one adds `bg-brand text-white` and `aria-pressed="true"`, the other `hover:bg-brand/10`. The buttons have no border radius (the group clips them). The panel is white, so the pill is drawn in orange outline; it sits in the top-right corner of the panel at every screen size, inside the corner bracket.
- Default language is English. The choice is saved in `localStorage.lang` (wrap reads and writes in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`).
- `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and `aria-label` goes through `t()`. The brand Pawlore stays in English.
- The Chinese dictionary must be exactly this:
```json
{
  "Clips from the pack": "毛孩圈的小短片",
  "Short films our members shot at home this month.": "看看成员们这个月在家拍的小短片。",
  "See all clips": "查看全部短片",
  "Play clip": "播放短片",
  "Corgi sitting on the grass with its tongue out": "坐在草地上吐着舌头的柯基",
  "Grey cat wearing round sunglasses": "戴着圆框墨镜的灰猫",
  "Brown and white border collie panting outdoors": "在户外喘着气的棕白边牧",
  "Pug trotting across a grassy park": "在草地公园里小跑的巴哥犬",
  "Siamese cat curled up inside a straw hat": "蜷在草帽里的暹罗猫",
  "Pit bull panting with a wide grin": "咧着嘴喘气的比特犬",
  "Tabby and white cat getting a chin scratch": "被挠着下巴的花白猫",
  "Black and white border collie on a white backdrop": "白色背景前的黑白边牧",
  "Puppies eating together from one bowl": "挤在一个碗边吃饭的小狗",
  "Border collie looking straight into the camera": "直直盯着镜头的边牧",
  "Language": "语言"
}
```

7. Responsive Notes:
- Below `md`: title block `pl-5 pr-24 pt-4` (the right padding keeps the headline clear of the language switch); headline `text-[28px] leading-[28px]` (wraps to two lines); subline `text-[16px]`; scroller `mx-4 pt-4`; cards `300×533` with `gap-10`; one card is visible and the next starts off-panel.
- `md` and up: title block `px-16 pt-14`; headline `text-[62px] leading-[62px]`; subline `text-[24px]`; scroller `mx-[60px] pt-14`; cards `324×576` with `gap-6`; three cards are visible.
- The page has 10vh of orange above and below the panel.
- Respect `prefers-reduced-motion`: drop the card scale on hover and do not start clips on hover (click / tap still plays).

8. Design Constraints (do not deviate):
- Use exactly these colors and no others: #ff4b00 (page, text, borders, brackets), #ffffff (panel), #000000 (card fill) and black at 60% (play disc).
- Do not add box-shadows at rest; the only shadow is the orange card hover glow.
- Card borders are 1px #ff4b00; the panel has no border; brackets are 2px.
- The headline uses only the `display-black` face; the subline is Inter 400. Cards carry no caption, title, duration or badge.
- Do not add arrows, dots, navigation buttons or copy that are not listed above.
